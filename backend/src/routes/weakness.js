const express = require('express');
const router = express.Router();
const { generateContent, parseGeminiJSON } = require('../config/gemini');

router.post('/', async (req, res) => {
  const { profileData } = req.body;
  if (!profileData || typeof profileData !== 'object') {
    return res.status(400).json({ error: 'Request body must include a profileData object.' });
  }

  const {
    username = 'unknown',
    totalSolved = 0,
    easySolved = 0,
    mediumSolved = 0,
    hardSolved = 0,
    topics = [],
    contestRating,
  } = profileData;

  const topicLines = topics.length
    ? topics.slice(0, 15).map(t => `  - ${t.tagName}: ${t.problemsSolved} solved`).join('\n')
    : '  - No topic data available (general practice assumed)';

  const prompt = `You are an expert software engineering interview coach performing a detailed weakness analysis.

Student LeetCode Profile:
- Username: ${username}
- Total Solved: ${totalSolved}
- Easy: ${easySolved}, Medium: ${mediumSolved}, Hard: ${hardSolved}
- Contest Rating: ${contestRating ?? 'Not participated'}
- Topic practice:
${topicLines}

Standard SWE interview topic checklist: Arrays, Strings, Linked Lists, Binary Trees, Binary Search Trees, Graphs, Dynamic Programming, Backtracking, Binary Search, Heaps, Stack, Queue, Tries, Sliding Window, Two Pointers, Bit Manipulation, Math, Greedy.

Analyze this profile and respond with ONLY valid JSON matching this exact structure:
{
  "weakAreas": [
    { "topic": "Dynamic Programming", "severity": "Critical", "reason": "Brief explanation" },
    { "topic": "Graphs", "severity": "Moderate", "reason": "Brief explanation" }
  ],
  "strongAreas": [
    { "topic": "Arrays", "reason": "Brief explanation" },
    { "topic": "Strings", "reason": "Brief explanation" }
  ],
  "missingTopics": ["Topic1", "Topic2"],
  "interviewReadiness": {
    "score": 72,
    "assessment": "Two sentences maximum."
  },
  "focusPlan": [
    "Specific action 1",
    "Specific action 2",
    "Specific action 3",
    "Specific action 4"
  ]
}

Severity must be exactly: "Critical", "Moderate", or "Minor".
IMPORTANT: Return ONLY the JSON object above. No markdown, no preamble text.`;

  try {
    const raw = await generateContent(prompt);
    const parsed = parseGeminiJSON(raw);

    // Gracefully handle any missing/renamed fields Gemini might use
    const safeData = {
      weakAreas: (Array.isArray(parsed.weakAreas)        ? parsed.weakAreas        :
                  Array.isArray(parsed.weaknesses)        ? parsed.weaknesses        :
                  Array.isArray(parsed.weak_areas)        ? parsed.weak_areas        : []),
      strongAreas: (Array.isArray(parsed.strongAreas)    ? parsed.strongAreas      :
                    Array.isArray(parsed.strengths)       ? parsed.strengths         :
                    Array.isArray(parsed.strong_areas)    ? parsed.strong_areas      : []),
      missingTopics: (Array.isArray(parsed.missingTopics)? parsed.missingTopics     :
                      Array.isArray(parsed.missing)       ? parsed.missing           : []),
      interviewReadiness: (parsed.interviewReadiness     || parsed.readiness        ||
                           { score: 50, assessment: 'Analysis complete.' }),
      focusPlan: (Array.isArray(parsed.focusPlan)        ? parsed.focusPlan        :
                  Array.isArray(parsed.recommendations)  ? parsed.recommendations  :
                  Array.isArray(parsed.actions)          ? parsed.actions           : []),
    };

    return res.json({ success: true, data: safeData });
  } catch (err) {
    console.error('[POST /api/weakness]', err.message);
    const status =
      err.message.includes('API key') ? 503 :
      err.message.includes('quota') || err.message.includes('429') ? 429 : 500;
    return res.status(status).json({
      error: status === 503 ? err.message :
             status === 429 ? 'AI rate limit reached. Please wait a minute and try again.' :
             'Unable to generate weakness analysis. Please try again.',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined,
    });
  }
});

module.exports = router;
