import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { buildMockExam, EXAM_META, EXAM_PRESETS } from '../data/examData';
import { evaluateExpression } from '../utils/safeCalc';
import { readStorage, writeStorage, removeStorage } from '../utils/storage';
import './Exam.css';

const LETTERS = ['A', 'B', 'C', 'D'];
const HISTORY_KEY = 'placegrid_exam_history';
const SESSION_KEY = 'placegrid_exam_active_session';

const SHORT_SECTION_NAMES = {
  aptitude: 'Apt',
  technical: 'Tech',
  'ai-literacy': 'AI',
};

const REVIEW_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'wrong', label: 'Wrong' },
  { id: 'unanswered', label: 'Unanswered' },
  { id: 'flagged', label: 'Flagged' },
];

function renderFormattedText(text) {
  const parts = String(text).split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="exam-inline-code">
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

function isAnswerCorrect(q, userAns) {
  if (userAns === undefined || userAns === null || userAns === '') return false;
  return userAns === q.answer;
}

function isValidSession(session) {
  if (!session || typeof session !== 'object') return false;
  if (!Array.isArray(session.sections) || session.sections.length === 0) return false;
  if (!Number.isInteger(session.sectionIdx) || session.sectionIdx < 0 || session.sectionIdx >= session.sections.length) {
    return false;
  }
  const activeSec = session.sections[session.sectionIdx];
  if (!activeSec || !Array.isArray(activeSec.questions) || activeSec.questions.length === 0) return false;
  if (!Number.isInteger(session.qIdx) || session.qIdx < 0 || session.qIdx >= activeSec.questions.length) {
    return false;
  }
  if (typeof session.timeLeft !== 'number' || !Number.isFinite(session.timeLeft) || session.timeLeft <= 0) {
    return false;
  }
  return true;
}

function getWeakestSection(historyItems) {
  const totals = new Map();
  historyItems.forEach((item) => {
    if (!Array.isArray(item.sections)) return;
    item.sections.forEach((sec) => {
      if (!sec || typeof sec.correct !== 'number' || typeof sec.total !== 'number' || sec.total <= 0) return;
      const key = sec.id || sec.name;
      const prev = totals.get(key) || { name: sec.name, correct: 0, total: 0 };
      prev.correct += sec.correct;
      prev.total += sec.total;
      totals.set(key, prev);
    });
  });

  let weakest = null;
  totals.forEach((entry) => {
    const pct = Math.round((entry.correct / entry.total) * 100);
    if (!weakest || pct < weakest.pct) {
      weakest = { name: entry.name, pct };
    }
  });
  return weakest;
}

function formatTime(s) {
  const safe = Math.max(0, Math.floor(s));
  const m = Math.floor(safe / 60);
  const sec = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

export default function Exam() {
  const [presetId, setPresetId] = useState('full');
  const [savedSession, setSavedSession] = useState(() => {
    const candidate = readStorage(SESSION_KEY, null);
    return isValidSession(candidate) ? candidate : null;
  });
  const [sections, setSections] = useState(() => buildMockExam('full'));
  const [activePresetLabel, setActivePresetLabel] = useState('Full Mock');
  const [phase, setPhase] = useState('landing'); // landing | active | results
  const [sectionIdx, setSectionIdx] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [reviewed, setReviewed] = useState(new Set());
  const [visited, setVisited] = useState(new Set());
  const [timeLeft, setTimeLeft] = useState(0);
  const [timeUp, setTimeUp] = useState(false);
  const [showCalc, setShowCalc] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [reviewFilter, setReviewFilter] = useState('all');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [calcDisplay, setCalcDisplay] = useState('0');
  const [scores, setScores] = useState(null);
  const [history, setHistory] = useState(() => readStorage(HISTORY_KEY, []));

  const answersRef = useRef(answers);
  answersRef.current = answers;
  const sectionsRef = useRef(sections);
  sectionsRef.current = sections;
  const historyRef = useRef(history);
  historyRef.current = history;
  const presetLabelRef = useRef(activePresetLabel);
  presetLabelRef.current = activePresetLabel;

  const selectedPreset = EXAM_PRESETS.find((p) => p.id === presetId) ?? EXAM_PRESETS[2];
  const section = sections[sectionIdx];
  const question = section?.questions[qIdx];
  const ansKey = section && question ? `${section.id}-${question.id}` : '';

  const weakestSection = useMemo(() => getWeakestSection(history), [history]);

  // Mark active question as visited
  useEffect(() => {
    if (phase === 'active' && ansKey) {
      setVisited((prev) => {
        if (prev.has(ansKey)) return prev;
        const next = new Set(prev);
        next.add(ansKey);
        return next;
      });
    }
  }, [phase, ansKey]);

  // Persist active exam session to localStorage so refreshes never lose progress
  useEffect(() => {
    if (phase !== 'active' || timeLeft <= 0) return;
    writeStorage(SESSION_KEY, {
      presetId,
      presetLabel: activePresetLabel,
      sections,
      sectionIdx,
      qIdx,
      answers,
      reviewed: Array.from(reviewed),
      visited: Array.from(visited),
      timeLeft,
      savedAt: Date.now(),
    });
  }, [phase, presetId, activePresetLabel, sections, sectionIdx, qIdx, answers, reviewed, visited, timeLeft]);

  // Warn before closing or refreshing during an active exam
  useEffect(() => {
    if (phase !== 'active') return undefined;
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [phase]);

  const submitSection = useCallback(() => {
    const activeSections = sectionsRef.current;
    setShowConfirm(false);
    setPaletteOpen(false);
    setTimeUp(false);

    if (sectionIdx < activeSections.length - 1) {
      const next = sectionIdx + 1;
      setSectionIdx(next);
      setQIdx(0);
      setTimeLeft(activeSections[next].time);
    } else {
      const finalAnswers = answersRef.current;
      const sc = activeSections.map((sec) => {
        let correct = 0;
        sec.questions.forEach((q) => {
          if (isAnswerCorrect(q, finalAnswers[`${sec.id}-${q.id}`])) correct++;
        });
        return {
          id: sec.id,
          name: sec.name,
          correct,
          total: sec.questions.length,
        };
      });
      const totalCorrect = sc.reduce((sum, s) => sum + s.correct, 0);
      const totalQ = sc.reduce((sum, s) => sum + s.total, 0);
      const pct = totalQ > 0 ? Math.round((totalCorrect / totalQ) * 100) : 0;

      const attempt = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        presetLabel: presetLabelRef.current,
        correct: totalCorrect,
        total: totalQ,
        pct,
        sections: sc,
      };
      const updatedHistory = [attempt, ...historyRef.current].slice(0, 5);
      setHistory(updatedHistory);
      writeStorage(HISTORY_KEY, updatedHistory);

      removeStorage(SESSION_KEY);
      setSavedSession(null);

      setScores(sc);
      setShowReview(false);
      setReviewFilter('all');
      setPhase('results');
    }
  }, [sectionIdx]);

  // Countdown tick (pure state update, no side effects inside updater)
  useEffect(() => {
    if (phase !== 'active') return undefined;
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(id);
          setTimeUp(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [phase, sectionIdx]);

  // Trigger section auto-submit safely outside the interval updater
  useEffect(() => {
    if (phase === 'active' && timeUp) {
      submitSection();
    }
  }, [phase, timeUp, submitSection]);

  const setAnswer = useCallback(
    (val) => {
      if (!ansKey) return;
      setAnswers((prev) => ({ ...prev, [ansKey]: val }));
    },
    [ansKey],
  );

  const clearAnswer = useCallback(() => {
    if (!ansKey) return;
    setAnswers((prev) => {
      if (!(ansKey in prev)) return prev;
      const next = { ...prev };
      delete next[ansKey];
      return next;
    });
  }, [ansKey]);

  const toggleReview = useCallback(() => {
    if (!ansKey) return;
    setReviewed((prev) => {
      const next = new Set(prev);
      if (next.has(ansKey)) next.delete(ansKey);
      else next.add(ansKey);
      return next;
    });
  }, [ansKey]);

  // Keyboard shortcuts during active exam
  useEffect(() => {
    if (phase !== 'active') return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (showConfirm) setShowConfirm(false);
        else if (showCalc) setShowCalc(false);
        else if (paletteOpen) setPaletteOpen(false);
        return;
      }

      if (showConfirm) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) {
        return;
      }

      const key = e.key.toLowerCase();
      const optIdx = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 }[key];
      if (optIdx !== undefined && question?.options && optIdx < question.options.length) {
        e.preventDefault();
        setAnswer(optIdx);
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setQIdx((i) => Math.max(0, i - 1));
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const maxIdx = (section?.questions.length ?? 1) - 1;
        setQIdx((i) => Math.min(maxIdx, i + 1));
        return;
      }

      if (key === 'f') {
        e.preventDefault();
        toggleReview();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [phase, showConfirm, showCalc, paletteOpen, question, section, setAnswer, toggleReview]);

  const startExam = (targetPresetId = presetId) => {
    const preset = EXAM_PRESETS.find((p) => p.id === targetPresetId) ?? EXAM_PRESETS[2];
    const freshSections = buildMockExam(preset.id);
    removeStorage(SESSION_KEY);
    setSavedSession(null);
    setPresetId(preset.id);
    setActivePresetLabel(preset.label);
    setSections(freshSections);
    setPhase('active');
    setSectionIdx(0);
    setQIdx(0);
    setTimeLeft(freshSections[0].time);
    setTimeUp(false);
    setAnswers({});
    setReviewed(new Set());
    setVisited(new Set());
    setScores(null);
    setShowReview(false);
    setReviewFilter('all');
    setShowCalc(false);
    setPaletteOpen(false);
    setCalcDisplay('0');
  };

  const resumeExam = () => {
    if (!savedSession || !isValidSession(savedSession)) {
      removeStorage(SESSION_KEY);
      setSavedSession(null);
      return;
    }
    setPresetId(savedSession.presetId || 'full');
    setActivePresetLabel(savedSession.presetLabel || 'Full Mock');
    setSections(savedSession.sections);
    setSectionIdx(savedSession.sectionIdx);
    setQIdx(savedSession.qIdx);
    setAnswers(savedSession.answers && typeof savedSession.answers === 'object' ? savedSession.answers : {});
    setReviewed(new Set(Array.isArray(savedSession.reviewed) ? savedSession.reviewed : []));
    setVisited(new Set(Array.isArray(savedSession.visited) ? savedSession.visited : []));
    setTimeLeft(Math.max(1, Math.floor(savedSession.timeLeft)));
    setTimeUp(false);
    setScores(null);
    setShowReview(false);
    setReviewFilter('all');
    setShowCalc(false);
    setPaletteOpen(false);
    setSavedSession(null);
    setPhase('active');
  };

  const discardSavedSession = () => {
    removeStorage(SESSION_KEY);
    setSavedSession(null);
  };

  const clearHistory = () => {
    setHistory([]);
    writeStorage(HISTORY_KEY, []);
  };

  const answeredCount = section
    ? section.questions.filter((q) => answers[`${section.id}-${q.id}`] !== undefined).length
    : 0;

  const getPaletteClass = (q) => {
    const key = `${section.id}-${q.id}`;
    const hasAnswer = answers[key] !== undefined;
    if (key === ansKey) return 'palette-btn current';
    if (reviewed.has(key)) return 'palette-btn review';
    if (hasAnswer) return 'palette-btn answered';
    if (visited.has(key)) return 'palette-btn viewed';
    return 'palette-btn';
  };

  const calcPress = (val) => {
    if (val === 'C') {
      setCalcDisplay('0');
      return;
    }
    if (val === '⌫') {
      setCalcDisplay((d) => (d === 'Error' || d.length <= 1 ? '0' : d.slice(0, -1)));
      return;
    }
    if (val === '=') {
      try {
        setCalcDisplay(evaluateExpression(calcDisplay));
      } catch {
        setCalcDisplay('Error');
      }
      return;
    }
    setCalcDisplay((d) => (d === '0' || d === 'Error' ? val : d + val));
  };

  // Landing screen
  if (phase === 'landing') {
    const savedAnsweredCount = savedSession?.answers ? Object.keys(savedSession.answers).length : 0;

    return (
      <div className="exam-landing">
        <div className="exam-landing-card">
          <h1>Mock Exam</h1>
          <p className="exam-sub">
            {selectedPreset.totalQuestions} randomly shuffled questions · {selectedPreset.totalMinutes} minutes total. A fresh set is generated every time you start or retake.
          </p>

          {savedSession && (
            <div className="exam-resume-banner" role="region" aria-label="In-progress exam">
              <div className="exam-resume-info">
                <span className="exam-resume-title">
                  Unfinished {savedSession.presetLabel || 'Mock Exam'} saved
                </span>
                <span className="exam-resume-meta">
                  Section {savedSession.sectionIdx + 1}/{savedSession.sections.length} ·{' '}
                  {formatTime(savedSession.timeLeft)} left · {savedAnsweredCount} answered
                </span>
              </div>
              <div className="exam-resume-actions">
                <button type="button" className="btn btn-sm btn-primary" onClick={resumeExam}>
                  Resume
                </button>
                <button type="button" className="btn btn-sm btn-ghost" onClick={discardSavedSession}>
                  Discard
                </button>
              </div>
            </div>
          )}

          <div className="exam-preset-group" role="radiogroup" aria-label="Select mock exam length">
            {EXAM_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                role="radio"
                aria-checked={presetId === preset.id}
                className={`exam-preset-card ${presetId === preset.id ? 'active' : ''}`}
                onClick={() => setPresetId(preset.id)}
              >
                <span className="exam-preset-label">{preset.label}</span>
                <span className="exam-preset-sub">{preset.subtitle}</span>
              </button>
            ))}
          </div>

          <div className="exam-rules">
            <ul>
              {EXAM_META.sections.map((s) => (
                <li key={s.id}>
                  <strong>{s.name}:</strong> {selectedPreset.countPerSection} shuffled MCQs ({selectedPreset.minutesPerSection} mins)
                </li>
              ))}
            </ul>
          </div>
          <p className="exam-note">
            Questions and A/B/C/D options reshuffle on every attempt. Active progress auto-saves locally, and sections lock once submitted.
          </p>
          <button type="button" className="exam-start-btn" onClick={() => startExam(presetId)}>
            Start {selectedPreset.label} →
          </button>

          {history.length > 0 && (
            <div className="exam-history">
              <div className="exam-history-head">
                <span>Recent Attempts</span>
                <button type="button" className="btn btn-ghost" onClick={clearHistory}>
                  Clear
                </button>
              </div>
              {history.map((item) => (
                <div className="exam-history-row" key={item.id}>
                  <div className="exam-history-main">
                    <div className="exam-history-left">
                      {item.presetLabel && (
                        <span className="badge badge-tag exam-history-preset">{item.presetLabel}</span>
                      )}
                      <span className="exam-history-date">{item.date}</span>
                    </div>
                    <span className={`exam-history-score ${item.pct >= 60 ? 'pass' : ''}`}>
                      {item.correct}/{item.total} ({item.pct}%)
                    </span>
                  </div>
                  {Array.isArray(item.sections) && item.sections.length > 0 && (
                    <div className="exam-history-sections">
                      {item.sections.map((sec) => (
                        <span className="exam-history-chip" key={sec.id || sec.name}>
                          {SHORT_SECTION_NAMES[sec.id] || sec.name.split(' ')[0]} {sec.correct}/{sec.total}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {weakestSection && (
                <div className="exam-weakest-note">
                  Focus area across recent attempts: <strong>{weakestSection.name}</strong> ({weakestSection.pct}% avg)
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Results screen
  if (phase === 'results' && scores) {
    const totalCorrect = scores.reduce((a, s) => a + s.correct, 0);
    const totalQ = scores.reduce((a, s) => a + s.total, 0);
    const pct = totalQ > 0 ? Math.round((totalCorrect / totalQ) * 100) : 0;
    const passed = pct >= 60;

    const reviewCounts = { all: 0, wrong: 0, unanswered: 0, flagged: 0 };
    const filteredSections = sections
      .map((sec) => {
        const items = [];
        sec.questions.forEach((q, idx) => {
          const key = `${sec.id}-${q.id}`;
          const userAns = answers[key];
          const correct = isAnswerCorrect(q, userAns);
          const isFlagged = reviewed.has(key);
          const isUnanswered = userAns === undefined;
          const isWrong = !isUnanswered && !correct;

          reviewCounts.all += 1;
          if (isWrong) reviewCounts.wrong += 1;
          if (isUnanswered) reviewCounts.unanswered += 1;
          if (isFlagged) reviewCounts.flagged += 1;

          const include =
            reviewFilter === 'all' ||
            (reviewFilter === 'wrong' && isWrong) ||
            (reviewFilter === 'unanswered' && isUnanswered) ||
            (reviewFilter === 'flagged' && isFlagged);

          if (include) {
            items.push({ q, idx, userAns, correct, isFlagged, isUnanswered });
          }
        });
        return { ...sec, items };
      })
      .filter((sec) => sec.items.length > 0);

    return (
      <div className="exam-results">
        <div className="exam-results-card">
          <h1>Exam Completed</h1>
          <p className="result-sub">
            {activePresetLabel} ·{' '}
            {passed
              ? 'Strong score — you cleared the 60% benchmark.'
              : 'Good effort. Review missed questions below and retake for a fresh shuffled set.'}
          </p>

          <div className={`result-pct-badge ${passed ? 'pass' : 'retry'}`}>
            {pct}% Overall Accuracy
          </div>

          <div className="result-sections">
            {scores.map((s) => {
              const secPct = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
              return (
                <div key={s.id || s.name} className="result-section">
                  <div className="result-section-top">
                    <span className="result-section-name">{s.name}</span>
                    <span className={`result-section-score ${secPct >= 60 ? 'pass' : 'warn'}`}>
                      {s.correct} / {s.total} ({secPct}%)
                    </span>
                  </div>
                  <div className="result-bar-track" aria-hidden="true">
                    <div
                      className={`result-bar-fill ${secPct >= 60 ? 'pass' : 'warn'}`}
                      style={{ width: `${secPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="result-total">
            <span className="result-section-name">Total Score</span>
            <span className="result-section-score">
              {totalCorrect} / {totalQ}
            </span>
          </div>

          <div className="result-actions">
            <button type="button" className="btn btn-primary" onClick={() => startExam(presetId)}>
              Retake (New Shuffle)
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setShowReview((prev) => !prev)}
            >
              {showReview ? 'Hide Answer Review' : 'Review Answers'}
            </button>
            <Link to="/" className="btn btn-ghost">
              Return Home
            </Link>
          </div>

          {showReview && (
            <div className="review-panel">
              <div className="review-filters" role="tablist" aria-label="Filter answer review">
                {REVIEW_FILTERS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={reviewFilter === f.id}
                    className={`review-filter-btn ${reviewFilter === f.id ? 'active' : ''}`}
                    onClick={() => setReviewFilter(f.id)}
                  >
                    {f.label} ({reviewCounts[f.id]})
                  </button>
                ))}
              </div>

              {filteredSections.length === 0 ? (
                <p className="review-empty">
                  No {reviewFilter === 'all' ? '' : `${reviewFilter} `}questions in this attempt.
                </p>
              ) : (
                filteredSections.map((sec) => (
                  <div key={sec.id} className="review-section">
                    <h3>{sec.name}</h3>
                    {sec.items.map(({ q, idx, userAns, correct, isFlagged, isUnanswered }) => {
                      const userLabel = isUnanswered
                        ? 'Unanswered'
                        : `${LETTERS[userAns]}. ${q.options[userAns]}`;
                      const correctLabel = `${LETTERS[q.answer]}. ${q.options[q.answer]}`;
                      const itemClass = correct ? 'ok' : isUnanswered ? 'unanswered' : 'bad';

                      return (
                        <div className={`review-item ${itemClass}`} key={q.id}>
                          <div className="review-q">
                            <strong>Q{idx + 1}.</strong> {renderFormattedText(q.q)}
                            {isFlagged && <span className="badge badge-tag review-flag-badge">Flagged</span>}
                          </div>
                          <div className="review-meta">
                            <span>{q.category}</span>
                            <span>Your answer: <strong>{userLabel}</strong></span>
                            {!correct && (
                              <span className="review-correct">Correct: <strong>{correctLabel}</strong></span>
                            )}
                          </div>
                          {q.explanation && <p className="review-exp">{q.explanation}</p>}
                        </div>
                      );
                    })}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Active exam
  const hasSelectedAnswer = answers[ansKey] !== undefined;

  return (
    <div className="exam-active">
      <div className="exam-topbar">
        <div className="exam-topbar-left">
          <span className="exam-section-name">{section.name}</span>
          <span className="exam-section-step">
            {activePresetLabel} · Section {sectionIdx + 1} / {sections.length}
          </span>
        </div>
        <div className="exam-topbar-right">
          <div className={`exam-timer ${timeLeft < 60 ? 'warning' : ''}`}>
            {formatTime(timeLeft)}
          </div>
          <button
            type="button"
            className="calc-btn"
            onClick={() => setShowCalc((prev) => !prev)}
          >
            Calculator
          </button>
          <button
            type="button"
            className="palette-toggle-btn"
            onClick={() => setPaletteOpen((prev) => !prev)}
          >
            Palette
          </button>
          <button
            type="button"
            className="submit-section-btn"
            onClick={() => setShowConfirm(true)}
          >
            {sectionIdx < sections.length - 1 ? 'Submit Section' : 'Finish Exam'}
          </button>
        </div>
      </div>

      <div className="exam-body">
        <div className="exam-question-panel">
          <div className="exam-q-badges">
            <span className="badge badge-tag">{question.category}</span>
            {question.difficulty && (
              <span
                className={`badge ${
                  question.difficulty === 'Hard'
                    ? 'badge-hard'
                    : question.difficulty === 'Core'
                      ? 'badge-easy'
                      : 'badge-neutral'
                }`}
              >
                {question.difficulty}
              </span>
            )}
          </div>

          <div className="exam-q-label">
            Question {qIdx + 1} of {section.questions.length}
          </div>
          <div className="exam-q-text">{renderFormattedText(question.q)}</div>

          {question.statements?.length > 0 && (
            <div className="exam-statements">
              {question.statements.map((st, idx) => (
                <p key={idx}>{st}</p>
              ))}
            </div>
          )}

          <div className="exam-options">
            {question.options.map((opt, i) => (
              <button
                type="button"
                key={i}
                className={`exam-option ${answers[ansKey] === i ? 'selected' : ''}`}
                onClick={() => setAnswer(i)}
              >
                <span className="exam-opt-letter">{LETTERS[i]}</span>
                <span>{opt}</span>
              </button>
            ))}
          </div>

          <div className="exam-nav">
            <button
              type="button"
              className="exam-nav-btn"
              disabled={qIdx === 0}
              onClick={() => setQIdx((i) => i - 1)}
            >
              Previous
            </button>
            <div className="exam-nav-mid">
              <button
                type="button"
                className={`exam-review-btn ${reviewed.has(ansKey) ? 'reviewed' : ''}`}
                onClick={toggleReview}
              >
                {reviewed.has(ansKey) ? 'Unmark Review' : 'Mark for Review'}
              </button>
              <button
                type="button"
                className="exam-clear-btn"
                disabled={!hasSelectedAnswer}
                onClick={clearAnswer}
              >
                Clear Response
              </button>
            </div>
            <button
              type="button"
              className="exam-nav-btn"
              disabled={qIdx >= section.questions.length - 1}
              onClick={() => setQIdx((i) => i + 1)}
            >
              Next
            </button>
          </div>

          <p className="exam-shortcuts-hint" aria-hidden="true">
            Shortcuts: <kbd>A–D</kbd> / <kbd>1–4</kbd> select · <kbd>←</kbd> <kbd>→</kbd> navigate · <kbd>F</kbd> flag · <kbd>Esc</kbd> close overlay
          </p>
        </div>

        <aside className={`exam-palette ${paletteOpen ? 'open' : ''}`} aria-label="Question palette">
          <div className="palette-header">
            <div className="palette-title">Question Palette</div>
            <button
              type="button"
              className="palette-close"
              onClick={() => setPaletteOpen(false)}
              aria-label="Close palette"
            >
              ×
            </button>
          </div>
          <div className="palette-grid">
            {section.questions.map((q, i) => (
              <button
                type="button"
                key={q.id}
                className={getPaletteClass(q)}
                onClick={() => {
                  setQIdx(i);
                  setPaletteOpen(false);
                }}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <div className="palette-legend">
            <span><i className="leg answered" />Answered</span>
            <span><i className="leg review" />Review</span>
            <span><i className="leg viewed" />Visited</span>
          </div>
          <div className="palette-count">
            {answeredCount} / {section.questions.length} answered
          </div>
          <button
            type="button"
            className="palette-submit"
            onClick={() => setShowConfirm(true)}
          >
            {sectionIdx < sections.length - 1 ? 'Submit Section' : 'Finish Exam'}
          </button>
        </aside>
      </div>

      {showCalc && (
        <div className="calc-overlay" role="dialog" aria-label="Calculator">
          <div className="calc-header">
            <span>Calculator</span>
            <button
              type="button"
              className="calc-close"
              onClick={() => setShowCalc(false)}
              aria-label="Close calculator"
            >
              ×
            </button>
          </div>
          <input className="calc-display" value={calcDisplay} readOnly aria-label="Calculator display" />
          <div className="calc-buttons">
            {[
              'C', '⌫', '(', ')',
              '7', '8', '9', '/',
              '4', '5', '6', '*',
              '1', '2', '3', '-',
              '0', '.', '=', '+',
            ].map((k) => (
              <button
                type="button"
                key={k}
                className={`calc-btn-key ${k === '=' ? 'eq' : ''} ${'+-*/'.includes(k) ? 'op' : ''} ${k === 'C' ? 'clr' : ''}`}
                onClick={() => calcPress(k)}
              >
                {k}
              </button>
            ))}
          </div>
        </div>
      )}

      {showConfirm && (
        <div className="exam-confirm-overlay" role="dialog" aria-modal="true">
          <div className="exam-confirm-modal">
            <p>
              Are you sure you want to submit <strong>{section.name}</strong>? You have answered{' '}
              <strong>{answeredCount}</strong> of <strong>{section.questions.length}</strong> questions and cannot return to this section.
            </p>
            <div className="exam-confirm-actions">
              <button type="button" className="confirm-yes" onClick={submitSection}>
                Confirm Submit
              </button>
              <button type="button" className="confirm-no" onClick={() => setShowConfirm(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
