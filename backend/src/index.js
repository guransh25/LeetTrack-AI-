require('dotenv').config();
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const profileRoutes  = require('./routes/profile');
const analyzeRoutes  = require('./routes/analyze');
const roadmapRoutes  = require('./routes/roadmap');
const resumeRoutes   = require('./routes/resume');
const weaknessRoutes = require('./routes/weakness');

const app  = express();
const PORT = process.env.PORT || 5000;

// ─── Rate Limiting ────────────────────────────────────────────────────────────
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please wait and try again.' },
});

// ─── CORS ─────────────────────────────────────────────────────────────────────
const allowedOrigins = [
  process.env.FRONTEND_URL,
  'https://leet-track-ai.vercel.app',
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:3000',
].filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      console.log('Blocked Origin:', origin);

      return callback(
        new Error(`CORS: origin ${origin} is not allowed`)
      );
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
    credentials: false,
  })
);

// ─── Body Parsing ─────────────────────────────────────────────────────────────
app.use(express.json({ limit: '10kb' }));

// ─── Request Logging (dev only) ───────────────────────────────────────────────
if (process.env.NODE_ENV !== 'production') {
  app.use((req, _res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next();
  });
}

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use('/api/profile',        limiter, profileRoutes);
app.use('/api/analyze',        limiter, analyzeRoutes);
app.use('/api/roadmap',        limiter, roadmapRoutes);
app.use('/api/resume-bullets', limiter, resumeRoutes);
app.use('/api/weakness',       limiter, weaknessRoutes);

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => {
  const groqKey   = process.env.GROQ_API_KEY   || '';
  const geminiKey = process.env.GEMINI_API_KEY || '';

  const groqOk   = groqKey   && !groqKey.startsWith('ADD_YOUR');
  const geminiOk = geminiKey && !geminiKey.startsWith('ADD_YOUR');

  const provider = groqOk ? 'Groq ✅' : geminiOk ? 'Gemini ✅' : 'None ⚠️  — add GROQ_API_KEY';

  res.json({
    status:    'ok',
    message:   'LeetTrack AI backend running',
    aiProvider: provider,
    groqKey:   groqOk   ? 'configured ✅' : 'not set',
    geminiKey: geminiOk ? 'configured ✅' : 'not set',
    env:       process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString(),
  });
});

// ─── 404 ──────────────────────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('[Unhandled Error]', err.message);
  res.status(500).json({ error: 'Internal server error' });
});

// ─── Start ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Backend running → http://localhost:${PORT}`);
  console.log(`🔍 Health check  → http://localhost:${PORT}/health`);

  const groqKey   = process.env.GROQ_API_KEY   || '';
  const geminiKey = process.env.GEMINI_API_KEY || '';
  const groqOk    = groqKey   && !groqKey.startsWith('ADD_YOUR');
  const geminiOk  = geminiKey && !geminiKey.startsWith('ADD_YOUR');

  if (!groqOk && !geminiOk) {
    console.warn('\n⚠️  No AI API key found! AI features will not work.');
    console.warn('   RECOMMENDED → Get a FREE Groq key: https://console.groq.com/keys');
    console.warn('   Then add to backend/.env: GROQ_API_KEY=gsk_...\n');
  } else if (groqOk) {
    console.log(`✅ AI Provider: Groq (${process.env.GROQ_MODEL || 'llama-3.3-70b-versatile'})\n`);
  } else {
    console.log('✅ AI Provider: Google Gemini 1.5 Flash\n');
  }
});

module.exports = app;
