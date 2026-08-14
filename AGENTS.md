<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# 项目: personal-blog

简约杂志风个人博客（Next.js 16 App Router + React 19 + Tailwind v4 + MDX）。
远程: https://github.com/ShaLuuFPS/personal-blog（main 分支）。

## Git 纪律（用户明确要求）

- **不要自动 commit / push**。完成任务后只做验证，提交和推送等用户明确指示。
- 小改动攒成一批再提交，不要每个一行改动单独成一次提交。
- 用户对推送频率敏感 — 一次会话多次 push 是被批评过的行为。

## 内容更新路径（无需改组件代码）

- **发文章**: `npm run new "标题"`（生成模板），写入 `src/content/blog/`，写完把 `draft: true` 改 `false`，`npm run publish` 上线。字段速查见 `src/content/WRITING.md`。
- **项目页**: 数据来自 GitHub API（ISR 每小时刷新），改用户名去 `src/lib/github.ts` 的 `GITHUB_USERNAME`。
- **关于/此刻页**: `src/lib/about.ts` / `src/lib/now.ts`。
- **配色**: `src/app/globals.css` 的 `:root` 变量（暗色祖母绿主题：深绿黑底 #0a0f0d + emerald #10b981 强调色，勿引入新色系）。

## 验证命令

```bash
npm run build        # 构建验证（页面全静态 + / 与 /projects 带 1h ISR）
npx tsc --noEmit     # 类型检查
npm run publish      # 一键构建 + 重启常驻生产服务器（内容/代码改动后用它上线）
npm run new "标题"   # 生成文章模板（scripts/new-post.mjs）
```

生产服务器常驻 localhost:3000；验证页面用 `Invoke-WebRequest` 检查状态码；改代码后跑 `npm run publish` 即可（等价于 build + 自动重启）。草稿（draft: true）只在 `npm run dev` 可见，build/publish 不会公开。

## 环境注意（Windows + pwsh）

- Unix 命令不可用：`head`/`tail` 用 `Select-Object`，`grep` 用 Grep 工具或 `Select-String`。
- `winget`/`scoop`/`choco` 均不可用，外部下载被网络封锁（含 GitHub releases）→ 装不了 `gh` CLI，git push 直接用凭据。
- `fonts.googleapis.com` 不可达 → 全站用系统字体栈，不要引入网络字体。
