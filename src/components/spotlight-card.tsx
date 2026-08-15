"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

type SpotlightCardProps = {
  children: ReactNode;
  /** 需要与内部卡片的圆角一致，光斑和边框流光才能贴合卡片裁切 */
  className?: string;
};

/** 卡片外层：业界标准的光斑跟随 + 边框流光（Cruip / Vercel / Linear 同款）。
 *  只做一件事——把光标坐标写进 --mx/--my，其余全在 globals.css：
 *  ::before 是卡内光斑和提亮点阵，::after 是只亮光标附近一段的边框。 */
export function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (ev: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${ev.clientX - rect.left}px`);
    el.style.setProperty("--my", `${ev.clientY - rect.top}px`);
  };

  return (
    <div ref={ref} onPointerMove={onMove} className={`spotlight-card ${className}`}>
      {children}
    </div>
  );
}
