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
        title="所思"
        highlight="所记"
        description="技术笔记与生活随笔。我相信写作是最好的思考工具——既记录代码，也记录生活。"
      />

      <div className="mx-auto max-w-4xl px-6 pb-28">
        <Reveal>
          <PostList posts={posts} />
        </Reveal>
      </div>
    </>
  );
}
