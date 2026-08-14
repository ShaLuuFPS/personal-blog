import Link from "next/link";
import { now } from "@/lib/now";

function formatUpdatedAt(date: string) {
  return new Date(date).toLocaleDateString("zh-CN", {
    month: "long",
    day: "numeric",
  });
}

export function NowPreview() {
  return (
    <div className="rounded-xl border border-border bg-surface p-8">
      <div className="mb-4 flex items-baseline justify-between">
        <h2 className="text-sm font-medium uppercase tracking-[0.15em] text-subtle">
          此刻
        </h2>
        <Link
          href="/now"
          className="text-sm text-muted underline underline-offset-4 transition-colors hover:text-accent"
        >
          查看全部
        </Link>
      </div>
      <p className="text-[15px] leading-7 text-muted">{now.intro}</p>
      <div className="mt-6 space-y-3">
        {now.items.slice(0, 3).map((item) => (
          <div key={item.label} className="flex gap-4">
            <span className="w-20 shrink-0 text-xs font-medium text-accent">
              {item.label}
            </span>
            <span className="text-sm leading-6 text-muted">
              {item.content}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-6 text-xs text-subtle">
        更新于 {formatUpdatedAt(now.updatedAt)}
      </p>
    </div>
  );
}
