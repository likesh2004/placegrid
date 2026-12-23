import { useState, useEffect } from 'react';
import topics from '../data/aptitudeTopics.json';
import aptitudeMcqs from '../data/aptitudeMcqs.json';
import QuizBank from '../components/QuizBank';
import { readSet, writeSet } from '../utils/storage';
import { downloadFormulaSheet } from '../utils/exportSheets';
import './Aptitude.css';

const CATS = ['All', 'Numerical', 'Reasoning', 'Verbal', 'Advanced'];
const MCQ_GROUPS = [
  { id: 'all', label: 'All Topics' },
  { id: 'Numerical Ability', label: 'Numerical' },
  { id: 'Reasoning Ability', label: 'Reasoning' },
  { id: 'Verbal Ability', label: 'Verbal' },
];
const MCQ_TIERS = [
  { id: 'all', label: 'All Sets' },
  { id: 'Hard', label: 'Hard Bank' },
  { id: 'Core', label: 'Core Set' },
];

export default function Aptitude() {
  const [view, setView] = useState('guides');
  const [cat, setCat] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(topics[0]?.id);
  const [mastered, setMastered] = useState(() => readSet('placegrid_apt_mastered'));
  const [solved, setSolved] = useState(() => readSet('placegrid_apt_solved'));
  const [probIdx, setProbIdx] = useState(0);
  const [stepsShown, setStepsShown] = useState(0);

  useEffect(() => writeSet('placegrid_apt_mastered', mastered), [mastered]);
  useEffect(() => writeSet('placegrid_apt_solved', solved), [solved]);

  const filtered = topics.filter(
    (t) =>
      (cat === 'All' || t.category === cat) &&
      (!search.trim() || `${t.title} ${t.desc}`.toLowerCase().includes(search.toLowerCase()))
  );

  const topic = topics.find((t) => t.id === selectedId);
  const prob = topic?.problems?.[probIdx];
  const probKey = `${selectedId}-${probIdx}`;

  function toggleMastered() {
    const next = new Set(mastered);
    next.has(selectedId) ? next.delete(selectedId) : next.add(selectedId);
    setMastered(next);
  }

  function nextStep() {
    if (!prob || stepsShown >= prob.s.length) return;
    const n = stepsShown + 1;
    setStepsShown(n);
    if (n === prob.s.length) setSolved(new Set([...solved, probKey]));
  }

  return (
    <div className="apt-page">
      <div className="apt-topbar">
        <div className="container apt-topbar-inner">
          <div>
            <h1>Aptitude Guide</h1>
            <p className="muted">{topics.length} topics · {aptitudeMcqs.length} practice MCQs</p>
          </div>
          <div className="apt-topbar-actions">
            <button className={`pill ${view === 'guides' ? 'active' : ''}`} onClick={() => setView('guides')}>
              Topic Guides ({topics.length})
            </button>
            <button className={`pill ${view === 'mcqs' ? 'active' : ''}`} onClick={() => setView('mcqs')}>
              Practice MCQs ({aptitudeMcqs.length})
            </button>
            {view === 'guides' && (
              <>
                <span className="muted">{mastered.size}/{topics.length} mastered</span>
                <button className="btn btn-outline btn-sm" onClick={() => downloadFormulaSheet(topics)}>
                  Formula PDF
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {view === 'mcqs' ? (
        <QuizBank
          title="Aptitude Practice MCQs"
          subtitle="155 explained MCQs (55 Core + 100 Hard multi-step problems)."
          data={aptitudeMcqs}
          storageKey="placegrid_apt_mcq_best_scores"
          groupKey="category"
          groupLabelKey="category"
          groups={MCQ_GROUPS}
          tiers={MCQ_TIERS}
          tierKey="tier"
          defaultMinutes={120}
        />
      ) : (
        <div className="container apt-layout">
          <aside className="card apt-sidebar">
            <input type="search" placeholder="Search topics..." value={search} onChange={(e) => setSearch(e.target.value)} />
            <div className="apt-cats">
              {CATS.map((c) => (
                <button key={c} className={`pill ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>
                  {c}
                </button>
              ))}
            </div>
            <div className="apt-list">
              {filtered.map((t) => (
                <button
                  key={t.id}
                  className={`apt-item ${t.id === selectedId ? 'active' : ''}`}
                  onClick={() => { setSelectedId(t.id); setProbIdx(0); setStepsShown(0); }}
                >
                  <span>{t.title}</span>
                  {mastered.has(t.id) && <span className="apt-check">✓</span>}
                </button>
              ))}
              {!filtered.length && <p className="muted">No matching topics.</p>}
            </div>
          </aside>

          {topic && (
            <div className="apt-main">
              <div className="card apt-block">
                <div className="apt-detail-top">
                  <div>
                    <span className="tag">{topic.category}</span>
                    <h2>{topic.title}</h2>
                    <p className="muted">{topic.desc}</p>
                  </div>
                  <button
                    className={`btn btn-sm ${mastered.has(topic.id) ? 'btn-primary' : 'btn-outline'}`}
                    onClick={toggleMastered}
                  >
                    {mastered.has(topic.id) ? 'Mastered ✓' : 'Mark Mastered'}
                  </button>
                </div>
              </div>

              <div className="card apt-block">
                <h3>Key Formulas</h3>
                <ul className="apt-steps">
                  {topic.formulas.map((f, i) => <li key={i}>{f}</li>)}
                </ul>
              </div>

              <div className="card apt-block">
                <h3>Method</h3>
                <ol className="apt-steps">
                  {topic.steps.map((s, i) => <li key={i}>{s}</li>)}
                </ol>
              </div>

              {topic.worked && (
                <div className="card apt-block">
                  <h3>Worked Example</h3>
                  <p><strong>{topic.worked.question}</strong></p>
                  <ol className="apt-steps">
                    {topic.worked.solution.map((s, i) => <li key={i}>{s}</li>)}
                  </ol>
                </div>
              )}

              {prob && (
                <div className="card apt-block">
                  <div className="apt-detail-top">
                    <h3>Practice ({probIdx + 1}/{topic.problems.length})</h3>
                    <span className="tag">{prob.d}</span>
                  </div>
                  <p><strong>{prob.q}</strong></p>
                  {stepsShown > 0 && (
                    <ol className="apt-steps">
                      {prob.s.slice(0, stepsShown).map((s, i) => <li key={i}>{s}</li>)}
                    </ol>
                  )}
                  <div className="apt-topbar-actions">
                    {stepsShown < prob.s.length ? (
                      <button className="btn btn-primary btn-sm" onClick={nextStep}>
                        {stepsShown === 0 ? 'Show Step' : `Next Step (${stepsShown}/${prob.s.length})`}
                      </button>
                    ) : (
                      <span className="apt-check">Solved ✓</span>
                    )}
                    <button className="btn btn-outline btn-sm" disabled={probIdx === 0} onClick={() => { setProbIdx(probIdx - 1); setStepsShown(0); }}>
                      Prev
                    </button>
                    <button className="btn btn-outline btn-sm" disabled={probIdx >= topic.problems.length - 1} onClick={() => { setProbIdx(probIdx + 1); setStepsShown(0); }}>
                      Next
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
