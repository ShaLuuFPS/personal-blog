export function Footer() {
  return (
    <footer className="relative border-t border-border">
      {/* 底部微光 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -bottom-24 -z-10 flex justify-center overflow-hidden"
      >
        <div
          className="h-48 w-[min(600px,90vw)] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(closest-side, rgba(16,185,129,0.1), transparent 75%)",
          }}
        />
      </div>
      <div className="mx-auto flex max-w-4xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-foreground">
            你的名字<span className="text-accent">.</span>
          </p>
          <p className="mt-1 text-xs text-subtle">
            © {new Date().getFullYear()} · 用心做产品
          </p>
        </div>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted transition-colors duration-200 hover:text-accent-bright"
          >
            GitHub
          </a>
          <a
            href="https://twitter.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted transition-colors duration-200 hover:text-accent-bright"
          >
            推特
          </a>
          <a
            href="mailto:you@example.com"
            className="text-sm text-muted transition-colors duration-200 hover:text-accent-bright"
          >
            邮箱
          </a>
        </div>
      </div>
    </footer>
  );
}
