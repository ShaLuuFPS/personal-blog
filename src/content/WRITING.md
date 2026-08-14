# 写作速查

## 发文三步

```bash
npm run new "文章标题"     # 1. 生成模板（默认草稿）
# 2. 打开 src/content/blog/ 里的新文件写作，写完把 draft: true 改成 false
npm run publish            # 3. 一键构建 + 重启生产服务器，即刻上线
```

写作期间想边写边看：`npm run dev` 启动开发预览（草稿在 dev 里可见，保存即热更新）。

## frontmatter 字段

| 字段 | 必填 | 说明 |
|---|---|---|
| `title` | 是 | 文章标题 |
| `date` | 否 | 缺省自动取当天（YYYY-MM-DD） |
| `description` | 否 | 列表页摘要；留空自动取正文第一段（约 80 字） |
| `type` | 否 | `tech`（技术）/ `essay`（随笔），默认 tech，写错会告警并回退 |
| `cover` | 否 | 封面图路径，如 `/images/xxx.jpg`（放 `public/images/` 下） |
| `draft` | 否 | `true` 为草稿：仅 `npm run dev` 可见，build/publish 不公开 |

## 约定

- **文件名即文章 URL**（`/blog/文件名`）：英文用 kebab-case（`my-post.mdx`），中文直接可作文件名；避免空格和 `\/:*?"<>|` 字符
- 正文支持标准 Markdown + GFM（表格、删除线、任务列表）+ MDX 组件
- **注释写法**：MDX 里用 `{/* 注释 */}`，不能用 HTML 的 `<!-- -->`（会构建失败）；草稿文件也会参与编译，语法必须合法
- 首页、文章列表、分类筛选、上下篇导航全部自动更新，无需改任何代码

## 示例

```mdx
---
title: "我的第一篇"
date: "2026-08-14"
type: "essay"
---

第一段会自动成为摘要（当 description 留空时）。

## 正文从这里开始
```
