import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { postTypeLabels, type Post, type PostType } from "./posts";

const CONTENT_DIR = path.join(process.cwd(), "src/content/blog");

const VALID_TYPES = Object.keys(postTypeLabels) as PostType[];

function today(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** description 留空时，取正文第一段做摘要 */
function firstExcerpt(content: string, max = 80): string {
  const line = content
    .split(/\r?\n/)
    .map((l) => l.trim())
    .find(
      (l) =>
        l &&
        !l.startsWith("#") &&
        !l.startsWith("```") &&
        !l.startsWith("<!--") &&
        !l.startsWith("![")
    );
  if (!line) return "";
  const plain = line
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`>~]/g, "")
    .trim();
  return plain.length > max ? `${plain.slice(0, max)}…` : plain;
}

/** 预计阅读时长（分钟）：中文按 350 字/分钟，英文按 200 词/分钟 */
function estimateReadingMinutes(content: string): number {
  const cjkChars = (content.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const latinWords = (
    content.replace(/[\u4e00-\u9fff]/g, " ").match(/[a-zA-Z0-9]+/g) ?? []
  ).length;
  return Math.max(1, Math.round(cjkChars / 350 + latinWords / 200));
}

function parseFrontmatter(fileName: string): Post | null {
  const slug = fileName.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(path.join(CONTENT_DIR, fileName), "utf-8");
  const { data, content } = matter(raw);

  if (!data.title) {
    console.warn(`[content] ${fileName} 缺少 title，已跳过`);
    return null;
  }

  let type = data.type as PostType;
  if (!VALID_TYPES.includes(type)) {
    console.warn(
      `[content] ${fileName} 的 type "${data.type ?? ""}" 无效（可选：${VALID_TYPES.join(" | ")}），已按 "${VALID_TYPES[0]}" 处理`
    );
    type = VALID_TYPES[0];
  }

  return {
    slug,
    title: String(data.title),
    date: data.date ? String(data.date) : today(),
    description: data.description
      ? String(data.description)
      : firstExcerpt(content),
    type,
    cover: data.cover ? String(data.cover) : undefined,
    draft: data.draft === true,
    readingMinutes: estimateReadingMinutes(content),
  };
}

/**
 * 读取所有文章，按日期倒序。
 * 草稿（draft: true）仅在 dev 预览时可见，构建后的生产站不含草稿。
 */
export function getAllPosts(): Post[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];

  const isDev = process.env.NODE_ENV === "development";
  const files = fs.readdirSync(CONTENT_DIR).filter((f) => /\.mdx?$/.test(f));

  return files
    .map(parseFrontmatter)
    .filter((p): p is Post => p !== null)
    .filter((p) => isDev || !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** 读取单篇文章元数据 */
export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}
