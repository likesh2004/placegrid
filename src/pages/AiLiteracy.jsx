import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  AI_PILLARS,
  AI_SETS,
  AI_BANK_QUESTIONS,
  AI_CORE_QUESTIONS,
  AI_HARD_QUESTIONS,
  AI_ALL_QUESTIONS,
} from '../data/aiLiteracyQuestions';
import { readStorage, writeStorage } from '../utils/storage';
import { downloadAiLiteracySheet } from '../utils/exportSheets';
import './AiLiteracy.css';

const LETTERS = ['A', 'B', 'C', 'D'];
const BEST_KEY = 'placegrid_ai_best_scores';

function cloneQuestions(list) {
  return list.map((q) => ({
    ...q,
    statements: q.statements ? [...q.statements] : undefined,
    options: q.options.map((o) => ({ ...o })),
  }));
}

function getBaseSet(setId) {
  if (setId === 'bank') return AI_BANK_QUESTIONS;
  if (setId === 'core') return AI_CORE_QUESTIONS;
  if (setId === 'hard') return AI_HARD_QUESTIONS;
  return AI_ALL_QUESTIONS;
}

function renderFormattedText(text) {
  const parts = String(text).split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="ai-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function shuffleWithOptions(list) {
  const arr = cloneQuestions(list);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  arr.forEach((q) => {
    const indexed = q.options.map((opt, idx) => ({ opt, isAns: idx === q.answer }));
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    q.options = indexed.map((x) => x.opt);
    q.answer = indexed.findIndex((x) => x.isAns);
  });
  return arr;
}

function formatClock(seconds) {
  const safe = Math.max(0, seconds);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function AiLiteracy() {
  const [setId, setSetId] = useState('all');
  const [questions, setQuestions] = useState(() => cloneQuestions(AI_ALL_QUESTIONS));
  const [mode, setMode] = useState('practice'); // 'practice' | 'exam'
  const [filterPillar, setFilterPillar] = useState('all');
  const [reviewFilter, setReviewFilter] = useState('all'); // 'all' | 'missed' | 'flagged'
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [navExpanded, setNavExpanded] = useState(true);
  const [timeLeft, setTimeLeft] = useState(AI_SETS[0].minutes * 60);
  const [timeUp, setTimeUp] = useState(false);
  const [bestScores, setBestScores] = useState(() => readStorage(BEST_KEY, {}));

  const answersRef = useRef(answers);
  answersRef.current = answers;
  const questionsRef = useRef(questions);
  questionsRef.current = questions;

  const activeSet = AI_SETS.find((s) => s.id === setId) || AI_SETS[0];

  const resetAttempt = useCallback((targetSetId = setId, nextQuestions = null, nextMode = mode) => {
    const meta = AI_SETS.find((s) => s.id === targetSetId) || AI_SETS[0];
    if (nextQuestions) setQuestions(nextQuestions);
    setAnswers({});
    setFlagged(new Set());
    setSubmitted(false);
    setShowResults(false);
    setReviewFilter('all');
    setCurrentIndex(0);
    setTimeLeft(meta.minutes * 60);
    setTimeUp(false);
    if (nextMode !== mode) setMode(nextMode);
  }, [setId, mode]);

  const handleSetChange = (newSetId) => {
    setSetId(newSetId);
    setFilterPillar('all');
    resetAttempt(newSetId, cloneQuestions(getBaseSet(newSetId)), mode);
  };

  const handleModeChange = (newMode) => {
    resetAttempt(setId, null, newMode);
  };

  const handleShuffle = () => {
    resetAttempt(setId, shuffleWithOptions(getBaseSet(setId)), mode);
  };

  const handleRestart = () => {
    resetAttempt(setId, null, mode);
  };

  const submitAssessment = useCallback(() => {
    const qs = questionsRef.current;
    const ans = answersRef.current;
    const correct = qs.filter((q) => ans[q.id] === q.answer).length;
    const pct = qs.length > 0 ? Math.round((correct / qs.length) * 100) : 0;

    setTimeUp(false);
    setSubmitted(true);
    setShowResults(true);

    setBestScores((prev) => {
      const existing = prev[setId];
      if (!existing || pct >= existing.pct) {
        const next = { ...prev, [setId]: { correct, total: qs.length, pct } };
        writeStorage(BEST_KEY, next);
        return next;
      }
      return prev;
    });
  }, [setId]);

  useEffect(() => {
    if (mode !== 'exam' || submitted) return undefined;
    const id = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          setTimeUp(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [mode, submitted, setId]);

  useEffect(() => {
    if (mode === 'exam' && !submitted && timeUp) {
      submitAssessment();
    }
  }, [mode, submitted, timeUp, submitAssessment]);

  const visibleQuestions = useMemo(() => {
    let list = questions;
    if (filterPillar !== 'all') {
      list = list.filter((q) => q.pillar === filterPillar);
    }
    if (submitted && reviewFilter === 'missed') {
      list = list.filter((q) => answers[q.id] !== q.answer);
    } else if (reviewFilter === 'flagged') {
      list = list.filter((q) => flagged.has(q.id));
    }
    return list;
  }, [questions, filterPillar, submitted, reviewFilter, answers, flagged]);

  const safeIndex = visibleQuestions.length > 0
    ? Math.min(currentIndex, visibleQuestions.length - 1)
    : 0;
  const activeQ = visibleQuestions[safeIndex];
  const chosen = activeQ ? answers[activeQ.id] : undefined;
  const reveal = Boolean(activeQ && ((mode === 'practice' && chosen !== undefined) || submitted));

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter((q) => answers[q.id] === q.answer).length;
  const allAnswered = answeredCount === questions.length && questions.length > 0;
  const hasDistractorNotes = Boolean(activeQ?.options?.some((o) => o.note));
  const bestForSet = bestScores[setId];

  const selectOption = useCallback((optIdx) => {
    if (!activeQ || submitted) return;
    if (mode === 'practice' && answers[activeQ.id] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [activeQ.id]: optIdx }));
  }, [activeQ, submitted, mode, answers]);

  const toggleFlag = useCallback(() => {
    if (!activeQ) return;
    setFlagged((prev) => {
      const next = new Set(prev);
      if (next.has(activeQ.id)) next.delete(activeQ.id);
      else next.add(activeQ.id);
      return next;
    });
  }, [activeQ]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (showResults || !activeQ) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const key = e.key.toLowerCase();
      const map = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
      if (key in map) {
        selectOption(map[key]);
      } else if (key === 'f') {
        toggleFlag();
      } else if (e.key === 'ArrowRight' && safeIndex < visibleQuestions.length - 1) {
        setCurrentIndex(safeIndex + 1);
      } else if (e.key === 'ArrowLeft' && safeIndex > 0) {
        setCurrentIndex(safeIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showResults, activeQ, selectOption, toggleFlag, safeIndex, visibleQuestions.length]);

  const totalPct = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;
  const missedCount = questions.length - correctCount;

  const resultHeadline =
    totalPct >= 85
      ? 'Top-Tier Mastery — Exam Ready'
      : totalPct >= 65
        ? 'Solid Foundation — Polish Subtle Traps'
        : 'Good Practice Run — Review Missed Concepts';

  const resultSubtext =
    totalPct >= 85
      ? 'Strong grasp across both scenario fundamentals and tricky plausible distractors.'
      : totalPct >= 65
        ? 'Review every missed explanation below and drill your lower-scoring syllabus pillars.'
        : 'Focus on the pillar breakdowns and distractor notes, then shuffle and retake.';

  return (
    <div className="ai-page">
      <div className="container ai-container">
        {/* Header Card */}
        <header className="surface-card ai-header">
          <div className="ai-header-top">
            <div>
              <span className="section-eyebrow">Assessment Practice · 4 Syllabus Pillars</span>
              <h1 className="ai-title">AI Literacy Mock Studio</h1>
              <p className="ai-subtitle">
                {AI_ALL_QUESTIONS.length} scenario-based MCQs across 4 pillars combining the Practice Bank ({AI_BANK_QUESTIONS.length}), Core Mock ({AI_CORE_QUESTIONS.length}), and Hard v2 ({AI_HARD_QUESTIONS.length}).
              </p>
            </div>
            <div className="ai-header-right">
              {bestForSet && (
                <div className="ai-best-pill" title="Best score recorded for this set">
                  Best: <strong>{bestForSet.pct}%</strong> ({bestForSet.correct}/{bestForSet.total})
                </div>
              )}
              {mode === 'exam' && (
                <div className={`ai-timer ${timeLeft < 60 && !submitted ? 'warning' : ''}`}>
                  {formatClock(timeLeft)}
                </div>
              )}
            </div>
          </div>

          {/* Question Set Switcher */}
          <div className="ai-controls-row">
            <div className="ai-control-group" role="tablist" aria-label="Question set">
              <span className="ai-control-label">Set:</span>
              {AI_SETS.map((s) => {
                const count = getBaseSet(s.id).length;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={setId === s.id}
                    className={`pill-tab ${setId === s.id ? 'active' : ''}`}
                    onClick={() => handleSetChange(s.id)}
                  >
                    {s.label} ({count})
                  </button>
                );
              })}
            </div>

            <div className="ai-control-group">
              <button type="button" className="btn btn-sm btn-soft" onClick={handleShuffle}>
                Shuffle Qs &amp; Options
              </button>
              <button type="button" className="btn btn-sm btn-outline" onClick={handleRestart}>
                Restart
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline"
                onClick={() => downloadAiLiteracySheet(questions, `${activeSet.label} (${questions.length} Qs)`)}
              >
                Export PDF Sheet
              </button>
            </div>
          </div>

          {/* Mode + Pillar Tabs */}
          <div className="ai-controls-row ai-controls-divider">
            <div className="ai-control-group">
              <span className="ai-control-label">Mode:</span>
              <button
                type="button"
                className={`pill-tab ${mode === 'practice' ? 'active' : ''}`}
                onClick={() => handleModeChange('practice')}
              >
                Practice (Instant Feedback)
              </button>
              <button
                type="button"
                className={`pill-tab ${mode === 'exam' ? 'active' : ''}`}
                onClick={() => handleModeChange('exam')}
              >
                Exam (Timed {activeSet.minutes} min)
              </button>
            </div>

            <div className="ai-pillar-scroll" role="tablist" aria-label="Syllabus pillar filter">
              {AI_PILLARS.map((p) => {
                const count =
                  p.id === 'all'
                    ? questions.length
                    : questions.filter((q) => q.pillar === p.id).length;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={filterPillar === p.id}
                    className={`pill-tab ${filterPillar === p.id ? 'active' : ''}`}
                    onClick={() => {
                      setFilterPillar(p.id);
                      setReviewFilter('all');
                      setCurrentIndex(0);
                      setShowResults(false);
                    }}
                  >
                    {p.id === 'all' ? `${p.label} (${count})` : p.label}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Progress & Navigator */}
        <section className="surface-card ai-progress-card" aria-label="Question navigator">
          <div className="ai-progress-meta">
            <span>
              Answered <strong>{answeredCount}</strong> of <strong>{questions.length}</strong>
              {reviewFilter !== 'all'
                ? ` · Reviewing ${reviewFilter} (${visibleQuestions.length})`
                : filterPillar !== 'all'
                  ? ` · Filtered (${visibleQuestions.length})`
                  : ''}
            </span>
            <div className="ai-progress-right">
              {flagged.size > 0 && <span className="ai-flagged-stat">⚑ {flagged.size} flagged</span>}
              <span className="ai-score-stat">
                {mode === 'practice' || submitted
                  ? `Score: ${correctCount} / ${submitted ? questions.length : answeredCount}`
                  : 'Exam in progress'}
              </span>
              <button
                type="button"
                className="ai-nav-toggle"
                onClick={() => setNavExpanded((prev) => !prev)}
              >
                {navExpanded ? 'Hide Grid' : 'Show Grid'}
              </button>
            </div>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${questions.length ? (answeredCount / questions.length) * 100 : 0}%` }}
            />
          </div>

          {navExpanded && (
            <div className="ai-qnav ai-qnav-scroll">
              {visibleQuestions.map((q, idx) => {
                const qChosen = answers[q.id];
                const isFlagged = flagged.has(q.id);
                const isCurrent = idx === safeIndex && !showResults;
                const isRevealed = (mode === 'practice' && qChosen !== undefined) || submitted;
                let stateCls = '';
                if (isRevealed) stateCls = qChosen === q.answer ? 'correct' : 'wrong';
                else if (qChosen !== undefined) stateCls = 'answered';

                return (
                  <button
                    key={q.id}
                    type="button"
                    className={`ai-qnav-btn ${stateCls} ${isCurrent ? 'current' : ''} ${isFlagged ? 'flagged' : ''}`}
                    onClick={() => {
                      setCurrentIndex(idx);
                      setShowResults(false);
                    }}
                    title={isFlagged ? `Question ${idx + 1} (Flagged)` : `Jump to question ${idx + 1}`}
                  >
                    {idx + 1}
                    {isFlagged ? '⚑' : ''}
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Results View */}
        {showResults ? (
          <section className="surface-card ai-results">
            <div className="ai-results-head">
              <div>
                <span className="section-eyebrow">{activeSet.label} Summary</span>
                <h2 className="ai-results-title">{resultHeadline}</h2>
                <p className="ai-results-sub">{resultSubtext}</p>
              </div>
              <div className={`ai-score-box ${totalPct >= 65 ? 'pass' : 'retry'}`}>
                <div className="ai-score-num">{correctCount} / {questions.length}</div>
                <div className="ai-score-pct">{totalPct}%</div>
              </div>
            </div>

            <div className="ai-breakdown">
              <h3>Performance by Syllabus Pillar</h3>
              <div className="ai-breakdown-grid">
                {[1, 2, 3, 4].map((pid) => {
                  const pillarMeta = AI_PILLARS.find((p) => p.id === pid);
                  const qs = questions.filter((q) => q.pillar === pid);
                  const ok = qs.filter((q) => answers[q.id] === q.answer).length;
                  const pct = qs.length > 0 ? Math.round((ok / qs.length) * 100) : 0;
                  const tone = pct >= 80 ? 'good' : pct >= 60 ? 'mid' : 'low';

                  return (
                    <div className="ai-pillar-card" key={pid}>
                      <div className="ai-pillar-card-top">
                        <span>{pillarMeta.label}</span>
                        <strong className={`tone-${tone}`}>
                          {ok}/{qs.length} ({pct}%)
                        </strong>
                      </div>
                      <div className="progress-track">
                        <div className={`progress-fill fill-${tone}`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="ai-results-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setFilterPillar('all');
                  setReviewFilter('all');
                  setCurrentIndex(0);
                  setShowResults(false);
                }}
              >
                Review All Explanations
              </button>
              <button
                type="button"
                className="btn btn-outline"
                disabled={missedCount === 0}
                onClick={() => {
                  setFilterPillar('all');
                  setReviewFilter('missed');
                  setCurrentIndex(0);
                  setShowResults(false);
                }}
              >
                {missedCount === 0 ? 'No Missed Questions' : `Review Missed (${missedCount})`}
              </button>
              <button
                type="button"
                className="btn btn-outline"
                disabled={flagged.size === 0}
                onClick={() => {
                  setFilterPillar('all');
                  setReviewFilter('flagged');
                  setCurrentIndex(0);
                  setShowResults(false);
                }}
              >
                {flagged.size === 0 ? 'No Flagged Questions' : `Review Flagged (${flagged.size})`}
              </button>
              <button type="button" className="btn btn-ghost" onClick={handleRestart}>
                Retake Test
              </button>
            </div>
          </section>
        ) : (
          /* Active Question View */
          <main className="surface-card ai-question-card">
            {!activeQ ? (
              <div className="ai-empty">
                <h2>No questions in this view</h2>
                <p>
                  {reviewFilter === 'missed'
                    ? 'Zero missed questions — outstanding work!'
                    : 'No flagged questions match your current filter.'}
                </p>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setFilterPillar('all');
                    setReviewFilter('all');
                    setCurrentIndex(0);
                  }}
                >
                  Show All Questions
                </button>
              </div>
            ) : (
              <>
                <div className="ai-q-meta-row">
                  <div className="ai-q-badges">
                    <span className="badge badge-tag">{activeQ.pillarName}</span>
                    <span
                      className={`badge ${
                        activeQ.difficulty === 'Hard'
                          ? 'badge-hard'
                          : activeQ.difficulty === 'Core'
                            ? 'badge-easy'
                            : 'badge-neutral'
                      }`}
                    >
                      {activeQ.difficulty}
                    </span>
                    <span className="badge badge-neutral">{activeQ.type}</span>
                  </div>
                  <div className="ai-q-right">
                    <button
                      type="button"
                      className={`ai-flag-btn ${flagged.has(activeQ.id) ? 'flagged' : ''}`}
                      onClick={toggleFlag}
                    >
                      {flagged.has(activeQ.id) ? '⚑ Flagged' : '⚐ Flag'}
                    </button>
                    <span className="ai-q-counter">
                      Q{safeIndex + 1} / {visibleQuestions.length}
                    </span>
                  </div>
                </div>

                <h2 className="ai-q-text">{renderFormattedText(activeQ.question)}</h2>

                {activeQ.statements?.length > 0 && (
                  <div className="ai-statements">
                    {activeQ.statements.map((st, idx) => (
                      <p key={idx}>{st}</p>
                    ))}
                  </div>
                )}

                <div className="ai-options">
                  {activeQ.options.map((opt, idx) => {
                    const isSelected = chosen === idx;
                    const isCorrect = idx === activeQ.answer;
                    let cls = 'option-btn ai-option';
                    if (reveal) {
                      if (isCorrect) cls += ' correct';
                      else if (isSelected) cls += ' wrong';
                      else cls += ' muted';
                    } else if (isSelected) {
                      cls += ' selected';
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        className={cls}
                        onClick={() => selectOption(idx)}
                      >
                        <span className="option-letter">{LETTERS[idx]}</span>
                        <span className="ai-option-text">{opt.text}</span>
                        {reveal && isCorrect && <span className="ai-mark ok">✓</span>}
                        {reveal && isSelected && !isCorrect && <span className="ai-mark bad">✗</span>}
                      </button>
                    );
                  })}
                </div>

                {reveal && (
                  <div className={`ai-feedback ${chosen === activeQ.answer ? 'ok' : 'bad'}`}>
                    <div className="ai-feedback-title">
                      {chosen === undefined
                        ? `Unanswered — Correct answer: ${LETTERS[activeQ.answer]}`
                        : chosen === activeQ.answer
                          ? '✓ Correct!'
                          : `✗ Incorrect — Correct answer: ${LETTERS[activeQ.answer]}`}
                    </div>
                    <p className="ai-feedback-body">
                      {activeQ.explanation ? (
                        activeQ.explanation
                      ) : (
                        <>
                          Correct option: <strong>{LETTERS[activeQ.answer]}.</strong>{' '}
                          {activeQ.options[activeQ.answer].text}
                        </>
                      )}
                    </p>

                    {hasDistractorNotes && (
                      <div className="ai-distractors">
                        <div className="ai-distractors-label">Why each option succeeds or fails</div>
                        <ul>
                          {activeQ.options.map((opt, i) => (
                            <li key={i} className={i === activeQ.answer ? 'is-answer' : ''}>
                              <span className="ai-d-letter">{LETTERS[i]}:</span>
                              <span>{opt.note}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                <div className="ai-q-footer">
                  <button
                    type="button"
                    className="btn btn-outline"
                    disabled={safeIndex === 0}
                    onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  >
                    ← Previous
                  </button>

                  <div className="ai-q-footer-right">
                    {((mode === 'exam' && !submitted) || (mode === 'practice' && !submitted && allAnswered && filterPillar === 'all')) && (
                      <button type="button" className="btn btn-primary" onClick={submitAssessment}>
                        {mode === 'exam' ? 'Submit Exam' : 'View Score Summary'}
                      </button>
                    )}
                    {safeIndex < visibleQuestions.length - 1 && (
                      <button
                        type="button"
                        className={mode === 'exam' ? 'btn btn-outline' : 'btn btn-primary'}
                        onClick={() => setCurrentIndex((i) => i + 1)}
                      >
                        Next →
                      </button>
                    )}
                  </div>
                </div>
              </>
            )}
          </main>
        )}

        <p className="ai-shortcuts">
          Shortcuts: <kbd>1</kbd>–<kbd>4</kbd> or <kbd>A</kbd>–<kbd>D</kbd> answer · <kbd>F</kbd> flag · <kbd>←</kbd>/<kbd>→</kbd> navigate
        </p>
      </div>
    </div>
  );
}
