import type { ReactNode } from "react";

export function Cover({ day, title, purpose }: { day: number; title: string; purpose: string }) {
  return (
    <div className="cover">
      <img src="/iti-logo.png" alt="Information Technology Institute" />
      <p className="cover-course">Responsive Web Design, day {day} of 3</p>
      <h1>{title}</h1>
      <p className="cover-purpose">{purpose}</p>
      {/* The signature: one page redrawn at three widths. */}
      <Devices />
    </div>
  );
}

export function Section({ title, note }: { title: string; note?: string }) {
  return (
    <div className="section">
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </div>
  );
}

export function Concept({ lead, children }: { lead: string; children?: ReactNode }) {
  return (
    <div className="concept">
      <p className="lead">{lead}</p>
      {children}
    </div>
  );
}

/** Keeps its space while hidden so the layout never jumps. */
export function Reveal({ show, children }: { show: boolean; children: ReactNode }) {
  return (
    <div className={show ? "reveal is-shown" : "reveal"} aria-hidden={!show}>
      {children}
    </div>
  );
}

type Side = { heading: string; body: ReactNode };
export function Comparison({ left, right }: { left: Side; right: Side }) {
  return (
    <div className="split">
      {[left, right].map((s, i) => (
        <section key={s.heading} className={i ? "panel panel-accent" : "panel"}>
          <h3>{s.heading}</h3>
          {s.body}
        </section>
      ))}
    </div>
  );
}

export function Devices() {
  return (
    <div className="devices" role="img" aria-label="One layout shown on desktop, tablet and phone">
      {(["desktop", "tablet", "phone"] as const).map((d) => (
        <div key={d} className={`device device-${d}`}>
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
    <div className="split">
      <section className="panel panel-accent">
        <h3>Your task</h3>
        <p>{task}</p>
      </section>
      <section className="panel">
        <h3>You are done when</h3>
        <ul className="points">
          {checks.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export function Recap({ items }: { items: string[] }) {
  return (
    <ol className="recap">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ol>
  );
}
