import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";
import { CodeBlock } from "@/components/code-block";

/** 从 pre 的 children（code 元素树）里提取语言标注和纯文本 */
function extractCode(children: ReactNode): { language?: string; text: string } {
  let language: string | undefined;
  let text = "";

  const visit = (node: ReactNode) => {
    if (node == null || typeof node === "boolean") return;
    if (typeof node === "string" || typeof node === "number") {
      text += node;
      return;
    }
    if (Array.isArray(node)) {
      node.forEach(visit);
      return;
    }
    if (typeof node === "object" && "props" in node) {
      const props = (
        node as { props?: { className?: string; children?: ReactNode } }
      ).props;
      const match = props?.className?.match(/language-([\w-]+)/);
      if (!language && match) language = match[1];
      visit(props?.children);
    }
  };

  visit(children);
  return { language, text: text.replace(/\n$/, "") };
}

const components: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="mt-10 mb-4 text-3xl font-bold tracking-tight text-foreground first:mt-0">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="mt-10 mb-3 text-2xl font-semibold tracking-tight text-foreground">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-8 mb-2 text-xl font-medium tracking-tight text-foreground">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="mb-6 leading-8 text-[15px] text-content">{children}</p>
  ),
  a: ({ children, href }) => (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      className="text-accent-bright underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
    >
      {children}
    </a>
  ),
  ul: ({ children }) => (
    <ul className="mb-6 ml-6 list-disc space-y-2 text-[15px] text-content marker:text-accent/70">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-6 ml-6 list-decimal space-y-2 text-[15px] text-content marker:text-accent/70">
      {children}
    </ol>
  ),
  blockquote: ({ children }) => (
    <blockquote className="mb-6 rounded-r-lg border-l-2 border-accent/60 bg-accent/5 py-1 pl-4 pr-3 italic text-content">
      {children}
    </blockquote>
  ),
  code: ({ children }) => (
    <code className="rounded-md border border-border bg-surface px-1.5 py-0.5 font-mono text-sm text-accent-bright">
      {children}
    </code>
  ),
  pre: ({ children }) => {
    const { language, text } = extractCode(children);
    return (
      <CodeBlock language={language} code={text}>
        {children}
      </CodeBlock>
    );
  },
  hr: () => <hr className="my-10 border-border" />,
  strong: ({ children }) => (
    <strong className="font-semibold text-foreground">{children}</strong>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
