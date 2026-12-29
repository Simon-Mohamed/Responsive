import { useState } from "react";
import "./bs.css";

export interface Token {
  t: string;
  /** What this part means. */
  why: string;
}

/** A class name taken apart: click a piece (or let the lesson step through) to see what it means. */
export function Tokens({
  parts,
  join = "-",
  prefix = "",
  suffix = "",
}: {
  parts: Token[];
  join?: string;
  prefix?: string;
  suffix?: string;
}) {
  const [at, setAt] = useState(0);
  return (
    <div className="bs-tokens">
      <div className="bs-tok-line" role="group" aria-label="Class name parts">
        {prefix && <span className="bs-tok-pre">{prefix}</span>}
        {parts.map((p, i) => (
          <span key={p.t + i} className="bs-tok-wrap">
            {i > 0 && join && <i>{join}</i>}
            <button className={i === at ? "bs-tok is-on" : "bs-tok"} onClick={() => setAt(i)}>
              {p.t}
            </button>
          </span>
        ))}
        {suffix && <span className="bs-tok-pre">{suffix}</span>}
      </div>
      <div className="bs-tok-why" key={at}>
        <span className="ls-k">{parts[at]?.t}</span>
        <p>{parts[at]?.why}</p>
      </div>
    </div>
  );
}
