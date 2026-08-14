import { profile, skills, timeline } from "@/lib/about";
import { Hero } from "@/components/hero";
import { Figure } from "@/components/figure";
import { Reveal } from "@/components/reveal";

export const metadata = {
  title: "关于",
};

export default function AboutPage() {
  return (
    <>
      <Hero title={profile.name} description={profile.tagline} />

      <div className="mx-auto max-w-4xl px-6 pb-28">
        {/* 头像 + 简介 */}
        <section className="mb-20 flex flex-col gap-8 sm:flex-row sm:items-start">
          <Reveal className="shrink-0">
            <Figure
              src={profile.avatar}
              alt={profile.name}
              label="头像（暂无）"
              ratio="aspect-square"
              className="h-32 w-32 transition-transform duration-500 hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(16,185,129,0.2)]"
            />
          </Reveal>
          <Reveal delay={120} className="space-y-4">
            {profile.bio.map((para, i) => (
              <p key={i} className="text-[15px] leading-8 text-muted">
                {para}
              </p>
            ))}
          </Reveal>
        </section>

        {/* 技能（清单为空时整块隐藏，攒够了再填回 src/lib/about.ts） */}
        {skills.length > 0 && (
          <section className="mb-20">
            <h2 className="mb-8 flex items-center gap-2.5 border-b border-border pb-4 text-sm font-medium uppercase tracking-[0.15em] text-subtle">
              <span className="h-1 w-1 rounded-full bg-accent shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              我用什么
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {skills.map((group, i) => (
                <Reveal key={group.label} delay={i * 100}>
                  <h3 className="mb-3 text-sm font-medium text-foreground">
                    {group.label}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="cursor-default rounded-md border border-border bg-surface/60 px-2.5 py-1 text-xs text-muted transition-all duration-200 hover:border-accent/40 hover:text-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* 时间线（同上，空则隐藏） */}
        {timeline.length > 0 && (
          <section>
            <h2 className="mb-8 flex items-center gap-2.5 border-b border-border pb-4 text-sm font-medium uppercase tracking-[0.15em] text-subtle">
              <span className="h-1 w-1 rounded-full bg-accent shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              经历
            </h2>
            <div className="space-y-0">
              {timeline.map((item, i) => (
                <Reveal
                  key={item.year}
                  delay={i * 60}
                  className="border-b border-border last:border-0"
                >
                  <div className="flex gap-6 py-7">
                    <span className="w-16 shrink-0 pt-0.5 font-mono text-sm font-semibold text-accent-bright">
                      {item.year}
                    </span>
                    <div>
                      <h3 className="text-base font-medium text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-6 text-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {skills.length === 0 && timeline.length === 0 && (
          <Reveal>
            <p className="rounded-2xl border border-dashed border-border bg-surface/40 px-8 py-10 text-center text-sm text-subtle">
              技能清单和履历还在攒，攒够再放上来。
            </p>
          </Reveal>
        )}
      </div>
    </>
  );
}
