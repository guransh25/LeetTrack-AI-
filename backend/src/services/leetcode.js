const axios = require('axios');

const LEETCODE_GQL = 'https://leetcode.com/graphql';

const headers = {
  'Content-Type': 'application/json',
  'Referer': 'https://leetcode.com',
};

// ─── Queries ──────────────────────────────────────────────────────────────────
const PROFILE_QUERY = `
query userProfile($username: String!) {
  matchedUser(username: $username) {
    username
    profile {
      realName
      userAvatar
      ranking
    }
    submitStats {
      acSubmissionNum {
        difficulty
        count
      }
    }
    tagProblemCounts {
      advanced     { tagName tagSlug problemsSolved }
      intermediate { tagName tagSlug problemsSolved }
      fundamental  { tagName tagSlug problemsSolved }
    }
  }
}`;

const CONTEST_QUERY = `
query userContestRanking($username: String!) {
  userContestRanking(username: $username) {
    attendedContestsCount
    rating
    globalRanking
    totalParticipants
    topPercentage
  }
}`;

const RECENT_QUERY = `
query recentAcSubmissions($username: String!, $limit: Int!) {
  recentAcSubmissionList(username: $username, limit: $limit) {
    id
    title
    titleSlug
    timestamp
  }
}`;

// ─── Helpers ──────────────────────────────────────────────────────────────────
async function gql(query, variables) {
  const res = await axios.post(
    LEETCODE_GQL,
    { query, variables },
    { headers, timeout: 12000 }
  );
  if (res.data.errors) {
    const msg = res.data.errors[0]?.message || 'GraphQL error';
    throw new Error(msg);
  }
  return res.data.data;
}

// ─── Profile ──────────────────────────────────────────────────────────────────
async function fetchProfile(username) {
  const data = await gql(PROFILE_QUERY, { username });

  if (!data.matchedUser) {
    throw new Error(`No LeetCode user found with username "${username}".`);
  }

  const { matchedUser } = data;
  const stats = matchedUser.submitStats?.acSubmissionNum || [];
  const getCount = (diff) =>
    stats.find((s) => s.difficulty === diff)?.count ?? 0;

  // Merge all tag categories, sort by problemsSolved desc
  const tagCategories = matchedUser.tagProblemCounts || {};
  const allTags = [
    ...(tagCategories.advanced     || []),
    ...(tagCategories.intermediate || []),
    ...(tagCategories.fundamental  || []),
  ].sort((a, b) => b.problemsSolved - a.problemsSolved);

  return {
    username:     matchedUser.username,
    realName:     matchedUser.profile?.realName || '',
    avatar:       matchedUser.profile?.userAvatar || '',
    ranking:      matchedUser.profile?.ranking || null,
    totalSolved:  getCount('All'),
    easySolved:   getCount('Easy'),
    mediumSolved: getCount('Medium'),
    hardSolved:   getCount('Hard'),
    topics:       allTags,
  };
}

// ─── Contest ──────────────────────────────────────────────────────────────────
async function fetchContest(username) {
  try {
    const data = await gql(CONTEST_QUERY, { username });
    const cr = data.userContestRanking;
    if (!cr) return {};
    return {
      contestRating:    Math.round(cr.rating ?? 0) || null,
      contestsAttended: cr.attendedContestsCount ?? 0,
      globalRanking:    cr.globalRanking ?? null,
      topPercentage:    cr.topPercentage ?? null,
    };
  } catch {
    return {}; // contest data is optional
  }
}

// ─── Recent Accepted Submissions ──────────────────────────────────────────────
async function fetchRecentSubmissions(username) {
  try {
    const data = await gql(RECENT_QUERY, { username, limit: 7 });
    const list = data.recentAcSubmissionList || [];
    return list.map((s) => ({
      id:        s.id,
      title:     s.title,
      slug:      s.titleSlug,
      url:       `https://leetcode.com/problems/${s.titleSlug}/`,
      timestamp: parseInt(s.timestamp, 10) * 1000, // convert to ms
      date:      new Date(parseInt(s.timestamp, 10) * 1000).toLocaleDateString('en-US', {
        month: 'short', day: 'numeric',
      }),
    }));
  } catch {
    return []; // non-critical
  }
}

module.exports = { fetchProfile, fetchContest, fetchRecentSubmissions };
