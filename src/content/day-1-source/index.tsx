import type { SlideDefinition } from "@/presentation/types";
import { BATCH7_A } from "./b7-flex-a";
import { BATCH7_B } from "./b7-flex-b";
import { BATCH7_C } from "./b7-flex-c";
import { BATCH8_FLEX_CHILDREN } from "./b8-flex-children";
import { BATCH9_A } from "./b9-a";
import { BATCH9_B } from "./b9-b";
import { BATCH9_C } from "./b9-c";
import { BATCH9_D1 } from "./b9-d";
import { BATCH9_E } from "./b9-e";
import { BATCH9_F } from "./b9-f";
import { SlideMeta, type SlideDef } from "./kit";

const all = [
  BATCH7_A,
  BATCH7_B,
  BATCH7_C,
  BATCH8_FLEX_CHILDREN,
  BATCH9_A,
  BATCH9_B,
  BATCH9_C,
  BATCH9_D1,
  BATCH9_E,
  BATCH9_F,
].flat();
const start = all.findIndex((s) => s.title === "Flexbox");

// Source order: 92 Flexbox slides, 46 Grid slides, 28 responsive slides (first 5 introduce it).
const flex = all.slice(start, start + 92);
const grid = all.slice(start + 92, start + 138);
const responsive = all.slice(start + 138, start + 166);

function convert(prefix: string, slides: SlideDef[]): SlideDefinition[] {
  return slides.map((source, i) => ({
    // Stable: never renumber. Append new slides with new ids.
    id: `d1-${prefix}-${String(i + 1).padStart(3, "0")}`,
    title: source.title,
    steps: source.steps - 1,
    fixedCanvas: true,
    component: ({ day, number, total, step = source.steps - 1 }) => (
      <SlideMeta.Provider value={{ day, number, total }}>
        <div className="cs">{source.render(step, number)}</div>
      </SlideMeta.Provider>
    ),
  }));
}

export const importedSlides: SlideDefinition[] = [
  ...convert("rwd", responsive.slice(0, 5)),
  ...convert("flex", flex),
  ...convert("grid", grid),
  ...convert("mq", responsive.slice(5)),
];
