export type NowItem = {
  label: string;
  content: string;
};

export const now = {
  updatedAt: "2026-01-15",
  intro:
    "这个页面记录我此刻在做什么、在读什么、在想什么。它不是简历，而是一张生活快照。",
  items: [
    {
      label: "正在做",
      content: "开发一款开源笔记工具，目标是让记录变得像呼吸一样自然。",
    },
    {
      label: "在学习",
      content: "Rust 语言，以及它背后的系统级编程思维。",
    },
    {
      label: "在阅读",
      content: "《思考，快与慢》——关于决策心理学。强烈推荐。",
    },
    {
      label: "在听",
      content: "Lo-fi 和后摇，写代码时的固定伴侣。",
    },
    {
      label: "在生活中",
      content: "每周爬一次山。发现离开屏幕，思路反而更清晰。",
    },
  ] as NowItem[],
};
