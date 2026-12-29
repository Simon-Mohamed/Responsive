import { useState } from "react";
import { lesson, section } from "@/components/slides/templates";
import { BsFrame } from "@/components/bootstrap/BsFrame";
import { Code } from "@/components/bootstrap/Code";
import { Tbl } from "@/components/bootstrap/Tbl";
import { Tokens } from "@/components/bootstrap/Tokens";
import type { SlideDefinition } from "@/presentation/types";

const V = "5.3.3";
const CDN_CSS = `<link href="https://cdn.jsdelivr.net/npm/bootstrap@${V}/dist/css/bootstrap.min.css" rel="stylesheet"\n  integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH"\n  crossorigin="anonymous">`;
const CDN_JS = `<script src="https://cdn.jsdelivr.net/npm/bootstrap@${V}/dist/js/bootstrap.bundle.min.js"\n  integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz"\n  crossorigin="anonymous"></script>`;

const page = `<div class="container py-2"><nav class="d-flex justify-content-between align-items-center mb-3"><b>Learnify</b><div><a class="btn btn-sm btn-outline-primary">Log in</a> <a class="btn btn-sm btn-primary">Sign up</a></div></nav><h2 class="h4">Learn something new</h2><p class="text-body-secondary mb-2">Courses taught by real instructors.</p><button class="btn btn-primary">Browse courses</button></div>`;

function OnOff() {
  const [on, setOn] = useState(true);
  return (
    <div className="bs-split" style={{ gap: 14 }}>
      <div className="ls-btnrow">
        <button
          className={on ? "ls-btn" : "ls-btn is-on"}
          onClick={() => setOn(false)}
          aria-pressed={!on}
        >
          plain HTML
        </button>
        <button
          className={on ? "ls-btn is-on" : "ls-btn"}
          onClick={() => setOn(true)}
          aria-pressed={on}
        >
          + Bootstrap CSS
        </button>
      </div>
      <BsFrame
        html={page}
        bootstrap={on}
        css={on ? "" : "body{font-family:serif}"}
        h={260}
        className="is-card"
        title="Same HTML with and without Bootstrap"
      />
      <p className="bs-cap">identical HTML, one stylesheet apart</p>
    </div>
  );
}

const facts: [string, string][] = [
  ["CSS", "Grid, utilities, components"],
  ["JavaScript", "Plugins: modal, dropdown, …"],
  ["Mobile-first", "Starts small, grows with min-width"],
  ["Free & open source", "Created at Twitter, MIT licensed"],
];

const body4to5: [string, string][] = [
  ["ml-3 · mr-3", "ms-3 · me-3"],
  ["pl-2 · pr-2", "ps-2 · pe-2"],
  ["float-left", "float-start"],
  ["text-left", "text-start"],
  ["font-weight-bold", "fw-bold"],
  ["no-gutters", "g-0"],
  ["data-toggle", "data-bs-toggle"],
  ["badge-primary", "text-bg-primary"],
];

export const intro: SlideDefinition[] = [
  section(
    "d2-part-intro",
    2,
    "Bootstrap & setup",
    "What Bootstrap is, how it is built, and how to add it to a page.",
  ),
  lesson("d2-bs-what", "What is Bootstrap?", () => (
    <div className="bs-split c2">
      <div className="bs-split" style={{ gap: 22 }}>
        <p className="bs-point">
          A free, open-source <b>front-end toolkit</b>: ready-made CSS and JavaScript so you
          assemble interfaces instead of styling every element.
        </p>
        <div className="bs-split c2" style={{ gap: 14 }}>
          {facts.map(([t, d]) => (
            <div key={t} className="bs-node is-red" style={{ textAlign: "left" }}>
              {t}
              <small style={{ fontSize: 22 }}>{d}</small>
            </div>
          ))}
        </div>
      </div>
      <OnOff />
    </div>
  )),
  lesson("d2-bs-why", "Why Bootstrap — and when not to", () => (
    <div className="bs-split c2" style={{ alignItems: "stretch" }}>
      <section className="ls-panel">
        <span className="bs-tag">Advantages</span>
        <ul className="bs-list">
          {[
            "Fast to build: grid, components, utilities included",
            "Responsive and mobile-first by default",
            "Consistent, tested components across browsers",
            "Huge documentation and community",
          ].map((t) => (
            <li key={t} className="bs-li">
              {t}
            </li>
          ))}
        </ul>
      </section>
      <section className="ls-panel is-ink">
        <span className="bs-tag is-soft">Limitations</span>
        <ul className="bs-list">
          {[
            "Looks like “a Bootstrap site” until you customize it",
            "Ships CSS you may never use",
            "Overriding defaults can fight specificity",
            "Markup carries many classes",
          ].map((t) => (
            <li key={t} className="bs-li is-no" style={{ color: "#f1e9e6" }}>
              {t}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )),
  lesson("d2-bs-arch", "How Bootstrap is built", () => (
    <div
      className="bs-split"
      style={{ gridTemplateColumns: "1fr 60px 1fr 60px 1fr", alignItems: "center", gap: 10 }}
    >
      <div className="bs-box is-red">
        <span className="bs-label">SOURCE</span>
        <div className="bs-node">
          Sass<small>variables · maps · mixins</small>
        </div>
        <div className="bs-node" style={{ marginTop: 12 }}>
          JS modules<small>one plugin per component</small>
        </div>
      </div>
      <span className="bs-arrow">→</span>
      <div className="bs-box is-red">
        <span className="bs-label">DIST</span>
        <div className="bs-node">
          bootstrap.css<small>layout · utilities · components</small>
        </div>
        <div className="bs-node" style={{ marginTop: 12 }}>
          bootstrap.bundle.js<small>plugins + Popper</small>
        </div>
      </div>
      <span className="bs-arrow">→</span>
      <div className="bs-box">
        <span className="bs-label">YOUR PAGE</span>
        <p className="bs-point" style={{ fontSize: 28 }}>
          <b>CSS only:</b> grid, utilities, buttons, cards, alerts.
        </p>
        <p className="bs-point" style={{ fontSize: 28, marginTop: 12 }}>
          <b>Needs JS:</b> modal, dropdown, collapse, carousel, tooltip.
        </p>
      </div>
    </div>
  )),
  lesson("d2-bs-v5", "Bootstrap 5.3 at a glance", () => (
    <div className="bs-split c12">
      <div className="bs-split" style={{ gap: 16 }}>
        <ul className="bs-list">
          {[
            "No jQuery: plain JavaScript",
            "Color modes: data-bs-theme",
            "More CSS variables (--bs-*)",
            "Utility API, RTL build, logical start/end",
          ].map((t) => (
            <li key={t} className="bs-li">
              {t}
            </li>
          ))}
        </ul>
        <p className="ls-note" style={{ fontSize: 26 }}>
          Old tutorials use Bootstrap 4 names. If a class looks off, check this table.
        </p>
      </div>
      <Tbl head={["Bootstrap 4", "Bootstrap 5"]} rows={body4to5} mono={[0, 1]} />
    </div>
  )),
  lesson("d2-bs-cdn", "Add Bootstrap: CDN or local files", () => (
    <div className="bs-split c2">
      <div className="bs-split" style={{ gap: 12 }}>
        <span className="bs-tag">CDN</span>
        <Code code={CDN_CSS} size="xs" file="in <head>" />
        <Code code={CDN_JS} size="xs" file="before </body>" />
        <p className="bs-cap">+ one line, cached · needs internet · no Sass</p>
      </div>
      <div className="bs-split" style={{ gap: 12 }}>
        <span className="bs-tag is-ink">Local files</span>
        <Code
          code={`learnify/\n├─ index.html\n├─ css/bootstrap.min.css\n└─ js/bootstrap.bundle.min.js`}
          size="xs"
          file="project"
        />
        <Code
          code={`<link href="css/bootstrap.min.css" rel="stylesheet">\n…\n<script src="js/bootstrap.bundle.min.js"></script>`}
          size="xs"
          file="index.html"
        />
        <p className="bs-cap">+ works offline, pinned version · add files yourself</p>
      </div>
    </div>
  )),
  lesson("d2-bs-js", "Bundle or separate JavaScript?", () => (
    <div className="bs-split c2" style={{ alignItems: "center" }}>
      <div className="bs-split" style={{ gap: 14 }}>
        <div className="bs-box is-red" style={{ padding: "30px 22px 22px" }}>
          <span className="bs-label">bootstrap.bundle.min.js</span>
          <div style={{ display: "flex", gap: 12 }}>
            <div className="bs-node" style={{ flex: 1 }}>
              Popper<small>positions dropdowns, tooltips</small>
            </div>
            <div className="bs-node is-red" style={{ flex: 1 }}>
              Bootstrap JS<small>modal, collapse, …</small>
            </div>
          </div>
        </div>
        <div className="bs-box">
          <span className="bs-label">bootstrap.min.js</span>
          <div className="bs-node is-red">
            Bootstrap JS only<small>load Popper yourself first</small>
          </div>
        </div>
      </div>
      <div className="bs-split" style={{ gap: 18 }}>
        <p className="bs-point">
          Use the <b>bundle</b>: one file, Popper included. Choose the separate file only when your
          project already loads Popper.
        </p>
        <Code code={`<script src="…/bootstrap.bundle.min.js"></script>\n</body>`} size="xs" />
        <p className="bs-cap">layout and utilities need no JavaScript at all</p>
      </div>
    </div>
  )),
  lesson("d2-bs-setup", "A Bootstrap page, start to finish", () => (
    <div className="bs-split c2">
      <Code
        size="xs"
        file="index.html"
        code={`<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport"\n    content="width=device-width, initial-scale=1">\n  <title>Learnify</title>\n  <link href="css/bootstrap.min.css" rel="stylesheet">\n</head>\n<body>\n  <h1 class="text-danger">Hello, Bootstrap!</h1>\n  <script src="js/bootstrap.bundle.min.js"></script>\n</body>\n</html>`}
      />
      <div className="bs-split" style={{ gap: 18 }}>
        <ul className="bs-list">
          {[
            <>
              <code>&lt;!doctype html&gt;</code> keeps standards mode
            </>,
            <>
              <b>Viewport meta</b>: without it, phones fake a wide screen
            </>,
            <>
              CSS in <code>&lt;head&gt;</code>, JS at the end of <code>&lt;body&gt;</code>
            </>,
          ].map((t, i) => (
            <li key={i} className="bs-li">
              {t}
            </li>
          ))}
        </ul>
        <BsFrame
          html={`<h1 class="text-danger">Hello, Bootstrap!</h1>`}
          h={110}
          className="is-card"
        />
      </div>
    </div>
  )),
  lesson("d2-bs-docs", "Reading Bootstrap code", () => (
    <div className="bs-split c2">
      <div className="bs-split" style={{ gap: 14 }}>
        <Tokens
          join=" "
          parts={[
            { t: "btn", why: "Component class: the base style of a button. Defined by Bootstrap." },
            {
              t: "btn-danger",
              why: "Modifier: a variant of the component (colour). Always used together with btn.",
            },
            { t: "mt-3", why: "Utility: one job only. Margin-top, step 3 (1rem)." },
            { t: "d-block", why: "Utility: display:block, so the link fills the row." },
          ]}
        />
      </div>
      <div className="bs-split" style={{ gap: 14 }}>
        <span className="bs-tag is-ink">getbootstrap.com/docs/5.3</span>
        <Tbl
          head={["Docs section", "Look here for"]}
          rows={[
            ["Layout", "container, grid, breakpoints"],
            ["Content", "tables, images, typography"],
            ["Components", "buttons, navbar, modal …"],
            ["Utilities", "spacing, flex, colors …"],
          ]}
        />
      </div>
    </div>
  )),
];
