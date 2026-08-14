import Link from "next/link";

type SectionHeadingProps = {
  title: string;
  href?: string;
  hrefLabel?: string;
};

export function SectionHeading({
  title,
  href,
  hrefLabel = "查看全部",
}: SectionHeadingProps) {
  return (
    <div className="mb-10 flex items-center justify-between border-b border-border pb-4">
      <h2 className="flex items-center gap-2.5 text-sm font-medium uppercase tracking-[0.15em] text-subtle">
        <span className="h-1 w-1 rounded-full bg-accent shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
        {title}
      </h2>
      {href && (
        <Link
          href={href}
          className="group inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent-bright"
        >
          {hrefLabel}
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
      )}
    </div>
  );
}
