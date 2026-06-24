const express = require('express');
const router = express.Router();
const { generateContent, parseGeminiJSON } = require('../config/gemini');

/**
 * POST /api/analyze
 * Returns AI analysis: readiness score, strong/weak topics, suggestions
 */
router.post('/', async (req, res) => {
  const { profileData } = req.body;

  if (!profileData || typeof profileData !== 'object') {
    return res.status(400).json({
      error: 'Request body must include a profileData object.',
    });
  }

  const {
    username = 'unknown',
    totalSolved = 0,
    easySolved = 0,
    mediumSolved = 0,
    hardSolved = 0,
    topics = [],
    contestRating,
    contestsAttended = 0,
  } = profileData;

  const topicLines = topics.length
    ? topics.slice(0, 12).map(t => `  - ${t.tagName}: ${t.problemsSolved} solved`).join('\n')
    : '  - No topic breakdown available';

  // Keep prompt short and strict — reduces chance of Gemini adding preamble text
  const prompt = `You are a software engineering interview coach analyzing a LeetCode profile.

Profile data:
- Username: ${username}
- Total Solved: ${totalSolved} (Easy: ${easySolved}, Medium: ${mediumSolved}, Hard: ${hardSolved})
- Contest Rating: ${contestRating ?? 'N/A'} | Contests: ${contestsAttended}
- Topic breakdown:
${topicLines}

Respond with ONLY a valid JSON object matching this schema (no markdown, no extra text):
{
  "interviewReadiness": {
    "score": <integer 0-100>,
    "level": "<Beginner|Intermediate|Advanced|Expert>",
    "summary": "<2-3 sentence honest assessment>"
  },
  "strongestTopics": [
    { "topic": "<name>", "reason": "<why strong>" }
  ],
  "weakestTopics": [
    { "topic": "<name>", "reason": "<what to improve>" }
  ],
  "improvementSuggestions": [
    "<actionable suggestion 1>",
    "<actionable suggestion 2>",
    "<actionable suggestion 3>",
    "<actionable suggestion 4>"
  ],
  "keyInsight": "<one powerful insight about this person's coding journey>"
}`;

  try {
    const raw = await generateContent(prompt);
    const analysis = parseGeminiJSON(raw);

    // Basic shape validation
    if (!analysis.interviewReadiness || !Array.isArray(analysis.strongestTopics)) {
      throw new Error('AI response is missing required fields');
    }

    return res.json({ success: true, data: analysis });
  } catch (err) {
    console.error('[POST /api/analyze]', err.message);

    const status =
      err.message.includes('API key') ? 503 :
      err.message.includes('quota') || err.message.includes('429') ? 429 :
      500;

    return res.status(status).json({
      error: status === 503
        ? err.message
        : status === 429
        ? 'AI rate limit reached. Please wait a minute and try again.'
        : 'Unable to generate AI analysis. Please try again.',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined,
    });
  }
});

module.exports = router;
