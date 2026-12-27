import { cover } from "@/components/slides/templates";
import { BATCH7_A } from "./slides/b7-flex-a";
import { BATCH7_B } from "./slides/b7-flex-b";
import { BATCH7_C } from "./slides/b7-flex-c";
import { BATCH8_FLEX_CHILDREN } from "./slides/b8-flex-children";
import { BATCH9_A } from "./slides/b9-a";
import { BATCH9_B } from "./slides/b9-b";
import { BATCH9_C } from "./slides/b9-c";
import { BATCH9_D1 } from "./slides/b9-d";
import { BATCH9_E } from "./slides/b9-e";
import { BATCH9_F } from "./slides/b9-f";
import type { SlideDef } from "./slides/kit";
import { samples } from "./Art";

const source = [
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
const start = source.findIndex((s) => s.title === "Flexbox");
// Source order: 92 Flexbox, 46 Grid, 28 responsive (the first 5 introduce the topic).
const imported = source.slice(start, start + 166);

const welcome = cover(
  "d1-welcome",
  "Responsive Web Design Fundamentals: building the foundation for pages that work on any screen.",
);

const deck: SlideDef[] = [
  {
    title: "Welcome",
    steps: 1,
    render: () => (
      <div className="rwd-welcome">
        <welcome.component day={1} number={1} total={174} />
      </div>
    ),
  },
  ...imported.slice(138, 143),
  ...imported.slice(0, 138),
  ...imported.slice(143),
];

// Sample compositions replace a slide in place: same title, order and step count.
const used = new Set<string>();
export const SLIDES: SlideDef[] = deck.map((slide) => {
  const art = samples[slide.title];
  if (!art || used.has(slide.title)) return slide;
  used.add(slide.title);
  return { ...slide, render: (_s, n) => art(n) };
});

/** One entry per build step, as in the CSS course viewer. */
export const FRAMES = SLIDES.flatMap((slide, index) =>
  Array.from({ length: slide.steps }, (_, step) => ({ slide: index, step })),
);
export const TOTAL_FRAMES = FRAMES.length;
