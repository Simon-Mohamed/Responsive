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
import { Closing, Opening, samples } from "./Art";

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

const deck: SlideDef[] = [
  { title: "Opening", steps: 1, render: (_s, n) => <Opening n={n} /> },
  ...imported.slice(138, 143),
  ...imported.slice(0, 138),
  ...imported.slice(143),
  { title: "Closing", steps: 1, render: (_s, n) => <Closing n={n} /> },
];

// Sample compositions replace a slide in place: same title, order and step count.
const used = new Set<string>();
const SLIDES_ALL: SlideDef[] = deck.map((slide) => {
  const art = samples[slide.title];
  if (!art || used.has(slide.title)) return slide;
  used.add(slide.title);
  return { ...slide, render: (_s, n) => art(n) };
});

/**
 * Frame numbers (as shown in the bottom bar before hiding) of slides kept in the source
 * but left out of the presentation. A slide with several build steps is hidden whole.
 */
const HIDDEN_FRAMES = new Set([
  2,
  3,
  8,
  20,
  35,
  37,
  38,
  46,
  47,
  48,
  49,
  62,
  ...Array.from({ length: 20 }, (_, i) => 66 + i),
  // "CSS & physical pixels" through "Pixels in dev tools vs. devices (automatic)"
  ...Array.from({ length: 9 }, (_, i) => 166 + i),
]);

const allFrames = SLIDES_ALL.flatMap((slide, index) =>
  Array.from({ length: slide.steps }, (_, step) => ({ slide: index, step })),
);
const hiddenSlides = new Set(
  allFrames.flatMap((f, i) => (HIDDEN_FRAMES.has(i + 1) ? [f.slide] : [])),
);
const visible = SLIDES_ALL.map((slide, index) => ({ slide, index })).filter(
  ({ index }) => !hiddenSlides.has(index),
);

export const SLIDES: SlideDef[] = visible.map((v) => v.slide);

/** One entry per build step, as in the CSS course viewer. */
export const FRAMES = SLIDES.flatMap((slide, index) =>
  Array.from({ length: slide.steps }, (_, step) => ({ slide: index, step })),
);
export const TOTAL_FRAMES = FRAMES.length;
