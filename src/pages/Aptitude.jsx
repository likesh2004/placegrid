import { useState, useMemo, useEffect } from 'react';
import TOPICS from '../data/aptitudeTopics';
import { APTITUDE_MOCK_QUESTIONS } from '../data/aptitudeMockQuestions';
import AptitudeMcqBank from '../components/AptitudeMcqBank';
import { readSet, writeSet } from '../utils/storage';
import { downloadFormulaSheet } from '../utils/exportSheets';
import './Aptitude.css';

const CATS = ['All', 'Numerical', 'Reasoning', 'Verbal', 'Advanced'];
const MASTERED_KEY = 'placegrid_apt_mastered';
const SOLVED_KEY = 'placegrid_apt_solved';

export default function Aptitude() {
  const [activeView, setActiveView] = useState('guides'); // 'guides' | 'mcqs'
  const [catFilter, setCatFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(TOPICS[0]?.id ?? null);
  const [mastered, setMastered] = useState(() => readSet(MASTERED_KEY));
  const [pracIdx, setPracIdx] = useState(0);
  const [stepsShown, setStepsShown] = useState(0);
  const [solvedProbs, setSolvedProbs] = useState(() => readSet(SOLVED_KEY));
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    writeSet(MASTERED_KEY, mastered);
  }, [mastered]);

  useEffect(() => {
    writeSet(SOLVED_KEY, solvedProbs);
  }, [solvedProbs]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return TOPICS.filter((t) => {
      if (catFilter !== 'All' && t.category !== catFilter) return false;
      if (query && !`${t.title} ${t.desc} ${t.category}`.toLowerCase().includes(query)) return false;
      return true;
    });
  }, [catFilter, search]);

  const topicIdx = TOPICS.findIndex((t) => t.id === selectedId);
  const topic = topicIdx >= 0 ? TOPICS[topicIdx] : null;

  const selectTopic = (id) => {
    setSelectedId(id);
    setPracIdx(0);
    setStepsShown(0);
    setMobileOpen(false);
  };

  const toggleMastered = () => {
    if (!selectedId) return;
    setMastered((prev) => {
      const next = new Set(prev);
      if (next.has(selectedId)) next.delete(selectedId);
      else next.add(selectedId);
      return next;
    });
  };

  const currentProb = topic?.problems?.[pracIdx];
  const totalSteps = currentProb?.s?.length || 0;
  const probKey = `${selectedId}-${pracIdx}`;

  const revealStep = () => {
    if (stepsShown < totalSteps) {
      const next = stepsShown + 1;
      setStepsShown(next);
      if (next === totalSteps) {
        setSolvedProbs((prev) => new Set([...prev, probKey]));
      }
    }
  };

  const goProb = (i) => {
    setPracIdx(i);
    setStepsShown(0);
  };

  const grouped = useMemo(() => {
    const g = {};
    filtered.forEach((t) => {
      (g[t.category] = g[t.category] || []).push(t);
    });
    return g;
  }, [filtered]);

  return (
    <div className={`aptitude-page ${activeView === 'mcqs' ? 'mcq-mode' : ''}`}>
      <div className="apt-header">
        <div className="apt-header-row">
          <div>
            <h1>Aptitude Guide</h1>
            <div className="apt-header-sub">
              {TOPICS.length} topics · {APTITUDE_MOCK_QUESTIONS.length} practice MCQs (Core + Hard Bank)
            </div>
          </div>
          <div className="apt-progress">
            <div className="apt-view-switch" role="tablist" aria-label="Aptitude module view">
              <button
                type="button"
                role="tab"
                aria-selected={activeView === 'guides'}
                className={`pill-tab ${activeView === 'guides' ? 'active' : ''}`}
                onClick={() => setActiveView('guides')}
              >
                Topic Guides ({TOPICS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeView === 'mcqs'}
                className={`pill-tab ${activeView === 'mcqs' ? 'active' : ''}`}
                onClick={() => setActiveView('mcqs')}
              >
                Practice MCQs ({APTITUDE_MOCK_QUESTIONS.length})
              </button>
            </div>
            {activeView === 'guides' && (
              <>
                <button
                  type="button"
                  className="apt-mobile-toggle"
                  onClick={() => setMobileOpen((prev) => !prev)}
                >
                  {mobileOpen ? 'Close Topics' : 'Browse Topics'}
                </button>
                <span className="apt-progress-text">
                  {mastered.size} / {TOPICS.length} mastered
                </span>
                <div className="apt-progress-bar" aria-hidden="true">
                  <div
                    className="apt-progress-fill"
                    style={{ width: `${(mastered.size / TOPICS.length) * 100}%` }}
                  />
                </div>
                <button
                  type="button"
                  className="formula-dl-btn"
                  onClick={() => downloadFormulaSheet(TOPICS)}
                >
                  Download Formula Sheet
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {activeView === 'mcqs' ? (
        <AptitudeMcqBank />
      ) : (
        <div className="apt-body">
        <aside className={`apt-sidebar ${mobileOpen ? 'open' : ''}`} aria-label="Aptitude topics">
          <div className="apt-search-wrap">
            <input
              type="search"
              className="apt-search"
              placeholder="Search topics..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="apt-cat-tabs">
            {CATS.map((c) => (
              <button
                type="button"
                key={c}
                className={`apt-cat-tab ${catFilter === c ? 'active' : ''}`}
                onClick={() => setCatFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="apt-topic-list">
            {Object.entries(grouped).map(([cat, topics]) => (
              <div key={cat}>
                {catFilter === 'All' && <div className="apt-cat-label">{cat} Topics</div>}
                {topics.map((t) => (
                  <button
                    type="button"
                    key={t.id}
                    className={`apt-topic-item ${selectedId === t.id ? 'active' : ''}`}
                    onClick={() => selectTopic(t.id)}
                  >
                    <div className={`apt-topic-dot ${mastered.has(t.id) ? 'mastered' : ''}`} />
                    <div className="apt-topic-info">
                      <div className="apt-topic-name">
                        <span>{t.title}</span>
                        {mastered.has(t.id) && <span className="mastered-check">✓</span>}
                      </div>
                      <div className="apt-topic-desc">{t.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="apt-no-match">No topics match &ldquo;{search}&rdquo;.</div>
            )}
          </div>
        </aside>

        {!topic ? (
          <div className="apt-empty">
            <h2>Select a topic to begin studying</h2>
            <p>Choose any topic from the sidebar to view formulas, methods, and practice problems.</p>
          </div>
        ) : (
          <div className="apt-content">
            <span className="apt-cat-badge">{topic.category}</span>
            <div className="apt-detail-header">
              <div>
                <h2 className="apt-detail-title">{topic.title}</h2>
                <p className="apt-detail-desc">{topic.desc}</p>
              </div>
              <button
                type="button"
                className={`mark-btn ${mastered.has(topic.id) ? 'mastered' : ''}`}
                onClick={toggleMastered}
              >
                {mastered.has(topic.id) ? '✓ Mastered' : 'Mark Mastered'}
              </button>
            </div>

            <div className="apt-card">
              <div className="apt-card-label">
                Key Formulas
                <span className="apt-card-sublabel">Revise before practicing</span>
              </div>
              {topic.formulas.map((f, i) => (
                <div key={i} className="apt-step">
                  <span className="apt-step-num">{i + 1}</span>
                  <span>{f}</span>
                </div>
              ))}
            </div>

            <div className="apt-card">
              <div className="apt-card-label">Method — Step by Step</div>
              {topic.steps.map((s, i) => (
                <div key={i} className="apt-step">
                  <span className="apt-step-num">{i + 1}</span>
                  <span>{s}</span>
                </div>
              ))}
            </div>

            {topic.worked && (
              <div className="apt-card">
                <div className="apt-card-label">Worked Example</div>
                <div className="worked-q">{topic.worked.question}</div>
                {topic.worked.solution.map((s, i) => (
                  <div key={i} className="apt-step">
                    <span className="apt-step-num">{i + 1}</span>
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            )}

            {topic.problems?.length > 0 && (
              <div className="apt-card">
                <div className="practice-header">
                  <div className="apt-card-label" style={{ margin: 0 }}>Practice Problems</div>
                  <div className="practice-dots">
                    {topic.problems.map((_, i) => (
                      <button
                        type="button"
                        key={i}
                        className={`practice-dot ${pracIdx === i ? 'active' : ''} ${
                          solvedProbs.has(`${selectedId}-${i}`) ? 'solved' : ''
                        }`}
                        onClick={() => goProb(i)}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="practice-meta">
                  Problem {pracIdx + 1} of {topic.problems.length}
                  <span className={`practice-diff ${currentProb.d}`}>{currentProb.d}</span>
                </div>
                <div className="practice-question">{currentProb.q}</div>

                {currentProb.s.slice(0, stepsShown).map((s, i) => (
                  <div key={i} className="apt-step">
                    <span className="apt-step-num">{i + 1}</span>
                    <span>{s}</span>
                  </div>
                ))}

                {stepsShown < totalSteps ? (
                  <button type="button" className="show-step-btn" onClick={revealStep}>
                    {stepsShown === 0 ? 'Show Answer Step by Step' : `Next Step · ${stepsShown} / ${totalSteps}`}
                  </button>
                ) : (
                  <div className="all-steps-done">✓ All steps revealed</div>
                )}

                <div className="practice-nav">
                  <button type="button" disabled={pracIdx === 0} onClick={() => goProb(pracIdx - 1)}>
                    Previous Problem
                  </button>
                  <button
                    type="button"
                    disabled={pracIdx >= topic.problems.length - 1}
                    onClick={() => goProb(pracIdx + 1)}
                  >
                    Next Problem
                  </button>
                </div>
              </div>
            )}

            <div className="apt-topic-nav">
              <button
                type="button"
                className="btn btn-outline"
                disabled={topicIdx <= 0}
                onClick={() => selectTopic(TOPICS[topicIdx - 1].id)}
              >
                ← {topicIdx > 0 ? TOPICS[topicIdx - 1].title : 'Previous'}
              </button>
              <button
                type="button"
                className="btn btn-outline"
                disabled={topicIdx >= TOPICS.length - 1}
                onClick={() => selectTopic(TOPICS[topicIdx + 1].id)}
              >
                {topicIdx < TOPICS.length - 1 ? TOPICS[topicIdx + 1].title : 'Next'} →
              </button>
            </div>
          </div>
        )}
        </div>
      )}
    </div>
  );
}
