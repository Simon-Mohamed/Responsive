import { useEffect, useState } from "react";
import { BsFrame } from "./BsFrame";
import { highlight } from "@/components/slides/highlight";
import type { BsOpts } from "./bs";
import "./bs.css";

/** Editable Bootstrap snippet with a live preview (updates as you type, after a short pause). */
export function Lab({
  html,
  h = 300,
  editable = true,
  file = "index.html",
  stack = false,
  ...opts
}: BsOpts & { html: string; h?: number; editable?: boolean; file?: string; stack?: boolean }) {
  const [draft, setDraft] = useState(html);
  const [shown, setShown] = useState(html);
  useEffect(() => {
    const t = setTimeout(() => setShown(draft), 350);
    return () => clearTimeout(t);
  }, [draft]);
  return (
    <div className={stack ? "bs-lab is-stack" : "bs-lab"}>
      <div className="ls-code bs-code is-xs">
        <div className="ls-code-head">
          <span className="ls-file">{file}</span>
          {editable && draft !== html && (
            <button className="bs-reset" onClick={() => setDraft(html)}>
              reset
            </button>
          )}
        </div>
        {editable ? (
          <textarea
            aria-label={`Edit ${file}`}
            spellCheck={false}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
        ) : (
          <pre tabIndex={0}>
            <code>{highlight(html, "html")}</code>
          </pre>
        )}
      </div>
      <BsFrame html={shown} h={h} maxScale={1.5} {...opts} className="is-card" />
    </div>
  );
}
