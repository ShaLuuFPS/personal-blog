export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-4xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-foreground">你的名字</p>
          <p className="mt-1 text-xs text-subtle">
            © {new Date().getFullYear()} · 用心做产品
          </p>
        </div>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted transition-colors hover:text-accent"
          >
            GitHub
          </a>
          <a
            href="https://twitter.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted transition-colors hover:text-accent"
          >
            推特
          </a>
          <a
            href="mailto:you@example.com"
            className="text-sm text-muted transition-colors hover:text-accent"
          >
            邮箱
          </a>
        </div>
      </div>
    </footer>
  );
}
