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
  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-28 text-center sm:pb-24 sm:pt-36">
      {/* 点阵网格背景 */}
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 -z-10" />

      {/* 顶部绿色光晕 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center"
      >
        <div
          className="animate-glow h-[440px] w-[min(780px,110vw)] -translate-y-[42%] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(closest-side, rgba(16,185,129,0.28), rgba(16,185,129,0.09) 55%, transparent 78%)",
          }}
        />
      </div>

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
