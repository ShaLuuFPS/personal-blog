import Image from "next/image";

type FigureProps = {
  src?: string;
  alt: string;
  label?: string;
  className?: string;
  ratio?: string;
};

export function Figure({
  src,
  alt,
  label = "图片位",
  className = "",
  ratio = "aspect-[16/10]",
}: FigureProps) {
  if (src) {
    return (
      <div className={`overflow-hidden rounded-xl border border-border ${ratio} ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`${ratio} flex items-center justify-center rounded-xl border border-dashed border-border bg-surface ${className}`}
    >
      <span className="text-[11px] uppercase tracking-widest text-subtle">
        {label}
      </span>
    </div>
  );
}
