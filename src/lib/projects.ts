export type Category = "app" | "minigame" | "game" | "web";

export const categoryLabels: Record<Category, string> = {
  app: "应用",
  minigame: "微信小游戏",
  game: "Unity 游戏",
  web: "网页",
};

export type Project = {
  name: string;
  description: string;
  href: string;
  tags: string[];
  category: Category;
  cover?: string;
};

export const projects: Project[] = [
  {
    name: "协作工坊",
    description: "面向分布式团队的实时协作工具，支持多人编辑与版本回溯。",
    href: "https://github.com",
    tags: ["React Native", "Node.js", "PostgreSQL"],
    category: "app",
    cover: undefined,
  },
  {
    name: "每日清单",
    description: "极简待办应用，用习惯追踪帮助你保持专注。",
    href: "https://github.com",
    tags: ["Flutter", "SQLite"],
    category: "app",
    cover: undefined,
  },
  {
    name: "方块消除",
    description: "一款让人上瘾的休闲消除小游戏，支持好友排行榜。",
    href: "https://github.com",
    tags: ["Cocos", "TypeScript"],
    category: "minigame",
    cover: undefined,
  },
  {
    name: "弹球冒险",
    description: "物理弹球闯关游戏，60 关精心设计的关卡。",
    href: "https://github.com",
    tags: ["Cocos", "Box2D"],
    category: "minigame",
    cover: undefined,
  },
  {
    name: "迷雾森林",
    description: "氛围向 3D 探索冒险游戏，在迷雾中寻找出路。",
    href: "https://github.com",
    tags: ["Unity", "C#", "URP"],
    category: "game",
    cover: undefined,
  },
  {
    name: "星际防御",
    description: "塔防策略游戏，融合资源管理与即时战术。",
    href: "https://github.com",
    tags: ["Unity", "C#"],
    category: "game",
    cover: undefined,
  },
  {
    name: "流明",
    description: "轻量级隐私优先的数据分析面板，不追踪用户、不上报数据。",
    href: "https://github.com",
    tags: ["React", "Go", "ClickHouse"],
    category: "web",
    cover: undefined,
  },
  {
    name: "站点生成器",
    description: "零配置的开源静态站点生成器，写 Markdown 即可发布。",
    href: "https://github.com",
    tags: ["Next.js", "Markdown"],
    category: "web",
    cover: undefined,
  },
];

export const categories = Object.keys(categoryLabels) as Category[];
