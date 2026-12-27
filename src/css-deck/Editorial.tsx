import logo from "@/assets/logo.png";
import { useState, type ReactNode } from "react";
import { Slide } from "./slides/kit";

/** Full-bleed editorial canvas: each slide composes its own page; only the folio is shared. */
function Spread({
  n,
  name,
  className,
  section,
  children,
}: {
  n: number;
  name: string;
  className: string;
  section: string;
  children: ReactNode;
}) {
  return (
    <Slide tone="light" n={n} bare>
      <div className={`ed ${className}`} aria-label={name}>
        <img className="ed-mark" src={logo} alt="ITI" />
        {children}
        <p className="ed-folio">
          <b>{String(n).padStart(3, "0")}</b> {section}
        </p>
      </div>
    </Slide>
  );
}

const Choice = ({ on, pick, children }: { on: boolean; pick: () => void; children: ReactNode }) => (
  // preventDefault keeps focus off the button, so arrow keys still change slides.
  <button aria-pressed={on} onMouseDown={(e) => e.preventDefault()} onClick={pick}>
    {children}
  </button>
);
const Blocks = ({ n }: { n: number }) => (
  <>
    {Array.from({ length: n }, (_, i) => (
      <i key={i} />
    ))}
  </>
);

export function Cover({ step, n }: { step: number; n: number }) {
  return (
    <Spread
      n={n}
      name="Opening"
      className={step ? "cover is-on" : "cover"}
      section="Instructor-led training · ITI Menoufia"
    >
      <p className="cover-day">01</p>
      <h1>
        Responsive
        <br />
        <em>Web Design</em>
      </h1>
      <p className="cover-sub">
        One page that fits every screen.
        <br />
        Flexbox, CSS Grid and media queries.
      </p>
      <div className="cover-strip">
        {[
          ["360", 130],
          ["640", 280],
          ["940", 440],
          ["1440", 650],
        ].map(([px, w]) => (
          <figure key={px} style={{ width: w as number }}>
            <div>
              <Blocks n={Number(px) < 500 ? 3 : Number(px) < 900 ? 5 : 7} />
            </div>
            <figcaption>{px}px</figcaption>
          </figure>
        ))}
      </div>
    </Spread>
  );
}

export function Pillars({ n }: { n: number }) {
  return (
    <Spread n={n} name="Responsive design pillars" className="pillars" section="Responsive design">
      <h2>Responsive design</h2>
      <p className="pillars-lead">Responsive design is powered by three main pillars.</p>
      <section className="p1">
        <b>1</b>
        <h3>Relative units</h3>
        <div className="units">
          <span>Aa</span>
          <span>Aa</span>
          <span>Aa</span>
        </div>
      </section>
      <section className="p2">
        <b>2</b>
        <h3>Fluid layouts</h3>
        <div className="fluid">
          <div>
            <i />
            <i />
            <i />
          </div>
          <div>
            <i />
            <i />
            <i />
          </div>
        </div>
      </section>
      <section className="p3">
        <b>3</b>
        <h3>Media queries</h3>
        <div className="switch">
          <div>
            <Blocks n={3} />
          </div>
          <span>→</span>
          <div>
            <Blocks n={3} />
          </div>
        </div>
      </section>
    </Spread>
  );
}

export function MediaQuery({ n }: { n: number }) {
  const [width, setWidth] = useState(720);
  const hit = width <= 500;
  return (
    <Spread
      n={n}
      name="Media queries"
      className={hit ? "mq is-hit" : "mq"}
      section="Responsive design"
    >
      <h2>
        Media
        <br />
        queries
      </h2>
      <p className="mq-lead">Applies styles to a webpage based on specific conditions.</p>
      <pre>
        <small>
          at-rule<span>condition</span>
        </small>
        {"\n"}
        <em>@media</em> <mark>(max-width: 500px)</mark> {"{\n  h2 {\n    font-size: 14px;\n  }\n}"}
      </pre>
      <p className="mq-note">when page is less than 500px apply these rules</p>
      <div className="mq-stage">
        <div className="mq-controls">
          {[360, 500, 720].map((w) => (
            <Choice key={w} on={w === width} pick={() => setWidth(w)}>
              {w}px
            </Choice>
          ))}
        </div>
        <div className="mq-page" style={{ width }}>
          <h4>h2 heading</h4>
          <i />
          <i />
          <i />
        </div>
        <p>{hit ? "Condition true: the rule applies" : "Condition false: the rule is ignored"}</p>
      </div>
    </Spread>
  );
}

export function GridVsFlex({ n }: { n: number }) {
  return (
    <Spread n={n} name="CSS Grid vs. Flexbox" className="versus" section="CSS Grid">
      <h2>
        CSS Grid <em>vs.</em> Flexbox
      </h2>
      <section className="v-flex">
        <header>
          <p>smaller UI ↓</p>
          <h3>Flexbox</h3>
          <code>display: flex;</code>
          <p>One-dimensional (row or column)</p>
        </header>
        <div className="v-line">
          <Blocks n={5} />
        </div>
        <ul>
          {[
            "navigation bars",
            "footers",
            "components (buttons, callouts inside cards)",
            "hero sections",
            "forms",
          ].map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>
      <section className="v-grid">
        <header>
          <p>larger UI ↓</p>
          <h3>Grid</h3>
          <code>display: grid;</code>
          <p>Two-dimensional (row and column)</p>
        </header>
        <div className="v-plane">
          <Blocks n={6} />
        </div>
        <ul>
          {["complex 2D layouts", "features", "cards"].map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>
    </Spread>
  );
}

export function WrapLab({ n }: { n: number }) {
  const [wrap, setWrap] = useState("nowrap");
  const [width, setWidth] = useState(1680);
  return (
    <Spread n={n} name="Try it: flex-wrap" className="wrap" section="Flexbox">
      <h2>
        flex-wrap: <em>{wrap};</em>
      </h2>
      <p className="wrap-lead">Let the items move onto new lines when they run out of room.</p>
      <div className="wrap-controls">
        {["nowrap", "wrap", "wrap-reverse"].map((v) => (
          <Choice key={v} on={v === wrap} pick={() => setWrap(v)}>
            {v}
          </Choice>
        ))}
        <span>container</span>
        {[1680, 1100, 620].map((w) => (
          <Choice key={w} on={w === width} pick={() => setWidth(w)}>
            {w}px
          </Choice>
        ))}
      </div>
      <div className="wrap-box" style={{ width, flexWrap: wrap as "wrap" }}>
        {[1, 2, 3, 4, 5, 6, 7].map((i) => (
          <i key={i}>{i}</i>
        ))}
      </div>
    </Spread>
  );
}
