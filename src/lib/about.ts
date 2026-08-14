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
  name: "ShaLuu",
  tagline: "软件工程师 · 持续施工中",
  bio: [
    "ShaLuu，软件工程师，刚毕业。",
    "会的东西涉猎了一点：网页写过，游戏引擎碰过，都还在皮毛阶段。这个博客主要记两样东西——踩过的坑，和出的活。顺便证明我确实在学，而不是在装。",
  ],
  avatar: undefined,
};

// 技能清单和经历还在攒，攒够再放回来（页面会在为空时自动隐藏对应区块）
export const skills: SkillGroup[] = [];

export const timeline: TimelineItem[] = [];
