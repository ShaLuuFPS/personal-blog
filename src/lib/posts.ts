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
  draft?: boolean;
  /** 预计阅读时长（分钟），按中文 350 字/分钟 + 英文 200 词/分钟估算 */
  readingMinutes: number;
};
