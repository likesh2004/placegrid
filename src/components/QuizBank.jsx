import { useState, useEffect } from 'react';
import { readStorage, writeStorage } from '../utils/storage';
import { shuffleQuestions, formatTime } from '../utils/quiz';
import { renderText } from '../utils/renderText';
import { downloadQuestionSheet, SHOW_PDF_EXPORT } from '../utils/exportSheets';
import { useBookmarks } from '../context/BookmarksContext';
import './QuizBank.css';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function QuizBank({
  title,
  subtitle,
  source,
  data,
  storageKey,
  groupKey,
  groupLabelKey,
  groups,
  tiers = null,
  tierKey = 'tier',
  defaultMinutes = 60,
}) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const [group, setGroup] = useState('all');
  const [tier, setTier] = useState('all');
  const [questions, setQuestions] = useState(data);
  const [mode, setMode] = useState('practice');
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [review, setReview] = useState('all');
  const [showGrid, setShowGrid] = useState(true);
  const [timeLeft, setTimeLeft] = useState(defaultMinutes * 60);
  const [best, setBest] = useState(() => readStorage(storageKey, {}));

  const filterKey = `${tier}:${group}`;

  function getPool(nextTier = tier, nextGroup = group) {
    return data.filter(
      (q) =>
        (nextTier === 'all' || String(q[tierKey]) === String(nextTier)) &&
        (nextGroup === 'all' || String(q[groupKey]) === String(nextGroup))
    );
  }

  function reset(nextList, nextMode = mode) {
    const list = nextList || questions;
    if (nextList) setQuestions(nextList);
    setMode(nextMode);
    setIndex(0);
    setAnswers({});
    setFlagged(new Set());
    setSubmitted(false);
    setShowResults(false);
    setReview('all');
    const mins = list.length >= 120 ? defaultMinutes : Math.max(10, Math.round(list.length));
    setTimeLeft(mins * 60);
  }

  function finish() {
    const right = questions.filter((q) => answers[q.id] === q.answer).length;
    const pct = questions.length ? Math.round((right / questions.length) * 100) : 0;
    setSubmitted(true);
    setShowResults(true);
    if (!best[filterKey] || pct >= best[filterKey].pct) {
      const updated = { ...best, [filterKey]: { right, total: questions.length, pct } };
      setBest(updated);
      writeStorage(storageKey, updated);
    }
  }

  useEffect(() => {
    if (mode !== 'exam' || submitted) return;
    const id = setInterval(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000);
    return () => clearInterval(id);
  }, [mode, submitted]);

  useEffect(() => {
    if (mode === 'exam' && !submitted && timeLeft === 0) finish();
  }, [mode, submitted, timeLeft]);

  const visible =
    submitted && review === 'missed'
      ? questions.filter((q) => answers[q.id] !== q.answer)
      : review === 'flagged'
        ? questions.filter((q) => flagged.has(q.id))
        : questions;

  const safeIdx = Math.min(index, Math.max(0, visible.length - 1));
  const q = visible[safeIdx];
  const chosen = q ? answers[q.id] : undefined;
  const reveal = q && ((mode === 'practice' && chosen !== undefined) || submitted);

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter((item) => answers[item.id] === item.answer).length;
  const pct = questions.length ? Math.round((correctCount / questions.length) * 100) : 0;

  function pick(optIdx) {
    if (!q || submitted || (mode === 'practice' && chosen !== undefined)) return;
    setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
  }

  function toggleFlag() {
    if (!q) return;
    const next = new Set(flagged);
    next.has(q.id) ? next.delete(q.id) : next.add(q.id);
    setFlagged(next);
  }

  return (
    <div className="container qb-page">
      <div className="card qb-head">
        <div className="qb-row">
          <div>
            <h1>{title}</h1>
            <p className="muted">{subtitle}</p>
          </div>
          <div className="qb-actions">
            {best[filterKey] && (
              <span className="tag">
                Best: {best[filterKey].pct}% ({best[filterKey].right}/{best[filterKey].total})
              </span>
            )}
            {mode === 'exam' && (
              <span className={`qb-timer ${timeLeft < 60 && !submitted ? 'warn' : ''}`}>
                {formatTime(timeLeft)}
              </span>
            )}
          </div>
        </div>

        <div className="qb-row qb-bar">
          <div className="qb-actions">
            <button
              className={`pill ${mode === 'practice' ? 'active' : ''}`}
              onClick={() => reset(null, 'practice')}
            >
              Practice
            </button>
            <button
              className={`pill ${mode === 'exam' ? 'active' : ''}`}
              onClick={() => reset(null, 'exam')}
            >
              Exam (Timed)
            </button>
          </div>
          <div className="qb-actions">
            <button className="btn btn-outline btn-sm" onClick={() => reset(shuffleQuestions(getPool()))}>
              Shuffle
            </button>
            <button className="btn btn-outline btn-sm" onClick={() => reset(getPool())}>
              Restart
            </button>
            {SHOW_PDF_EXPORT && (
              <button className="btn btn-outline btn-sm" onClick={() => downloadQuestionSheet(questions, title)}>
                Export PDF
              </button>
            )}
          </div>
        </div>

        {tiers && (
          <div className="qb-tabs">
            {tiers.map((t) => (
              <button
                key={t.id}
                className={`pill ${String(tier) === String(t.id) ? 'active' : ''}`}
                onClick={() => {
                  setTier(t.id);
                  reset(getPool(t.id, group));
                }}
              >
                {t.label} ({getPool(t.id, group).length})
              </button>
            ))}
          </div>
        )}

        <div className="qb-tabs">
          {groups.map((g) => (
            <button
              key={g.id}
              className={`pill ${String(group) === String(g.id) ? 'active' : ''}`}
              onClick={() => {
                setGroup(g.id);
                reset(getPool(tier, g.id));
              }}
            >
              {g.label} ({getPool(tier, g.id).length})
            </button>
          ))}
        </div>
      </div>

      <div className="card qb-progress">
        <div className="qb-row">
          <span className="muted">
            {answeredCount}/{questions.length} answered
            {flagged.size > 0 && ` · ${flagged.size} flagged`}
            {(mode === 'practice' || submitted) && ` · Score: ${correctCount}`}
          </span>
          <button className="btn btn-ghost btn-sm" onClick={() => setShowGrid(!showGrid)}>
            {showGrid ? 'Hide Grid' : 'Show Grid'}
          </button>
        </div>
        {showGrid && (
          <div className="qb-grid">
            {visible.map((item, i) => {
              const ans = answers[item.id];
              const done = (mode === 'practice' && ans !== undefined) || submitted;
              const cls = done ? (ans === item.answer ? 'ok' : 'bad') : ans !== undefined ? 'ans' : '';
              return (
                <button
                  key={item.id}
                  className={`qb-num ${cls} ${i === safeIdx && !showResults ? 'now' : ''}`}
                  onClick={() => {
                    setIndex(i);
                    setShowResults(false);
                  }}
                >
                  {i + 1}
                  {flagged.has(item.id) ? '*' : ''}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {showResults ? (
        <div className="card qb-body">
          <h2>Score: {correctCount} / {questions.length} ({pct}%)</h2>
          <div className="qb-breakdown">
            {groups
              .filter((g) => g.id !== 'all')
              .map((g) => {
                const sub = questions.filter((item) => String(item[groupKey]) === String(g.id));
                if (!sub.length) return null;
                const ok = sub.filter((item) => answers[item.id] === item.answer).length;
                return (
                  <div key={g.id} className="qb-stat">
                    <span>{g.label}</span>
                    <strong>{ok}/{sub.length} ({Math.round((ok / sub.length) * 100)}%)</strong>
                  </div>
                );
              })}
          </div>
          <div className="qb-actions" style={{ marginTop: 16 }}>
            <button className="btn btn-primary btn-sm" onClick={() => { setReview('all'); setIndex(0); setShowResults(false); }}>
              Review All
            </button>
            <button className="btn btn-outline btn-sm" onClick={() => { setReview('missed'); setIndex(0); setShowResults(false); }}>
              Missed ({questions.length - correctCount})
            </button>
            <button className="btn btn-outline btn-sm" onClick={() => { setReview('flagged'); setIndex(0); setShowResults(false); }}>
              Flagged ({flagged.size})
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => reset(getPool())}>
              Retake
            </button>
          </div>
        </div>
      ) : !q ? (
        <div className="card qb-body">
          <p className="muted">No questions match this filter.</p>
          <button className="btn btn-outline btn-sm" onClick={() => { setReview('all'); setIndex(0); }}>
            Show All
          </button>
        </div>
      ) : (
        <div className="card qb-body">
          <div className="qb-row">
            <div className="qb-actions">
              <span className="tag">{q[groupLabelKey]}</span>
              {q.difficulty && <span className="tag">{q.difficulty}</span>}
              {q.tier && <span className="tag">{q.tier}</span>}
            </div>
            <div className="qb-actions">
              {q && (
                <button
                  className={`pill ${isBookmarked(`${storageKey}:${q.id}`) ? 'active' : ''}`}
                  onClick={() =>
                    toggleBookmark({
                      itemKey: `${storageKey}:${q.id}`,
                      source: source || title,
                      category: q[groupLabelKey],
                      question: q.question,
                      options: q.options,
                      answer: q.answer,
                      explanation: q.explanation,
                      statements: q.statements,
                    })
                  }
                >
                  {isBookmarked(`${storageKey}:${q.id}`) ? 'Saved ★' : 'Bookmark ☆'}
                </button>
              )}
              <button className={`pill ${flagged.has(q.id) ? 'active' : ''}`} onClick={toggleFlag}>
                {flagged.has(q.id) ? 'Flagged' : 'Flag'}
              </button>
              <span className="muted">{safeIdx + 1}/{visible.length}</span>
            </div>
          </div>

          <h2 className="qb-question">{renderText(q.question)}</h2>

          {q.statements && (
            <ul className="qb-statements">
              {q.statements.map((st, i) => <li key={i}>{st}</li>)}
            </ul>
          )}

          <div className="qb-options">
            {q.options.map((opt, i) => {
              let cls = 'qb-opt';
              if (reveal) cls += i === q.answer ? ' ok' : chosen === i ? ' bad' : ' dim';
              else if (chosen === i) cls += ' sel';
              return (
                <button key={i} className={cls} onClick={() => pick(i)}>
                  <span className="qb-letter">{LETTERS[i]}</span>
                  <span>{renderText(opt)}</span>
                </button>
              );
            })}
          </div>

          {reveal && (
            <div className={`qb-feedback ${chosen === q.answer ? 'ok' : 'bad'}`}>
              <strong>
                {chosen === undefined
                  ? `Unanswered — Answer: ${LETTERS[q.answer]}`
                  : chosen === q.answer
                    ? 'Correct!'
                    : `Wrong — Answer: ${LETTERS[q.answer]}`}
              </strong>
              <p>
                {q.explanation
                  ? renderText(q.explanation)
                  : `${LETTERS[q.answer]}. ${q.options[q.answer]}`}
              </p>
            </div>
          )}

          <div className="qb-row" style={{ marginTop: 18 }}>
            <button className="btn btn-outline btn-sm" disabled={safeIdx === 0} onClick={() => setIndex(safeIdx - 1)}>
              ← Prev
            </button>
            <div className="qb-actions">
              {!submitted && (mode === 'exam' || answeredCount === questions.length) && (
                <button className="btn btn-primary btn-sm" onClick={finish}>
                  {mode === 'exam' ? 'Submit Exam' : 'View Score'}
                </button>
              )}
              {safeIdx < visible.length - 1 && (
                <button className="btn btn-primary btn-sm" onClick={() => setIndex(safeIdx + 1)}>
                  Next →
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
