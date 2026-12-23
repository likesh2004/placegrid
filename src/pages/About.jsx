import { useState } from 'react';
import './About.css';

const PLATFORM_FEATURES = [
  {
    title: 'Aptitude Guide',
    desc: '27 topic-wise concept sheets covering formulas, step-by-step methods, worked examples, and practice questions.',
  },
  {
    title: 'Mock Exam',
    desc: 'Timed, sequentially locked sections with an on-screen calculator, question palette, and post-exam review.',
  },
  {
    title: 'Previous Year Questions',
    desc: 'Curated questions with difficulty filters, search, bookmarks, and explanations.',
  },
  {
    title: 'AI Literacy Studio',
    desc: '40 Capgemini AI Literacy MCQs across 4 pillars combining Core scenarios and Hard v2 distractor breakdowns.',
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

const COMPENSATION = [
  { name: 'Ninja', lpa: '3.36 LPA', desc: 'Standard entry package for Foundation qualifiers.' },
  { name: 'Digital', lpa: '7.0 LPA', desc: 'Higher package unlocked by clearing Advanced section cutoffs.' },
  { name: 'Prime', lpa: '9.0 LPA', desc: 'Top-tier package for standout performers across all rounds.' },
];

const FAQS = [
  {
    q: 'Is PLACE/Grid free to use?',
    a: 'Yes, PLACE/Grid is completely free and runs entirely in your browser with no account required.',
  },
  {
    q: 'Is my progress saved?',
    a: 'Yes. Mastered aptitude topics, solved practice problems, PYQ bookmarks, AI Literacy best scores, theme preference, and mock exam attempts are saved automatically in your browser localStorage.',
  },
  {
    q: 'What is included in the AI Literacy module?',
    a: 'It combines 20 Core scenario MCQs and 20 Hard v2 multi-statement/distractor MCQs across AI Foundations, Prompting & Tools, RAG & Agents, and Responsible AI — with timed exam mode, flagging, shuffle, and PDF export.',
  },
  {
    q: 'How do I save formula or practice sheets as PDF?',
    a: 'Click the export/download button inside Aptitude, PYQ, or AI Literacy, open the downloaded HTML file in your browser, and choose Print → Save as PDF.',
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
            PLACE/Grid is a free, focused placement preparation hub designed to help students prepare for the TCS NQT and Capgemini AI Literacy assessments with structured guides, PYQs, timed mocks, and printable revision sheets.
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
            PLACE/Grid brings core aptitude revision, PYQ drilling, AI Literacy scenario practice, and timed exam simulation into one fast, distraction-free web app that remembers your progress right in the browser.
          </p>
        </section>

        <section className="about-section">
          <h2 className="about-section-title">Official TCS NQT Structure</h2>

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
          <h2 className="about-section-title">Typical TCS Role Tiers</h2>
          <div className="comp-grid">
            {COMPENSATION.map((tier) => (
              <div className="surface-card comp-card" key={tier.name}>
                <div className="comp-card-name">{tier.name}</div>
                <div className="comp-card-lpa">{tier.lpa}</div>
                <p className="comp-card-desc">{tier.desc}</p>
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
