# personal-blog

简约杂志风个人博客。纯白底 + 暖橙强调色，React 模块化组件，数据驱动。

## 技术栈

- **框架**: Next.js 16 (App Router + Turbopack)
- **语言**: TypeScript
- **UI**: React 19 + Tailwind CSS v4
- **字体**: 系统字体栈

## 快速开始

```bash
npm install
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)

## 项目结构

```
src/
├── app/                    # 页面 (App Router)
│   ├── layout.tsx          # 根布局 (Header + Footer)
│   ├── globals.css         # 全局样式 + 配色变量
│   ├── page.tsx            # 首页
│   ├── blog/page.tsx       # 文章 (技术/随笔 分类筛选)
│   ├── projects/page.tsx   # 项目 (按类型筛选)
│   ├── now/page.tsx        # 此刻
│   └── about/page.tsx      # 关于
├── components/             # 可复用组件
│   ├── hero.tsx            # 大标题区 (多页复用)
│   ├── figure.tsx          # 图片/占位
│   ├── section-heading.tsx # 区块标题
│   ├── project-card.tsx    # 项目卡片 (featured/default 变体)
│   ├── project-grid.tsx    # 项目筛选网格 (client)
│   ├── post-item.tsx       # 文章项 (featured/row 变体)
│   ├── post-list.tsx       # 文章分类筛选 (client)
│   ├── now-preview.tsx     # 首页 Now 预览卡片
│   ├── header.tsx          # 顶部导航
│   └── footer.tsx          # 底部
└── lib/                    # 数据层 (改这里即可更新内容)
    ├── posts.ts            # 文章数据 + 分类定义
    ├── projects.ts         # 项目数据 + 分类定义
    ├── about.ts            # 关于页数据
    └── now.ts              # 此刻页数据
```

## 内容更新

所有内容集中在 `src/lib/` 下，无需改动组件：

- **发文章** → 编辑 `lib/posts.ts`，设 `type: "tech" | "essay"`
- **加项目** → 编辑 `lib/projects.ts`，设 `category: "app" | "minigame" | "game" | "web"`
- **换图片** → 数据文件里填 `cover: "/xxx.png"`，图片放 `public/` 目录
- **改配色** → 编辑 `app/globals.css` 的 `:root` 变量

## 脚本

```bash
npm run dev    # 开发服务器
npm run build  # 生产构建
npm run start  # 启动生产服务器
```
