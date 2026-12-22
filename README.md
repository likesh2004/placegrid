# PLACE/Grid — TCS NQT Prep Hub

A fast, distraction-free React + Vite preparation platform for the TCS National Qualifier Test (NQT).

## Features

- **Aptitude Guide** — 27 topics across Numerical, Reasoning, Verbal, and Advanced sections with search, category tabs, step-by-step practice reveals, mastered-topic tracking (`localStorage`), and a downloadable printable **Formula Sheet**.
- **Timed Mock Exam** — 55-question, 3-section sequential simulation (Numerical, Reasoning, Verbal) with countdown timers, a safe expression-parser calculator, question palette, attempt history, and a post-exam **Answer Review**.
- **Previous Year Questions (PYQ Bank)** — 35 curated questions with search, difficulty/category filters, persistent bookmarks, accuracy stats, static reference snippets, and printable practice-set export.
- **Dark & Light Themes** — Persistent theme toggle with responsive mobile navigation and drawers across all pages.

> Note: The former in-browser Coding IDE was removed to keep the project lightweight and client-side with zero backend dependencies.

## Tech Stack

- React 19
- React Router 7
- Vite 8
- Pure CSS with theme variables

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
