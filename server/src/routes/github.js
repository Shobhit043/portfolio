import { Router } from 'express';

const router = Router();
const CACHE_TTL_MS = 15 * 60 * 1000;

let cachedPayload = null;
let cachedAt = 0;

/**
 * Fetches and normalizes public repositories for the configured GitHub user.
 * Uses a 15-minute in-memory cache to stay well within unauthenticated GitHub API limits.
 */
router.get('/repos', async (_req, res) => {
  const now = Date.now();
  if (cachedPayload && now - cachedAt < CACHE_TTL_MS) {
    return res.json({ ...cachedPayload, cached: true });
  }

  const username = process.env.GITHUB_USERNAME?.trim() || 'Shobhit043';
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'shobhit-portfolio-server',
  };
  if (process.env.GITHUB_TOKEN?.trim()) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN.trim()}`;
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`,
      { headers }
    );

    if (!response.ok) {
      if (cachedPayload) {
        return res.json({ ...cachedPayload, cached: true, stale: true });
      }
      return res.status(response.status).json({
        error: `GitHub API returned ${response.status}`,
      });
    }

    const rawRepos = await response.json();
    const repos = rawRepos
      .filter((repo) => !repo.private)
      .map((repo) => ({
        id: repo.id,
        name: repo.name,
        description: repo.description || '',
        htmlUrl: repo.html_url,
        homepage: repo.homepage || '',
        language: repo.language || 'Other',
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        isFork: Boolean(repo.fork),
        topics: Array.isArray(repo.topics) ? repo.topics : [],
        updatedAt: repo.updated_at,
      }));

    cachedPayload = { username, repos };
    cachedAt = now;
    return res.json({ ...cachedPayload, cached: false });
  } catch (error) {
    console.error('[github] Failed to fetch repositories:', error);
    if (cachedPayload) {
      return res.json({ ...cachedPayload, cached: true, stale: true });
    }
    return res.status(502).json({
      error: 'Unable to reach GitHub API right now.',
    });
  }
});

export default router;
