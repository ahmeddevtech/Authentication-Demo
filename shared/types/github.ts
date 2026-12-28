export interface GithubUserResponse {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
}

export interface GithubRepoResponse {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
}

export interface GithubProfile {
  login: string;
  name: string;
  bio: string;
  avatarUrl: string;
  profileUrl: string;
  publicRepos: number;
  followers: number;
}

export interface GithubRepo {
  id: number;
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  updatedAt: string;
}

export interface GithubProfileData {
  profile: GithubProfile;
  repos: GithubRepo[];
}

export interface CachedGithubPayload {
  expiresAt: number;
  data: GithubProfileData;
}
