import { lesson, section } from "@/components/slides/templates";
import { BsFrame } from "@/components/bootstrap/BsFrame";
import { Code } from "@/components/bootstrap/Code";
import { Tbl } from "@/components/bootstrap/Tbl";
import type { SlideDefinition } from "@/presentation/types";

const scratchCss = `.card { max-width: 24rem; padding: 1.5rem;
  border: 1px solid #dee2e6; border-radius: .75rem;
  box-shadow: 0 .25rem .75rem rgba(0,0,0,.1); }
.card h3 { margin: 0 0 .5rem; font-size: 1.25rem; }
.card p { margin: 0 0 1rem; color: #6c757d; }
.btn { padding: .5rem 1rem; border: 0; border-radius: .5rem;
  background: #dc3545; color: #fff; font-weight: 600; }`;
const scratchHtml = `<div class="card"><h3>Learn HTML</h3><p>12 lessons · beginner</p><button class="btn">Enroll</button></div>`;
const fwHtml = `<div class="card shadow-sm" style="max-width:24rem"><div class="card-body"><h3 class="card-title h5">Learn HTML</h3><p class="card-text text-body-secondary">12 lessons · beginner</p><a href="#" class="btn btn-danger">Enroll</a></div></div>`;
const baseCss = `body{font-family:system-ui,sans-serif}`;

const twHtml = `<div class="max-w-sm rounded-xl border border-gray-200 bg-white p-6 shadow-md"><h3 class="text-xl font-bold">Learn HTML</h3><p class="mt-2 text-gray-600">12 lessons · beginner</p><button class="mt-4 rounded-lg bg-red-600 px-4 py-2 font-semibold text-white">Enroll</button></div>`;
/** A few Tailwind utilities, re-created so the preview matches what Tailwind would render. */
const twCss = `*{box-sizing:border-box}h3,p{margin:0}body{font-family:system-ui,sans-serif;line-height:1.5}button{border:0;font:inherit;cursor:pointer}
.max-w-sm{max-width:24rem}.rounded-xl{border-radius:.75rem}.border{border:1px solid}.border-gray-200{border-color:#e5e7eb}.bg-white{background:#fff}.p-6{padding:1.5rem}
.shadow-md{box-shadow:0 4px 6px -1px rgba(0,0,0,.1),0 2px 4px -2px rgba(0,0,0,.1)}.text-xl{font-size:1.25rem;line-height:1.75rem}.font-bold{font-weight:700}.mt-2{margin-top:.5rem}
.text-gray-600{color:#4b5563}.mt-4{margin-top:1rem}.rounded-lg{border-radius:.5rem}.bg-red-600{background:#dc2626}.px-4{padding-inline:1rem}.py-2{padding-block:.5rem}.font-semibold{font-weight:600}.text-white{color:#fff}`;

const branches: { t: string; sub?: string[]; ex: string }[] = [
  { t: "Traditional CSS", ex: "Plain CSS · Sass · BEM naming" },
  {
    t: "CSS frameworks",
    sub: ["Component-based", "Utility-first"],
    ex: "Bootstrap, Bulma · Tailwind",
  },
  { t: "CSS-in-JS", ex: "styled-components · Emotion" },
  { t: "CSS Modules / scoped CSS", ex: "*.module.css · Vue scoped · Svelte" },
  { t: "Headless UI & styling libraries", ex: "Radix UI · Headless UI" },
];

export const ecosystem: SlideDefinition[] = [
  section(
    "d2-part-ecosystem",
    1,
    "The CSS ecosystem",
    "Before Bootstrap: where frameworks fit among the ways of styling a web app.",
  ),
  lesson("d2-eco-map", "The CSS ecosystem", () => (
    <>
      <div
        className="bs-split"
        style={{ gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: 18 }}
      >
        {branches.map((b, i) => (
          <div
            key={b.t}
            className={`bs-box ${i === 1 ? "is-red is-soft" : ""}`}
            style={{ padding: "34px 20px 22px", minHeight: 400 }}
          >
            <span className="bs-label">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="ls-h" style={{ fontSize: 38 }}>
              {b.t}
            </h3>
            {b.sub && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 14 }}>
                {b.sub.map((s) => (
                  <span key={s} className="bs-pill" style={{ fontSize: 24, padding: "10px 14px" }}>
                    {s}
                  </span>
                ))}
              </div>
            )}
            <p className="bs-cap" style={{ marginTop: 18, fontSize: 26 }}>
              {b.ex}
            </p>
          </div>
        ))}
      </div>
      <p className="ls-note">
        These are <b className="ls-em">not five competitors</b>. They overlap: CSS Modules fixes
        scoping, Bootstrap supplies components, headless libraries supply behaviour without styles.
      </p>
    </>
  )),
  lesson("d2-eco-what", "What is a CSS framework?", () => (
    <>
      <div className="bs-split c2">
        <div className="bs-split" style={{ gap: 14 }}>
          <span className="bs-tag is-ink">From scratch · 7 rules</span>
          <Code code={scratchCss} lang="css" size="xs" />
          <BsFrame html={scratchHtml} css={baseCss} bootstrap={false} h={170} className="is-card" />
        </div>
        <div className="bs-split" style={{ gap: 14 }}>
          <span className="bs-tag">With Bootstrap · 0 rules</span>
          <Code
            code={`<div class="card shadow-sm">\n  <div class="card-body">\n    <h3 class="card-title h5">…</h3>\n    <p class="card-text">…</p>\n    <a class="btn btn-danger">Enroll</a>\n  </div>\n</div>`}
            size="xs"
          />
          <BsFrame html={fwHtml} css={baseCss} h={170} className="is-card" />
        </div>
      </div>
      <div className="ls-chips">
        {[
          "Reusable conventions",
          "Responsive system",
          "Prebuilt components",
          "Productivity",
          "Consistency",
        ].map((c) => (
          <span key={c} className="ls-chip" style={{ fontSize: 24, padding: "10px 20px" }}>
            {c}
          </span>
        ))}
      </div>
    </>
  )),
  lesson("d2-eco-popular", "Popular CSS frameworks", () => {
    const items = [
      ["Materialize", "Material Design look and components"],
      ["Foundation", "Flexible grid, customizable, enterprise-minded"],
      ["Bootstrap", "Components + utilities + JavaScript plugins"],
      ["Bulma", "CSS-only, Flexbox-based, readable class names"],
      ["Tailwind CSS", "Utility classes; you compose the design"],
    ];
    return (
      <>
        <div style={{ position: "relative", paddingTop: 70 }}>
          <div
            style={{
              position: "absolute",
              top: 18,
              left: 0,
              right: 0,
              height: 8,
              borderRadius: 4,
              background: "linear-gradient(90deg, var(--primary), var(--ink))",
            }}
          />
          <span className="bs-cap" style={{ position: "absolute", top: -14, left: 0 }}>
            ready-made components
          </span>
          <span className="bs-cap" style={{ position: "absolute", top: -14, right: 0 }}>
            build from utilities
          </span>
          <div
            className="bs-split"
            style={{ gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: 16 }}
          >
            {items.map(([n, d], i) => (
              <div
                key={n}
                className={i === 2 ? "bs-node is-red" : "bs-node"}
                style={{ textAlign: "left", minHeight: 230 }}
              >
                <div style={{ fontSize: 30 }}>{n}</div>
                <small style={{ fontSize: 28, lineHeight: 1.3, marginTop: 12 }}>{d}</small>
              </div>
            ))}
          </div>
        </div>
        <p className="ls-note">
          Our focus: <b className="ls-em">Bootstrap</b>, the most widely used component-based
          framework.
        </p>
      </>
    );
  }),
  lesson("d2-eco-approaches", "Bootstrap vs Tailwind CSS", () => (
    <div className="bs-split c2" style={{ alignItems: "stretch" }}>
      <section className="ls-panel">
        <span className="bs-tag">Component-based</span>
        <h3 className="ls-panel-title">Bootstrap</h3>
        <ul className="bs-list">
          {[
            "Predefined classes: btn, card, navbar",
            "Ready-made UI components",
            "Opinionated default design",
            "Faster standard interfaces",
          ].map((t) => (
            <li key={t} className="bs-li">
              {t}
            </li>
          ))}
        </ul>
      </section>
      <section className="ls-panel is-ink">
        <span className="bs-tag is-soft">Utility-first</span>
        <h3 className="ls-panel-title">Tailwind CSS</h3>
        <ul className="bs-list">
          {[
            "Small composable classes: px-4, bg-red-600",
            "More control over custom design",
            "You compose each UI element",
            "Less predefined visual identity",
          ].map((t) => (
            <li key={t} className="bs-li" style={{ color: "#f1e9e6" }}>
              {t}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )),
  lesson("d2-eco-same-ui", "The same card, two approaches", () => (
    <>
      <div className="bs-split c2">
        <div className="bs-split" style={{ gap: 12 }}>
          <span className="bs-tag">Bootstrap</span>
          <Code
            code={`<div class="card shadow-sm">\n  <div class="card-body">\n    <h3 class="card-title h5">Learn HTML</h3>\n    <a href="#" class="btn btn-danger">Enroll</a>\n  </div>\n</div>`}
            size="xs"
          />
          <BsFrame html={fwHtml} css={baseCss} h={175} className="is-card" />
        </div>
        <div className="bs-split" style={{ gap: 12 }}>
          <span className="bs-tag is-ink">Tailwind CSS</span>
          <Code
            code={`<div class="max-w-sm rounded-xl border p-6 shadow-md">\n  <h3 class="text-xl font-bold">Learn HTML</h3>\n  <button class="mt-4 rounded-lg bg-red-600\n    px-4 py-2 font-semibold text-white">Enroll</button>\n</div>`}
            size="xs"
          />
          <BsFrame html={twHtml} css={twCss} bootstrap={false} h={175} className="is-card" />
        </div>
      </div>
      <p className="ls-note">
        Neither is universally better.{" "}
        <b className="ls-em">The right choice depends on the project.</b>
      </p>
    </>
  )),
  lesson("d2-eco-cssinjs", "What is CSS-in-JS?", () => (
    <div className="bs-split c2">
      <div className="bs-split" style={{ gap: 14 }}>
        <Code
          lang="js"
          file="styled-components"
          size="xs"
          code={`const Button = styled.button\`\n  padding: 0.5rem 1rem;\n  background: \${(p) => (p.$primary ? "crimson" : "white")};\n\`;\n\n<Button $primary>Enroll</Button>`}
        />
        <Code
          lang="js"
          file="Emotion"
          size="xs"
          code={`import { css } from "@emotion/css";\n\nconst btn = css\`\n  padding: 0.5rem 1rem;\n  color: crimson;\n\`;\n<button className={btn}>Enroll</button>`}
        />
      </div>
      <div className="bs-split" style={{ gap: 18 }}>
        <ul className="bs-list">
          {[
            "Styles are written in JavaScript",
            "Scoped to the component",
            "Can react to props and state",
            "Style and component live together",
          ].map((t) => (
            <li key={t} className="bs-li">
              {t}
            </li>
          ))}
        </ul>
        <p className="ls-note" style={{ fontSize: 27 }}>
          <b className="ls-em">Not CSS-in-JS:</b> CSS Modules are plain <code>.css</code> files with
          locally scoped class names. Bootstrap and Tailwind ship static CSS.
        </p>
      </div>
    </div>
  )),
  lesson("d2-eco-matrix", "Comparison matrix", () => (
    <Tbl
      head={["Approach", "Main idea", "Ready components", "Customization"]}
      hi={1}
      rows={[
        ["Traditional CSS", "Write CSS manually", "No", "High"],
        ["Bootstrap", "Prebuilt components and utilities", "Yes", "Moderate to High"],
        ["Tailwind", "Utility-first classes", "Limited by default", "Very High"],
        ["CSS-in-JS", "Styles written through JS", "Depends on library", "High"],
      ]}
    />
  )),
  lesson("d2-eco-decide", "Which one should you pick?", () => {
    const q = [
      ["Need ready-made components?", "Bootstrap"],
      ["Need utility-driven custom designs?", "Tailwind"],
      ["Need JavaScript-driven component styling?", "CSS-in-JS"],
      ["Need maximum control without a framework?", "Traditional CSS"],
    ];
    return (
      <>
        <div className="bs-split c2" style={{ gap: 16 }}>
          {q.map(([a, b], i) => (
            <div
              key={a}
              className="bs-box"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 16,
                padding: "22px 26px",
              }}
            >
              <span className="bs-point" style={{ fontSize: 30 }}>
                {a}
              </span>
              <span
                className={i === 0 ? "bs-pill is-solid" : "bs-pill"}
                style={{ whiteSpace: "nowrap", fontSize: 24 }}
              >
                → {b}
              </span>
            </div>
          ))}
        </div>
        <p className="bs-quote" style={{ fontSize: 36 }}>
          Now that we understand the CSS ecosystem, let’s explore Bootstrap and see how it
          simplifies building responsive interfaces.
        </p>
      </>
    );
  }),
];
