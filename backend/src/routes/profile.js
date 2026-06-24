const express = require('express');
const router = express.Router();
const { fetchProfile, fetchContest, fetchRecentSubmissions } = require('../services/leetcode');

/**
 * GET /api/profile/:username
 * Returns combined profile + contest + recent submissions
 */
router.get('/:username', async (req, res) => {
  const { username } = req.params;

  if (!username || !/^[a-zA-Z0-9_-]+$/.test(username)) {
    return res.status(400).json({ error: 'Invalid username format.' });
  }

  try {
    // Fetch profile first (required), then contest + recent in parallel (optional)
    const profile = await fetchProfile(username);

    const [contestData, recentSubmissions] = await Promise.all([
      fetchContest(username),
      fetchRecentSubmissions(username),
    ]);

    return res.json({
      success: true,
      data: {
        ...profile,
        ...contestData,
        recentSubmissions,
      },
    });
  } catch (err) {
    console.error(`[GET /api/profile/${username}]`, err.message);

    const status =
      err.message.includes('No LeetCode user') ? 404 :
      err.message.includes('rate') || err.message.includes('429') ? 429 :
      500;

    return res.status(status).json({
      error: status === 404
        ? `No LeetCode user found with username "${username}". Check the spelling and try again.`
        : status === 429
        ? 'LeetCode API rate limit reached. Please wait a moment and try again.'
        : 'Failed to fetch LeetCode profile. Please try again.',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined,
    });
  }
});

module.exports = router;
