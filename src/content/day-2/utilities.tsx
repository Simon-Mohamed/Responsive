import { lesson, section } from "@/components/slides/templates";
import { BsFrame } from "@/components/bootstrap/BsFrame";
import { ClassPlay } from "@/components/bootstrap/ClassPlay";
import { Lab } from "@/components/bootstrap/Lab";
import { Tokens } from "@/components/bootstrap/Tokens";
import { Viewport } from "@/components/bootstrap/Viewport";
import type { SlideDefinition } from "@/presentation/types";
import { IMG } from "./learnify";

const GROUPS = [
  "Colors",
  "Typography",
  "Spacing",
  "Sizing",
  "Borders",
  "Display",
  "Flexbox",
  "Position",
  "Other",
];
const tile = (t: string, c: string, extra = "") =>
  `<div class="p-2 text-center fw-semibold rounded ${extra}" style="background:${c};color:#3a1d1f">${t}</div>`;

export const utilities: SlideDefinition[] = [
  section(
    "d2-part-utils",
    5,
    "Utilities & content",
    "One-job classes for colour, text, spacing and flex, plus Bootstrap’s styled content.",
  ),
  lesson("d2-ut-intro", "Utility classes", () => (
    <div className="bs-split c2">
      <div className="bs-split" style={{ gap: 18 }}>
        <p className="bs-point">
          A utility does <b>one job</b>. Combine several on one element instead of writing new CSS.
        </p>
        <div className="ls-chips">
          {GROUPS.map((g) => (
            <span key={g} className="bs-pill" style={{ fontSize: 22 }}>
              {g}
            </span>
          ))}
        </div>
      </div>
      <Tokens
        parts={[
          {
            t: "mt",
            why: "Property + side: m = margin, t = top. (p = padding; s / e = start / end, x / y = both sides.)",
          },
          {
            t: "md",
            why: "Optional breakpoint: apply from 768px up. Leave it out to apply everywhere.",
          },
          {
            t: "3",
            why: "Size scale: 0 · 1 = .25rem · 2 = .5rem · 3 = 1rem · 4 = 1.5rem · 5 = 3rem · auto.",
          },
        ]}
      />
    </div>
  )),
  lesson("d2-ut-colors", "Colors: text and background", () => (
    <ClassPlay
      h={120}
      html={`<div class="{cls} p-4 rounded fs-4 fw-semibold">Learnify courses</div>`}
      init={["text-primary", "bg-primary-subtle"]}
      groups={[
        {
          name: "text color",
          opts: ["text-primary", "text-success", "text-danger", "text-body-secondary"],
          none: true,
        },
        {
          name: "background",
          opts: ["bg-primary-subtle", "bg-success-subtle", "bg-warning-subtle", "bg-dark"],
          none: true,
        },
        {
          name: "both at once",
          opts: ["text-bg-primary", "text-bg-warning", "text-bg-dark"],
          none: true,
        },
      ]}
    />
  )),
  lesson("d2-ut-type", "Typography", () => (
    <ClassPlay
      h={150}
      html={`<p class="{cls}">The quick brown fox jumps over the lazy dog</p>`}
      init={["fs-3", "fw-bold"]}
      groups={[
        { name: "size", opts: ["fs-1", "fs-3", "fs-5"] },
        { name: "weight", opts: ["fw-light", "fw-normal", "fw-bold"], none: true },
        { name: "align", opts: ["text-start", "text-center", "text-end"], none: true },
        {
          name: "transform",
          opts: ["text-uppercase", "text-capitalize", "text-lowercase"],
          none: true,
        },
        {
          name: "decoration",
          opts: ["text-decoration-underline", "text-decoration-line-through"],
          none: true,
        },
      ]}
    />
  )),
  lesson("d2-ut-type2", "Text wrapping and line height", () => (
    <ClassPlay
      h={230}
      html={`<div class="border rounded p-2" style="width:260px"><p class="mb-0 {cls}">Bootstrap makes long headings easy to control inside narrow boxes.</p></div>`}
      init={["text-wrap", "lh-base"]}
      groups={[
        { name: "wrapping", opts: ["text-wrap", "text-nowrap", "text-truncate"] },
        { name: "line height", opts: ["lh-1", "lh-base", "lh-lg"] },
      ]}
    />
  )),
  lesson("d2-ut-spacing", "Spacing: margin and padding", () => (
    <ClassPlay
      h={170}
      html={`<div class="bg-body-secondary rounded"><div class="{cls} bg-danger-subtle border border-danger rounded text-center fw-semibold">Box</div></div>`}
      init={["m-3", "p-3"]}
      groups={[
        { name: "margin", opts: ["m-0", "m-3", "mt-5", "mx-auto"], multi: true },
        { name: "padding", opts: ["p-1", "p-3", "px-5", "py-4"], multi: true },
      ]}
    />
  )),
  lesson("d2-ut-spacing2", "Responsive spacing and auto margins", () => (
    <div className="bs-split" style={{ gap: 12 }}>
      <p className="bs-cap">
        <code>p-2 p-md-4 p-xl-5</code> · <code>mx-auto w-50</code>
      </p>
      <Viewport
        start={640}
        h={250}
        html={`<div class="bg-body-secondary rounded"><div class="p-2 p-md-4 p-xl-5"><div class="mx-auto w-50 bg-danger-subtle border border-danger rounded text-center py-2">p-2 p-md-4 p-xl-5<br>mx-auto w-50</div></div></div>`}
      />
    </div>
  )),
  lesson("d2-ut-sizing", "Sizing", () => (
    <ClassPlay
      h={230}
      html={`<div class="bg-body-secondary rounded" style="height:200px"><div class="{cls} bg-danger-subtle border border-danger rounded d-flex align-items-center justify-content-center">box</div></div>`}
      init={["w-50", "h-50"]}
      groups={[
        { name: "width", opts: ["w-25", "w-50", "w-75", "w-100", "w-auto"] },
        { name: "height", opts: ["h-25", "h-50", "h-100"] },
      ]}
    />
  )),
  lesson("d2-ut-borders", "Borders, radius and shadows", () => (
    <ClassPlay
      h={190}
      html={`<div class="p-3"><div class="{cls} bg-body d-flex align-items-center justify-content-center fw-semibold" style="width:140px;height:140px">box</div></div>`}
      init={["border", "rounded-3", "shadow"]}
      groups={[
        {
          name: "border",
          opts: ["border", "border-4", "border-primary", "border-danger"],
          multi: true,
        },
        { name: "radius", opts: ["rounded-0", "rounded-3", "rounded-pill", "rounded-circle"] },
        { name: "shadow", opts: ["shadow-sm", "shadow", "shadow-lg"], none: true },
      ]}
    />
  )),
  lesson("d2-ut-display", "Display and responsive visibility", () => (
    <div className="bs-split" style={{ gap: 12 }}>
      <p className="bs-cap">
        <code>d-none d-md-block</code> hides below md · <code>d-md-none</code> shows only below md
      </p>
      <Viewport
        start={900}
        h={230}
        html={`<div class="d-grid gap-2">${tile("d-none d-md-block → visible from 768px", "#a9d3b4", "d-none d-md-block")}${tile("d-md-none → visible below 768px", "#f2c79a", "d-md-none")}${tile("always visible: d-block", "#9fcfdc", "d-block")}${tile("d-none d-xl-block → visible from 1200px", "#d3bee6", "d-none d-xl-block")}</div>`}
      />
    </div>
  )),
  lesson("d2-ut-flex", "Flexbox utilities", () => (
    <ClassPlay
      h={230}
      base="d-flex"
      show={`<div class="{cls}">\n  <div>1</div> <div>2</div> <div>3</div>\n</div>`}
      html={`<div class="{cls} rounded" style="height:200px;background:#efeaea">${[
        ["1", "#e8a8aa", 40],
        ["2", "#f2c79a", 70],
        ["3", "#a9d3b4", 55],
      ]
        .map(
          ([n, c, h]) =>
            `<div class="px-3 d-flex align-items-center rounded fw-bold" style="background:${c};height:${h}px;color:#3a1d1f">${n}</div>`,
        )
        .join("")}</div>`}
      init={["justify-content-between", "align-items-center"]}
      groups={[
        { name: "direction", opts: ["flex-row", "flex-column"], none: true },
        {
          name: "justify-content",
          opts: ["justify-content-start", "justify-content-center", "justify-content-between"],
        },
        {
          name: "align-items",
          opts: ["align-items-start", "align-items-center", "align-items-end"],
        },
        { name: "gap", opts: ["gap-1", "gap-3"], none: true },
      ]}
    />
  )),
  lesson("d2-ut-flex2", "Flex items, wrap and order", () => (
    <ClassPlay
      h={230}
      show={`<div class="d-flex gap-2 flex-wrap">\n  <div>1</div>\n  <div class="{cls}">2</div>\n  <div>3</div>\n</div>`}
      html={`<div class="d-flex gap-2 rounded p-2" style="height:200px;background:#efeaea;align-items:flex-start">${[
        ["1", "#e8a8aa", ""],
        ["2 ← this one", "#f2c79a", "{cls}"],
        ["3", "#a9d3b4", ""],
      ]
        .map(
          ([n, c, k]) =>
            `<div class="px-3 py-2 rounded fw-bold ${k}" style="background:${c};color:#3a1d1f">${n}</div>`,
        )
        .join("")}</div>`}
      groups={[
        {
          name: "align-self",
          opts: ["align-self-center", "align-self-end", "align-self-stretch"],
          none: true,
        },
        { name: "grow / margin", opts: ["flex-grow-1", "ms-auto"], multi: true },
        { name: "order", opts: ["order-first", "order-last"], none: true },
      ]}
    />
  )),
  lesson("d2-ut-position", "Positioning", () => (
    <ClassPlay
      h={140}
      show={`<button class="btn btn-primary position-relative">\n  Inbox\n  <span class="position-absolute {cls}\n    badge rounded-pill bg-danger">9</span>\n</button>`}
      html={`<div class="p-5"><button class="btn btn-primary position-relative">Inbox<span class="position-absolute {cls} badge rounded-pill bg-danger">9</span></button></div>`}
      init={["top-0", "start-100", "translate-middle"]}
      groups={[
        { name: "top", opts: ["top-0", "top-50", "top-100"] },
        { name: "start", opts: ["start-0", "start-50", "start-100"] },
        { name: "translate", opts: ["translate-middle", "translate-middle-x"], none: true },
      ]}
    />
  )),
  lesson("d2-ut-other", "More utilities in one place", () => {
    const cell = (cap: string, inner: string) =>
      `<div class="col"><div class="border rounded p-2 h-100"><div class="small text-body-secondary mb-1" style="font-family:monospace">${cap}</div>${inner}</div></div>`;
    const html = `<div class="row row-cols-3 g-2">${[
      cell(
        "overflow-auto",
        `<div class="overflow-auto border" style="height:56px"><p class="mb-0">Long content scrolls inside the box instead of growing it. Scroll me.</p></div>`,
      ),
      cell(
        "invisible",
        `<span class="badge text-bg-primary">visible</span> <span class="badge text-bg-danger invisible">hidden</span> <span class="badge text-bg-success">kept space</span>`,
      ),
      cell(
        "opacity-25 / 50 / 100",
        `<span class="badge text-bg-primary opacity-25">25</span> <span class="badge text-bg-primary opacity-50">50</span> <span class="badge text-bg-primary opacity-100">100</span>`,
      ),
      cell(
        "object-fit-cover",
        `<img src="${IMG.css}" class="object-fit-cover rounded" width="100%" height="56" alt="">`,
      ),
      cell("user-select-none", `<span class="user-select-none">You can’t select this text.</span>`),
      cell("pe-none", `<a href="#" class="pe-none text-decoration-none">Link, not clickable</a>`),
    ].join("")}</div>`;
    return (
      <BsFrame html={html} h={300} maxScale={1.7} className="is-card" title="More utilities" />
    );
  }),
  lesson("d2-ct-images", "Images and figures", () => (
    <ClassPlay
      h={200}
      show={`<figure class="figure">\n  <img src="css.png" class="figure-img {cls}">\n  <figcaption class="figure-caption">…</figcaption>\n</figure>`}
      html={`<figure class="figure" style="max-width:240px"><img src="${IMG.css}" class="figure-img {cls}" alt="CSS course"><figcaption class="figure-caption">CSS layouts course</figcaption></figure>`}
      init={["img-fluid", "rounded"]}
      groups={[
        {
          name: "image",
          opts: ["img-fluid", "img-thumbnail", "rounded", "rounded-circle"],
          multi: true,
        },
      ]}
    />
  )),
  lesson("d2-ct-tables", "Tables", () => (
    <ClassPlay
      h={190}
      base="table"
      show={`<table class="{cls}">\n  <thead>…</thead>\n  <tbody>…</tbody>\n</table>`}
      html={`<div class="table-responsive"><table class="{cls}"><thead><tr><th>Course</th><th>Level</th><th>Price</th></tr></thead><tbody><tr><td>HTML</td><td>Beginner</td><td>$19</td></tr><tr class="table-warning"><td>CSS</td><td>Beginner</td><td>$24</td></tr><tr><td>JavaScript</td><td>Intermediate</td><td>$29</td></tr></tbody></table></div>`}
      init={["table-striped"]}
      groups={[
        {
          name: "style",
          opts: ["table-striped", "table-hover", "table-bordered", "table-dark"],
          multi: true,
        },
        { name: "size", opts: ["table-sm"], multi: true },
      ]}
    />
  )),
  lesson("d2-ct-text", "Lists, code and text elements", () => (
    <Lab
      h={310}
      html={`<ul class="list-unstyled">\n  <li>✔ No bullets: <code>list-unstyled</code></li>\n  <li>✔ Press <kbd>Ctrl</kbd> + <kbd>S</kbd> to save</li>\n</ul>\n<blockquote class="blockquote">\n  <p>Design is how it works.</p>\n</blockquote>\n<p>This is <mark>highlighted</mark> and <small>small print</small>.</p>\n<pre class="bg-body-tertiary p-2 rounded">npm install bootstrap</pre>`}
    />
  )),
];
