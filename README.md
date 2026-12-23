# PLACE/Grid — Placement Prep & AI Literacy Hub

A fast, distraction-free React + Vite preparation platform for **aptitude exams, mock assessments, and AI Literacy**.

## Features

- **Aptitude Guide & Practice MCQs** — 27 concept/formula guides across Numerical, Reasoning, Verbal, and Advanced sections with search, step-by-step reveals, mastery tracking (`localStorage`), and printable **Formula Sheet**, plus a **155-MCQ Practice Bank** (55 Core + 100 Hard multi-step problems) with set/category filters, Practice/Exam modes, shuffle, flagging (`F`), shortcuts, explanations, and PDF export.
- **Technical Assessment** — 100 balanced MCQs (Q1–Q100) across Programming Logic, Data Structures & Algorithms, Software Engineering, and Modern Engineering with Practice/Exam modes, shuffle (questions + options), flagging (`F`), keyboard shortcuts, collapsible 100-question grid, per-section score bars, best-score tracking, and printable export.
- **CS Core Fundamentals** — 100 explained MCQs (Q1–Q100) across DBMS & SQL, Operating Systems, Computer Networks, and OOP & System Design Basics with Practice/Exam modes, shuffle, flagging (`F`), keyboard shortcuts, collapsible grid, per-section score bars, best-score tracking, and printable export.
- **AI Literacy Mock Studio** — 140 combined AI Literacy MCQs (**Practice Bank: 100** + **Core Mock: 20** + **Hard v2: 20**) across 4 syllabus pillars with Practice/Exam modes, shuffle (questions + options), flagging (`F`), keyboard shortcuts (`1–4` / `A–D`, `←`/`→`), multi-statement prompts, why-each-option-fails breakdowns, pillar score charts, best-score tracking, and printable export.
- **Timed Mock Exam** — Sprint (30 Qs / 30m), Half Mock (45 Qs / 60m), and Full Mock (90 Qs / 120m) randomized simulations drawing fresh stratified shuffles from Aptitude (155 pool), Technical Assessment (100), and AI Literacy (140), with session resume, keyboard shortcuts, calculator, question palette, attempt history with section chips, and filterable **Answer Review**.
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
