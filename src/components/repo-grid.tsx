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
                className={`rounded-full border px-4 py-1.5 text-sm transition-all duration-200 ${
                  isActive
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-muted hover:border-foreground hover:text-foreground"
                }`}
              >
                {tab === "all" ? "全部" : tab}
                <span
                  className={`ml-1.5 text-xs ${
                    isActive ? "text-background/60" : "text-subtle"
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
