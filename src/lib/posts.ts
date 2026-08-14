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
