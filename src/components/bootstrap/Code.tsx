import { highlight, type Lang } from "@/components/slides/highlight";
import "./bs.css";

/** Ink code panel with the course's crimson edge. `size` picks the font scale. */
export function Code({
  code,
  lang = "html",
  file,
  size = "sm",
  className = "",
}: {
  code: string;
  lang?: Lang | "js" | "scss";
  file?: string;
  size?: "xs" | "sm" | "md";
  className?: string;
}) {
  const l: Lang = lang === "css" || lang === "scss" ? "css" : "html";
  return (
    <div className={`ls-code bs-code is-${size} ${className}`}>
      {file && (
        <div className="ls-code-head">
          <span className="ls-file">{file}</span>
        </div>
      )}
      <pre tabIndex={0}>
        <code>{lang === "js" ? code : highlight(code, l)}</code>
      </pre>
    </div>
  );
}
