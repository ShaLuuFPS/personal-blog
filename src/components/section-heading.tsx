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
    <div className="mb-10 flex items-baseline justify-between border-b border-border pb-4">
      <h2 className="text-sm font-medium uppercase tracking-[0.15em] text-subtle">
        {title}
      </h2>
      {href && (
        <Link
          href={href}
          className="text-sm text-muted underline underline-offset-4 transition-colors hover:text-accent"
        >
          {hrefLabel}
        </Link>
      )}
    </div>
  );
}
