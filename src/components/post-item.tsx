import Link from "next/link";
import { Figure } from "./figure";
import { SpotlightCard } from "./spotlight-card";
import { type Post, postTypeLabels } from "@/lib/posts";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

type PostItemProps = {
  post: Post;
  variant?: "featured" | "row";
  href?: string;
};

export function PostItem({
  post,
  variant = "row",
  href,
}: PostItemProps) {
  const link = href ?? `/blog/${post.slug}`;
  if (variant === "featured") {
    return (
      <SpotlightCard className="rounded-2xl hover:-translate-y-1">
        <Link
          href={link}
          className="group block rounded-2xl border border-border bg-surface/60 transition-colors duration-500 hover:border-accent/20 hover:bg-surface hover:shadow-[0_24px_70px_-20px_rgba(16,185,129,0.22)]"
        >
          <div className="p-3 pb-0">
            <Figure
              src={post.cover}
              alt={post.title}
              label="文章封面"
              ratio="aspect-[16/9]"
              className="transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-3 text-xs text-subtle">
              <time>{formatDate(post.date)}</time>
              <span>·</span>
              <span className="rounded-md bg-accent/10 px-2 py-0.5 font-medium text-accent-bright">
                {postTypeLabels[post.type]}
              </span>
              <span>·</span>
              <span>最新</span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent-bright sm:text-3xl">
              {post.title}
            </h2>
            <p className="mt-2 max-w-prose text-[15px] leading-7 text-muted">
              {post.description}
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent-bright">
              阅读全文
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </span>
          </div>
        </Link>
      </SpotlightCard>
    );
  }

  return (
    <Link
      href={link}
      className="group -mx-4 flex items-start justify-between gap-8 rounded-xl border-b border-border px-4 py-7 transition-colors duration-300 last:border-0 hover:bg-surface/50"
    >
      <div className="flex-1">
        <div className="flex items-center gap-3 text-xs text-subtle">
          <time>{formatDate(post.date)}</time>
          <span>·</span>
          <span>{postTypeLabels[post.type]}</span>
        </div>
        <h3 className="mt-2 text-lg font-medium tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent-bright">
          {post.title}
        </h3>
        <p className="mt-1.5 text-sm leading-6 text-muted">
          {post.description}
        </p>
      </div>
      <span className="mt-6 shrink-0 text-subtle transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent-bright">
        →
      </span>
    </Link>
  );
}
