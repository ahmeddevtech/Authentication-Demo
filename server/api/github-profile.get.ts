import { createError, getCookie, getQuery } from 'h3';
import type {
  CachedGithubPayload,
  GithubProfileData,
  GithubRepoResponse,
  GithubUserResponse,
} from '~~/shared/types/github';

declare global {
  var __githubProfileCache: CachedGithubPayload | undefined;
}

const CACHE_TTL_MS = 10 * 60 * 1000;

export default defineEventHandler(async (event) => {
  const token = getCookie(event, 'auth_token');
  const userId = token ? sessions.get(token) : undefined;
  const storedUser = userId ? users.find((stored) => stored.user.id === userId) : undefined;

  if (!token || !userId || !storedUser) {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized' });
  }

  const shouldRefresh = getQuery(event).refresh === 'true';
  const cached = globalThis.__githubProfileCache;
  if (!shouldRefresh && cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  let data: GithubProfileData;

  try {
    const githubUserPromise = $fetch<GithubUserResponse>('https://api.github.com/users/ahmeddevtech', {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'simple-auth-demo' },
    });

    const githubRepos: GithubRepoResponse[] = [];
    let page = 1;

    while (true) {
      const repos = await $fetch<GithubRepoResponse[]>(
        `https://api.github.com/users/ahmeddevtech/repos?sort=updated&per_page=100&type=owner&page=${page}`,
        { headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'simple-auth-demo' } },
      );

      githubRepos.push(...repos);
      if (repos.length < 100) break;
      page += 1;
    }

    const githubUser = await githubUserPromise;

    data = {
      profile: {
        login: githubUser.login,
        name: githubUser.name ?? githubUser.login,
        bio: githubUser.bio ?? '',
        avatarUrl: githubUser.avatar_url,
        profileUrl: githubUser.html_url,
        publicRepos: githubUser.public_repos,
        followers: githubUser.followers,
      },
      repos: githubRepos.map((repo) => ({
        id: repo.id,
        name: repo.name,
        url: repo.html_url,
        description: repo.description,
        language: repo.language,
        stars: repo.stargazers_count,
        updatedAt: repo.updated_at,
      })),
    };
  } catch {
    throw createError({ statusCode: 502, statusMessage: 'Unable to fetch GitHub profile' });
  }

  globalThis.__githubProfileCache = { expiresAt: Date.now() + CACHE_TTL_MS, data };

  return data;
});
