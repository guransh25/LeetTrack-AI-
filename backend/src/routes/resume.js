const express = require('express');
const router = express.Router();
const { generateContent, parseGeminiJSON } = require('../config/gemini');

/**
 * POST /api/resume-bullets
 * Generates quantified, action-verb resume bullet points.
 *
 * NOTE: Groq enforces response_format: json_object — must return an OBJECT,
 * not a bare array. So we ask for { "bullets": [...] } and extract .bullets.
 */
router.post('/', async (req, res) => {
  const { profileData } = req.body;

  if (!profileData || typeof profileData !== 'object') {
    return res.status(400).json({ error: 'Request body must include a profileData object.' });
  }

  const {
    username        = 'unknown',
    totalSolved     = 0,
    easySolved      = 0,
    mediumSolved    = 0,
    hardSolved      = 0,
    contestRating,
    contestsAttended = 0,
    topics          = [],
    topPercentage,
    ranking,
  } = profileData;

  const topTopics = topics.slice(0, 6).map(t => t.tagName).join(', ') || 'Arrays, Strings, Trees';

  const prompt = `You are a professional resume writer specializing in software engineering internship applications.

Candidate LeetCode Profile:
- Username: ${username}
- Total Problems Solved: ${totalSolved} (Easy: ${easySolved}, Medium: ${mediumSolved}, Hard: ${hardSolved})
- Contest Rating: ${contestRating ?? 'Not participated'} | Contests Attended: ${contestsAttended}
- LeetCode Ranking: ${ranking ? `#${ranking.toLocaleString()}` : 'N/A'}
- Top Percentile: ${topPercentage ? topPercentage.toFixed(1) + '%' : 'N/A'}
- Strongest Topics: ${topTopics}

Write exactly 5 resume bullet points for a software engineering internship resume.

Requirements:
1. Start each bullet with a DIFFERENT strong action verb: Solved, Demonstrated, Optimized, Applied, Achieved, Practiced, Built, Implemented, etc.
2. Mention specific numbers from the profile (${totalSolved} problems, ${mediumSolved} medium, etc.)
3. Highlight topics like: ${topTopics}
4. Keep each bullet under 200 characters — tight and punchy
5. Focus on: problem-solving, data structures, algorithms, interview readiness
6. Do NOT include the username or "LeetCode" company branding in the bullets

Respond with ONLY this JSON object (no markdown, no preamble):
{
  "bullets": [
    "Bullet 1 text here",
    "Bullet 2 text here",
    "Bullet 3 text here",
    "Bullet 4 text here",
    "Bullet 5 text here"
  ]
}`;

  try {
    const raw     = await generateContent(prompt);
    const parsed  = parseGeminiJSON(raw);

    // Support both { bullets: [...] } (Groq) and plain array (Gemini)
    const bulletsRaw =
      Array.isArray(parsed)          ? parsed          :
      Array.isArray(parsed?.bullets) ? parsed.bullets  :
      Array.isArray(parsed?.data)    ? parsed.data     : null;

    if (!bulletsRaw) {
      throw new Error(
        `AI response did not contain a bullets array. Keys found: ${Object.keys(parsed || {}).join(', ')}`
      );
    }

    const bullets = bulletsRaw
      .filter(b => typeof b === 'string' && b.trim().length > 0)
      .map(b => b.trim().replace(/^[-•*]\s*/, ''))  // strip leading dash/bullet if any
      .slice(0, 6);

    if (bullets.length === 0) {
      throw new Error('AI returned empty bullets. Please try again.');
    }

    return res.json({ success: true, data: bullets });
  } catch (err) {
    console.error('[POST /api/resume-bullets]', err.message);

    const status =
      err.message.includes('API key') ? 503 :
      err.message.includes('quota') || err.message.includes('429') ? 429 :
      500;

    return res.status(status).json({
      error: status === 503 ? err.message :
             status === 429 ? 'AI rate limit reached. Please wait a minute and try again.' :
             'Unable to generate resume bullets. Please try again.',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined,
    });
  }
});

module.exports = router;
