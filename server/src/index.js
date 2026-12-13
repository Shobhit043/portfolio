import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import contactRouter from './routes/contact.js';
import githubRouter from './routes/github.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..', '..');
const resumePath = path.join(rootDir, 'Resume.pdf');

const app = express();
const port = Number(process.env.PORT) || 5000;
const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173';

app.set('trust proxy', 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);
app.use(
  cors({
    origin: clientOrigin.split(',').map((origin) => origin.trim()).filter(Boolean),
    methods: ['GET', 'POST', 'OPTIONS'],
  })
);
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req, res) => {
  const emailConfigured = Boolean(
    process.env.RESEND_API_KEY?.trim() &&
      process.env.CONTACT_EMAIL?.trim() &&
      process.env.RESEND_FROM_EMAIL?.trim()
  );
  res.json({
    ok: true,
    emailConfigured,
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/resume', (_req, res) => {
  if (!fs.existsSync(resumePath)) {
    return res.status(404).json({ error: 'Resume file not found.' });
  }
  return res.sendFile(resumePath);
});

app.use('/api/contact', contactRouter);
app.use('/api/github', githubRouter);

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(port, () => {
  console.info(`[server] Listening on http://localhost:${port}`);
});
