export type NowItem = {
  label: string;
  content: string;
};

export const now = {
  updatedAt: "2026-08-14",
  intro: "最近的状态，过期不候。想起来了就更新，想不起来就当它还准着。",
  items: [
    {
      label: "正在做",
      content: "还没想好。想好了会写在这儿。",
    },
    {
      label: "在学习",
      content: "同上。",
    },
  ] as NowItem[],
};
