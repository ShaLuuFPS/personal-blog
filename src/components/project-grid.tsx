"use client";

import { useState } from "react";
import { ProjectCard } from "./project-card";
import {
  type Category,
  type Project,
  categoryLabels,
  categories,
} from "@/lib/projects";

type ProjectGridProps = {
  projects: Project[];
};

type Filter = "all" | Category;

const filterLabels: Record<Filter, string> = {
  all: "全部",
  ...categoryLabels,
};

export function ProjectGrid({ projects }: ProjectGridProps) {
  const [active, setActive] = useState<Filter>("all");

  const filtered =
    active === "all"
      ? projects
      : projects.filter((p) => p.category === active);

  const counts = categories.reduce(
    (acc, cat) => {
      acc[cat] = projects.filter((p) => p.category === cat).length;
      return acc;
    },
    {} as Record<Category, number>
  );

  const tabs: Filter[] = ["all", ...categories];

  return (
    <div>
      {/* 筛选标签 */}
      <div className="mb-12 flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const isActive = active === tab;
          const count = tab === "all" ? projects.length : counts[tab];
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
              {filterLabels[tab]}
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

      {/* 项目网格 */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2">
          {filtered.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      ) : (
        <p className="py-20 text-center text-sm text-subtle">
          这个分类下还没有项目
        </p>
      )}
    </div>
  );
}
