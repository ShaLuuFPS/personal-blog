"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

type SpotlightProps = {
  children: ReactNode;
  /** 需要与内部卡片的圆角一致，高光才能贴合卡片裁切 */
  className?: string;
};

/** 卡片外层：一层跟随鼠标的径向高光（纯 CSS，见 globals.css 的 .spotlight） */
export function Spotlight({ children, className = "" }: SpotlightProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div ref={ref} onMouseMove={onMouseMove} className={`spotlight ${className}`}>
      {children}
    </div>
  );
}
