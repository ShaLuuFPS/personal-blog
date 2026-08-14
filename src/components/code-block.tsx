"use client";

import { useState, type ReactNode } from "react";

type CodeBlockProps = {
  language?: string;
  code: string;
  children: ReactNode;
};

/** 代码块容器：顶部一条语言标签 + 复制按钮 */
export function CodeBlock({ language, code, children }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // 非 secure context 时的兜底
      const textarea = document.createElement("textarea");
      textarea.value = code;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="mb-6 overflow-hidden rounded-xl border border-border bg-[#0c1210]">
      <div className="flex items-center justify-between border-b border-border/70 bg-surface/40 py-1.5 pl-4 pr-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-subtle">
          {language ?? "text"}
        </span>
        <button
          type="button"
          onClick={copy}
          className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors duration-200 active:scale-95 ${
            copied
              ? "text-accent-bright"
              : "text-subtle hover:bg-accent/10 hover:text-accent-bright"
          }`}
        >
          {copied ? "已复制 ✓" : "复制"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-sm leading-7 text-foreground">
        {children}
      </pre>
    </div>
  );
}
