import { projects } from "@/lib/projects";
import { Hero } from "@/components/hero";
import { ProjectGrid } from "@/components/project-grid";

export const metadata = {
  title: "项目",
};

export default function ProjectsPage() {
  return (
    <>
      <Hero
        eyebrow="作品集"
        title="我造过的"
        highlight="东西"
        description="涵盖移动应用、微信小游戏、Unity 游戏与网页产品。点击标签按类型筛选。"
      />

      <div className="mx-auto max-w-4xl px-6 pb-24">
        <ProjectGrid projects={projects} />
      </div>
    </>
  );
}
