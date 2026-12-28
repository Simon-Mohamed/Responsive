import { Rows3 } from "lucide-react";
import { Cascade, Panel, Slide } from "./slides/kit";
import type { Tone } from "./slides/kit";
import "./diagram.css";

const ITEMS = ["what-is-flexbox", "flex-container-items", "main-cross-axis", "flex-direction"];
/** Delay (s) at which each lesson item enters the row — its code line lights up at the same time. */
const at = (i: number) => 0.9 + i * 0.55;
const grow = [1, 1.5, 1.2, 1];

/**
 * "Introduction to Flexbox" opener. The same content in all three tones:
 * the four lesson topics are both the code lines and the flex items that slide
 * along the main axis, so the diagram builds in step with the list.
 */
export function FlexIntro({ tone, n = 8 }: { tone: Tone; n?: number }) {
  return (
    <Slide tone={tone} module="flexbox" n={n} bare>
      <div className="absolute left-[150px] top-[170px] z-10 w-[860px]">
        <div className="flex items-center gap-6">
          <span className="fxi-icon grid h-[84px] w-[84px] place-items-center rounded-[30px_10px_30px_10px] bg-primary text-white shadow-[0_20px_40px_-16px_var(--primary)]">
            <Rows3 size={46} />
          </span>
          <span className="kick opacity-80">Flexbox</span>
        </div>
        <h1 className="slide-title-lg mt-6" style={{ fontSize: 108 }}>
          Introduction to Flexbox
        </h1>
        <div className="mt-6">
          <Cascade />
        </div>
      </div>
      <Panel
        title="intro-to-flexbox.css"
        className="dk absolute right-[130px] top-[150px] z-10 w-[700px]"
      >
        <div className="p-8">
          <pre className="code" style={{ fontSize: 34, margin: 0 }}>
            <span className="tk-sel">.intro-to-flexbox</span> <span className="tk-pun">{"{"}</span>
            {ITEMS.map((t, i) => (
              <span key={t} className="fxi-line" style={{ animationDelay: `${at(i)}s` }}>
                {"  "}
                {t}
                {";"}
              </span>
            ))}
            <span className="tk-pun">{"}"}</span>
          </pre>
        </div>
      </Panel>

      <div className="fxi-stage" aria-label="Flex items laid out along the main axis">
        <div className="fxi-grid" />
        <span className="fxi-axis fxi-main" style={{ animationDelay: "0.2s" }} />
        <span className="fxi-axis fxi-cross" style={{ animationDelay: "0.4s" }} />
        <span className="fxi-note is-main" style={{ left: 78, top: -14, animationDelay: "1s" }}>
          main axis
        </span>
        <span className="fxi-note is-cross" style={{ left: 40, top: 268, animationDelay: "1.2s" }}>
          cross axis
        </span>
        <div className="fxi-box" style={{ animationDelay: "0.1s" }}>
          {ITEMS.map((t, i) => (
            <div
              key={t}
              className={`fxi-item ${i % 2 ? "is-2" : ""}`}
              style={{
                flex: grow[i] ?? 1,
                height: [120, 160, 96, 136][i] ?? 120,
                animationDelay: `${at(i)}s, ${at(i)}s`,
              }}
            >
              <b>{i + 1}</b>
            </div>
          ))}
        </div>
        <span
          className="fxi-note"
          style={{ right: 4, top: 268, animationDelay: "1.4s", color: "var(--dg-note)" }}
        >
          flex container · flex items
        </span>
      </div>

      {tone === "light" && (
        <>
          <div className="fxi-rule" />
          <div className="fxi-tagline">
            People Develop Countries<i>·</i>Countries Develop People
          </div>
        </>
      )}
    </Slide>
  );
}
