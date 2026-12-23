import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { APTITUDE_MOCK_QUESTIONS } from '../data/aptitudeMockQuestions';
import { readStorage, writeStorage } from '../utils/storage';
import { downloadAptitudeMcqSheet } from '../utils/exportSheets';
import '../pages/AiLiteracy.css';
import '../pages/TechnicalAssessment.css';

const LETTERS = ['A', 'B', 'C', 'D'];
const BEST_KEY = 'placegrid_apt_mcq_best_scores';

const TIER_TABS = [
  { id: 'all', label: 'All Sets' },
  { id: 'Hard', label: 'Hard Bank' },
  { id: 'Core', label: 'Core Set' },
];

const CAT_TABS = [
  { id: 'all', label: 'All Topics' },
  { id: 'Numerical Ability', label: 'Numerical' },
  { id: 'Reasoning Ability', label: 'Reasoning' },
  { id: 'Verbal Ability', label: 'Verbal' },
];

function cloneQuestions(list) {
  return list.map((q) => ({ ...q, options: [...q.options] }));
}

function getPool(tierFilter, catFilter) {
  return APTITUDE_MOCK_QUESTIONS.filter((q) => {
    if (tierFilter !== 'all' && q.tier !== tierFilter) return false;
    if (catFilter !== 'all' && q.category !== catFilter) return false;
    return true;
  });
}

function getExamMinutes(count) {
  if (count >= 120) return 120;
  return Math.max(10, Math.round(count * 1.1));
}

function shuffleWithOptions(list) {
  const arr = cloneQuestions(list);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  arr.forEach((q) => {
    const indexed = q.options.map((text, idx) => ({ text, isAns: idx === q.answer }));
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    q.options = indexed.map((x) => x.text);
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

function renderFormattedText(text) {
  const parts = String(text).split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="tech-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return <span key={idx}>{part}</span>;
  });
}

export default function AptitudeMcqBank() {
  const [tierFilter, setTierFilter] = useState('all');
  const [catFilter, setCatFilter] = useState('all');
  const [questions, setQuestions] = useState(() => cloneQuestions(APTITUDE_MOCK_QUESTIONS));
  const [mode, setMode] = useState('practice'); // 'practice' | 'exam'
  const [reviewFilter, setReviewFilter] = useState('all'); // 'all' | 'missed' | 'flagged'
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [navExpanded, setNavExpanded] = useState(true);
  const [timeLeft, setTimeLeft] = useState(getExamMinutes(APTITUDE_MOCK_QUESTIONS.length) * 60);
  const [timeUp, setTimeUp] = useState(false);
  const [bestScores, setBestScores] = useState(() => readStorage(BEST_KEY, {}));

  const answersRef = useRef(answers);
  answersRef.current = answers;
  const questionsRef = useRef(questions);
  questionsRef.current = questions;

  const filterKey = `${tierFilter}:${catFilter}`;
  const examMinutes = getExamMinutes(questions.length);

  const selectionLabel = useMemo(() => {
    const tierName = TIER_TABS.find((t) => t.id === tierFilter)?.label || 'All Sets';
    const catName = CAT_TABS.find((c) => c.id === catFilter)?.label || 'All Topics';
    return `${tierName} · ${catName}`;
  }, [tierFilter, catFilter]);

  const resetAttempt = useCallback((nextPool, nextMode = mode) => {
    const pool = nextPool ?? questionsRef.current;
    if (nextPool) setQuestions(nextPool);
    setAnswers({});
    setFlagged(new Set());
    setSubmitted(false);
    setShowResults(false);
    setReviewFilter('all');
    setCurrentIndex(0);
    setTimeLeft(getExamMinutes(pool.length) * 60);
    setTimeUp(false);
    if (nextMode !== mode) setMode(nextMode);
  }, [mode]);

  const handleTierChange = (nextTier) => {
    setTierFilter(nextTier);
    resetAttempt(cloneQuestions(getPool(nextTier, catFilter)), mode);
  };

  const handleCatChange = (nextCat) => {
    setCatFilter(nextCat);
    resetAttempt(cloneQuestions(getPool(tierFilter, nextCat)), mode);
  };

  const handleModeChange = (nextMode) => {
    resetAttempt(null, nextMode);
  };

  const handleShuffle = () => {
    resetAttempt(shuffleWithOptions(getPool(tierFilter, catFilter)), mode);
  };

  const handleRestart = () => {
    resetAttempt(null, mode);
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
      const existing = prev[filterKey];
      if (!existing || pct >= existing.pct) {
        const next = { ...prev, [filterKey]: { correct, total: qs.length, pct } };
        writeStorage(BEST_KEY, next);
        return next;
      }
      return prev;
    });
  }, [filterKey]);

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
  }, [mode, submitted, filterKey]);

  useEffect(() => {
    if (mode === 'exam' && !submitted && timeUp) {
      submitAssessment();
    }
  }, [mode, submitted, timeUp, submitAssessment]);

  const visibleQuestions = useMemo(() => {
    if (submitted && reviewFilter === 'missed') {
      return questions.filter((q) => answers[q.id] !== q.answer);
    }
    if (reviewFilter === 'flagged') {
      return questions.filter((q) => flagged.has(q.id));
    }
    return questions;
  }, [questions, submitted, reviewFilter, answers, flagged]);

  const safeIndex = visibleQuestions.length > 0
    ? Math.min(currentIndex, visibleQuestions.length - 1)
    : 0;
  const activeQ = visibleQuestions[safeIndex];
  const chosen = activeQ ? answers[activeQ.id] : undefined;
  const reveal = Boolean(activeQ && ((mode === 'practice' && chosen !== undefined) || submitted));

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter((q) => answers[q.id] === q.answer).length;
  const allAnswered = answeredCount === questions.length && questions.length > 0;
  const bestForSelection = bestScores[filterKey];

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
      if (e.ctrlKey || e.metaKey || e.altKey) return;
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
  const breakdownCats = catFilter === 'all'
    ? ['Numerical Ability', 'Reasoning Ability', 'Verbal Ability']
    : [catFilter];

  const resultHeadline =
    totalPct >= 85
      ? 'Strong Aptitude Mastery'
      : totalPct >= 65
        ? 'Solid Progress — Review Tough Spots'
        : 'Good Practice Run — Revisit Solutions';

  return (
    <div className="ai-page apt-mcq-wrap">
      <div className="container ai-container">
        <header className="surface-card ai-header">
          <div className="ai-header-top">
            <div>
              <span className="section-eyebrow">Practice Bank · Core (55) + Hard (100)</span>
              <h2 className="ai-title">Aptitude Practice MCQs</h2>
              <p className="ai-subtitle">
                155 explained MCQs across Numerical Ability, Reasoning Ability, and Verbal Ability — including 100 multi-step exam-tough problems.
              </p>
            </div>
            <div className="ai-header-right">
              {bestForSelection && (
                <div className="ai-best-pill" title="Best score recorded for this selection">
                  Best: <strong>{bestForSelection.pct}%</strong> ({bestForSelection.correct}/{bestForSelection.total})
                </div>
              )}
              {mode === 'exam' && (
                <div className={`ai-timer ${timeLeft < 60 && !submitted ? 'warning' : ''}`}>
                  {formatClock(timeLeft)}
                </div>
              )}
            </div>
          </div>

          <div className="ai-controls-row">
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
                Exam (Timed {examMinutes} min)
              </button>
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
                onClick={() => downloadAptitudeMcqSheet(questions, `${selectionLabel} (${questions.length} Qs)`)}
              >
                Export PDF Sheet
              </button>
            </div>
          </div>

          <div className="ai-controls-row ai-controls-divider">
            <div className="ai-control-group">
              <span className="ai-control-label">Set:</span>
              {TIER_TABS.map((t) => {
                const count = getPool(t.id, catFilter).length;
                return (
                  <button
                    key={t.id}
                    type="button"
                    className={`pill-tab ${tierFilter === t.id ? 'active' : ''}`}
                    onClick={() => handleTierChange(t.id)}
                  >
                    {t.label} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ai-controls-row ai-controls-divider">
            <div className="ai-pillar-scroll" role="tablist" aria-label="Aptitude MCQ categories">
              {CAT_TABS.map((c) => {
                const count = getPool(tierFilter, c.id).length;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={catFilter === c.id}
                    className={`pill-tab ${catFilter === c.id ? 'active' : ''}`}
                    onClick={() => handleCatChange(c.id)}
                  >
                    {c.label} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        <section className="surface-card ai-progress-card" aria-label="Question navigator">
          <div className="ai-progress-meta">
            <span>
              Answered <strong>{answeredCount}</strong> of <strong>{questions.length}</strong>
              {reviewFilter !== 'all' ? ` · Reviewing ${reviewFilter} (${visibleQuestions.length})` : ''}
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
                className="tech-nav-toggle"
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
            <div className="ai-qnav tech-qnav-scroll">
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
                    title={isFlagged ? `${q.id} (Flagged)` : `Jump to question ${idx + 1}`}
                  >
                    {idx + 1}
                    {isFlagged ? '⚑' : ''}
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {showResults ? (
          <section className="surface-card ai-results">
            <div className="ai-results-head">
              <div>
                <span className="section-eyebrow">{selectionLabel} Summary</span>
                <h2 className="ai-results-title">{resultHeadline}</h2>
                <p className="ai-results-sub">
                  Review missed or flagged problems below to master multi-step shortcuts.
                </p>
              </div>
              <div className={`ai-score-box ${totalPct >= 65 ? 'pass' : 'retry'}`}>
                <div className="ai-score-num">{correctCount} / {questions.length}</div>
                <div className="ai-score-pct">{totalPct}%</div>
              </div>
            </div>

            <div className="ai-breakdown">
              <h3>Performance by Category</h3>
              <div className="ai-breakdown-grid">
                {breakdownCats.map((catName) => {
                  const qs = questions.filter((q) => q.category === catName);
                  if (qs.length === 0) return null;
                  const ok = qs.filter((q) => answers[q.id] === q.answer).length;
                  const pct = Math.round((ok / qs.length) * 100);
                  const tone = pct >= 80 ? 'good' : pct >= 60 ? 'mid' : 'low';

                  return (
                    <div className="ai-pillar-card" key={catName}>
                      <div className="ai-pillar-card-top">
                        <span>{catName}</span>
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
                  setReviewFilter('all');
                  setCurrentIndex(0);
                  setShowResults(false);
                }}
              >
                Review All Questions
              </button>
              <button
                type="button"
                className="btn btn-outline"
                disabled={missedCount === 0}
                onClick={() => {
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
                    <span className="badge badge-tag">{activeQ.category}</span>
                    <span className={`badge ${activeQ.tier === 'Hard' ? 'badge-hard' : 'badge-easy'}`}>
                      {activeQ.tier}
                    </span>
                    <span className="badge badge-neutral">Q{safeIndex + 1}</span>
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
                      {safeIndex + 1} / {visibleQuestions.length}
                    </span>
                  </div>
                </div>

                <h3 className="ai-q-text" style={{ whiteSpace: 'pre-line' }}>
                  {renderFormattedText(activeQ.q)}
                </h3>

                <div className="ai-options">
                  {activeQ.options.map((optText, idx) => {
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
                        <span className="ai-option-text">{renderFormattedText(optText)}</span>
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
                      {activeQ.explanation
                        ? renderFormattedText(activeQ.explanation)
                        : <>Correct option: <strong>{LETTERS[activeQ.answer]}.</strong> {activeQ.options[activeQ.answer]}</>}
                    </p>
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
                    {((mode === 'exam' && !submitted) || (mode === 'practice' && !submitted && allAnswered)) && (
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
