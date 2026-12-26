import { useState } from "react";
import { Slide, Title } from "./slides/kit";

/** The same small page at every stage; each stage adds one layer of CSS. */
function Page({ stage, width }: { stage: number; width?: number }) {
  return (
    <div className={`page stage-${stage}`} style={width ? { width } : undefined}>
      <div className="page-bar">ITI Studio</div>
      <nav>
        <span>Home</span>
        <span>Courses</span>
        <span>Contact</span>
      </nav>
      <h3>Design for every screen</h3>
      <p>One page. Any device.</p>
      <div className="page-cards">
        {["Flexbox", "Grid", "Media queries"].map((t) => (
          <section key={t}>{t}</section>
        ))}
      </div>
    </div>
  );
}

// Real layouts, not pictures: each screen renders the page at its own width, then is scaled down.
const screens = [
  { name: "desktop", label: "Desktop", width: 940 },
  { name: "tablet", label: "Tablet", width: 640 },
  { name: "phone", label: "Phone", width: 360 },
];

export function Opening({ step, n }: { step: number; n: number }) {
  return (
    <Slide tone="ink" n={n} bare>
      <div className={step ? "hero is-styled" : "hero"}>
        <div className="hero-bg" aria-hidden="true">
          <span className="hero-grid" />
          <span className="hero-light" />
          <span className="hero-shape one" />
          <span className="hero-shape two" />
        </div>
        <div className="hero-copy">
          <p className="hero-kicker">ITI Menoufia · Day 01</p>
          <h1>
            Responsive
            <br />
            Web <em>Design</em>
          </h1>
          <p className="hero-sub">
            One page that adapts to every screen, built with Flexbox, CSS Grid and media queries.
          </p>
          <p className="hero-state">
            <span className={step ? "" : "is-on"}>HTML structure</span>
            <i>→</i>
            <span className={step ? "is-on" : ""}>Responsive CSS</span>
          </p>
        </div>
        <div className="hero-devices">
          {screens.map((d) => (
            <figure key={d.name} className={`device ${d.name}`}>
              <div className="screen">
                <Page stage={step ? 3 : 0} width={d.width} />
              </div>
              <figcaption>{d.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Slide>
  );
}

const chapters = [
  ["HTML", "gives the content its structure."],
  ["Flexbox", "lines the navigation up in one row."],
  ["CSS Grid", "arranges the cards in two dimensions."],
  ["Media queries", "reshape the page for the screen it is on."],
] as const;
const widths = { Desktop: 940, Tablet: 640, Phone: 360 };

export function Closing({ step, n }: { step: number; n: number }) {
  const [width, setWidth] = useState(widths.Desktop);
  const [name, does] = chapters[step] ?? chapters[0];
  return (
    <Slide tone="ink" module="responsive-design" n={n}>
      <Title size="md" lead={`${name} ${does}`}>
        {step < 3 ? "One page, built in layers" : "Now it fits everywhere"}
      </Title>
      <div className="story">
        <div className="story-side">
          {chapters.map(([c], i) => (
            <span key={c} className={i <= step ? "chip is-on" : "chip"}>
              {c}
            </span>
          ))}
          {step === 3 &&
            Object.entries(widths).map(([label, w]) => (
              <button
                key={label}
                aria-pressed={w === width}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => setWidth(w)}
              >
                {label}
              </button>
            ))}
        </div>
        <Page stage={step} width={step === 3 ? width : 940} />
      </div>
    </Slide>
  );
}
