import { useState } from "react";
import { BsFrame } from "./BsFrame";
import { BREAKPOINTS, breakpointOf, type BsOpts } from "./bs";
import "./bs.css";

const PRESETS = [
  ["Phone", 375],
  ["Tablet", 768],
  ["Laptop", 1024],
  ["Desktop", 1400],
] as const;

/** Resizable viewport: the iframe has its own width, so Bootstrap's breakpoints really switch. */
export function Viewport({
  html,
  h = 420,
  start = 1024,
  presets = PRESETS,
  ...opts
}: BsOpts & {
  html: string;
  h?: number;
  start?: number;
  presets?: readonly (readonly [string, number])[];
}) {
  const [w, setW] = useState(start);
  const bp = breakpointOf(w);
  return (
    <div className="bs-viewport">
      <div className="ls-btnrow ls-slider">
        {presets.map(([n, v]) => (
          <button
            key={n}
            className={w === v ? "ls-btn is-on" : "ls-btn"}
            aria-pressed={w === v}
            onClick={() => setW(v)}
          >
            {n}
          </button>
        ))}
        <input
          type="range"
          min={320}
          max={1500}
          step={1}
          value={w}
          aria-label="Viewport width"
          onChange={(e) => setW(Number(e.target.value))}
        />
        <output className="ls-mono bs-w">{w}px</output>
      </div>
      <div className="bs-ruler" aria-hidden="true">
        {BREAKPOINTS.map((b) => (
          <span
            key={b.name}
            className={b.name === bp ? "is-on" : ""}
            style={{ left: `${((Math.max(b.min, 320) - 320) / (1500 - 320)) * 100}%` }}
          >
            {b.name}
            <i>{b.min}</i>
          </span>
        ))}
        <b style={{ left: `${((w - 320) / (1500 - 320)) * 100}%` }} />
      </div>
      <BsFrame
        html={html}
        w={w}
        h={h}
        maxScale={1.2}
        title={`Preview at ${w}px`}
        {...opts}
        className="is-card"
      />
    </div>
  );
}
