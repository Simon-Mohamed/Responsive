import { useState } from "react";
import { BsFrame } from "./BsFrame";
import { Code } from "./Code";
import type { BsOpts } from "./bs";
import "./bs.css";

export interface Group {
  name: string;
  opts: string[];
  /** Several options can be on together. */
  multi?: boolean;
  /** Allow "no class" (single-choice groups). */
  none?: boolean;
}

/**
 * Click utility/component classes on and off; the real element and its class attribute update together.
 * `html` contains {cls} where the class list goes.
 */
export function ClassPlay({
  html,
  base = "",
  groups,
  init = [],
  h = 260,
  w,
  show,
  file = "index.html",
  css,
  ...opts
}: BsOpts & {
  html: string;
  base?: string;
  groups: Group[];
  init?: string[];
  h?: number;
  w?: number;
  /** Template for the code panel when the real markup is too long to show; {cls} is replaced. */
  show?: string;
  file?: string;
}) {
  const [on, setOn] = useState<string[]>(init);
  const toggle = (g: Group, o: string) =>
    setOn((cur) => {
      const has = cur.includes(o);
      const rest = g.multi ? cur : cur.filter((c) => !g.opts.includes(c));
      if (has) return cur.filter((c) => c !== o);
      return [...rest, o];
    });
  const cls = [base, ...groups.flatMap((g) => g.opts.filter((o) => on.includes(o)))]
    .filter(Boolean)
    .join(" ");
  const out = html.replaceAll("{cls}", cls);
  return (
    <div className="bs-play">
      <div className="bs-play-side">
        {groups.map((g) => (
          <div key={g.name} className="bs-play-group">
            <span className="ls-k">{g.name}</span>
            <div className="ls-btnrow">
              {g.opts.map((o) => (
                <button
                  key={o}
                  className={on.includes(o) ? "ls-btn is-on" : "ls-btn"}
                  aria-pressed={on.includes(o)}
                  onClick={() => toggle(g, o)}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>
        ))}
        <Code code={show ? show.replaceAll("{cls}", cls) : out} file={file} size="xs" />
      </div>
      <BsFrame
        html={out}
        h={h}
        {...(w ? { w } : {})}
        {...opts}
        {...(css ? { css } : {})}
        className="is-card"
      />
    </div>
  );
}
