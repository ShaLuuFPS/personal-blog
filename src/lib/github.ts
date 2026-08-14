export const GITHUB_USERNAME = "ShaLuuFPS";

export type GitHubRepo = {
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stars: number;
  updatedAt: string;
};

type RawRepo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
};

/**
 * 拉取 GitHub 上的公开仓库（不含 fork）。
 * fetch 级 revalidate = 3600，配合页面 ISR 每小时自动刷新。
 * 未配置 GITHUB_TOKEN 时受 GitHub 匿名速率限制（60 次/小时），
 * 配置后提升到 5000 次/小时。
 */
export async function getGitHubRepos(
  username: string = GITHUB_USERNAME
): Promise<GitHubRepo[]> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const res = await fetch(
    `https://api.github.com/users/${username}/repos?sort=pushed&per_page=100`,
    {
      headers,
      next: { revalidate: 3600, tags: ["github-repos"] },
    }
  );

  if (!res.ok) {
    console.warn(`[github] API 请求失败: ${res.status}`);
    return [];
  }

  const data: RawRepo[] = await res.json();

  return data
    .filter((r) => !r.fork && !r.archived)
    .map((r) => ({
      name: r.name,
      description: r.description,
      url: r.html_url,
      homepage: r.homepage && r.homepage !== "" ? r.homepage : null,
      language: r.language,
      topics: r.topics ?? [],
      stars: r.stargazers_count,
      updatedAt: r.pushed_at,
    }));
}
