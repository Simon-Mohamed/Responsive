import { useLayoutEffect, useRef, useState } from "react";
import { Slide, Title } from "./slides/kit";

export type LabConfig = {
  title: string;
  lead: string;
  module: string;
  base: Record<string, string>;
  controls: Record<string, string[]>;
  items?: number;
};

const camel = (p: string) => p.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());

/** One property (or two) at a time: the buttons drive both the CSS shown and the live layout. */
export function Lab({ config, n }: { config: LabConfig; n: number }) {
  const [css, setCss] = useState(config.base);
  const stage = useRef<HTMLDivElement>(null);
  const before = useRef<DOMRect[]>([]);
  const measure = () => Array.from(stage.current?.children ?? [], (e) => e.getBoundingClientRect());

  const set = (prop: string, value: string) => {
    before.current = measure();
    setCss({ ...css, [prop]: value });
  };

  // FLIP: start each box where it was, then let it travel to where CSS put it.
  useLayoutEffect(() => {
    const el = stage.current;
    if (!el || !before.current.length || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const scale = el.getBoundingClientRect().width / el.offsetWidth || 1;
    measure().forEach((now, i) => {
      const was = before.current[i];
      if (!was) return;
      el.children[i]?.animate(
        [
          {
            transformOrigin: "top left",
            transform: `translate(${(was.left - now.left) / scale}px, ${(was.top - now.top) / scale}px) scale(${was.width / now.width}, ${was.height / now.height})`,
          },
          { transformOrigin: "top left", transform: "none" },
        ],
        { duration: 450, easing: "cubic-bezier(.2,.8,.2,1)" },
      );
    });
  }, [css]);

  return (
    <Slide tone="ink" module={config.module} n={n}>
      <Title size="sm" lead={config.lead}>
        {config.title}
      </Title>
      <div className="lab">
        <div className="lab-side">
          {Object.entries(config.controls).map(([prop, values]) => (
            <div key={prop} className="lab-row" role="group" aria-label={prop}>
              <b>{prop}</b>
              {values.map((v) => (
                // preventDefault keeps focus off the button, so arrow keys still change slides.
                <button
                  key={v}
                  aria-pressed={css[prop] === v}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => set(prop, v)}
                >
                  {v}
                </button>
              ))}
            </div>
          ))}
          <pre className="lab-code">
            {".container {\n"}
            {Object.entries(css).map(([p, v]) => (
              <span key={p} className={p in config.controls ? "is-live" : ""}>
                {`  ${p}: ${v};\n`}
              </span>
            ))}
            {"}"}
          </pre>
        </div>
        <div
          ref={stage}
          className="lab-stage"
          style={Object.fromEntries(Object.entries(css).map(([p, v]) => [camel(p), v]))}
        >
          {Array.from({ length: config.items ?? 3 }, (_, i) => (
            <i key={i}>{i + 1}</i>
          ))}
        </div>
      </div>
    </Slide>
  );
}
