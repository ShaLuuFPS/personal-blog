import { getAllPosts } from "@/lib/content";
import { Hero } from "@/components/hero";
import { PostList } from "@/components/post-list";
import { Reveal } from "@/components/reveal";

export const metadata = {
  title: "文章",
};

export default function BlogPage() {
  const posts = getAllPosts();
  return (
    <>
      <Hero
        title="写过的"
        highlight="字"
        description="一半是笔记，一半是牢骚。"
      />

      <div className="mx-auto max-w-4xl px-6 pb-28">
        <Reveal>
          <PostList posts={posts} />
        </Reveal>
      </div>
    </>
  );
}
