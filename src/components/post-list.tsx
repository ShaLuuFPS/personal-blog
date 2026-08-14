"use client";

import { useState } from "react";
import { PostItem } from "./post-item";
import { type Post, type PostType, postTypeLabels } from "@/lib/posts";

type PostListProps = {
  posts: Post[];
};

type Filter = "all" | PostType;

const filterLabels: Record<Filter, string> = {
  all: "全部",
  ...postTypeLabels,
};

export function PostList({ posts }: PostListProps) {
  const [active, setActive] = useState<Filter>("all");

  const filtered =
    active === "all" ? posts : posts.filter((p) => p.type === active);

  const types = Object.keys(postTypeLabels) as PostType[];
  const tabs: Filter[] = ["all", ...types];

  return (
    <div>
      {/* 筛选标签 */}
      <div className="mb-10 flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const isActive = active === tab;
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
              {filterLabels[tab]}
            </button>
          );
        })}
      </div>

      {/* 特色文章（取筛选后第一篇） */}
      {filtered.length > 0 && (
        <section className="mb-16">
          <PostItem post={filtered[0]} variant="featured" />
        </section>
      )}

      {/* 其余文章列表 */}
      {filtered.length > 1 ? (
        <section>
          <div className="border-t border-border">
            {filtered.slice(1).map((post) => (
              <PostItem key={post.slug} post={post} />
            ))}
          </div>
        </section>
      ) : filtered.length === 0 ? (
        <p className="py-20 text-center text-sm text-subtle">
          这个分类下还没有文章
        </p>
      ) : null}
    </div>
  );
}
