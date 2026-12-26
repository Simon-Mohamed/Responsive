import type { ReactNode } from "react";
import { SlideLayout } from "@/presentation/SlideLayout";
import type { SlideDefinition, SlideProps } from "@/presentation/types";

const pad = (n: number) => String(n).padStart(2, "0");

export function cover(
  id: string,
  description: string,
  heading = "Responsive Web Design",
): SlideDefinition {
  return {
    id,
    title: "Welcome",
    component: (p) => (
      <SlideLayout {...p} theme="red" kicker="Information Technology Institute" cover>
        <div className="cover-content">
          <div className="slide-kicker cover-kicker">Instructor-led training · ITI Menoufia</div>
          <h1 className="slide-title-lg">
            <span style={{ fontSize: "0.86em" }}>{heading}</span>
            <br />
            <span className="cover-title-soft">Day {pad(p.day)}</span>
          </h1>
          <p className="slide-body-lg cover-description">{description}</p>
          <div className="cover-status">
            <span className="status-dot" />
            <span className="slide-caption">Day {pad(p.day)} of 03</span>
          </div>
        </div>
      </SlideLayout>
    ),
  };
}

export function section(id: string, part: number, title: string, blurb: string): SlideDefinition {
  return {
    id,
    title: "Section divider",
    component: (p) => (
      <SlideLayout {...p} theme="red" kicker={`Part ${pad(part)}`}>
        <div className="ls-part">
          <div className="ls-part-num">{pad(part)}</div>
          <h2 className="slide-title-lg ls-part-title">{title}</h2>
          <p className="slide-body-lg ls-part-blurb">{blurb}</p>
        </div>
      </SlideLayout>
    ),
  };
}

/** The standard paper slide: kicker, crimson title, short rule, body. */
export function lesson(
  id: string,
  title: string,
  body: (step: number) => ReactNode,
  { steps = 0, kicker }: { steps?: number; kicker?: string } = {},
): SlideDefinition {
  return {
    id,
    title,
    steps,
    component: ({ step = steps, ...p }: SlideProps) => (
      <SlideLayout {...p} kicker={kicker ?? `Day ${pad(p.day)}`}>
        <h2 className="ls-title">{title}</h2>
        <div className="ls-rule" />
        <div className="ls-body">{body(step)}</div>
      </SlideLayout>
    ),
  };
}

export function Rules({ items, step }: { items: string[]; step?: number }) {
  return (
    <ol className="ls-rules">
      {items.map((item, i) => (
        <li
          key={item}
          className={step === undefined ? "" : step > i ? "ls-reveal is-shown" : "ls-reveal"}
        >
          <span className="ls-rules-num">{pad(i + 1)}</span>
          <span className="ls-rules-title">{item}</span>
        </li>
      ))}
    </ol>
  );
}

export function Concept({ lead, children }: { lead: string; children?: ReactNode }) {
  return (
    <>
      <p className="ls-lead">{lead}</p>
      {children}
    </>
  );
}

type Side = { heading: string; body: ReactNode };
export function Comparison({ left, right }: { left: Side; right: Side }) {
  return (
    <div className="ls-cols is-two">
      {[left, right].map((s, i) => (
        <section key={s.heading} className={i ? "ls-panel is-red" : "ls-panel"}>
          <h3 className="ls-panel-title">{s.heading}</h3>
          {s.body}
        </section>
      ))}
    </div>
  );
}

export function Devices() {
  return (
    <div className="rwd-devices" role="img" aria-label="One layout on desktop, tablet and phone">
      {["desktop", "tablet", "phone"].map((d) => (
        <div key={d} className={`rwd-device rwd-${d}`}>
          <i />
          <b />
          <b />
          <b />
        </div>
      ))}
    </div>
  );
}

export function Practice({ task, checks }: { task: string; checks: string[] }) {
  return (
    <>
      <div className="ls-callout is-challenge">
        <span className="ls-callout-tag">Your task</span>
        <div>
          <p>{task}</p>
        </div>
      </div>
      <Rules items={checks} />
    </>
  );
}
