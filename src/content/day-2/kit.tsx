import { useEffect, useRef, useState } from "react";
import css from "bootstrap/dist/css/bootstrap.min.css?url";
import rtl from "bootstrap/dist/css/bootstrap.rtl.min.css?url";
import js from "bootstrap/dist/js/bootstrap.bundle.min.js?url";
import { highlight } from "@/components/slides/highlight";
import { lesson, section } from "@/components/slides/templates";
import type { SlideDefinition } from "@/presentation/types";

export type Demo = {
  /** Markup shown and rendered. Every {x} is replaced by the chosen option. */
  code: string;
  /** label -> value for {x} */
  options?: Record<string, string>;
  /** Extra script: shown under the markup and run in the preview. */
  script?: string;
  /** Extra CSS: shown and applied. */
  style?: string;
  /** Show viewport buttons (real iframe widths, so breakpoints really fire). */
  widths?: boolean;
  rtl?: boolean;
  /** [class, meaning] pairs explained under the code. */
  notes?: [string, string][];
  /** Preview-only markup, when the code panel should stay short. */
  render?: string;
};

export function buildDoc(d: Demo, value: string) {
  const origin = typeof window === "undefined" ? "" : window.location.origin;
  const fill = (s: string) => s.replaceAll("{x}", value);
  // Keep links and form submits inside the preview.
  const guard = `document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();const t=a.getAttribute('href');if(t.length>1&&!a.dataset.bsToggle)document.querySelector(t)?.scrollIntoView({behavior:'smooth',block:'nearest'})});document.addEventListener('submit',e=>e.preventDefault())`;
  return `<!doctype html><html${d.rtl ? ' dir="rtl" lang="ar"' : ""}><head><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="${origin}${d.rtl ? rtl : css}"><style>body{padding:16px}.demo>.row>*>div,.cell{background:#f6dedc;border:1px solid #b4303a;border-radius:6px;padding:10px;text-align:center}${fill(d.style ?? "")}</style></head><body>${fill(d.render ?? d.code)}<script src="${origin}${js}"></script><script>${guard}</script><script>${fill(d.script ?? "")}</script></body></html>`;
}

const WIDTHS: [string, number][] = [
  ["Phone 390", 390],
  ["Tablet 768", 768],
  ["Desktop 1200", 1200],
];

function Preview({ doc, width }: { doc: string; width: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 900, h: 520 });
  useEffect(() => {
    const el = box.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => setSize({ w: el.offsetWidth, h: el.offsetHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  // width 0 = comfortable reading size; otherwise a true viewport of that width.
  const real = width || Math.min(Math.round(size.w / 1.5), 640);
  const scale = size.w / real;
  return (
    <div className="bs-preview" ref={box}>
      <iframe
        title="Live Bootstrap preview"
        sandbox="allow-scripts allow-forms"
        srcDoc={doc}
        style={{ width: real, height: size.h / scale, transform: `scale(${scale})` }}
      />
    </div>
  );
}

function Lab({ demo }: { demo: Demo }) {
  const options = Object.entries(demo.options ?? {});
  const [value, setValue] = useState(options[0]?.[1] ?? "");
  const [width, setWidth] = useState(demo.widths ? 390 : 0);
  const shown = demo.code.replaceAll("{x}", value);
  return (
    <div className="bs-lab">
      <div className="bs-left">
        <pre
          className={
            shown.split("\n").length + (demo.script?.split("\n").length ?? 0) > 16
              ? "bs-code is-long"
              : "bs-code"
          }
          tabIndex={0}
        >
          <code>
            {highlight(shown, "html")}
            {demo.style && (
              <>
                {"\n\n"}
                {highlight(demo.style.replaceAll("{x}", value), "css")}
              </>
            )}
            {demo.script && `\n\n<script>\n${demo.script}\n</script>`}
          </code>
        </pre>
        {demo.notes && (
          <dl className="bs-notes">
            {demo.notes.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <div className="bs-right">
        {(options.length > 0 || demo.widths) && (
          <div className="bs-bar">
            {options.map(([label, v]) => (
              <button
                key={label}
                className="ls-btn"
                aria-pressed={v === value}
                onClick={() => setValue(v)}
              >
                {label}
              </button>
            ))}
            {demo.widths &&
              WIDTHS.map(([label, w]) => (
                <button
                  key={w}
                  className="ls-btn"
                  aria-pressed={w === width}
                  onClick={() => setWidth(w)}
                >
                  {label}
                </button>
              ))}
          </div>
        )}
        <Preview doc={buildDoc(demo, value)} width={width} />
      </div>
    </div>
  );
}

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const demo = (title: string, d: Demo, kicker?: string): SlideDefinition =>
  lesson(`d2-${slug(title)}`, title, () => <Lab demo={d} />, kicker ? { kicker } : {});

export const table = (
  title: string,
  lead: string,
  rows: string[][],
  foot?: string,
): SlideDefinition =>
  lesson(`d2-${slug(title)}`, title, () => (
    <>
      <p className="bs-lead">{lead}</p>
      <div className="bs-scroll">
        <table className="bs-table">
          <thead>
            <tr>
              {rows[0]!.map((c) => (
                <th key={c}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.slice(1).map((r) => (
              <tr key={r[0]}>
                {r.map((c, i) => (
                  <td key={i}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {foot && <p className="bs-foot">{foot}</p>}
    </>
  ));

/** Boxes in a row: flows, taxonomies and before/after. */
export const flow = (
  title: string,
  lead: string,
  boxes: [string, string][],
  opts: { arrows?: boolean; foot?: string } = {},
): SlideDefinition =>
  lesson(`d2-${slug(title)}`, title, () => (
    <>
      <p className="bs-lead">{lead}</p>
      <ol className={opts.arrows ? "bs-flow has-arrows" : "bs-flow"}>
        {boxes.map(([h, t], i) => (
          <li key={h} style={{ animationDelay: `${i * 0.12}s` }}>
            <b>{h}</b>
            <span>{t}</span>
          </li>
        ))}
      </ol>
      {opts.foot && <p className="bs-foot">{opts.foot}</p>}
    </>
  ));

export const part = (n: number, title: string, blurb: string) =>
  section(`d2-part-${n}`, n, title, blurb);
