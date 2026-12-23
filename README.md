# PLACE/Grid — Placement Prep & AI Literacy Hub

A fast, distraction-free React + Vite preparation platform for **aptitude exams, mock assessments, and AI Literacy**.

## Features

- **Aptitude Guide** — 27 topics across Numerical, Reasoning, Verbal, and Advanced sections with search, category tabs, step-by-step practice reveals, mastered-topic tracking (`localStorage`), and a downloadable printable **Formula Sheet**.
- **Technical Assessment** — 100 balanced MCQs (Q1–Q100) across Programming Logic, Data Structures & Algorithms, Software Engineering, and Modern Engineering with Practice/Exam modes, shuffle (questions + options), flagging (`F`), keyboard shortcuts, collapsible 100-question grid, per-section score bars, best-score tracking, and printable export.
- **AI Literacy Mock Studio** — 140 combined AI Literacy MCQs (**Practice Bank: 100** + **Core Mock: 20** + **Hard v2: 20**) across 4 syllabus pillars with Practice/Exam modes, shuffle (questions + options), flagging (`F`), keyboard shortcuts (`1–4` / `A–D`, `←`/`→`), multi-statement prompts, why-each-option-fails breakdowns, pillar score charts, best-score tracking, and printable export.
- **Timed Mock Exam** — 90-question, 120-minute randomized simulation drawing a fresh stratified shuffle of 30 Aptitude + 30 Technical Assessment + 30 AI Literacy MCQs (40 mins each, shuffled A/B/C/D options) on every open/retake, safe expression-parser calculator, question palette, attempt history, and post-exam **Answer Review**.
- **Unified Design System** — Cohesive dark/light slate-indigo theme, shared components/buttons, and responsive mobile drawers across every page.

## Tech Stack

- React 19
- React Router 7
- Vite 8
- Pure CSS with shared design tokens

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deployment

Includes `vercel.json` with SPA rewrites for seamless client-side routing on Vercel.
