import fs from "node:fs";
import path from "node:path";

const CONTENT_DIR = path.join(process.cwd(), "src", "content", "blog");
const VALID_TYPES = ["tech", "essay"];

const usage = `用法:
  npm run new "文章标题" [--type tech|essay] [--slug 自定义slug]

示例:
  npm run new "我的新文章"
  npm run new "读〈思考，快与慢〉" -- --type essay
  npm run new "Hello World" -- --slug hello-world`;

const args = process.argv.slice(2);
let title = null;
let type = "tech";
let slug = null;

for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "--type") type = args[++i];
  else if (a === "--slug") slug = args[++i];
  else if (a && !title) title = a;
}

if (!title) {
  console.error(usage);
  process.exit(1);
}
if (!VALID_TYPES.includes(type)) {
  console.error(`[new] 无效的 type "${type}"，可选：${VALID_TYPES.join(" | ")}`);
  process.exit(1);
}

if (!slug) {
  slug = /^[\w\s-]+$/.test(title)
    ? title.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^\w-]/g, "")
    : title;
}
slug = slug.replace(/[\\/:*?"<>|]/g, "").trim();

if (!slug) {
  console.error("[new] 无法从标题生成合法文件名，请用 --slug 指定");
  process.exit(1);
}

const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
if (fs.existsSync(filePath)) {
  console.error(`[new] 已存在同名文章：${filePath}`);
  process.exit(1);
}

const d = new Date();
const pad = (n) => String(n).padStart(2, "0");
const today = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

const template = `---
title: "${title.replaceAll('"', "'")}"
date: "${today}"
description: ""
type: "${type}"
draft: true
---

{/* 这是正文。description 留空时，下面第一段文字会自动作为列表页摘要。
     写完后把上面的 draft: true 改成 false（或删掉这一行）即可发布。
     预览：npm run dev  |  发布：npm run publish
     注意：MDX 里注释用 {/* 文字 *}/ 这种写法，不能用 HTML 的 <!-- --> */}

`;

fs.mkdirSync(CONTENT_DIR, { recursive: true });
fs.writeFileSync(filePath, template, "utf-8");

console.log(`[new] 已创建 ${filePath}`);
console.log(`[new] 下一步：
  1. 打开文件开始写作（默认是草稿，构建时不会公开，dev 预览可见）
  2. 完成后把 draft: true 改为 false
  3. npm run publish 一键构建并重启生产服务器`);
