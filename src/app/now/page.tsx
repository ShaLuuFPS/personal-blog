import { now } from "@/lib/now";
import { Hero } from "@/components/hero";

export const metadata = {
  title: "此刻",
};

function formatUpdatedAt(date: string) {
  return new Date(date).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function NowPage() {
  return (
    <>
      <Hero
        eyebrow="Now"
        title="此刻的"
        highlight="我"
        description={now.intro}
      />

      <div className="mx-auto max-w-4xl px-6 pb-24">
        {/* 状态列表 */}
        <section className="mb-16">
          <div className="divide-y divide-border border-y border-border">
            {now.items.map((item) => (
              <div
                key={item.label}
                className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-[120px_1fr] sm:gap-8"
              >
                <h2 className="text-sm font-medium text-accent">
                  {item.label}
                </h2>
                <p className="text-[15px] leading-7 text-muted">
                  {item.content}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 更新时间 */}
        <p className="text-xs text-subtle">
          最后更新于 {formatUpdatedAt(now.updatedAt)} ·{" "}
          <a
            href="https://nownownow.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 transition-colors hover:text-accent"
          >
            什么是 Now 页？
          </a>
        </p>
      </div>
    </>
  );
}
