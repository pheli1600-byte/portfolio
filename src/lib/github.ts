import { siteConfig } from "./config";

export interface GithubRepoData {
  name: string;
  description: string | null;
  htmlUrl: string;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  topics: string[];
  openIssues: number;
}

export interface GithubProfileData {
  login: string;
  avatarUrl: string;
  htmlUrl: string;
  bio: string | null;
  followers: number;
  following: number;
  publicRepos: number;
}

const GITHUB_API = "https://api.github.com";

function authHeaders(): HeadersInit {
  const token = process.env.GITHUB_TOKEN;
  return {
    Accept: "application/vnd.github+json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

/**
 * Fetch a single repo's public metadata.
 * Cached for 1 hour via Next.js fetch cache so we don't hammer the
 * unauthenticated 60 req/hr GitHub rate limit on every page load.
 */
export async function getRepo(repoName: string): Promise<GithubRepoData | null> {
  try {
    const res = await fetch(
      `${GITHUB_API}/repos/${siteConfig.github.username}/${repoName}`,
      { headers: authHeaders(), next: { revalidate: 3600 } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return {
      name: data.name,
      description: data.description,
      htmlUrl: data.html_url,
      language: data.language,
      stars: data.stargazers_count,
      forks: data.forks_count,
      updatedAt: data.pushed_at,
      topics: data.topics ?? [],
      openIssues: data.open_issues_count,
    };
  } catch {
    return null;
  }
}

export async function getRepos(repoNames: string[]): Promise<Record<string, GithubRepoData | null>> {
  const entries = await Promise.all(
    repoNames.map(async (name) => [name, await getRepo(name)] as const)
  );
  return Object.fromEntries(entries);
}

export async function getProfile(): Promise<GithubProfileData | null> {
  try {
    const res = await fetch(`${GITHUB_API}/users/${siteConfig.github.username}`, {
      headers: authHeaders(),
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return {
      login: data.login,
      avatarUrl: data.avatar_url,
      htmlUrl: data.html_url,
      bio: data.bio,
      followers: data.followers,
      following: data.following,
      publicRepos: data.public_repos,
    };
  } catch {
    return null;
  }
}

/** Fetch a repo's README and return raw markdown, or null if unavailable. */
export async function getReadme(repoName: string): Promise<string | null> {
  try {
    const res = await fetch(
      `${GITHUB_API}/repos/${siteConfig.github.username}/${repoName}/readme`,
      {
        headers: { ...authHeaders(), Accept: "application/vnd.github.raw" },
        next: { revalidate: 3600 },
      }
    );
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  }
}
