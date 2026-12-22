import { useState } from 'react';
import { Link } from 'react-router-dom';
import TOPICS from '../data/aptitudeTopics';
import { PYQ_DATA } from '../data/pyqData';
import SECTIONS from '../data/examData';
import './Home.css';

const SHOWCASE_TABS = ['Mock Test', 'Formula Sheet', 'PYQ Practice'];

const TOTAL_EXAM_QUESTIONS = SECTIONS.reduce((sum, s) => sum + s.questions.length, 0);
const TOTAL_EXAM_MINS = SECTIONS.reduce((sum, s) => sum + Math.floor(s.time / 60), 0);

const STATS = [
  { number: String(TOPICS.length), label: 'Aptitude Topics' },
  { number: String(PYQ_DATA.length), label: 'Previous Year Qs' },
  { number: String(TOTAL_EXAM_QUESTIONS), label: 'Mock Exam Qs' },
  { number: `${TOTAL_EXAM_MINS}m`, label: 'Timed Simulation' },
];

const FEATURES = [
  {
    num: '01',
    title: 'Aptitude Guide',
    badge: `${TOPICS.length} Topics`,
    desc: 'Covers Numerical, Reasoning, Verbal, and Advanced sections with key formulas, step-by-step methods, worked examples, and a downloadable formula sheet.',
    to: '/aptitude',
  },
  {
    num: '02',
    title: 'Mock Exam',
    badge: `${TOTAL_EXAM_QUESTIONS} Qs · ${TOTAL_EXAM_MINS} mins`,
    desc: 'Full NQT-style simulation with sequentially locked timed sections, a built-in calculator, question palette, attempt history, and instant score review.',
    to: '/exam',
  },
  {
    num: '03',
    title: 'Previous Year Questions',
    badge: `${PYQ_DATA.length} PYQs`,
    desc: 'Filterable PYQ bank across Numerical, Verbal, Reasoning, and Programming Logic with worked explanations, bookmarks, and printable practice export.',
    to: '/pyq',
  },
];

const STUDY_STEPS = [
  {
    title: 'Study the aptitude methods',
    desc: "Don't just memorise formulas. Each topic pairs core equations with a clear step-by-step approach and worked example.",
  },
  {
    title: 'Revise with the formula sheet',
    desc: 'Download the printable formula sheet directly from the Aptitude Guide and mark topics as mastered as you go.',
  },
  {
    title: 'Drill previous year questions',
    desc: 'Past questions repeat patterns. Filter by category or difficulty, bookmark tricky ones, and export sets for offline revision.',
  },
  {
    title: 'Simulate with the mock exam',
    desc: 'Take the timed mock under real section-locked conditions. Review your answers and aim consistently above 60%.',
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="home-page">
      {/* ---- Hero Section ---- */}
      <section className="hero" id="hero-section">
        <div className="hero-inner">
          <div className="hero-text">
            <h1 className="hero-title">
              Rise from the ashes.
              <br />
              <span className="highlight">Master the fundamentals, conquer the summit.</span>
            </h1>
            <p className="hero-subtitle">
              Aptitude method guides, previous year questions with explanations,
              a printable formula sheet, and a timed mock exam — all in one
              distraction-free TCS NQT prep hub.
            </p>
            <div className="hero-buttons">
              <Link to="/exam" className="btn btn-primary">
                Start Mock Exam →
              </Link>
              <Link to="/aptitude" className="btn btn-outline">
                Explore Aptitude Guide
              </Link>
            </div>
          </div>

          {/* Interactive Preview Showcase */}
          <div className="showcase" id="preview-showcase">
            <div className="showcase-titlebar">
              <div className="showcase-dots" aria-hidden="true">
                <span className="showcase-dot" />
                <span className="showcase-dot" />
                <span className="showcase-dot" />
              </div>
              <div className="showcase-tabs" role="tablist" aria-label="Feature previews">
                {SHOWCASE_TABS.map((tab, i) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === i}
                    className={`showcase-tab ${activeTab === i ? 'active' : ''}`}
                    onClick={() => setActiveTab(i)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            <div className="showcase-body">
              {activeTab === 0 && <MockTestPanel />}
              {activeTab === 1 && <FormulaPanel />}
              {activeTab === 2 && <PyqPreviewPanel />}
            </div>
          </div>
        </div>
      </section>

      {/* ---- Stats Section ---- */}
      <section className="stats-section" aria-label="Platform statistics">
        <div className="stats-grid">
          {STATS.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---- Features Section ---- */}
      <section className="features-section" id="features-section">
        <div className="features-header">
          <h2 className="features-title">What&apos;s inside</h2>
          <p className="features-subtitle">
            Three focused tools, one goal: get you through the NQT.
          </p>
        </div>
        <div className="features-grid">
          {FEATURES.map((f) => (
            <Link to={f.to} className="feature-card" key={f.num}>
              <span className="feature-number">{f.num}</span>
              <div className="feature-content">
                <div className="feature-card-header">
                  <span className="feature-card-title">{f.title}</span>
                  {f.badge && <span className="feature-card-badge">{f.badge}</span>}
                </div>
                <p className="feature-card-desc">{f.desc}</p>
              </div>
              <span className="feature-arrow" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ---- Study Plan Section ---- */}
      <section className="study-section" id="study-plan">
        <div className="study-inner">
          <div className="study-header">
            <h2 className="study-title">Suggested study plan</h2>
            <p className="study-subtitle">
              The countdown blueprint: structured, repeatable practice.
            </p>
            <Link to="/about" className="study-link">
              Read about the exam structure →
            </Link>
          </div>
          <div className="study-steps">
            {STUDY_STEPS.map((step, i) => (
              <div className="study-step" key={step.title}>
                <span className="study-step-number" aria-hidden="true">{i + 1}</span>
                <h4 className="study-step-title">{step.title}</h4>
                <p className="study-step-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ---- Showcase Sub-panels ---- */

function MockTestPanel() {
  const options = ['16', '12', '14', '10'];
  const [selected, setSelected] = useState(1);

  return (
    <div className="showcase-mock">
      <span className="mock-question-label">Sample · Question 3 of 20</span>
      <p className="mock-question-text">
        If the ratio of the ages of A and B is 4:3 and the sum of their ages is
        28, what is the age of B?
      </p>
      <div className="mock-options">
        {options.map((opt, i) => (
          <button
            type="button"
            className={`mock-option ${i === selected ? 'selected' : ''}`}
            key={opt}
            onClick={() => setSelected(i)}
          >
            <span className="mock-option-radio" />
            <span>{opt}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function FormulaPanel() {
  const formulas = [
    { name: 'Simple Interest', value: 'SI = (P × R × T) / 100' },
    { name: 'Compound Interest', value: 'A = P(1 + R/100)^T' },
    { name: 'Speed, Distance, Time', value: 'Speed = Distance / Time' },
    { name: 'Profit %', value: 'Profit% = (Profit / CP) × 100' },
  ];
  return (
    <div className="showcase-formula">
      {formulas.map((f) => (
        <div className="formula-item" key={f.name}>
          <span className="formula-name">{f.name}</span>
          <span className="formula-value">{f.value}</span>
        </div>
      ))}
    </div>
  );
}

function PyqPreviewPanel() {
  const [showExp, setShowExp] = useState(false);

  return (
    <div className="showcase-mock">
      <span className="mock-question-label">PYQ · Numerical Ability · Easy</span>
      <p className="mock-question-text">
        Determine the last digit of the numeric value of 3¹²³.
      </p>
      <div className="showcase-pyq-meta">
        <span className="badge badge-tag">Cycle: 3, 9, 7, 1</span>
        <span className="badge badge-easy">123 mod 4 = 3</span>
      </div>
      <button
        type="button"
        className="showcase-reveal-btn"
        onClick={() => setShowExp((prev) => !prev)}
      >
        {showExp ? 'Hide Answer' : 'Reveal Answer'}
      </button>
      {showExp && (
        <div className="showcase-output">
          <div className="showcase-output-label">Answer</div>
          <div className="showcase-output-value">
            7 — the 3rd digit in the repeating cycle (3, 9, 7, 1).
          </div>
        </div>
      )}
    </div>
  );
}
