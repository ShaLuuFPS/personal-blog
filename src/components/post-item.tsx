import Link from "next/link";
import { Figure } from "./figure";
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
      <Link href={link} className="group block">
        <Figure
          src={post.cover}
          alt={post.title}
          label="文章封面"
          ratio="aspect-[16/9]"
          className="transition-transform duration-500 group-hover:scale-[1.01]"
        />
        <div className="mt-5">
          <div className="flex items-center gap-3 text-xs text-subtle">
            <time>{formatDate(post.date)}</time>
            <span>·</span>
            <span>{postTypeLabels[post.type]}</span>
            <span>·</span>
            <span>精选</span>
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
            {post.title}
          </h2>
          <p className="mt-2 max-w-prose text-[15px] leading-7 text-muted">
            {post.description}
          </p>
          <span className="mt-4 inline-block text-sm text-foreground underline underline-offset-4 transition-colors group-hover:text-accent">
            阅读全文
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link href={link} className="group flex items-start justify-between gap-8 py-7">
      <div className="flex-1">
        <div className="flex items-center gap-3 text-xs text-subtle">
          <time>{formatDate(post.date)}</time>
          <span>·</span>
          <span>{postTypeLabels[post.type]}</span>
        </div>
        <h3 className="mt-2 text-lg font-medium tracking-tight text-foreground transition-colors group-hover:text-accent">
          {post.title}
        </h3>
        <p className="mt-1.5 text-sm leading-6 text-muted">
          {post.description}
        </p>
      </div>
      <span className="mt-6 shrink-0 text-subtle transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent">
        →
      </span>
    </Link>
  );
}
