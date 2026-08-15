"use client";

import { useRef, type MouseEvent } from "react";

type HeroStat = {
  value: string;
  label: string;
};

type HeroProps = {
  title: string;
  highlight?: string;
  description?: string;
  stats?: HeroStat[];
};

export function Hero({ title, highlight, description, stats }: HeroProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  // 驱动点阵高亮层：坐标相对点阵元素本身，直接写在其 style 上（带 CSS 过渡拖尾）
  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    const grid = gridRef.current;
    if (!grid) return;
    const rect = grid.getBoundingClientRect();
    grid.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    grid.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      onMouseMove={onMouseMove}
      className="hero relative overflow-hidden px-6 pb-20 pt-28 text-center sm:pb-24 sm:pt-36"
    >
      {/* 点阵网格背景：光晕与点阵高亮由同一层聚光灯驱动（见 globals.css .dot-grid） */}
      <div
        ref={gridRef}
        aria-hidden
        className="dot-grid pointer-events-none absolute inset-0 -z-10"
      />

      <h1
        className="animate-fade-up mx-auto max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-6xl"
        style={{ animationDelay: "0ms" }}
      >
        {title}{" "}
        {highlight && (
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(100deg, #34d399 0%, #6ee7b7 60%, #a7f3d0 100%)",
            }}
          >
            {highlight}
          </span>
        )}
      </h1>
      {description && (
        <p
          className="animate-fade-up mx-auto mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg"
          style={{ animationDelay: "140ms" }}
        >
          {description}
        </p>
      )}
      {stats && stats.length > 0 && (
        <div
          className="animate-fade-up mx-auto mt-12 flex max-w-lg items-stretch justify-center divide-x divide-border"
          style={{ animationDelay: "280ms" }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="min-w-28 px-4 sm:px-8">
              <p className="text-2xl font-semibold tracking-tight tabular-nums text-foreground sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs text-subtle">{stat.label}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
