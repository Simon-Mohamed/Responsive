import { lesson, section } from "@/components/slides/templates";
import { BsFrame } from "@/components/bootstrap/BsFrame";
import { Code } from "@/components/bootstrap/Code";
import { Lab } from "@/components/bootstrap/Lab";
import { Tbl } from "@/components/bootstrap/Tbl";
import { Tokens } from "@/components/bootstrap/Tokens";
import { Viewport } from "@/components/bootstrap/Viewport";
import type { SlideDefinition } from "@/presentation/types";
import { learnify } from "./learnify";

const TINT = ["#e8a8aa", "#f2c79a", "#a9d3b4", "#9fcfdc"];
const s1 = learnify(1);
const tile = (i: number) =>
  `<div class="p-3 rounded" style="background:${TINT[i]}">Card ${i + 1}</div>`;

export const responsive: SlideDefinition[] = [
  section(
    "d2-part-resp",
    4,
    "Responsive design with Bootstrap",
    "Mobile-first classes that change the layout as the screen grows.",
  ),
  lesson("d2-resp-mobilefirst", "Mobile-first", () => (
    <div className="bs-split c2">
      <div className="bs-split" style={{ gap: 18 }}>
        <p className="bs-point">
          Classes without a breakpoint apply to <b>every</b> screen. A breakpoint class applies{" "}
          <b>from that width up</b>.
        </p>
        <div className="bs-box is-red">
          <span className="bs-label">col-12 col-md-6 col-xl-4</span>
          <Tbl
            head={["Screen", "Width of each column"]}
            hi={1}
            rows={[
              ["< 768px", "12 of 12"],
              ["≥ 768px", "6 of 12"],
              ["≥ 1200px", "4 of 12"],
            ]}
          />
        </div>
      </div>
      <Code
        size="xs"
        file="what Bootstrap generates"
        code={`.col-12 { width: 100%; }\n\n@media (min-width: 768px) {\n  .col-md-6 { width: 50%; }\n}\n\n@media (min-width: 1200px) {\n  .col-xl-4 { width: 33.33%; }\n}`}
        lang="css"
      />
    </div>
  )),
  lesson("d2-resp-naming", "Reading responsive class names", () => (
    <div className="bs-split c2">
      <Tokens
        parts={[
          {
            t: "col",
            why: "Column: the element is a grid column (or d, mt, text … for other families).",
          },
          { t: "md", why: "Breakpoint: apply from 768px and up. No infix means “always”." },
          { t: "6", why: "Size: 6 of the 12 columns, so half the row." },
        ]}
      />
      <Tbl
        head={["Class", "Meaning"]}
        mono={[0]}
        rows={[
          ["d-lg-none", "hidden from 992px up"],
          ["mt-md-4", "margin-top 1.5rem from 768px up"],
          ["text-lg-end", "right-aligned from 992px up"],
          ["flex-md-row", "row direction from 768px up"],
        ]}
      />
    </div>
  )),
  lesson("d2-resp-combine", "Combining breakpoint prefixes", () => (
    <div className="bs-split" style={{ gap: 14 }}>
      <Code code={`<div class="col-12 col-sm-6 col-lg-4 col-xl-3">`} size="sm" />
      <Viewport
        start={640}
        h={250}
        html={`<div class="row g-2">${Array.from({ length: 4 }, (_, i) => `<div class="col-12 col-sm-6 col-lg-4 col-xl-3"><div class="p-3 text-center fw-semibold rounded" style="background:${TINT[i]};color:#3a1d1f">${i + 1}</div></div>`).join("")}</div>`}
      />
    </div>
  )),
  lesson("d2-resp-sim", "One page, three screens", () => (
    <Viewport
      start={1024}
      h={400}
      presets={[
        ["Phone", 375],
        ["Tablet", 768],
        ["Desktop", 1280],
      ]}
      js

      html={s1.html}
    />
  )),
  lesson("d2-resp-challenge", "Your turn: responsive grid", () => (
    <div className="bs-split c12">
      <div className="bs-split" style={{ gap: 14 }}>
        <p className="bs-point">
          Edit the classes so the cards show <b>1</b> per row on phones, <b>2</b> on tablets and{" "}
          <b>4</b> on desktops.
        </p>
        <ul className="bs-list">
          {["phone: nothing extra", "tablet (md): col-md-?", "desktop (lg): col-lg-?"].map((t) => (
            <li key={t} className="bs-li">
              {t}
            </li>
          ))}
        </ul>
        <p className="bs-cap">
          Hint: keep <code>col-12</code>, then add one class per breakpoint.
        </p>
      </div>
      <Lab
        h={300}
        html={`<div class="row g-2">${Array.from(
          { length: 4 },
          (_, i) => `
  <div class="col-12">${tile(i)}</div>`,
        ).join("")}
</div>`}
      />
    </div>
  )),
];
