import { useState } from 'react';
import './About.css';

const PLATFORM_FEATURES = [
  { title: 'Aptitude Guide', desc: '27 topic-wise concept sheets covering formulas, step-by-step methods, worked examples, and practice questions.' },
  { title: 'Mock Exam', desc: 'Timed, sequentially locked sections with an on-screen calculator, question palette, and post-exam review.' },
  { title: 'Previous Year Questions', desc: 'Curated questions with difficulty filters, search, bookmarks, and explanations.' },
  { title: 'Printable Formula Sheets', desc: 'One-click downloadable HTML sheets formatted for clean browser printing or PDF export.' },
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
    a: 'Yes. Mastered aptitude topics, solved practice problems, PYQ bookmarks, theme preference, and mock exam attempts are saved automatically in your browser localStorage.',
  },
  {
    q: 'How does the mock exam compare to the real TCS NQT?',
    a: 'It mirrors the sequential section-lock workflow, per-section countdown timers, on-screen calculator, and question palette. Note that the official Advanced Coding round is not embedded here — this hub focuses on aptitude, reasoning, verbal, PYQs, and mock testing.',
  },
  {
    q: 'How do I save the formula sheet as a PDF?',
    a: 'Click "Download Formula Sheet" in the Aptitude Guide, open the downloaded HTML file in your browser, and click "Print / Save as PDF".',
  },
];

export default function About() {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (idx) => {
    setOpenFaq((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="about-page" id="about-page">
      <div className="about-inner">
        <header className="about-header">
          <h1 className="about-title">About PLACE/Grid</h1>
          <p className="about-desc">
            PLACE/Grid (TCS NQT Prep Hub) is a free, focused preparation platform designed to help students master the TCS National Qualifier Test with structured aptitude guides, previous year questions, printable formula sheets, and timed mock exams.
          </p>
        </header>

        <section className="about-overview">
          <h2 className="about-section-title">Platform Overview</h2>
          <div className="about-grid">
            {PLATFORM_FEATURES.map((f) => (
              <div className="about-card" key={f.title}>
                <h3 className="about-card-title">{f.title}</h3>
                <p className="about-card-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="about-why">
          <h2 className="about-section-title">Why This Platform?</h2>
          <p className="about-why-text">
            Most TCS NQT preparation material is scattered across multiple websites, disjointed PDFs, and long video playlists.
          </p>
          <p className="about-why-text">
            PLACE/Grid brings core aptitude revision, PYQ drilling, and timed exam simulation into one fast, distraction-free web app that remembers your progress right in the browser.
          </p>
        </section>

        <section className="about-exam">
          <h2 className="about-section-title">Official Exam Structure</h2>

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

        <section className="about-comp">
          <h2 className="about-section-title">Typical TCS Role Tiers</h2>
          <div className="comp-grid">
            {COMPENSATION.map((tier) => (
              <div className="comp-card" key={tier.name}>
                <div className="comp-card-name">{tier.name}</div>
                <div className="comp-card-lpa">{tier.lpa}</div>
                <p className="comp-card-desc">{tier.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="about-faq">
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

        <div className="about-builder">
          <div className="about-builder-label">Built by</div>
          <div className="about-builder-name">LIKESH KUMAR SAHU</div>
          <p className="about-builder-bio">
            PLACE/Grid was built to give students a clean, fast, and centralized hub for TCS NQT preparation.
          </p>
        </div>
      </div>
    </div>
  );
}
