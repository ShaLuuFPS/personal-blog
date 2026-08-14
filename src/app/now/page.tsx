import { now } from "@/lib/now";
import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";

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
        title="此刻的"
        highlight="状态"
        description={now.intro}
      />

      <div className="mx-auto max-w-4xl px-6 pb-28">
        {/* 状态列表 */}
        <section className="mb-16">
          <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface/40">
            {now.items.map((item, i) => (
              <Reveal key={item.label} delay={i * 60}>
                <div className="grid grid-cols-1 gap-2 px-8 py-6 transition-colors duration-300 hover:bg-surface/70 sm:grid-cols-[120px_1fr] sm:gap-8">
                  <h2 className="pt-1 text-xs font-semibold uppercase tracking-wider text-accent-bright">
                    {item.label}
                  </h2>
                  <p className="text-[15px] leading-7 text-muted">
                    {item.content}
                  </p>
                </div>
              </Reveal>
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
            className="underline underline-offset-4 transition-colors duration-200 hover:text-accent-bright"
          >
            什么是 Now 页？
          </a>
        </p>
      </div>
    </>
  );
}
