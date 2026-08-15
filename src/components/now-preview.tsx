import Link from "next/link";
import { now } from "@/lib/now";
import { SpotlightCard } from "./spotlight-card";

function formatUpdatedAt(date: string) {
  return new Date(date).toLocaleDateString("zh-CN", {
    month: "long",
    day: "numeric",
  });
}

export function NowPreview() {
  return (
    <SpotlightCard className="rounded-2xl">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-surface/50 p-8 transition-colors duration-300 hover:border-accent/15">
        {/* 角落光晕 */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(closest-side, rgba(16,185,129,0.16), transparent)",
          }}
        />
        <div className="relative mb-4 flex items-baseline justify-between">
          <h2 className="flex items-center gap-2.5 text-sm font-medium uppercase tracking-[0.15em] text-subtle">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent shadow-[0_0_8px_rgba(16,185,129,0.9)]" />
            此刻
          </h2>
          <Link
            href="/now"
            className="group inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent-bright"
          >
            查看全部
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
        <p className="relative text-[15px] leading-7 text-muted">{now.intro}</p>
        <div className="relative mt-6 space-y-3">
          {now.items.slice(0, 3).map((item) => (
            <div key={item.label} className="flex gap-4">
              <span className="w-20 shrink-0 text-xs font-semibold uppercase tracking-wider text-accent-bright">
                {item.label}
              </span>
              <span className="text-sm leading-6 text-muted">
                {item.content}
              </span>
            </div>
          ))}
        </div>
        <p className="relative mt-6 text-xs text-subtle">
          更新于 {formatUpdatedAt(now.updatedAt)}
        </p>
      </div>
    </SpotlightCard>
  );
}
