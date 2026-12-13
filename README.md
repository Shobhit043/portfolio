# Shobhit Choudhry — Developer Portfolio

A full-stack developer portfolio built with **React, TypeScript, Tailwind CSS, shadcn/ui, Motion, Node.js, Express.js, and Resend**.

## Project Structure

```text
portfolio/
├── client/          # Vite + React + TypeScript + Tailwind CSS v4 + shadcn/ui + Motion
├── server/          # Express.js API + Resend email delivery + Resume endpoint
├── Resume.pdf       # Served at /api/resume
└── README.md
```

## Features

- **Portfolio Sections**: Home, About, Skills, Projects (with dedicated `/projects/:slug` case study pages), Experience, Education & Achievements, and Contact.
- **Direct Email Contact Form**: `POST /api/contact` validates and sanitizes inputs with `zod`, applies rate limiting and honeypot spam protection, and sends messages directly to your email via **Resend** with `replyTo` set to the visitor's email.
- **Resume Endpoint**: `GET /api/resume` serves `Resume.pdf` directly from the workspace root.
- **Accessible Light & Dark Mode**: Respects system preference by default (`color-scheme: light dark`) with a persistent header toggle.

## Local Setup

### 1. Backend (`server/`)

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

Environment variables (`server/.env`):

- `PORT` — API port (default: `5000`)
- `CLIENT_ORIGIN` — Comma-separated allowed CORS origins (default: `http://localhost:5173,http://127.0.0.1:5173`)
- `RESEND_API_KEY` — Your Resend API key (`re_...`)
- `CONTACT_EMAIL` — Destination email address where contact messages are delivered
- `RESEND_FROM_EMAIL` — Verified sender address in Resend (e.g. `Portfolio Contact <contact@yourdomain.com>` or `Portfolio Contact <onboarding@resend.dev>` for testing)

### 2. Frontend (`client/`)

```bash
cd client
npm install
npm run dev
```

The Vite dev server runs at `http://localhost:5173` and proxies `/api/*` requests to `http://localhost:5000`.

For separate-origin deployments, set `VITE_API_URL` in `client/.env` to your deployed backend URL.

## Verification Commands

```bash
cd client
npm run typecheck
npm run lint
npm run build
```

## Deployment

1. **Backend (`server/`)**: Deploy to Render, Railway, or Fly.io (Node.js 20+). Configure `RESEND_API_KEY`, `CONTACT_EMAIL`, `RESEND_FROM_EMAIL`, and `CLIENT_ORIGIN` (your frontend origin).
2. **Frontend (`client/`)**: Run `npm run build` and deploy `client/dist/` to Vercel, Netlify, or Cloudflare Pages, setting `VITE_API_URL` to your deployed backend URL.
