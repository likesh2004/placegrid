import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getDb, getClient } from './db.js';

const dir = path.dirname(fileURLToPath(import.meta.url));
const seedDir = path.join(dir, 'seed-data');

const FILES = [
  ['aptitudeTopics.json', 'aptitude_topics'],
  ['aptitudeMcqs.json', 'aptitude_mcqs'],
  ['technical.json', 'technical'],
  ['csCore.json', 'cs_core'],
  ['aiLiteracy.json', 'ai_literacy'],
];

async function run() {
  const db = await getDb();

  for (const [file, collection] of FILES) {
    const raw = fs.readFileSync(path.join(seedDir, file), 'utf8');
    const docs = JSON.parse(raw);
    const col = db.collection(collection);
    await col.deleteMany({});
    if (docs.length) await col.insertMany(docs);
    console.log(`Seeded ${collection}: ${docs.length} docs`);
  }

  await db.collection('bookmarks').createIndex({ userId: 1, itemKey: 1 }, { unique: true });
  console.log('Ensured unique index on bookmarks (userId, itemKey)');
  await getClient().close();
}

run().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
