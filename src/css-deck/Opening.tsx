import { Cascade, Slide } from "./slides/kit";
import "./opening.css";

/** Slide 1. Full red, with a page that resizes through three breakpoints and reflows. */
export function Welcome({ n }: { n: number }) {
  return (
    <Slide tone="red" module="responsive-web-design" n={n} bare footer={false}>
      <div className="absolute left-[150px] top-[210px] z-10 w-[860px]">
        <span className="kick opacity-85">Instructor-led training · ITI Menoufia</span>
        <h1 className="slide-title-lg mt-7" style={{ fontSize: 132, lineHeight: 0.98 }}>
          Responsive
          <br />
          Web Design
        </h1>
        <div className="mt-8 flex items-center gap-6">
          <span className="wl-day">Day 01</span>
          <span className="kick opacity-85">of 03</span>
        </div>
        <p className="lead mt-8" style={{ maxWidth: 780, fontSize: 32 }}>
          Building the foundation for pages that work on any screen.
        </p>
        <div className="mt-8">
          <Cascade />
        </div>
      </div>

      <div className="wl-stage" aria-hidden="true">
        <div className="wl-label">
          <span>1440px</span>
          <span>768px</span>
          <span>390px</span>
        </div>
        <div className="wl-win">
          <div className="wl-bar">
            <i />
            <i />
            <i />
          </div>
          <div className="wl-page">
            <div className="wl-nav">
              <b />
              <span />
              <span />
              <span />
            </div>
            <div className="wl-hero">
              <div className="wl-h" />
              <div className="wl-h is-short" />
              <div className="wl-btn" />
            </div>
            <div className="wl-cards">
              <div />
              <div />
              <div />
              <div />
            </div>
          </div>
        </div>
      </div>
      <img
        src="/iti-pattern.png"
        alt=""
        width={1920}
        height={72}
        className="absolute bottom-0 left-0"
        style={{ width: 1920, height: 72, objectFit: "cover", opacity: 0.85 }}
      />
    </Slide>
  );
}

const PARTS = [
  {
    n: "01",
    title: "Responsive design",
    sel: "responsive-design",
    items: [
      "intro to responsive",
      "breakpoints",
      "css physical pixels",
      "media queries",
      "relative units",
      "fluid layouts",
    ],
  },
  {
    n: "02",
    title: "Flexbox",
    sel: "flexbox",
    items: [
      "intro to flexbox",
      "normal flow vs flex",
      "justify-content",
      "align-items",
      "gap",
      "nested flexbox",
      "centering",
      "flex children",
    ],
  },
  {
    n: "03",
    title: "CSS Grid",
    sel: "css-grid",
    items: ["intro to css grid", "columns and rows", "grid gap", "grid alignment", "grid items"],
  },
];

/** Slide 2. Day 1 as a path with three stops that light up in order. */
export function Roadmap({ n }: { n: number }) {
  return (
    <Slide tone="ink" module="roadmap" n={n} bare>
      <div className="absolute left-[150px] top-[150px] z-10">
        <span className="kick opacity-70">Day 01</span>
        <h1 className="slide-title mt-3" style={{ fontSize: 96 }}>
          Roadmap
        </h1>
        <div className="mt-5">
          <Cascade />
        </div>
      </div>
      <div className="rm-track">
        <div className="rm-line" />
        {PARTS.map((p, i) => (
          <section key={p.n} className="rm-stop" style={{ animationDelay: `${0.5 + i * 0.7}s` }}>
            <div className="rm-node" style={{ animationDelay: `${0.5 + i * 0.7}s` }}>
              {p.n}
            </div>
            <h2>{p.title}</h2>
            <span className="rm-sel">.{p.sel}</span>
            <ul>
              {p.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Slide>
  );
}
