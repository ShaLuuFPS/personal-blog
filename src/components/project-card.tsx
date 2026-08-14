import { Figure } from "./figure";
import type { Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  variant?: "default" | "featured";
};

export function ProjectCard({ project, variant = "default" }: ProjectCardProps) {
  if (variant === "featured") {
    return (
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group block"
      >
        <Figure
          src={project.cover}
          alt={project.name}
          label="项目封面"
          ratio="aspect-[16/9]"
          className="transition-transform duration-500 group-hover:scale-[1.01]"
        />
        <div className="mt-5">
          <div className="flex items-center gap-2 text-xs text-subtle">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
            {project.name}
          </h3>
          <p className="mt-2 max-w-prose text-[15px] leading-7 text-muted">
            {project.description}
          </p>
        </div>
      </a>
    );
  }

  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      <Figure
        src={project.cover}
        alt={project.name}
        label="项目封面"
        ratio="aspect-[4/3]"
        className="transition-transform duration-500 group-hover:scale-[1.01]"
      />
      <div className="mt-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-base font-medium tracking-tight text-foreground transition-colors group-hover:text-accent">
            {project.name}
          </h3>
          <span className="shrink-0 text-xs text-subtle">
            {project.tags[0]}
          </span>
        </div>
        <p className="mt-1.5 text-sm leading-6 text-muted">
          {project.description}
        </p>
      </div>
    </a>
  );
}
