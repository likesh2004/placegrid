import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { toNodeHandler, fromNodeHeaders } from 'better-auth/node';
import { getDb } from './db.js';
import { getAuth } from './auth.js';

const app = express();

const allowedOrigins = [
  process.env.FRONTEND_URL,
  'http://localhost:5173',
].filter(Boolean);

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.includes(origin) || origin.endsWith('.vercel.app')) {
        return cb(null, true);
      }
      return cb(new Error('Not allowed by CORS'));
    },
    credentials: true,
  })
);

// Better Auth handler MUST come before express.json()
app.all('/api/auth/*', (req, res) => {
  const handler = toNodeHandler(getAuth());
  return handler(req, res);
});

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

async function requireAuth(req, res, next) {
  try {
    const session = await getAuth().api.getSession({
      headers: fromNodeHeaders(req.headers),
    });
    if (!session) return res.status(401).json({ error: 'Unauthorized' });
    req.user = session.user;
    return next();
  } catch (err) {
    console.error('Auth check error:', err.message);
    return res.status(500).json({ error: 'Auth service error' });
  }
}

const COLLECTIONS = {
  topics: 'aptitude_topics',
  aptitude: 'aptitude_mcqs',
  technical: 'technical',
  'cs-core': 'cs_core',
  'ai-literacy': 'ai_literacy',
};

app.get('/api/data/summary', requireAuth, async (_req, res) => {
  try {
    const db = await getDb();
    const [topics, aptitudeMcqs, technical, csCore, aiLiteracy] = await Promise.all([
      db.collection('aptitude_topics').countDocuments(),
      db.collection('aptitude_mcqs').countDocuments(),
      db.collection('technical').countDocuments(),
      db.collection('cs_core').countDocuments(),
      db.collection('ai_literacy').countDocuments(),
    ]);
    res.json({ topics, aptitudeMcqs, technical, csCore, aiLiteracy });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/data/:name', requireAuth, async (req, res) => {
  const colName = COLLECTIONS[req.params.name];
  if (!colName) return res.status(404).json({ error: 'Collection not found' });
  try {
    const db = await getDb();
    const docs = await db.collection(colName).find({}, { projection: { _id: 0 } }).toArray();
    res.json(docs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/bookmarks', requireAuth, async (req, res) => {
  try {
    const db = await getDb();
    const items = await db
      .collection('bookmarks')
      .find({ userId: req.user.id }, { projection: { _id: 0 } })
      .sort({ createdAt: -1 })
      .toArray();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/bookmarks', requireAuth, async (req, res) => {
  const { itemKey, source, category, question, options, answer, explanation, statements } = req.body || {};
  if (!itemKey || !question) {
    return res.status(400).json({ error: 'itemKey and question are required' });
  }
  try {
    const db = await getDb();
    const col = db.collection('bookmarks');
    const existing = await col.findOne({ userId: req.user.id, itemKey });
    if (existing) {
      await col.deleteOne({ userId: req.user.id, itemKey });
      return res.json({ saved: false, itemKey });
    }
    const doc = {
      userId: req.user.id,
      itemKey,
      source: source || '',
      category: category || '',
      question,
      options: Array.isArray(options) ? options : null,
      answer: Number.isInteger(answer) ? answer : null,
      explanation: explanation || '',
      statements: Array.isArray(statements) ? statements : null,
      createdAt: new Date().toISOString(),
    };
    await col.insertOne(doc);
    res.status(201).json({ saved: true, bookmark: doc });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/bookmarks/:itemKey', requireAuth, async (req, res) => {
  try {
    const db = await getDb();
    const itemKey = decodeURIComponent(req.params.itemKey);
    await db.collection('bookmarks').deleteOne({ userId: req.user.id, itemKey });
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default app;

if (!process.env.VERCEL) {
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`PLACE/Grid API running on http://localhost:${port}`));
}
