import { useState } from "react";
import { BsFrame } from "./BsFrame";
import { Code } from "./Code";
import { breakpointOf } from "./bs";
import "./bs.css";

const TINT = ["#e8a8aa", "#f2c79a", "#a9d3b4", "#9fcfdc", "#d3bee6", "#ecd9a0"];
const BPS = ["", "sm", "md", "lg", "xl"] as const;

/** The 12-column grid, live: pick a breakpoint prefix, give each column a span, resize the viewport. */
export function GridLab() {
  const [bp, setBp] = useState<(typeof BPS)[number]>("md");
  const [spans, setSpans] = useState([4, 4, 4]);
  const [w, setW] = useState(900);
  const prefix = bp ? `col-${bp}-` : "col-";
  const cols = spans.map((s) => `${prefix}${s}`);
  const active = breakpointOf(w);
  const order = ["xs", "sm", "md", "lg", "xl", "xxl"];
  const applies = !bp || order.indexOf(active) >= order.indexOf(bp);
  // Bootstrap lays columns on rows of 12; when below the breakpoint each is full width (col-12 stacks).
  const lines: number[][] = [];
  let used = 0;
  const effective = applies ? spans : spans.map(() => 12);
  effective.forEach((s, i) => {
    if (used + s > 12 || !lines.length) {
      lines.push([]);
      used = 0;
    }
    lines.at(-1)!.push(i);
    used += s;
  });
  const html = `<div class="container-fluid p-0"><div class="row g-2">${spans
    .map(
      (_, i) =>
        `<div class="${cols[i]}"><div class="p-3 text-center fw-bold rounded" style="background:${TINT[i]};color:#3a1d1f">${cols[i]}</div></div>`,
    )
    .join("")}</div></div>`;
  const code = `<div class="row">\n${cols.map((c) => `  <div class="${c}">…</div>`).join("\n")}\n</div>`;
  return (
    <div className="bs-grid">
      <div className="bs-grid-side">
        <div className="bs-play-group">
          <span className="ls-k">breakpoint prefix</span>
          <div className="ls-btnrow">
            {BPS.map((b) => (
              <button
                key={b || "none"}
                className={bp === b ? "ls-btn is-on" : "ls-btn"}
                aria-pressed={bp === b}
                onClick={() => setBp(b)}
              >
                {b || "none"}
              </button>
            ))}
          </div>
        </div>
        <div className="bs-play-group">
          <span className="ls-k">column spans (of 12)</span>
          <div className="bs-spans">
            {spans.map((s, i) => (
              <label key={i} style={{ ["--t" as string]: TINT[i] }}>
                <span>col {i + 1}</span>
                <input
                  type="range"
                  min={1}
                  max={12}
                  value={s}
                  aria-label={`Span of column ${i + 1}`}
                  onChange={(e) =>
                    setSpans((cur) => cur.map((v, j) => (j === i ? Number(e.target.value) : v)))
                  }
                />
                <output>{s}</output>
              </label>
            ))}
          </div>
        </div>
        <div className="bs-play-group">
          <span className="ls-k">viewport</span>
          <div className="ls-btnrow ls-slider">
            <input
              type="range"
              min={320}
              max={1300}
              value={w}
              aria-label="Viewport width"
              onChange={(e) => setW(Number(e.target.value))}
            />
            <output className="ls-mono bs-w">
              {w}px · {active}
            </output>
          </div>
        </div>
        <Code code={code} size="xs" />
      </div>
      <div className="bs-grid-view">
        {lines.map((line, r) => (
          <div key={r} className="bs-ruler12" aria-hidden="true">
            {Array.from({ length: 12 }, (_, c) => (
              <i key={c}>{c + 1}</i>
            ))}
            {(() => {
              let at = 0;
              return line.map((ci) => {
                const span = effective[ci]!;
                const el = (
                  <b
                    key={ci}
                    style={{
                      gridColumn: `${at + 1} / span ${span}`,
                      background: TINT[ci] ?? "#ddd",
                    }}
                  >
                    {span}
                  </b>
                );
                at += span;
                return el;
              });
            })()}
          </div>
        ))}
        <BsFrame
          html={html}
          w={w}
          h={230}
          maxScale={1.1}
          className="is-card"
          title={`Grid at ${w}px`}
        />
      </div>
    </div>
  );
}
