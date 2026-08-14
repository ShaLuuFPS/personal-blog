import { projects } from "@/lib/projects";
import { posts } from "@/lib/posts";
import { Hero } from "@/components/hero";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";
import { PostItem } from "@/components/post-item";
import { NowPreview } from "@/components/now-preview";

export default function Home() {
  const featuredProjects = projects.slice(0, 2);
  const [featuredPost, ...restPosts] = posts;

  return (
    <>
      <Hero
        eyebrow="个人博客"
        title="用代码构建"
        highlight="值得用的东西"
        description="我是你的名字，一名软件工程师。这里记录我的项目、写作与思考，相信好的产品源于克制与专注。"
      />

      <div className="mx-auto max-w-4xl px-6 pb-24">
        {/* 此刻 */}
        <section className="mb-24">
          <NowPreview />
        </section>

        {/* 精选文章 */}
        <section className="mb-24">
          <SectionHeading title="最新写作" href="/blog" />
          <PostItem post={featuredPost} variant="featured" />
        </section>

        {/* 精选项目 */}
        <section className="mb-24">
          <SectionHeading title="精选项目" href="/projects" />
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </section>

        {/* 近期文章 */}
        <section>
          <SectionHeading title="近期文章" href="/blog" />
          <div className="divide-y divide-border border-t border-border">
            {restPosts.slice(0, 3).map((post) => (
              <PostItem key={post.slug} post={post} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
