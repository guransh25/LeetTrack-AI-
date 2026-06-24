/**
 * AI Provider Config — supports Groq (recommended, free) and Google Gemini.
 *
 * Priority:
 *   1. GROQ_API_KEY   → uses Groq (Llama 3.3 70B) — free, fast, reliable JSON
 *   2. GEMINI_API_KEY → uses Google Gemini 1.5 Flash
 *   3. Neither set    → throws a clear error on any AI call
 *
 * Get free Groq key: https://console.groq.com/keys
 * Get Gemini key:    https://aistudio.google.com/apikey
 */

const Groq = require('groq-sdk');

// ── Detect provider at startup ─────────────────────────────────────────────────
const GROQ_KEY   = process.env.GROQ_API_KEY   || '';
const GEMINI_KEY = process.env.GEMINI_API_KEY || '';

const PROVIDER =
  GROQ_KEY   && !GROQ_KEY.startsWith('ADD_YOUR')   ? 'groq'   :
  GEMINI_KEY && !GEMINI_KEY.startsWith('ADD_YOUR')  ? 'gemini' : 'none';

if (process.env.NODE_ENV !== 'test') {
  console.log(`[AI] Provider: ${PROVIDER === 'groq'   ? '✅ Groq (Llama 3.3 70B)'     :
                                  PROVIDER === 'gemini' ? '✅ Google Gemini 1.5 Flash'  :
                                  '⚠️  NONE — add GROQ_API_KEY to backend/.env'}`);
}

// ── Groq ───────────────────────────────────────────────────────────────────────
async function generateWithGroq(prompt) {
  const groq = new Groq({ apiKey: GROQ_KEY });

  const res = await groq.chat.completions.create({
    model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
    temperature: 0.25,
    max_tokens: 2048,
    // 🔑 This forces Groq to ALWAYS return valid JSON — eliminates parsing errors
    response_format: { type: 'json_object' },
    messages: [
      {
        role: 'system',
        content:
          'You are a JSON API for a coding analytics platform. ' +
          'Always respond with a single valid JSON object only. ' +
          'Never include markdown, code fences, preamble, or explanatory text outside the JSON.',
      },
      { role: 'user', content: prompt },
    ],
  });

  const text = res.choices[0]?.message?.content;
  if (!text) throw new Error('Groq returned an empty response.');
  return text;
}

// ── Gemini ─────────────────────────────────────────────────────────────────────
async function generateWithGemini(prompt) {
  // Lazy-require so we don't crash if @google/generative-ai is missing
  let GoogleGenerativeAI;
  try {
    ({ GoogleGenerativeAI } = require('@google/generative-ai'));
  } catch {
    throw new Error('@google/generative-ai is not installed. Run: npm install @google/generative-ai');
  }

  const genAI = new GoogleGenerativeAI(GEMINI_KEY);
  const model = genAI.getGenerativeModel({
    model: 'gemini-1.5-flash',
    generationConfig: { temperature: 0.25, maxOutputTokens: 2048 },
  });

  const result = await model.generateContent(prompt);
  const text   = result.response.text();
  if (!text) throw new Error('Gemini returned an empty response.');
  return text;
}

// ── Public: generateContent ────────────────────────────────────────────────────
async function generateContent(prompt) {
  if (PROVIDER === 'none') {
    throw new Error(
      'No AI API key configured.\n' +
      '→ Get a FREE Groq key at https://console.groq.com/keys\n' +
      '→ Add GROQ_API_KEY=gsk_... to backend/.env and restart the server.'
    );
  }

  try {
    return PROVIDER === 'groq'
      ? await generateWithGroq(prompt)
      : await generateWithGemini(prompt);
  } catch (err) {
    // Enrich error message with provider context
    const msg = err.message || '';

    if (msg.includes('401') || msg.includes('invalid_api_key') || msg.includes('authentication'))
      throw new Error(`Invalid ${PROVIDER === 'groq' ? 'Groq' : 'Gemini'} API key. Check your key in backend/.env`);

    if (msg.includes('429') || msg.includes('rate_limit') || msg.includes('quota'))
      throw new Error('AI rate limit reached. Please wait 30 seconds and try again.');

    if (msg.includes('503') || msg.includes('overloaded') || msg.includes('unavailable'))
      throw new Error('AI service is temporarily unavailable. Please try again in a moment.');

    throw err;
  }
}

// ── Public: parseGeminiJSON ────────────────────────────────────────────────────
// With Groq, the text is already guaranteed valid JSON (response_format: json_object).
// For Gemini, we use a multi-strategy parser to handle markdown fences etc.
function parseGeminiJSON(text) {
  if (!text || typeof text !== 'string') {
    throw new Error('AI returned an empty or invalid response.');
  }

  const s = text.trim();

  // Strategy 1: Direct parse (works for Groq always, Gemini sometimes)
  try { return JSON.parse(s); } catch { /* continue */ }

  // Strategy 2: Strip markdown code fences
  const stripped = s.replace(/^```(?:json)?\s*/im, '').replace(/```\s*$/m, '').trim();
  try { return JSON.parse(stripped); } catch { /* continue */ }

  // Strategy 3: Extract first { ... } block
  const objMatch = stripped.match(/\{[\s\S]*\}/);
  if (objMatch) { try { return JSON.parse(objMatch[0]); } catch { /* continue */ } }

  // Strategy 4: Extract first [ ... ] block
  const arrMatch = stripped.match(/\[[\s\S]*\]/);
  if (arrMatch) { try { return JSON.parse(arrMatch[0]); } catch { /* continue */ } }

  throw new Error(
    `AI response could not be parsed as JSON.\n` +
    `First 120 chars: ${s.slice(0, 120)}`
  );
}

module.exports = { generateContent, parseGeminiJSON, PROVIDER };
