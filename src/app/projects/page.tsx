import { getGitHubRepos } from "@/lib/github";
import { Hero } from "@/components/hero";
import { RepoGrid } from "@/components/repo-grid";
import { Reveal } from "@/components/reveal";

export const metadata = {
  title: "项目",
};

// ISR: 每小时自动从 GitHub 拉取最新仓库列表
export const revalidate = 3600;

export default async function ProjectsPage() {
  const repos = await getGitHubRepos();

  return (
    <>
      <Hero
        title="我造过的"
        highlight="东西"
        description="实时同步自我的 GitHub。新增或更新仓库后，这里会在一小时内自动刷新。点击标签按语言筛选。"
      />

      <div className="mx-auto max-w-4xl px-6 pb-28">
        <Reveal>
          <RepoGrid repos={repos} />
        </Reveal>
      </div>
    </>
  );
}
