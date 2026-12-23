import { Link } from 'react-router-dom';
import topics from '../data/aptitudeTopics.json';
import aptitudeMcqs from '../data/aptitudeMcqs.json';
import technical from '../data/technical.json';
import csCore from '../data/csCore.json';
import aiLiteracy from '../data/aiLiteracy.json';
import { EXAM_META } from '../data/examData';
import './Home.css';

const STATS = [
  { value: topics.length, label: 'Aptitude Topics' },
  { value: technical.length, label: 'Technical MCQs' },
  { value: csCore.length, label: 'CS Core MCQs' },
  { value: aiLiteracy.length, label: 'AI Literacy MCQs' },
  { value: EXAM_META.totalQuestions, label: 'Mock Exam Qs' },
];

const MODULES = [
  {
    num: '01',
    title: 'Aptitude Guide',
    badge: `${topics.length} Topics · ${aptitudeMcqs.length} MCQs`,
    desc: 'Concept sheets, formulas, worked examples, and a 155-MCQ practice bank (Core + Hard).',
    to: '/aptitude',
  },
  {
    num: '02',
    title: 'Technical Assessment',
    badge: `${technical.length} MCQs`,
    desc: 'Programming Logic, DSA, Software Engineering, and Modern Engineering practice bank.',
    to: '/technical',
  },
  {
    num: '03',
    title: 'CS Core Fundamentals',
    badge: `${csCore.length} MCQs`,
    desc: 'Explained MCQs for DBMS & SQL, Operating Systems, Networks, and OOP / System Design.',
    to: '/cs-core',
  },
  {
    num: '04',
    title: 'AI Literacy Studio',
    badge: `${aiLiteracy.length} MCQs`,
    desc: 'Practice Bank (100), Core Mock (20), and Hard v2 (20) across 4 AI syllabus pillars.',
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

export default function Home() {
  return (
    <div className="container home-page">
      <section className="hero">
        <span className="tag">Placement Prep Hub</span>
        <h1 className="hero-title">
          <span className="highlight">Master the fundamentals,</span> conquer the summit.
        </h1>
        <p className="muted">
          Aptitude guides, Technical &amp; CS Core banks, AI Literacy mocks, and shuffled timed exams in one fast workspace.
        </p>
        <div className="hero-actions">
          <Link to="/aptitude" className="btn btn-primary">Start Practicing →</Link>
          <Link to="/exam" className="btn btn-outline">Take Mock Exam</Link>
        </div>
      </section>

      <section className="stats-grid">
        {STATS.map((s) => (
          <div className="card stat-card" key={s.label}>
            <div className="stat-num">{s.value}</div>
            <div className="muted">{s.label}</div>
          </div>
        ))}
      </section>

      <section className="modules-section">
        <h2>Modules</h2>
        <div className="modules-grid">
          {MODULES.map((m) => (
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
