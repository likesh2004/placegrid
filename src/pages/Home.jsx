import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { EXAM_META } from '../data/examData';
import { apiFetch } from '../utils/api';
import './Home.css';

const DEFAULT_COUNTS = { topics: '—', aptitudeMcqs: '—', technical: '—', csCore: '—', aiLiteracy: '—' };

export default function Home() {
  const [counts, setCounts] = useState(DEFAULT_COUNTS);

  useEffect(() => {
    apiFetch('/api/data/summary')
      .then((data) => setCounts(data))
      .catch(() => {});
  }, []);

  const stats = [
    { value: counts.topics, label: 'Aptitude Topics' },
    { value: counts.technical, label: 'Technical MCQs' },
    { value: counts.csCore, label: 'CS Core MCQs' },
    { value: counts.aiLiteracy, label: 'AI Literacy MCQs' },
    { value: EXAM_META.totalQuestions, label: 'Mock Exam Qs' },
  ];

  const modules = [
    {
      num: '01',
      title: 'Aptitude Guide',
      badge: `${counts.topics} Topics · ${counts.aptitudeMcqs} MCQs`,
      desc: 'Concept sheets, formulas, worked examples, and a 155-MCQ practice bank (Core + Hard).',
      to: '/aptitude',
    },
    {
      num: '02',
      title: 'Technical Assessment',
      badge: `${counts.technical} MCQs`,
      desc: 'Programming Logic, DSA, Software Engineering, and Modern Engineering practice bank.',
      to: '/technical',
    },
    {
      num: '03',
      title: 'CS Core Fundamentals',
      badge: `${counts.csCore} MCQs`,
      desc: 'Explained MCQs for DBMS & SQL, Operating Systems, Networks, and OOP / System Design.',
      to: '/cs-core',
    },
    {
      num: '04',
      title: 'AI Literacy Studio',
      badge: `${counts.aiLiteracy} MCQs`,
      desc: 'Practice Bank (100), Core Mock (20), Hard v2 (20), and Scenario v3 (20) across 4 AI syllabus pillars.',
      to: '/ai-literacy',
    },
    {
      num: '05',
      title: 'Mock Exam',
      badge: `${EXAM_META.totalQuestions} Qs · ${EXAM_META.totalMinutes} mins`,
      desc: 'Shuffled Sprint (30m), Half (60m), or Full (120m) mock with calculator and answer review.',
      to: '/exam',
    },
  ];

  return (
    <div className="container home-page">
      <section className="hero">
        <span className="tag">Placement Prep Hub</span>
        <h1 className="hero-title">
          <span className="highlight">Master the fundamentals,</span> conquer the summit.
        </h1>
        <p className="muted">
          Aptitude guides, Technical &amp; CS Core banks, AI Literacy mocks, bookmarks, and shuffled timed exams synced with MongoDB.
        </p>
        <div className="hero-actions">
          <Link to="/aptitude" className="btn btn-primary">Start Practicing →</Link>
          <Link to="/exam" className="btn btn-outline">Take Mock Exam</Link>
        </div>
      </section>

      <section className="stats-grid">
        {stats.map((s) => (
          <div className="card stat-card" key={s.label}>
            <div className="stat-num">{s.value}</div>
            <div className="muted">{s.label}</div>
          </div>
        ))}
      </section>

      <section className="modules-section">
        <h2>Modules</h2>
        <div className="modules-grid">
          {modules.map((m) => (
            <Link to={m.to} key={m.num} className="card module-card">
              <div className="module-top">
                <span className="muted">{m.num}</span>
                <span className="tag">{m.badge}</span>
              </div>
              <h3>{m.title}</h3>
              <p className="muted">{m.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
