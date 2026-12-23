import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { buildMockExam, EXAM_META } from '../data/examData';
import { evaluateExpression } from '../utils/safeCalc';
import { readStorage, writeStorage } from '../utils/storage';
import './Exam.css';

const LETTERS = ['A', 'B', 'C', 'D'];
const HISTORY_KEY = 'placegrid_exam_history';

function renderFormattedText(text) {
  const parts = String(text).split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="exam-inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function isAnswerCorrect(q, userAns) {
  if (userAns === undefined || userAns === null || userAns === '') return false;
  return userAns === q.answer;
}

export default function Exam() {
  const [sections, setSections] = useState(() => buildMockExam());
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
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [calcDisplay, setCalcDisplay] = useState('0');
  const [scores, setScores] = useState(null);
  const [history, setHistory] = useState(() => readStorage(HISTORY_KEY, []));

  const answersRef = useRef(answers);
  answersRef.current = answers;
  const sectionsRef = useRef(sections);
  sectionsRef.current = sections;

  const section = sections[sectionIdx];
  const question = section?.questions[qIdx];
  const ansKey = section && question ? `${section.id}-${question.id}` : '';

  useEffect(() => {
    if (phase === 'active' && ansKey) {
      setVisited((prev) => new Set([...prev, ansKey]));
    }
  }, [phase, ansKey]);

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
        return { name: sec.name, correct, total: sec.questions.length };
      });
      const totalCorrect = sc.reduce((sum, s) => sum + s.correct, 0);
      const totalQ = sc.reduce((sum, s) => sum + s.total, 0);
      const pct = totalQ > 0 ? Math.round((totalCorrect / totalQ) * 100) : 0;

      const attempt = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        correct: totalCorrect,
        total: totalQ,
        pct,
      };
      const updatedHistory = [attempt, ...history].slice(0, 5);
      setHistory(updatedHistory);
      writeStorage(HISTORY_KEY, updatedHistory);

      setScores(sc);
      setShowReview(false);
      setPhase('results');
    }
  }, [sectionIdx, history]);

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

  const startExam = () => {
    const freshSections = buildMockExam();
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
    setShowCalc(false);
    setPaletteOpen(false);
    setCalcDisplay('0');
  };

  const clearHistory = () => {
    setHistory([]);
    writeStorage(HISTORY_KEY, []);
  };

  const setAnswer = (val) => {
    setAnswers((prev) => ({ ...prev, [ansKey]: val }));
  };

  const toggleReview = () => {
    setReviewed((prev) => {
      const next = new Set(prev);
      if (next.has(ansKey)) next.delete(ansKey);
      else next.add(ansKey);
      return next;
    });
  };

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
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
    return (
      <div className="exam-landing">
        <div className="exam-landing-card">
          <h1>Mock Exam</h1>
          <p className="exam-sub">
            {EXAM_META.totalQuestions} randomly shuffled questions · {EXAM_META.totalMinutes} minutes total. A fresh set is generated every time you open or retake this exam.
          </p>
          <div className="exam-rules">
            <ul>
              {sections.map((s) => (
                <li key={s.id}>
                  <strong>{s.name}:</strong> {s.questions.length} shuffled MCQs ({Math.floor(s.time / 60)} mins)
                </li>
              ))}
            </ul>
          </div>
          <p className="exam-note">
            Note: Questions and A/B/C/D options are reshuffled across all topics on every attempt. Sections lock sequentially once submitted.
          </p>
          <button type="button" className="exam-start-btn" onClick={startExam}>
            Start Mock Exam →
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
                  <span className="exam-history-date">{item.date}</span>
                  <span className={`exam-history-score ${item.pct >= 60 ? 'pass' : ''}`}>
                    {item.correct}/{item.total} ({item.pct}%)
                  </span>
                </div>
              ))}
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

    return (
      <div className="exam-results">
        <div className="exam-results-card">
          <h1>Exam Completed</h1>
          <p className="result-sub">
            {passed
              ? 'Strong score — you cleared the 60% benchmark.'
              : 'Good effort. Review the missed questions below and retake for a fresh shuffled set.'}
          </p>

          <div className={`result-pct-badge ${passed ? 'pass' : 'retry'}`}>
            {pct}% Overall Accuracy
          </div>

          <div className="result-sections">
            {scores.map((s) => (
              <div key={s.name} className="result-section">
                <span className="result-section-name">{s.name}</span>
                <span className="result-section-score">
                  {s.correct} / {s.total}
                </span>
              </div>
            ))}
          </div>

          <div className="result-total">
            <span className="result-section-name">Total Score</span>
            <span className="result-section-score">
              {totalCorrect} / {totalQ}
            </span>
          </div>

          <div className="result-actions">
            <button type="button" className="btn btn-primary" onClick={startExam}>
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
              {sections.map((sec) => (
                <div key={sec.id} className="review-section">
                  <h3>{sec.name}</h3>
                  {sec.questions.map((q, idx) => {
                    const userAns = answers[`${sec.id}-${q.id}`];
                    const correct = isAnswerCorrect(q, userAns);
                    const userLabel =
                      userAns === undefined
                        ? 'Unanswered'
                        : `${LETTERS[userAns]}. ${q.options[userAns]}`;
                    const correctLabel = `${LETTERS[q.answer]}. ${q.options[q.answer]}`;

                    return (
                      <div className={`review-item ${correct ? 'ok' : 'bad'}`} key={q.id}>
                        <div className="review-q">
                          <strong>Q{idx + 1}.</strong> {renderFormattedText(q.q)}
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
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Active exam
  return (
    <div className="exam-active">
      <div className="exam-topbar">
        <div className="exam-topbar-left">
          <span className="exam-section-name">{section.name}</span>
          <span className="exam-section-step">
            Section {sectionIdx + 1} / {sections.length}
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
            <button
              type="button"
              className={`exam-review-btn ${reviewed.has(ansKey) ? 'reviewed' : ''}`}
              onClick={toggleReview}
            >
              {reviewed.has(ansKey) ? 'Unmark Review' : 'Mark for Review'}
            </button>
            <button
              type="button"
              className="exam-nav-btn"
              disabled={qIdx >= section.questions.length - 1}
              onClick={() => setQIdx((i) => i + 1)}
            >
              Next
            </button>
          </div>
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
