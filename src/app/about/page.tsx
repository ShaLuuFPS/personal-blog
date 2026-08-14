import { profile, skills, timeline } from "@/lib/about";
import { Hero } from "@/components/hero";
import { Figure } from "@/components/figure";

export const metadata = {
  title: "关于",
};

export default function AboutPage() {
  return (
    <>
      <Hero eyebrow="关于" title={profile.name} highlight={profile.tagline} />

      <div className="mx-auto max-w-4xl px-6 pb-24">
        {/* 头像 + 简介 */}
        <section className="mb-20 flex flex-col gap-8 sm:flex-row sm:items-start">
          <Figure
            src={profile.avatar}
            alt={profile.name}
            label="头像"
            className="h-32 w-32 shrink-0 !aspect-square"
          />
          <div className="space-y-4">
            {profile.bio.map((para, i) => (
              <p key={i} className="text-[15px] leading-8 text-muted">
                {para}
              </p>
            ))}
          </div>
        </section>

        {/* 技能 */}
        <section className="mb-20">
          <h2 className="mb-8 border-b border-border pb-4 text-sm font-medium uppercase tracking-[0.15em] text-subtle">
            我用什么
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {skills.map((group) => (
              <div key={group.label}>
                <h3 className="mb-3 text-sm font-medium text-foreground">
                  {group.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-border bg-surface px-2.5 py-1 text-xs text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 时间线 */}
        <section>
          <h2 className="mb-8 border-b border-border pb-4 text-sm font-medium uppercase tracking-[0.15em] text-subtle">
            经历
          </h2>
          <div className="space-y-8">
            {timeline.map((item) => (
              <div
                key={item.year}
                className="flex gap-6 border-b border-border pb-8 last:border-0"
              >
                <span className="w-16 shrink-0 text-sm font-semibold text-accent">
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
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
