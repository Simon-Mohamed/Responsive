import { useState } from "react";
import { lesson, section } from "@/components/slides/templates";
import { BsFrame } from "@/components/bootstrap/BsFrame";
import { ClassPlay } from "@/components/bootstrap/ClassPlay";
import { Code } from "@/components/bootstrap/Code";
import { GridLab } from "@/components/bootstrap/GridLab";
import { Lab } from "@/components/bootstrap/Lab";
import { Tbl } from "@/components/bootstrap/Tbl";
import { Tokens } from "@/components/bootstrap/Tokens";
import { Viewport } from "@/components/bootstrap/Viewport";
import { BREAKPOINTS, breakpointOf } from "@/components/bootstrap/bs";
import type { SlideDefinition } from "@/presentation/types";
import { learnify } from "./learnify";

const TINT = ["#e8a8aa", "#f2c79a", "#a9d3b4", "#9fcfdc", "#d3bee6", "#ecd9a0"];
const tile = (label: string, i = 0, extra = "") =>
  `<div class="p-2 text-center fw-semibold rounded ${extra}" style="background:${TINT[i % 6]};color:#3a1d1f">${label}</div>`;
const col = (cls: string, i = 0) => `<div class="${cls}">${tile(cls, i)}</div>`;
const row = (cols: string[], rowCls = "g-2") =>
  `<div class="row ${rowCls}">${cols.map((c, i) => col(c, i)).join("")}</div>`;

/** Bootstrap's container max-widths per breakpoint (px); 0 = fluid. */
const MAXW = [0, 540, 720, 960, 1140, 1320];
const containers = [
  { cls: "container", from: 0 },
  { cls: "container-sm", from: 1 },
  { cls: "container-md", from: 2 },
  { cls: "container-lg", from: 3 },
  { cls: "container-xl", from: 4 },
  { cls: "container-xxl", from: 5 },
  { cls: "container-fluid", from: 99 },
];

function ContainerBars() {
  const [w, setW] = useState(1000);
  const bp = BREAKPOINTS.findIndex((b) => b.name === breakpointOf(w));
  const widthOf = (from: number) => {
    if (from === 99 || bp < from) return w;
    // `container` is capped at the max-width of the current breakpoint; container-X from its own breakpoint up.
    return Math.min(w, MAXW[bp] || w);
  };
  return (
    <div className="bs-split" style={{ gap: 14 }}>
      <div className="ls-btnrow ls-slider">
        <span className="ls-k">viewport</span>
        <input
          type="range"
          min={320}
          max={1500}
          value={w}
          aria-label="Viewport width"
          onChange={(e) => setW(Number(e.target.value))}
        />
        <output className="ls-mono bs-w">
          {w}px · {breakpointOf(w)}
        </output>
      </div>
      {containers.map((c, i) => {
        const cw = widthOf(c.from);
        const full = cw >= w;
        return (
          <div
            key={c.cls}
            style={{
              display: "grid",
              gridTemplateColumns: "270px 1fr",
              alignItems: "center",
              gap: 16,
            }}
          >
            <code style={{ font: "600 24px var(--font-mono)", color: "var(--primary-deep)" }}>
              .{c.cls}
            </code>
            <div
              style={{
                height: 38,
                background: "var(--muted)",
                borderRadius: 8,
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: `${((w - cw) / 2 / w) * 100}%`,
                  width: `${(cw / w) * 100}%`,
                  height: "100%",
                  borderRadius: 8,
                  background: TINT[i % 6],
                  transition: "all .25s ease",
                  display: "grid",
                  placeItems: "center",
                  font: "700 19px var(--font-mono)",
                  color: "#3a1d1f",
                }}
              >
                {full ? "100%" : `${cw}px`}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Anatomy({ step }: { step: number }) {
  const show = (n: number) => (step >= n - 1 ? "ls-reveal is-shown" : "ls-reveal");
  const lines = [
    [`<div class="container">`, 1],
    [`  <div class="row">`, 2],
    [`    <div class="col">…</div>`, 3],
    [`    <div class="col">…</div>`, 3],
    [`    <div class="col">…</div>`, 3],
    [`  </div>`, 2],
    [`</div>`, 1],
  ] as const;
  return (
    <div className="bs-split c2" style={{ alignItems: "center" }}>
      <div className={show(1)} style={{ transition: "opacity .3s" }}>
        <div className="bs-box" style={{ padding: "40px 26px 26px" }}>
          <span className="bs-label">.container · centers + max-width</span>
          <div
            className={`bs-box is-red ${show(2)}`}
            style={{ padding: "38px 18px 18px", marginTop: 6 }}
          >
            <span className="bs-label">.row · flex, wraps, 12 columns</span>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className={`bs-node ${show(3)}`}
                  style={{
                    background: TINT[i],
                    borderColor: "#3a1d1f",
                    minHeight: 110,
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  .col
                  <small style={{ color: "#3a1d1f" }}>{`4 of 12`}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="bs-cap" style={{ marginTop: 14 }}>
          Columns only work inside a row; a row only inside a container.
        </p>
      </div>
      <div className="ls-code bs-code is-sm">
        <pre>
          <code>
            {lines.map(([t, at], i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  opacity: step >= at - 1 ? 1 : 0.18,
                  transition: "opacity .3s",
                  background: step === at - 1 ? "oklch(0.8 0.12 30 / 0.18)" : "transparent",
                  borderRadius: 6,
                }}
              >
                {t}
              </span>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}

const widthsRow = (code: string, html: string) => (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "minmax(0,0.9fr) minmax(0,1.5fr)",
      gap: 22,
      alignItems: "center",
    }}
  >
    <Code code={code} size="xs" />
    <BsFrame html={html} h={64} maxScale={1.3} className="is-card" title="Column widths" />
  </div>
);

export const layout: SlideDefinition[] = [
  section(
    "d2-part-layout",
    3,
    "Layout system",
    "Containers, breakpoints and the 12-column grid: the skeleton of every Bootstrap page.",
  ),
  lesson("d2-lay-containers", "Containers", () => (
    <div className="bs-split c12">
      <div className="bs-split" style={{ gap: 18 }}>
        <p className="bs-point">
          A <b>container</b> centers your content and sets a <b>max-width</b>. Pick how early it
          stops growing.
        </p>
        <Code
          code={`<div class="container">…</div>\n<div class="container-lg">…</div>\n<div class="container-fluid">…</div>`}
          size="xs"
        />
        <p className="bs-cap">
          <code>container-md</code> is full-width below md, fixed above it.
        </p>
      </div>
      <ContainerBars />
    </div>
  )),
  lesson(
    "d2-lay-breakpoints",
    "Breakpoints",
    () => (
      <div className="bs-split c21" style={{ alignItems: "center" }}>
        <Tbl
          head={["Name", "Width", "Class infix", "Container"]}
          mono={[1, 2]}
          rows={[
            ["Extra small", "<576px", "(none)", "100%"],
            ["Small", "≥576px", "sm", "540px"],
            ["Medium", "≥768px", "md", "720px"],
            ["Large", "≥992px", "lg", "960px"],
            ["Extra large", "≥1200px", "xl", "1140px"],
            ["Extra extra large", "≥1400px", "xxl", "1320px"],
          ]}
        />
        <p className="ls-note" style={{ fontSize: 30 }}>
          Breakpoints are <b className="ls-em">min-width</b>: <code>md</code> means “768px{" "}
          <i>and up</i>”.
        </p>
      </div>
    ),
    { kicker: "Day 02 · Layout" },
  ),
  lesson("d2-lay-anatomy", "Container, row, column", (step) => <Anatomy step={step} />, {
    steps: 3,
  }),
  lesson("d2-lay-grid", "The 12-column grid", () => <GridLab />),
  lesson("d2-lay-widths", "Equal, variable and auto-width columns", () => (
    <div className="bs-split" style={{ gap: 22 }}>
      {widthsRow(`<div class="col">  ×3`, row(["col", "col", "col"]))}
      {widthsRow(`<div class="col-6">\n<div class="col">  ×2`, row(["col-6", "col", "col"]))}
      {widthsRow(`<div class="col-auto">\n<div class="col">`, row(["col-auto", "col"]))}
      <p className="bs-cap">
        <code>col</code> shares the free space equally · <code>col-6</code> takes 6 of 12 ·{" "}
        <code>col-auto</code> fits its content.
      </p>
    </div>
  )),
  lesson("d2-lay-responsive", "Responsive columns", () => (
    <div className="bs-split" style={{ gap: 14 }}>
      <Code code={`<div class="col-12 col-md-6 col-lg-3"> ×4`} size="xs" />
      <Viewport
        start={1024}
        h={190}
        html={`<div class="row g-2">${Array.from({ length: 4 }, (_, i) => `<div class="col-12 col-md-6 col-lg-3">${tile(`Card ${i + 1}`, i, "py-4")}</div>`).join("")}</div>`}
      />
    </div>
  )),
  lesson("d2-lay-nesting", "Nesting columns", () => (
    <Lab
      h={300}
      html={`<div class="row g-2">\n  <div class="col-8">\n    ${tile("col-8", 0)}\n    <div class="row g-2 mt-2">\n      <div class="col-6">${tile("col-6", 2)}</div>\n      <div class="col-6">${tile("col-6", 3)}</div>\n    </div>\n  </div>\n  <div class="col-4">${tile("col-4", 1, "h-100")}</div>\n</div>`}
    />
  )),
  lesson("d2-lay-order", "Order and offsets", () => (
    <ClassPlay
      h={150}
      html={`<div class="row g-2"><div class="col-4">${tile("A", 0)}</div><div class="col-4 {cls}">${tile("B (we change this)", 1)}</div><div class="col-4">${tile("C", 2)}</div></div>`}
      groups={[
        { name: "order", opts: ["order-first", "order-last", "order-3"], none: true },
        { name: "offset", opts: ["offset-2"], multi: true },
      ]}
    />
  )),
  lesson("d2-lay-gutters", "Gutters and row-cols", () => (
    <ClassPlay
      h={300}
      base="row"
      html={`<div class="{cls}">${Array.from({ length: 6 }, (_, i) => `<div class="col">${tile(String(i + 1), i)}</div>`).join("")}</div>`}
      show={`<div class="row {cls}">\n  <div class="col">1</div>\n  <div class="col">2</div>\n  …\n</div>`}
      init={["g-2", "row-cols-3"]}
      groups={[
        { name: "gutters", opts: ["g-0", "g-2", "g-4", "gx-5", "gy-5"] },
        { name: "columns per row", opts: ["row-cols-2", "row-cols-3", "row-cols-4"] },
      ]}
    />
  )),
];

/** Shared for the project slides. */
export const stage1 = learnify(1);
