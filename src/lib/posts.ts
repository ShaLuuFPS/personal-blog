export type PostType = "tech" | "essay";

export const postTypeLabels: Record<PostType, string> = {
  tech: "技术",
  essay: "随笔",
};

export type Post = {
  slug: string;
  title: string;
  date: string;
  description: string;
  type: PostType;
  cover?: string;
};

export const posts: Post[] = [
  {
    slug: "getting-started",
    title: "Next.js 16 上手指南",
    date: "2026-01-15",
    description: "快速了解新版本的特性，以及与旧版相比有哪些重要变化。",
    type: "tech",
    cover: undefined,
  },
  {
    slug: "minimalist-design",
    title: "谈谈极简主义网页设计",
    date: "2026-01-08",
    description: "为什么少即是多，以及如何在你的作品中践行克制。",
    type: "tech",
    cover: undefined,
  },
  {
    slug: "shipping-fast",
    title: "快速迭代而不失控",
    date: "2025-12-20",
    description: "项目规模增长后，保持开发速度的几条实战策略。",
    type: "tech",
    cover: undefined,
  },
  {
    slug: "winter-morning",
    title: "冬天的早晨，和一杯凉掉的咖啡",
    date: "2026-01-12",
    description: "六点起床写代码的第 30 天。关于自律、倦怠，和那些没人告诉你的事。",
    type: "essay",
    cover: undefined,
  },
  {
    slug: "letter-to-past-self",
    title: "写给五年前的自己",
    date: "2026-01-03",
    description: "如果时光能倒流，我会告诉那个迷茫的毕业生些什么。",
    type: "essay",
    cover: undefined,
  },
  {
    slug: "walk-and-think",
    title: "散步时想到的",
    date: "2025-12-28",
    description: "把屏幕关掉，走出去。最好的想法总诞生在不写代码的时候。",
    type: "essay",
    cover: undefined,
  },
];
