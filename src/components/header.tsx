"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

const navItems = [
  { label: "首页", href: "/" },
  { label: "文章", href: "/blog" },
  { label: "项目", href: "/projects" },
  { label: "此刻", href: "/now" },
  { label: "关于", href: "/about" },
];

function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [bar, setBar] = useState({ left: 0, width: 0, visible: false });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 激活指示条：测量当前激活链接的位置，单条滑块平滑移动
  const measureBar = useCallback(() => {
    const idx = navItems.findIndex((item) => isActivePath(pathname, item.href));
    const el = idx >= 0 ? linkRefs.current[idx] : null;
    if (el) {
      setBar((prev) => ({
        left: el.offsetLeft,
        width: el.offsetWidth,
        visible: true,
      }));
    } else {
      setBar((prev) => (prev.visible ? { ...prev, visible: false } : prev));
    }
  }, [pathname]);

  useLayoutEffect(measureBar, [measureBar]);

  useEffect(() => {
    window.addEventListener("resize", measureBar);
    return () => window.removeEventListener("resize", measureBar);
  }, [measureBar]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-border bg-background/80 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="text-sm font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80"
        >
          你的名字<span className="text-accent">.</span>
        </Link>
        <div className="flex items-center gap-3 sm:gap-6">
          <ul className="relative flex items-center gap-3 sm:gap-5">
            {navItems.map((item, i) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    ref={(el) => {
                      linkRefs.current[i] = el;
                    }}
                    href={item.href}
                    className={`text-xs transition-colors duration-200 sm:text-sm ${
                      active
                        ? "font-medium text-accent-bright"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <span
              aria-hidden
              className="absolute -bottom-[7px] h-[2px] rounded-full bg-accent-bright shadow-[0_0_8px_rgba(16,185,129,0.8)] transition-all duration-300 ease-out"
              style={{
                left: bar.left,
                width: bar.width,
                opacity: bar.visible ? 1 : 0,
              }}
            />
          </ul>
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-md bg-accent px-3.5 py-1.5 text-xs font-semibold text-on-accent transition-all duration-200 hover:bg-accent-bright hover:shadow-[0_0_24px_rgba(16,185,129,0.4)] active:scale-95 sm:inline-block"
          >
            GitHub
          </a>
        </div>
      </nav>
    </header>
  );
}
