import type { ReactNode } from "react";

export type Lang = "html" | "css";

// Small on purpose: enough colour for teaching snippets, no dependency.
const patterns: Record<Lang, RegExp> = {
  html: /(?<comment><!--[\s\S]*?-->)|(?<tag><\/?[\w-]+|\/?>)|(?<string>"[^"]*"|'[^']*')|(?<attr>[\w-]+(?==))/g,
  css: /(?<comment>\/\*[\s\S]*?\*\/)|(?<string>"[^"]*"|'[^']*')|(?<tag>@[\w-]+|[.#]?[a-zA-Z][\w-]*(?=[^{};]*\{))|(?<attr>[\w-]+(?=\s*:))|(?<number>#[0-9a-fA-F]{3,8}\b|-?\d*\.?\d+(?:px|rem|em|%|vw|vh|fr)?)/g,
};

const tone: Record<string, string> = {
  tag: "k",
  attr: "f",
  string: "s",
  number: "n",
  comment: "c",
};

export function highlight(code: string, lang: Lang): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of code.matchAll(patterns[lang])) {
    const kind = Object.entries(m.groups ?? {}).find(([, v]) => v !== undefined)?.[0];
    out.push(
      code.slice(last, m.index),
      <span key={m.index} className={`tok-${kind && tone[kind]}`}>
        {m[0]}
      </span>,
    );
    last = m.index + m[0].length;
  }
  out.push(code.slice(last));
  return out;
}
