type HeroProps = {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
};

export function Hero({ eyebrow, title, highlight, description }: HeroProps) {
  return (
    <section className="mx-auto max-w-4xl px-6 pt-24 pb-16">
      {eyebrow && (
        <p className="mb-6 text-xs uppercase tracking-[0.2em] text-subtle">
          {eyebrow}
        </p>
      )}
      <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-6xl">
        {title}{" "}
        {highlight && <span className="text-accent">{highlight}</span>}
      </h1>
      {description && (
        <p className="mt-8 max-w-xl text-lg leading-8 text-muted">
          {description}
        </p>
      )}
    </section>
  );
}
