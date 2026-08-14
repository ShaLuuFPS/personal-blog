import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllPosts, getPostBySlug } from "@/lib/content";
import { postTypeLabels } from "@/lib/posts";
import { ReadingProgress } from "@/components/reading-progress";

export const dynamicParams = false;

/** 中文 slug 会以 percent-encoded 形态传入，统一解码后再使用 */
function normalizeSlug(raw: string): string {
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(normalizeSlug(slug));
  if (!post) return {};
  return { title: post.title, description: post.description };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug: rawSlug } = await params;
  const slug = normalizeSlug(rawSlug);
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { default: PostContent } = await import(`@/content/blog/${slug}.mdx`);

  const allPosts = getAllPosts();
  const index = allPosts.findIndex((p) => p.slug === slug);
  const prev = index > 0 ? allPosts[index - 1] : null;
  const next = index < allPosts.length - 1 ? allPosts[index + 1] : null;

  return (
    <article className="mx-auto max-w-2xl px-6 pb-28 pt-16">
      <ReadingProgress />

      {/* 返回 */}
      <Link
        href="/blog"
        className="group inline-flex items-center gap-1.5 text-sm text-subtle transition-colors hover:text-accent-bright"
      >
        <span className="transition-transform duration-300 group-hover:-translate-x-1">
          ←
        </span>
        所有文章
      </Link>

      {/* 文章头部 */}
      <header className="mb-12 mt-8">
        <div className="flex items-center gap-3 text-xs text-subtle">
          <time>
            {new Date(post.date).toLocaleDateString("zh-CN", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          <span>·</span>
          <span className="rounded-md bg-accent/10 px-2 py-0.5 font-medium text-accent-bright">
            {postTypeLabels[post.type]}
          </span>
          <span>·</span>
          <span>约 {post.readingMinutes} 分钟</span>
        </div>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground">
          {post.title}
        </h1>
        <p className="mt-4 text-[15px] leading-7 text-muted">
          {post.description}
        </p>
      </header>

      {/* 正文 */}
      <div className="border-t border-border pt-10">
        <PostContent />
      </div>

      {/* 上一篇 / 下一篇 */}
      <nav className="mt-16 grid grid-cols-2 gap-4">
        {next ? (
          <Link
            href={`/blog/${next.slug}`}
            className="group rounded-xl border border-border bg-surface/40 p-4 transition-all duration-300 hover:border-accent/40 hover:bg-surface"
          >
            <span className="text-xs text-subtle">← 上一篇</span>
            <p className="mt-1 text-sm text-muted transition-colors group-hover:text-foreground">
              {next.title}
            </p>
          </Link>
        ) : (
          <span />
        )}
        {prev ? (
          <Link
            href={`/blog/${prev.slug}`}
            className="group rounded-xl border border-border bg-surface/40 p-4 text-right transition-all duration-300 hover:border-accent/40 hover:bg-surface"
          >
            <span className="text-xs text-subtle">下一篇 →</span>
            <p className="mt-1 text-sm text-muted transition-colors group-hover:text-foreground">
              {prev.title}
            </p>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
