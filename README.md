# personal-blog

简约杂志风个人博客。纯白底 + 暖橙强调色，React 模块化组件，内容数据驱动。

## 技术栈

- **框架**: Next.js 16 (App Router + Turbopack)
- **语言**: TypeScript
- **UI**: React 19 + Tailwind CSS v4
- **内容**: MDX (文章) + GitHub API (项目，ISR 自动同步)
- **字体**: 系统字体栈

## 快速开始

```bash
npm install
cp .env.example .env.local   # 可选，配置 GITHUB_TOKEN
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)

## 项目结构

```
src/
├── app/                    # 页面 (App Router)
│   ├── layout.tsx          # 根布局 (Header + Footer)
│   ├── globals.css         # 全局样式 + 配色变量
│   ├── page.tsx            # 首页 (ISR 1h, 含 GitHub 项目)
│   ├── blog/page.tsx       # 文章列表 (技术/随笔 筛选)
│   ├── blog/[slug]/page.tsx# 文章详情 (MDX 渲染)
│   ├── projects/page.tsx   # 项目 (ISR 1h, GitHub 自动同步)
│   ├── now/page.tsx        # 此刻
│   └── about/page.tsx      # 关于
├── content/
│   └── blog/*.mdx          # 文章内容 (Markdown + frontmatter)
├── components/             # 可复用组件
│   ├── hero.tsx            # 大标题区 (多页复用)
│   ├── figure.tsx          # 图片/占位
│   ├── section-heading.tsx # 区块标题
│   ├── repo-card.tsx       # GitHub 仓库卡片
│   ├── repo-grid.tsx       # 仓库筛选网格 (按语言, client)
│   ├── post-item.tsx       # 文章项 (featured/row 变体)
│   ├── post-list.tsx       # 文章分类筛选 (client)
│   ├── now-preview.tsx     # 首页 Now 预览卡片
│   ├── header.tsx          # 顶部导航
│   └── footer.tsx          # 底部
├── mdx-components.tsx      # MDX 全局样式映射
└── lib/
    ├── content.ts          # 文件系统读取 + frontmatter 解析
    ├── posts.ts            # 文章类型定义
    ├── github.ts           # GitHub API 客户端 (ISR)
    ├── about.ts            # 关于页数据
    └── now.ts              # 此刻页数据
```

## 内容更新

### 发文章（最常用）

在 `src/content/blog/` 新建一个 `.mdx` 文件即可，无需改任何代码：

```mdx
---
title: "我的新文章"
date: "2026-02-01"
description: "一句话摘要"
type: "tech"          # tech=技术 | essay=随笔
---

正文支持完整 Markdown：**加粗**、`代码`、列表、引用、代码块……
```

文件名即 URL（如 `my-post.mdx` → `/blog/my-post`）。列表、首页、分类筛选、上/下一篇自动更新。

### 项目同步（全自动）

项目页数据来自 GitHub API，**每小时自动刷新**（ISR）。你在 GitHub 上新建仓库、更新描述或 star 变化，一小时内网页自动同步，无需改代码。

- GitHub 用户名在 `src/lib/github.ts` 的 `GITHUB_USERNAME` 修改
- fork 和已归档的仓库自动隐藏
- 配置 `GITHUB_TOKEN`（见 `.env.example`）可解除 API 速率限制

### 其他

- **换图片** → frontmatter 填 `cover: "/xxx.png"`，图片放 `public/`
- **改配色** → `app/globals.css` 的 `:root` 变量
- **关于/此刻页** → `src/lib/about.ts` / `src/lib/now.ts`

## 部署 (Vercel)

1. 推送代码到 GitHub（已完成）
2. 在 [vercel.com](https://vercel.com) 导入仓库
3. 环境变量中添加 `GITHUB_TOKEN`（可选）
4. 部署后 ISR 自动生效

## 脚本

```bash
npm run dev    # 开发服务器
npm run build  # 生产构建
npm run start  # 启动生产服务器
```
