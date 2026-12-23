import { useState } from 'react';
import './About.css';

const PLATFORM_FEATURES = [
  {
    title: 'Aptitude Guide',
    desc: '27 topic-wise concept sheets (formulas, methods, worked examples) plus 155 explained Practice MCQs (55 Core + 100 exam-tough problems) with timed mode, shuffle, flagging, and PDF export.',
  },
  {
    title: 'Technical Assessment',
    desc: '100 balanced MCQs (Q1–Q100) across Programming Logic, DSA, Software Engineering, and Modern Engineering with timed mode, shuffle, flagging, and PDF export.',
  },
  {
    title: 'CS Core Fundamentals',
    desc: '100 explained MCQs (Q1–Q100) covering DBMS & SQL, Operating Systems, Computer Networks, and OOP & System Design Basics with timed mode, shuffle, flagging, and PDF export.',
  },
  {
    title: 'AI Literacy Studio',
    desc: '140 AI Literacy MCQs across 4 pillars combining the Practice Bank (100), Core Mock (20), and Hard v2 (20) distractor breakdowns.',
  },
  {
    title: 'Mock Exam',
    desc: 'Randomized mock exam (Sprint 30m, Half 60m, or Full 90 Qs / 120m) sampled from Aptitude (155 pool), Technical Assessment (100), and AI Literacy (140), with session resume, shortcuts, calculator, and review filters.',
  },
];

const EXAM_STRUCTURE = {
  foundation: {
    label: 'Foundation Section (75 mins)',
    parts: [
      { name: 'Part A: Numerical Ability', qs: '20 Questions', time: '25 mins' },
      { name: 'Part B: Verbal Ability', qs: '25 Questions', time: '25 mins' },
      { name: 'Part C: Reasoning Ability', qs: '20 Questions', time: '25 mins' },
    ],
  },
  advanced: {
    label: 'Advanced Section (115 mins — official exam)',
    parts: [
      { name: 'Part A: Advanced Quantitative & Reasoning', qs: '15 Questions', time: '25 mins' },
      { name: 'Part B: Advanced Coding (practice externally)', qs: '2 Questions', time: '90 mins' },
    ],
  },
};

const FAQS = [
  {
    q: 'Is PLACE/Grid free to use?',
    a: 'Yes, PLACE/Grid is completely free and runs entirely in your browser with no account required.',
  },
  {
    q: 'Is my progress saved?',
    a: 'Yes. Mastered aptitude topics, solved practice problems, AI Literacy and Technical best scores, theme preference, and mock exam attempts are saved automatically in your browser localStorage.',
  },
  {
    q: 'What is included in the AI Literacy module?',
    a: 'It combines a 100-MCQ Practice Bank, 20 Core scenario MCQs, and 20 Hard v2 multi-statement/distractor MCQs (140 total) across AI Foundations, Prompting & Tools, RAG & Agents, and Responsible AI — with timed exam mode, flagging, shuffle, and PDF export.',
  },
  {
    q: 'How do I save formula or practice sheets as PDF?',
    a: 'Click the export/download button inside Aptitude, Technical Assessment, CS Core Fundamentals, or AI Literacy, open the downloaded HTML file in your browser, and choose Print → Save as PDF.',
  },
];

export default function About() {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (idx) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="about-page" id="about-page">
      <div className="container about-inner">
        <header className="about-header">
          <span className="section-eyebrow">About the Platform</span>
          <h1 className="about-title">About PLACE/Grid</h1>
          <p className="about-desc">
            PLACE/Grid is a free, focused placement preparation hub designed to help students prepare for aptitude assessments, technical fundamentals, and AI Literacy tests with structured guides, timed mocks, and printable revision sheets.
          </p>
        </header>

        <section className="about-section">
          <h2 className="about-section-title">Platform Overview</h2>
          <div className="about-grid">
            {PLATFORM_FEATURES.map((f) => (
              <div className="surface-card about-card" key={f.title}>
                <h3 className="about-card-title">{f.title}</h3>
                <p className="about-card-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="about-section">
          <h2 className="about-section-title">Why This Platform?</h2>
          <p className="about-why-text">
            Most placement preparation material is scattered across multiple websites, disjointed PDFs, and long video playlists.
          </p>
          <p className="about-why-text">
            PLACE/Grid brings core aptitude revision, technical MCQ drilling, AI Literacy scenario practice, and timed exam simulation into one fast, distraction-free web app that remembers your progress right in the browser.
          </p>
        </section>

        <section className="about-section">
          <h2 className="about-section-title">Typical Assessment Structure</h2>

          <div className="exam-group-label">{EXAM_STRUCTURE.foundation.label}</div>
          <div className="exam-sections">
            {EXAM_STRUCTURE.foundation.parts.map((part) => (
              <div className="exam-section-row" key={part.name}>
                <span className="exam-section-name">{part.name}</span>
                <span className="exam-section-qs">{part.qs}</span>
                <span className="exam-section-time">{part.time}</span>
              </div>
            ))}
          </div>

          <div className="exam-group-label">{EXAM_STRUCTURE.advanced.label}</div>
          <div className="exam-sections">
            {EXAM_STRUCTURE.advanced.parts.map((part) => (
              <div className="exam-section-row" key={part.name}>
                <span className="exam-section-name">{part.name}</span>
                <span className="exam-section-qs">{part.qs}</span>
                <span className="exam-section-time">{part.time}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="about-section">
          <h2 className="about-section-title">Frequently Asked Questions</h2>
          <div className="faq-list">
            {FAQS.map((faq, i) => (
              <div className={`faq-item ${openFaq === i ? 'open' : ''}`} key={faq.q}>
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => toggleFaq(i)}
                  aria-expanded={openFaq === i}
                >
                  <span>{faq.q}</span>
                  <span className="faq-chevron" aria-hidden="true">▼</span>
                </button>
                <div className="faq-answer">
                  <div className="faq-answer-inner">{faq.a}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="surface-card about-builder">
          <div className="about-builder-label">Built by</div>
          <div className="about-builder-name">LIKESH KUMAR SAHU</div>
          <p className="about-builder-bio">
            PLACE/Grid was built to give students a clean, cohesive, and centralized hub for placement preparation.
          </p>
        </div>
      </div>
    </div>
  );
}
