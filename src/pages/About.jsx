import { SHOW_PDF_EXPORT } from '../utils/exportSheets';
import './About.css';

const MODULES = [
  { title: 'Aptitude Guide', desc: '27 concept guides with formulas and worked examples, plus 155 explained MCQs (55 Core + 100 Hard).' },
  { title: 'Technical Assessment', desc: '100 MCQs across Programming Logic, DSA, Software Engineering, and Modern Engineering.' },
  { title: 'CS Core Fundamentals', desc: '100 explained MCQs covering DBMS & SQL, Operating Systems, Computer Networks, and OOP / System Design.' },
  { title: 'AI Literacy Studio', desc: '160 MCQs across AI Foundations, Prompting & Tools, RAG & Agents, and Responsible AI.' },
  { title: 'Mock Exam', desc: 'Shuffled Sprint (30m), Half (60m), or Full (90 Qs / 120m) timed mock with calculator and answer review.' },
];

const FAQS = [
  { q: 'Is PLACE/Grid free?', a: 'Yes, it runs completely in your browser with no account required.' },
  { q: 'Is progress saved?', a: 'Yes. Mastered topics, best scores, theme preference, and exam history are stored in localStorage.' },
  ...(SHOW_PDF_EXPORT
    ? [{ q: 'How do I save sheets as PDF?', a: 'Click Export PDF inside any module, open the downloaded HTML file, and print to PDF.' }]
    : []),
];

export default function About() {
  return (
    <div className="container about-page">
      <header className="about-head">
        <h1>About PLACE/Grid</h1>
        <p className="muted">
          A free, distraction-free placement prep hub combining aptitude guides, technical and CS core banks, AI Literacy mocks, and timed exams.
        </p>
      </header>

      <section>
        <h2>What&apos;s Included</h2>
        <div className="about-grid">
          {MODULES.map((m) => (
            <div key={m.title} className="card">
              <h3>{m.title}</h3>
              <p className="muted">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>FAQ</h2>
        <div className="faq-list">
          {FAQS.map((f) => (
            <details key={f.q} className="card faq-item">
              <summary>{f.q}</summary>
              <p className="muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="card about-author">
        <span className="muted">Built by</span>
        <h3>LIKESH KUMAR SAHU</h3>
      </div>
    </div>
  );
}
