import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { buildMockExam, EXAM_META, EXAM_PRESETS } from '../data/examData';
import { apiFetch } from '../utils/api';
import { evaluateExpression } from '../utils/safeCalc';
import { formatTime } from '../utils/quiz';
import { renderText } from '../utils/renderText';
import { readStorage, writeStorage } from '../utils/storage';
import { useBookmarks } from '../context/BookmarksContext';
import './Exam.css';

const LETTERS = ['A', 'B', 'C', 'D'];
const HISTORY_KEY = 'placegrid_exam_history';
const CALC_KEYS = ['C', '(', ')', '/', '7', '8', '9', '*', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '⌫', '='];

export default function Exam() {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const [pools, setPools] = useState(null);
  const [poolErr, setPoolErr] = useState('');

  const [presetId, setPresetId] = useState('full');
  const [sections, setSections] = useState([]);
  const [phase, setPhase] = useState('landing'); // landing | active | results
  const [secIdx, setSecIdx] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [reviewed, setReviewed] = useState(new Set());
  const [timeLeft, setTimeLeft] = useState(0);
  const [showCalc, setShowCalc] = useState(false);
  const [calc, setCalc] = useState('0');
  const [scores, setScores] = useState(null);
  const [showReview, setShowReview] = useState(false);
  const [reviewFilter, setReviewFilter] = useState('all');
  const [history, setHistory] = useState(() => readStorage(HISTORY_KEY, []));

  useEffect(() => {
    Promise.all([
      apiFetch('/api/data/aptitude'),
      apiFetch('/api/data/technical'),
      apiFetch('/api/data/ai-literacy'),
    ])
      .then(([aptitude, technical, aiLiteracy]) => setPools({ aptitude, technical, aiLiteracy }))
      .catch((e) => setPoolErr(e.message));
  }, []);

  const preset = EXAM_PRESETS.find((p) => p.id === presetId) || EXAM_PRESETS[2];
  const section = sections[secIdx];
  const question = section?.questions[qIdx];
  const key = section && question ? `${section.id}-${question.id}` : '';

  function bookmarkPayload(q) {
    return {
      itemKey: q.sourceKey || q.id,
      source: q.source || 'Mock Exam',
      category: q.tag,
      question: q.question,
      options: q.options,
      answer: q.answer,
      explanation: q.explanation,
      statements: q.statements,
    };
  }

  function finishSection() {
    if (secIdx < sections.length - 1) {
      const next = secIdx + 1;
      setSecIdx(next);
      setQIdx(0);
      setTimeLeft(sections[next].time);
      return;
    }

    const result = sections.map((sec) => ({
      name: sec.name,
      correct: sec.questions.filter((q) => answers[`${sec.id}-${q.id}`] === q.answer).length,
      total: sec.questions.length,
    }));
    const right = result.reduce((a, s) => a + s.correct, 0);
    const total = result.reduce((a, s) => a + s.total, 0);
    const pct = total ? Math.round((right / total) * 100) : 0;

    const entry = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      preset: preset.label,
      correct: right,
      total,
      pct,
    };
    const updated = [entry, ...history].slice(0, 5);
    setHistory(updated);
    writeStorage(HISTORY_KEY, updated);
    setScores(result);
    setShowReview(false);
    setReviewFilter('all');
    setPhase('results');
  }

  useEffect(() => {
    if (phase !== 'active') return;
    const id = setInterval(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000);
    return () => clearInterval(id);
  }, [phase, secIdx]);

  useEffect(() => {
    if (phase === 'active' && timeLeft === 0) finishSection();
  }, [phase, timeLeft]);

  function start(id = presetId) {
    if (!pools) return;
    const fresh = buildMockExam(id, pools);
    setPresetId(id);
    setSections(fresh);
    setSecIdx(0);
    setQIdx(0);
    setAnswers({});
    setReviewed(new Set());
    setTimeLeft(fresh[0].time);
    setShowCalc(false);
    setCalc('0');
    setPhase('active');
  }

  function clearAnswer() {
    const next = { ...answers };
    delete next[key];
    setAnswers(next);
  }

  function toggleReview() {
    const next = new Set(reviewed);
    next.has(key) ? next.delete(key) : next.add(key);
    setReviewed(next);
  }

  function pressCalc(k) {
    if (k === 'C') return setCalc('0');
    if (k === '⌫') return setCalc((d) => (d === 'Error' || d.length <= 1 ? '0' : d.slice(0, -1)));
    if (k === '=') {
      try { setCalc(evaluateExpression(calc)); } catch { setCalc('Error'); }
      return;
    }
    setCalc((d) => (d === '0' || d === 'Error' ? k : d + k));
  }

  if (phase === 'landing') {
    return (
      <div className="container exam-center">
        <div className="card exam-card">
          <h1>Mock Exam</h1>
          <p className="muted">
            {preset.totalQuestions} shuffled questions · {preset.totalMinutes} minutes total.
          </p>

          {poolErr && <p style={{ color: 'var(--red)' }}>Failed to load question banks: {poolErr}</p>}

          <div className="preset-grid">
            {EXAM_PRESETS.map((p) => (
              <button
                key={p.id}
                className={`card preset-btn ${presetId === p.id ? 'active' : ''}`}
                onClick={() => setPresetId(p.id)}
              >
                <strong>{p.label}</strong>
                <span>{p.totalQuestions} Qs · {p.totalMinutes}m</span>
              </button>
            ))}
          </div>

          <ul className="exam-rules">
            {EXAM_META.sections.map((s) => (
              <li key={s.id}>
                <strong>{s.name}:</strong> {preset.perSection} shuffled MCQs ({preset.minsPerSection} mins)
              </li>
            ))}
          </ul>

          <button className="btn btn-primary" disabled={!pools} onClick={() => start(presetId)}>
            {pools ? `Start ${preset.label} →` : 'Loading question banks...'}
          </button>

          {history.length > 0 && (
            <div className="exam-history">
              <div className="exam-row">
                <span className="muted">Recent Attempts</span>
                <button className="btn btn-ghost btn-sm" onClick={() => { setHistory([]); writeStorage(HISTORY_KEY, []); }}>
                  Clear
                </button>
              </div>
              {history.map((h) => (
                <div className="exam-row hist-item" key={h.id}>
                  <span>{h.preset ? `${h.preset} · ` : ''}{h.date}</span>
                  <strong>{h.correct}/{h.total} ({h.pct}%)</strong>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (phase === 'results' && scores) {
    const right = scores.reduce((a, s) => a + s.correct, 0);
    const total = scores.reduce((a, s) => a + s.total, 0);
    const pct = total ? Math.round((right / total) * 100) : 0;

    return (
      <div className="container exam-center">
        <div className="card exam-card">
          <h1>Score: {right} / {total} ({pct}%)</h1>
          <p className="muted">{preset.label} · {pct >= 60 ? 'Passed the 60% target.' : 'Review missed questions below.'}</p>

          <div className="exam-scores">
            {scores.map((s) => (
              <div className="exam-row hist-item" key={s.name}>
                <span>{s.name}</span>
                <strong>{s.correct}/{s.total}</strong>
              </div>
            ))}
          </div>

          <div className="exam-btns">
            <button className="btn btn-primary" onClick={() => start(presetId)}>Retake (New Shuffle)</button>
            <button className="btn btn-outline" onClick={() => setShowReview(!showReview)}>
              {showReview ? 'Hide Review' : 'Review Answers'}
            </button>
            <Link to="/" className="btn btn-ghost">Home</Link>
          </div>

          {showReview && (
            <div className="exam-review">
              <div className="exam-btns">
                {['all', 'wrong', 'unanswered'].map((f) => (
                  <button key={f} className={`pill ${reviewFilter === f ? 'active' : ''}`} onClick={() => setReviewFilter(f)}>
                    {f[0].toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
              {sections.map((sec) => {
                const items = sec.questions.filter((q) => {
                  const ans = answers[`${sec.id}-${q.id}`];
                  if (reviewFilter === 'wrong') return ans !== undefined && ans !== q.answer;
                  if (reviewFilter === 'unanswered') return ans === undefined;
                  return true;
                });
                if (!items.length) return null;
                return (
                  <div key={sec.id}>
                    <h3>{sec.name}</h3>
                    {items.map((q, i) => {
                      const ans = answers[`${sec.id}-${q.id}`];
                      const ok = ans === q.answer;
                      const bmKey = q.sourceKey || q.id;
                      return (
                        <div key={q.id} className={`rev-item ${ok ? 'ok' : 'bad'}`}>
                          <div className="exam-row">
                            <p><strong>Q{i + 1}.</strong> {renderText(q.question)}</p>
                            <button
                              className={`pill ${isBookmarked(bmKey) ? 'active' : ''}`}
                              onClick={() => toggleBookmark(bookmarkPayload(q))}
                            >
                              {isBookmarked(bmKey) ? 'Saved ★' : 'Bookmark ☆'}
                            </button>
                          </div>
                          <p className="muted">
                            Yours: {ans === undefined ? 'Unanswered' : `${LETTERS[ans]}. ${q.options[ans]}`}
                            {!ok && ` | Correct: ${LETTERS[q.answer]}. ${q.options[q.answer]}`}
                          </p>
                          {q.explanation && <p className="muted">{renderText(q.explanation)}</p>}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  const answered = section.questions.filter((q) => answers[`${section.id}-${q.id}`] !== undefined).length;
  const activeBmKey = question.sourceKey || question.id;

  return (
    <div className="exam-active">
      <div className="exam-bar">
        <div className="container exam-row">
          <div>
            <strong>{section.name}</strong>{' '}
            <span className="muted">({secIdx + 1}/{sections.length})</span>
          </div>
          <div className="exam-btns">
            <span className={`exam-timer ${timeLeft < 60 ? 'warn' : ''}`}>{formatTime(timeLeft)}</span>
            <button className="btn btn-outline btn-sm" onClick={() => setShowCalc(!showCalc)}>Calc</button>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => window.confirm(`Submit ${section.name}? You have answered ${answered}/${section.questions.length}.`) && finishSection()}
            >
              {secIdx < sections.length - 1 ? 'Submit Section' : 'Finish Exam'}
            </button>
          </div>
        </div>
      </div>

      <div className="container exam-grid">
        <div className="card exam-qcard">
          <div className="exam-row">
            <div className="exam-btns">
              <span className="tag">{question.tag}</span>
              <span className="muted">Question {qIdx + 1} / {section.questions.length}</span>
            </div>
            <button
              className={`pill ${isBookmarked(activeBmKey) ? 'active' : ''}`}
              onClick={() => toggleBookmark(bookmarkPayload(question))}
            >
              {isBookmarked(activeBmKey) ? 'Saved ★' : 'Bookmark ☆'}
            </button>
          </div>

          <h2 className="exam-qtext">{renderText(question.question)}</h2>

          {question.statements && (
            <ul className="exam-statements">
              {question.statements.map((st, i) => <li key={i}>{st}</li>)}
            </ul>
          )}

          <div className="exam-opts">
            {question.options.map((opt, i) => (
              <button
                key={i}
                className={`exam-opt ${answers[key] === i ? 'sel' : ''}`}
                onClick={() => setAnswers({ ...answers, [key]: i })}
              >
                <span className="opt-letter">{LETTERS[i]}</span>
                <span>{renderText(opt)}</span>
              </button>
            ))}
          </div>

          <div className="exam-row">
            <button className="btn btn-outline btn-sm" disabled={qIdx === 0} onClick={() => setQIdx(qIdx - 1)}>← Prev</button>
            <div className="exam-btns">
              <button className={`pill ${reviewed.has(key) ? 'active' : ''}`} onClick={toggleReview}>
                {reviewed.has(key) ? 'Unmark' : 'Review'}
              </button>
              <button className="btn btn-outline btn-sm" disabled={answers[key] === undefined} onClick={clearAnswer}>
                Clear
              </button>
            </div>
            <button className="btn btn-outline btn-sm" disabled={qIdx >= section.questions.length - 1} onClick={() => setQIdx(qIdx + 1)}>Next →</button>
          </div>
        </div>

        <aside className="card exam-palette">
          <div className="muted">{answered}/{section.questions.length} answered</div>
          <div className="pal-grid">
            {section.questions.map((q, i) => {
              const k = `${section.id}-${q.id}`;
              const cls = k === key ? 'now' : reviewed.has(k) ? 'rev' : answers[k] !== undefined ? 'ok' : '';
              return (
                <button key={q.id} className={`pal-btn ${cls}`} onClick={() => setQIdx(i)}>
                  {i + 1}
                </button>
              );
            })}
          </div>
        </aside>
      </div>

      {showCalc && (
        <div className="card calc-box">
          <div className="exam-row">
            <strong>Calculator</strong>
            <button className="btn btn-ghost btn-sm" onClick={() => setShowCalc(false)}>×</button>
          </div>
          <input type="text" value={calc} readOnly className="calc-screen" />
          <div className="calc-grid">
            {CALC_KEYS.map((k) => (
              <button key={k} className="btn btn-outline btn-sm" onClick={() => pressCalc(k)}>
                {k}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
