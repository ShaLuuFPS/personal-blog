import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllPosts, getPostBySlug } from "@/lib/content";
import { postTypeLabels } from "@/lib/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return { title: post.title, description: post.description };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { default: PostContent } = await import(`@/content/blog/${slug}.mdx`);

  const allPosts = getAllPosts();
  const index = allPosts.findIndex((p) => p.slug === slug);
  const prev = index > 0 ? allPosts[index - 1] : null;
  const next = index < allPosts.length - 1 ? allPosts[index + 1] : null;

  return (
    <article className="mx-auto max-w-2xl px-6 pb-24 pt-16">
      {/* 返回 */}
      <Link
        href="/blog"
        className="text-sm text-subtle transition-colors hover:text-foreground"
      >
        ← 所有文章
      </Link>

      {/* 文章头部 */}
      <header className="mt-8 mb-12">
        <div className="flex items-center gap-3 text-xs text-subtle">
          <time>
            {new Date(post.date).toLocaleDateString("zh-CN", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          <span>·</span>
          <span>{postTypeLabels[post.type]}</span>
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
      <nav className="mt-16 grid grid-cols-2 gap-4 border-t border-border pt-8">
        {next ? (
          <Link href={`/blog/${next.slug}`} className="group">
            <span className="text-xs text-subtle">← 上一篇</span>
            <p className="mt-1 text-sm text-muted transition-colors group-hover:text-foreground">
              {next.title}
            </p>
          </Link>
        ) : (
          <span />
        )}
        {prev ? (
          <Link href={`/blog/${prev.slug}`} className="group text-right">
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
