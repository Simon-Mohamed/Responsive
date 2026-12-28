import { useState, type ReactNode } from "react";
import { Slide, Title } from "./slides/kit";

/** The deck's own frame and title; each sample composes the rest of the page itself. */
function Page({
  n,
  module,
  look,
  title,
  lead,
  children,
}: {
  n: number;
  module: string;
  look: string;
  title?: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <Slide tone="ink" module={module} n={n} bare>
      <div className={`art ${look}`}>
        {title && (
          <div className="art-title">
            <Title size="sm" lead={lead}>
              {title}
            </Title>
          </div>
        )}
        {children}
      </div>
    </Slide>
  );
}
const boxes = (n: number) =>
  Array.from({ length: n }, (_, i) => <i key={i} style={{ "--i": i } as object} />);
const site = (
  <>
    <b>Happier plants for the busy home</b>
    <span>The ultimate plant care app</span>
    <p>
      <u>Get started</u>
      <u>Learn more</u>
    </p>
  </>
);

function Devices({ n }: { n: number }) {
  return (
    <Page
      n={n}
      module="responsive-design"
      look="devices"
      title="Responsive design"
      lead="Today there are a variety of devices with different screen sizes so webpages need to adapt for a more functional user experience."
    >
      <p className="note">webpage appears different between different devices</p>
      <div className="row">
        {(["DESKTOP", "LAPTOP", "TABLET", "MOBILE"] as const).map((d, i) => (
          <figure key={d} className={d.toLowerCase()} style={{ "--i": i } as object}>
            <div>{boxes(7)}</div>
            <figcaption>{d}</figcaption>
          </figure>
        ))}
      </div>
    </Page>
  );
}

function Axes({ n }: { n: number }) {
  return (
    <Page
      n={n}
      module="flexbox"
      look="axes"
      title="Main and cross axis"
      lead="The main axis is the primary direction in which flex items are laid out; the cross axis determines distribution on the secondary axis."
    >
      <div className="field">{boxes(5)}</div>
      <span className="main">main axis</span>
      <span className="cross">cross axis</span>
      <span className="tag c">flex container</span>
      <span className="tag i">flex items</span>
    </Page>
  );
}

function Fraction({ n }: { n: number }) {
  return (
    <Page
      n={n}
      module="css-grid"
      look="fraction"
      title="Fractional unit"
      lead="The fraction of available space in the grid container."
    >
      <p className="note">← very commonly used in CSS Grid</p>
      <code className="decl">
        grid-template-columns: <em>1fr 3fr 4fr;</em>
      </code>
      <p className="sum">total fractions = 1 + 3 + 4 = 8</p>
      <div className="tracks">
        {["1fr", "3fr", "4fr"].map((f) => (
          <div key={f}>{f}</div>
        ))}
      </div>
      <div className="units">
        {Array.from({ length: 8 }, (_, i) => (
          <span key={i}>125px</span>
        ))}
      </div>
      <p className="total">1000px</p>
      <p className="math">1000px / 8 = 125px</p>
    </Page>
  );
}

function Flow({ n }: { n: number }) {
  return (
    <Page
      n={n}
      module="flexbox"
      look="flow"
      title="Normal flow vs. Flexbox"
      lead="When flexbox is applied to a container it takes control of the alignment of children."
    >
      <section className="before">
        <h3>Normal flow</h3>
        <p>
          Spacing and alignment are determined by inherited properties of block and inline elements
        </p>
        <div className="mini">{site}</div>
        <small>block elements · inline elements</small>
      </section>
      <section className="after">
        <h3>Flexbox</h3>
        <p>
          Flexbox overrides default behavior of block and inline elements with spacing &amp;
          alignment controlled by flexbox properties
        </p>
        <div className="mini">{site}</div>
        <small>flex container · flex items</small>
      </section>
    </Page>
  );
}

function Rems({ n }: { n: number }) {
  return (
    <Page
      n={n}
      module="responsive-design"
      look="rems"
      title="Rems inside media query conditions"
      lead="The rem value inside a media query condition is always based on the default browser font size."
    >
      <figure className="file css">
        <figcaption>CSS · style.css</figcaption>
        <pre>
          {
            "html {\n  font-size: 62.5%;\n}\nh1 {\n  font-size: 4rem;\n}\np {\n  font-size: 2rem;\n}"
          }
        </pre>
        <p>
          62.5% × 16px = 10px<b>1rem = 10px</b>
        </p>
      </figure>
      <figure className="file query">
        <figcaption>MEDIA QUERY CONDITION · media.css</figcaption>
        <pre>
          @media <mark>(max-width: 31.25rem)</mark> {"{\n}"}
        </pre>
        <p>
          inside brackets ↓ <b>1rem = 16px</b>default browser font size
        </p>
        <strong>31.25rem × 16px = 500px</strong>
      </figure>
    </Page>
  );
}

const justify = [
  "flex-start",
  "flex-end",
  "center",
  "space-between",
  "space-around",
  "space-evenly",
];
function Practice({ n }: { n: number }) {
  const [pick, setPick] = useState("flex-start");
  return (
    <Page n={n} module="flexbox" look="practice" title="Justify content values">
      <div className="choices">
        {justify.map((v) => (
          // preventDefault keeps focus off the button, so arrow keys still change slides.
          <button
            key={v}
            aria-pressed={v === pick}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setPick(v)}
          >
            justify-content: {v};{v === "flex-start" && <small>default value</small>}
          </button>
        ))}
      </div>
      <div className="stage">
        {[0, 1, 2].map((i) => (
          <Mover key={i} pick={pick} i={i} />
        ))}
      </div>
    </Page>
  );
}
// Positions match what each value does with three 150px items, so the move can be animated.
const spots: Record<string, number[]> = {
  "flex-start": [0, 150, 300],
  "flex-end": [1190, 1340, 1490],
  center: [595, 745, 895],
  "space-between": [0, 745, 1490],
  "space-around": [198, 745, 1292],
  "space-evenly": [298, 745, 1193],
};
const Mover = ({ pick, i }: { pick: string; i: number }) => (
  <i style={{ translate: `${spots[pick]![i]}px` }}>{i + 1}</i>
);

function Breakpoint({ n }: { n: number }) {
  return (
    <Page
      n={n}
      module="responsive-design"
      look="breakpoint"
      title="What are breakpoints?"
      lead="A specific screen width where a webpage's layout changes."
    >
      <div className="browser">
        <header>
          stackly.example<span>Stackly · Try free</span>
        </header>
        <div>
          <b>Automate your processes on top of spreadsheets</b>
          <p>
            <u>Add-on</u>
            <u>Watch demo</u>
          </p>
          <i />
        </div>
      </div>
      <p className="ruler">
        <span>981px</span>
        <em>break point</em>
        <span>980px</span>
      </p>
    </Page>
  );
}

const topics = [
  "intro-to-flexbox",
  "normal-flow-vs-flex",
  "justify-content",
  "align-items",
  "gap",
  "nested-flexbox",
  "centering",
  "flex-children",
];
const looks = { dark: "ink", white: "light", red: "red" } as const;
type Look = keyof typeof looks;

/** The Flexbox introduction in three backgrounds, switchable on the slide while we choose one. */
function Chapter({ n }: { n: number }) {
  const [look, setLook] = useState<Look>("red");
  return (
    <Slide tone={looks[look]} module="flexbox" n={n} bare>
      <div className={`art fx ${look}`}>
        <div className="fx-pick" role="group" aria-label="Background">
          {(Object.keys(looks) as Look[]).map((l) => (
            <button
              key={l}
              aria-pressed={l === look}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setLook(l)}
            >
              {l}
            </button>
          ))}
        </div>
        <h2>Flexbox</h2>
        <div className="fx-demo" aria-hidden="true">
          <span className="fx-main">main axis</span>
          <span className="fx-cross">cross axis</span>
          <div>{boxes(3)}</div>
        </div>
        <ol>
          {topics.map((t, i) => (
            <li key={t} style={{ "--i": i } as object}>
              {t};
            </li>
          ))}
        </ol>
        {look === "white" && (
          <p className="fx-motto">People Develop Countries. Countries Develop People.</p>
        )}
        {look === "red" && <img className="fx-band" src="/iti-pattern.png" alt="" />}
      </div>
    </Slide>
  );
}

function Design({ n }: { n: number }) {
  return (
    <Page
      n={n}
      module="responsive-design"
      look="design"
      title="Selecting breakpoints"
      lead="Ultimately, selecting breakpoints should be design-led & determined by observing where the layout naturally 'breaks'."
    >
      <div className="line">
        {[600, 800, 1100, 1300, 1600].map((w, i) => (
          <figure key={w} style={{ left: `${(w - 500) / 12.5}%`, "--i": i } as object}>
            <div style={{ width: w / 8 }}>{boxes(i + 2)}</div>
            <figcaption>{w}px</figcaption>
          </figure>
        ))}
      </div>
    </Page>
  );
}

export const samples: Record<string, (n: number) => ReactNode> = {
  "Responsive design (variety of devices)": (n) => <Devices n={n} />,
  "Main and cross axis": (n) => <Axes n={n} />,
  "Fractional unit": (n) => <Fraction n={n} />,
  "Normal flow vs flexbox": (n) => <Flow n={n} />,
  "Rems inside media query conditions": (n) => <Rems n={n} />,
  "justify-content values": (n) => <Practice n={n} />,
  "What are breakpoints?": (n) => <Breakpoint n={n} />,
  Flexbox: (n) => <Chapter n={n} />,
  "Selecting breakpoints (design-led)": (n) => <Design n={n} />,
};

export function Opening({ n }: { n: number }) {
  return (
    <Page n={n} module="responsive-design" look="opening">
      <div className="hello">
        <small>ITI MENOUFIA · DAY 01</small>
        <h2>
          Responsive
          <br />
          Web <em>Design</em>
        </h2>
        <p>One page that fits every screen: Flexbox, CSS Grid and media queries.</p>
      </div>
      {[6, 4, 4].map((count, i) => (
        <div key={i} className={`screen s${i + 1}`} style={{ "--i": i } as object}>
          {boxes(count)}
        </div>
      ))}
    </Page>
  );
}

export function Closing({ n }: { n: number }) {
  return (
    <Slide tone="red" module="responsive-design" n={n} bare>
      <div className="art closing">
        <h2>One page. Every screen.</h2>
        <div className="layers">
          {["Flexbox", "CSS Grid", "Media queries"].map((t, i) => (
            <div key={t} style={{ "--i": i } as object}>
              <b>{t}</b>
              <p>{boxes(3)}</p>
            </div>
          ))}
        </div>
        <p className="motto">People Develop Countries. Countries Develop People.</p>
        <img src="/iti-pattern.png" alt="" />
      </div>
    </Slide>
  );
}
