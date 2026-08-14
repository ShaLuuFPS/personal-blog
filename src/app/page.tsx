import { getAllPosts } from "@/lib/content";
import { getGitHubRepos } from "@/lib/github";
import { Hero } from "@/components/hero";
import { SectionHeading } from "@/components/section-heading";
import { RepoCard } from "@/components/repo-card";
import { PostItem } from "@/components/post-item";
import { NowPreview } from "@/components/now-preview";

// ISR: 每小时自动刷新 GitHub 数据
export const revalidate = 3600;

export default async function Home() {
  const posts = getAllPosts();
  const repos = await getGitHubRepos();
  const featuredRepos = repos.slice(0, 2);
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

        {/* 精选项目（来自 GitHub） */}
        <section className="mb-24">
          <SectionHeading title="GitHub 项目" href="/projects" />
          {featuredRepos.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {featuredRepos.map((repo) => (
                <RepoCard key={repo.name} repo={repo} />
              ))}
            </div>
          ) : (
            <p className="py-10 text-center text-sm text-subtle">
              暂时无法加载 GitHub 项目
            </p>
          )}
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
