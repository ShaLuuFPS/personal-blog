import type { GitHubRepo } from "@/lib/github";
import { SpotlightCard } from "./spotlight-card";

function formatCount(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "short",
  });
}

export function RepoCard({ repo }: { repo: GitHubRepo }) {
  const link = repo.homepage ?? repo.url;

  return (
    <SpotlightCard className="h-full rounded-xl hover:-translate-y-1">
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full flex-col justify-between gap-6 rounded-xl border border-border bg-surface/50 p-6 transition-colors duration-300 hover:border-accent/40 hover:bg-surface hover:shadow-[0_16px_50px_-12px_rgba(16,185,129,0.18)]"
      >
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-base font-medium tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent-bright">
              {repo.name}
            </h3>
            {repo.language && (
              <span className="shrink-0 rounded-md border border-border bg-background/60 px-2 py-0.5 text-[11px] text-muted">
                {repo.language}
              </span>
            )}
          </div>
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">
            {repo.description ?? "暂无描述"}
          </p>
        </div>

        <div className="flex items-center justify-between text-xs text-subtle">
          <div className="flex items-center gap-3">
            <span className="text-accent">★ {formatCount(repo.stars)}</span>
            <span>·</span>
            <time>更新于 {formatDate(repo.updatedAt)}</time>
          </div>
          <span className="transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent-bright">
            →
          </span>
        </div>
      </a>
    </SpotlightCard>
  );
}
