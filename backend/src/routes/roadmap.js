const express = require('express');
const router = express.Router();
const { generateContent, parseGeminiJSON } = require('../config/gemini');

/**
 * POST /api/roadmap
 * Generates a personalized 7-day DSA study plan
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
  } = profileData;

  const level =
    totalSolved < 50 ? 'Beginner' :
    totalSolved < 150 ? 'Intermediate' :
    totalSolved < 300 ? 'Advanced' : 'Expert';

  const topicSummary = topics.length
    ? topics.slice(0, 8).map(t => `${t.tagName}(${t.problemsSolved})`).join(', ')
    : 'General DSA';

  const prompt = `You are a DSA interview coach. Create a personalized 7-day study plan.

Student: ${username} | Level: ${level}
Solved: ${totalSolved} total (E:${easySolved} M:${mediumSolved} H:${hardSolved})
Top topics: ${topicSummary}

Generate a tailored plan targeting weak areas for a ${level} student.
For each day include 2-3 real LeetCode problems with accurate slugs.

Respond with ONLY a JSON array of exactly 7 objects (no markdown, no preamble):
[
  {
    "day": 1,
    "topic": "<DSA topic>",
    "focus": "<what to study today>",
    "problems": [
      { "title": "<problem name>", "difficulty": "<Easy|Medium|Hard>", "url": "https://leetcode.com/problems/<slug>/" }
    ],
    "tip": "<one practical tip>",
    "estimatedTime": "<e.g. 2-3 hours>"
  }
]`;

  try {
    const raw = await generateContent(prompt);
    const roadmap = parseGeminiJSON(raw);

    if (!Array.isArray(roadmap)) {
      throw new Error('AI did not return a valid study plan array');
    }

    // Ensure we have exactly 7 days
    const plan = roadmap.slice(0, 7);
    if (plan.length < 7) {
      throw new Error('AI returned an incomplete study plan. Please try again.');
    }

    return res.json({ success: true, data: plan });
  } catch (err) {
    console.error('[POST /api/roadmap]', err.message);

    const status =
      err.message.includes('API key') ? 503 :
      err.message.includes('quota') || err.message.includes('429') ? 429 :
      500;

    return res.status(status).json({
      error: status === 503
        ? err.message
        : status === 429
        ? 'AI rate limit reached. Please wait a minute and try again.'
        : 'Unable to generate study plan. Please try again.',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined,
    });
  }
});

module.exports = router;
