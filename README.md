# PLACE/Grid — Placement Prep Hub

Full-stack placement preparation platform using **React + Vite**, **Express (`backend/`)**, **MongoDB**, and **Better Auth (Email OTP via Resend)**.

## Structure

- `src/` — React frontend (auth-gated portal, Aptitude, Technical, CS Core, AI Literacy, Bookmarks, Mock Exam)
- `backend/` — Express API, Better Auth email OTP server, MongoDB connection, and `seed-data/` JSON files

## Environment Variables (`backend/.env`)

Copy `backend/.env.example` to `backend/.env` and fill in:

```env
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority
MONGODB_DB=placegrid
BETTER_AUTH_SECRET=<random-32-byte-secret>
BETTER_AUTH_URL=http://localhost:5000
FRONTEND_URL=http://localhost:5173
RESEND_API_KEY=<your-resend-api-key>
RESEND_FROM_EMAIL=PLACE/Grid <onboarding@resend.dev>
PORT=5000
```

Set those same keys (with `BETTER_AUTH_URL=https://placegrid.vercel.app` and `FRONTEND_URL=https://placegrid.vercel.app`) in **Vercel Project Settings → Environment Variables** before deploying.

## Local Setup

```bash
# 1. Install dependencies
npm install
cd backend && npm install

# 2. Seed MongoDB (uploads all 495 MCQs + 27 topics + bookmark index)
npm run seed

# 3. Start backend (http://localhost:5000)
npm run dev

# 4. In another terminal, start frontend (http://localhost:5173)
cd ..
npm run dev
```

## Build

```bash
npm run build
```

Includes `vercel.json` configured with **Vercel Services** (Beta) to serve the Vite frontend and `backend/index.js` Express API together under `/api/*`.
