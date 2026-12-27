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

// One real page in one window: the buttons change only its width, and the CSS does the rest.
const viewports = [360, 640, 940];

export function Opening({ step, n }: { step: number; n: number }) {
  const [width, setWidth] = useState(360);
  return (
    <Slide tone="red" n={n} bare>
      <div className="open">
        <p className="open-top">Information Technology Institute</p>
        <p className="open-kicker">Instructor-led training · ITI Menoufia</p>
        <h1>
          Responsive
          <br />
          Web Design
          <br />
          <span>Day 01</span>
        </h1>
        <p className="open-sub">One page that fits every screen. We start with Flexbox.</p>
        <div className="open-widths" role="group" aria-label="Preview width">
          {viewports.map((w) => (
            <button
              key={w}
              aria-pressed={w === width}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setWidth(w)}
            >
              {w}px
            </button>
          ))}
        </div>
        {viewports.map((w) => (
          <span key={w} className="open-guide" style={{ width: w }} aria-hidden="true" />
        ))}
        <div className="open-window" style={{ width: width }}>
          <div className="open-bar">
            <i />
            <i />
            <i />
          </div>
          <div className="open-page">
            <Page stage={step ? 3 : 0} width={width} />
          </div>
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
