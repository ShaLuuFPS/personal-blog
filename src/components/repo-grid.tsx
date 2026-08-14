"use client";

import { useState } from "react";
import { RepoCard } from "./repo-card";
import type { GitHubRepo } from "@/lib/github";

export function RepoGrid({ repos }: { repos: GitHubRepo[] }) {
  const languages = Array.from(
    new Set(repos.map((r) => r.language).filter((l): l is string => l !== null))
  );

  const [active, setActive] = useState<string>("all");

  const filtered =
    active === "all" ? repos : repos.filter((r) => r.language === active);

  const tabs = ["all", ...languages];

  return (
    <div>
      {/* 语言筛选 */}
      {languages.length > 0 && (
        <div className="mb-12 flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const isActive = active === tab;
            const count =
              tab === "all"
                ? repos.length
                : repos.filter((r) => r.language === tab).length;
            return (
              <button
                key={tab}
                onClick={() => setActive(tab)}
                className={`rounded-md border px-3.5 py-1.5 text-sm font-medium transition-all duration-200 active:scale-[0.96] ${
                  isActive
                    ? "border-accent bg-accent text-on-accent shadow-[0_0_18px_rgba(16,185,129,0.3)]"
                    : "border-border bg-surface/50 text-muted hover:border-accent/40 hover:text-foreground"
                }`}
              >
                {tab === "all" ? "全部" : tab}
                <span
                  className={`ml-1.5 text-xs ${
                    isActive ? "text-on-accent/70" : "text-subtle"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* 仓库网格 */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {filtered.map((repo) => (
            <RepoCard key={repo.name} repo={repo} />
          ))}
        </div>
      ) : (
        <p className="py-20 text-center text-sm text-subtle">
          {repos.length === 0
            ? "暂时无法加载 GitHub 项目，请稍后再试"
            : "这个分类下还没有项目"}
        </p>
      )}
    </div>
  );
}
