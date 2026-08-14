export type TimelineItem = {
  year: string;
  title: string;
  description: string;
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export const profile = {
  name: "你的名字",
  tagline: "软件工程师 · 独立开发者",
  bio: [
    "你好，我是你的名字。",
    "我是一名软件工程师，也是独立开发者。过去几年里，我构建过移动应用、微信小游戏、Unity 游戏和各种网页产品。我相信好的产品源于克制与专注——少做一点，但做到极致。",
    "工作之外，我喜欢读书、爬山、写字。这个博客记录我的项目、技术思考，以及生活里那些值得留下来的瞬间。",
  ],
  avatar: undefined,
};

export const skills: SkillGroup[] = [
  {
    label: "开发",
    items: ["TypeScript", "React", "Next.js", "React Native", "C#", "Go"],
  },
  {
    label: "游戏",
    items: ["Unity", "Cocos", "Box2D"],
  },
  {
    label: "工具",
    items: ["Git", "Docker", "PostgreSQL", "Figma", "Linear"],
  },
  {
    label: "兴趣",
    items: ["写作", "摄影", "徒步", "读书"],
  },
];

export const timeline: TimelineItem[] = [
  {
    year: "2026",
    title: "独立开发",
    description: "开始全职做自己的产品，同时运营这个博客。",
  },
  {
    year: "2023",
    title: "游戏方向",
    description: "深入 Unity 与微信小游戏开发，发布多款作品。",
  },
  {
    year: "2021",
    title: "全栈转向",
    description: "从客户端转向全栈 Web 开发，接触 React 生态。",
  },
  {
    year: "2019",
    title: "起点",
    description: "毕业后进入第一家公司，正式开始工程师生涯。",
  },
];
