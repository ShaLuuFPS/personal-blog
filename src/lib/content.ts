import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Post, PostType } from "./posts";

const CONTENT_DIR = path.join(process.cwd(), "src/content/blog");

function parseFrontmatter(fileName: string): Post | null {
  const slug = fileName.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(path.join(CONTENT_DIR, fileName), "utf-8");
  const { data } = matter(raw);

  if (!data.title || !data.date || !data.type) {
    console.warn(`[content] ${fileName} 缺少必要 frontmatter 字段 (title/date/type)，已跳过`);
    return null;
  }

  return {
    slug,
    title: String(data.title),
    date: String(data.date),
    description: data.description ? String(data.description) : "",
    type: data.type as PostType,
    cover: data.cover ? String(data.cover) : undefined,
  };
}

/** 读取所有文章，按日期倒序 */
export function getAllPosts(): Post[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];

  const files = fs.readdirSync(CONTENT_DIR).filter((f) => /\.mdx?$/.test(f));

  return files
    .map(parseFrontmatter)
    .filter((p): p is Post => p !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** 读取单篇文章元数据 */
export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}
