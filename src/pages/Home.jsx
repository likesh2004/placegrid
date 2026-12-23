import { useState } from 'react';
import { Link } from 'react-router-dom';
import TOPICS from '../data/aptitudeTopics';
import { EXAM_META } from '../data/examData';
import { TECH_QUESTIONS } from '../data/technicalAssessmentQuestions';
import { CS_CORE_QUESTIONS } from '../data/csCoreQuestions';
import { AI_ALL_QUESTIONS } from '../data/aiLiteracyQuestions';
import './Home.css';

const SHOWCASE_TABS = ['Mock Test', 'AI Literacy', 'Formula Sheet'];

const TOTAL_EXAM_QUESTIONS = EXAM_META.totalQuestions;
const TOTAL_EXAM_MINS = EXAM_META.totalMinutes;

const STATS = [
  { number: String(TOPICS.length), label: 'Aptitude Topics' },
  { number: String(TECH_QUESTIONS.length), label: 'Technical MCQs' },
  { number: String(CS_CORE_QUESTIONS.length), label: 'CS Core MCQs' },
  { number: String(AI_ALL_QUESTIONS.length), label: 'AI Literacy MCQs' },
  { number: String(TOTAL_EXAM_QUESTIONS), label: 'Mock Exam Qs' },
];

const FEATURES = [
  {
    num: '01',
    title: 'Aptitude Guide',
    badge: `${TOPICS.length} Topics · 155 MCQs`,
    desc: 'Covers Numerical, Reasoning, Verbal, and Advanced guides with formulas and worked examples, plus a 155-MCQ Practice Bank (55 Core + 100 Hard) and downloadable PDF sheets.',
    to: '/aptitude',
  },
  {
    num: '02',
    title: 'Technical Assessment',
    badge: `${TECH_QUESTIONS.length} MCQs · 4 Sections`,
    desc: 'Re-indexed Q1–Q100 practice bank covering Programming Logic, DSA, Software Engineering, and Modern Engineering with timed mode, shuffle, flagging, and PDF export.',
    to: '/technical',
  },
  {
    num: '03',
    title: 'CS Core Fundamentals',
    badge: `${CS_CORE_QUESTIONS.length} MCQs · 4 Sections`,
    desc: 'Interview-ready practice bank covering DBMS & SQL, Operating Systems, Computer Networks, and OOP & System Design Basics with explanations, timed mode, flagging, and PDF export.',
    to: '/cs-core',
  },
  {
    num: '04',
    title: 'AI Literacy Mock Studio',
    badge: `${AI_ALL_QUESTIONS.length} MCQs · Bank + Core + Hard`,
    desc: 'AI Literacy practice across 4 syllabus pillars combining the 100-MCQ Practice Bank, Core Mock (20), and Hard v2 (20) with timed exam mode, flagging, shuffle, distractor breakdowns, and PDF export.',
    to: '/ai-literacy',
  },
  {
    num: '05',
    title: 'Mock Exam',
    badge: `${TOTAL_EXAM_QUESTIONS} Qs · ${TOTAL_EXAM_MINS} mins`,
    desc: 'Fresh shuffled simulation drawn from Aptitude (155 pool), Technical Assessment (100), and AI Literacy (140) with Sprint, Half, and Full presets, session resume, shortcuts, calculator, and review filters.',
    to: '/exam',
  },
];

const STUDY_STEPS = [
  {
    title: 'Study the aptitude methods',
    desc: "Don't just memorise formulas. Each topic pairs core equations with a clear step-by-step approach and worked example.",
  },
  {
    title: 'Drill technical fundamentals',
    desc: 'Work through the 100-MCQ Technical Assessment across Programming Logic, DSA, Software Engineering, and Modern Engineering.',
  },
  {
    title: 'Lock in CS Core concepts',
    desc: 'Practice 100 explained MCQs spanning DBMS & SQL, Operating Systems, Computer Networks, and OOP & System Design.',
  },
  {
    title: 'Master AI Literacy scenarios',
    desc: 'Build fluency with the 100-MCQ Practice Bank and Core Mock (20), then tackle Hard v2 (20) multi-statement traps with why-others-fail notes.',
  },
  {
    title: 'Simulate with the mock exam',
    desc: 'Finish with a Sprint (30m), Half (60m), or Full (120m) shuffled mock under section-locked conditions. Review missed answers and aim above 60%.',
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="home-page">
      {/* ---- Hero Section ---- */}
      <section className="hero" id="hero-section">
        <div className="container hero-inner">
          <div className="hero-text">
            <span className="section-eyebrow">Placement &amp; Assessment Prep Hub</span>
            <h1 className="hero-title">
              <span className="highlight">Master the fundamentals,</span> conquer the summit.
            </h1>
            <p className="hero-subtitle">
              Aptitude guides, timed mock exams, printable formula sheets,
              Technical &amp; CS Core banks (200 MCQs), and a {AI_ALL_QUESTIONS.length}-MCQ AI Literacy studio — unified in one
              fast, distraction-free workspace.
            </p>
            <div className="hero-buttons">
              <Link to="/exam" className="btn btn-lg btn-primary">
                Start Mock Exam →
              </Link>
              <Link to="/ai-literacy" className="btn btn-lg btn-outline">
                Try AI Literacy ({AI_ALL_QUESTIONS.length})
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
              {activeTab === 1 && <AiPreviewPanel />}
              {activeTab === 2 && <FormulaPanel />}
            </div>
          </div>
        </div>
      </section>

      {/* ---- Stats Section ---- */}
      <section className="stats-section" aria-label="Platform statistics">
        <div className="container stats-grid">
          {STATS.map((stat) => (
            <div className="surface-card stat-card" key={stat.label}>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---- Features Section ---- */}
      <section className="features-section" id="features-section">
        <div className="container">
          <div className="features-header">
            <span className="section-eyebrow">Modules</span>
            <h2 className="features-title">What&apos;s inside</h2>
            <p className="features-subtitle">
              Five focused modules designed for consistent, distraction-free placement prep.
            </p>
          </div>
          <div className="features-grid">
            {FEATURES.map((f) => (
              <Link to={f.to} className="surface-card feature-card" key={f.num}>
                <span className="feature-number">{f.num}</span>
                <div className="feature-content">
                  <div className="feature-card-header">
                    <span className="feature-card-title">{f.title}</span>
                    {f.badge && <span className="badge badge-tag">{f.badge}</span>}
                  </div>
                  <p className="feature-card-desc">{f.desc}</p>
                </div>
                <span className="feature-arrow" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Study Plan Section ---- */}
      <section className="study-section" id="study-plan">
        <div className="container">
          <div className="study-header">
            <span className="section-eyebrow">Study Plan</span>
            <h2 className="study-title">The countdown blueprint</h2>
            <p className="study-subtitle">
              A simple, repeatable loop to turn practice into offer-ready accuracy.
            </p>
            <Link to="/about" className="study-link">
              Read about the exam structure →
            </Link>
          </div>
          <div className="study-steps">
            {STUDY_STEPS.map((step, i) => (
              <div className="surface-card study-step" key={step.title}>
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
    <div className="showcase-panel">
      <span className="section-eyebrow">Sample · Question 3 of 20</span>
      <p className="showcase-question">
        If the ratio of the ages of A and B is 4:3 and the sum of their ages is
        28, what is the age of B?
      </p>
      <div className="showcase-options">
        {options.map((opt, i) => (
          <button
            type="button"
            className={`option-btn ${i === selected ? 'selected' : ''}`}
            key={opt}
            onClick={() => setSelected(i)}
          >
            <span className="option-letter">{['A', 'B', 'C', 'D'][i]}</span>
            <span>{opt}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function AiPreviewPanel() {
  const [showExp, setShowExp] = useState(false);

  return (
    <div className="showcase-panel">
      <span className="section-eyebrow">AI Literacy · RAG &amp; Agents · Hard</span>
      <p className="showcase-question">
        A chatbot handles conceptual queries well yet misses exact error codes like
        &ldquo;ERR_AUTH_4091&rdquo;. Which upgrade targets this failure?
      </p>
      <div className="showcase-tags">
        <span className="badge badge-tag">Bank + Core + Hard</span>
        <span className="badge badge-hard">{AI_ALL_QUESTIONS.length} MCQs</span>
      </div>
      <button
        type="button"
        className="btn btn-sm btn-soft"
        onClick={() => setShowExp((prev) => !prev)}
      >
        {showExp ? 'Hide Answer' : 'Reveal Answer'}
      </button>
      {showExp && (
        <div className="showcase-output">
          <div className="showcase-output-label">Answer</div>
          <div className="showcase-output-value">
            Add BM25 sparse keyword search with dense vectors (Hybrid Search + RRF).
          </div>
        </div>
      )}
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
