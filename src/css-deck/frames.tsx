import { Cover, GridVsFlex, MediaQuery, Pillars, WrapLab } from "./Editorial";
import { Lab, type LabConfig } from "./Lab";
import { Closing } from "./Story";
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

// Interactive labs, each placed right after the slide that teaches the property.
const flex = { display: "flex" };
const labs: [after: string, config: LabConfig][] = [
  [
    "Flex direction guidance",
    {
      title: "Try it: flex-direction",
      lead: "Switch the main axis and watch the items move.",
      module: "flexbox",
      base: { ...flex, "flex-direction": "row", gap: "16px" },
      controls: { "flex-direction": ["row", "row-reverse", "column", "column-reverse"] },
    },
  ],
  [
    "justify-content values",
    {
      title: "Try it: justify-content",
      lead: "Distribute the items along the main axis.",
      module: "flexbox",
      base: { ...flex, "justify-content": "flex-start" },
      controls: {
        "justify-content": [
          "flex-start",
          "center",
          "flex-end",
          "space-between",
          "space-around",
          "space-evenly",
        ],
      },
    },
  ],
  [
    "align-items values — height set",
    {
      title: "Try it: align-items",
      lead: "Align the items along the cross axis.",
      module: "flexbox",
      base: { ...flex, gap: "16px", "align-items": "stretch" },
      controls: { "align-items": ["stretch", "flex-start", "center", "flex-end", "baseline"] },
    },
  ],
  [
    "Flex-wrap",
    {
      title: "Try it: flex-wrap",
      lead: "Let the items move onto new lines when they run out of room.",
      module: "flexbox",
      base: { ...flex, gap: "16px", "align-content": "flex-start", "flex-wrap": "nowrap" },
      controls: { "flex-wrap": ["nowrap", "wrap", "wrap-reverse"] },
      items: 7,
    },
  ],
  [
    "Repeat function",
    {
      title: "Try it: grid columns and gap",
      lead: "Change the grid and see the tracks rebuild.",
      module: "css-grid",
      base: {
        display: "grid",
        "grid-template-columns": "repeat(3, 1fr)",
        "grid-auto-rows": "110px",
        "align-content": "start",
        gap: "16px",
      },
      controls: {
        "grid-template-columns": [
          "repeat(2, 1fr)",
          "repeat(3, 1fr)",
          "repeat(4, 1fr)",
          "2fr 1fr 1fr",
        ],
        gap: ["0px", "16px", "40px"],
      },
      items: 8,
    },
  ],
];

const lesson: SlideDef[] = [
  ...imported.slice(138, 143),
  ...imported.slice(0, 138),
  ...imported.slice(143),
];
for (const [after, config] of labs) {
  // Grid repeats some Flexbox titles, so Flexbox labs search only the first 97 slides.
  const at = lesson
    .slice(0, config.module === "flexbox" ? 97 : lesson.length)
    .map((s) => s.title)
    .lastIndexOf(after);
  if (at < 0) throw new Error(`No slide titled ${after}`);
  lesson.splice(at + 1, 0, {
    title: config.title,
    steps: 1,
    render: (_s, n) => <Lab config={config} n={n} />,
  });
}

// Art-directed samples replace these slides in place; title and step count stay the same.
const art: Record<string, SlideDef["render"]> = {
  "Responsive design pillars": (_s, n) => <Pillars n={n} />,
  "Media queries": (_s, n) => <MediaQuery n={n} />,
  "CSS Grid vs. Flexbox": (_s, n) => <GridVsFlex n={n} />,
  "Try it: flex-wrap": (_s, n) => <WrapLab n={n} />,
};
for (const [title, render] of Object.entries(art)) {
  const at = lesson.findIndex((s) => s.title === title);
  if (at < 0) throw new Error(`No slide titled ${title}`);
  lesson[at] = { title, steps: lesson[at]!.steps, render };
}

export const SLIDES: SlideDef[] = [
  {
    title: "From structure to style",
    steps: 2,
    render: (step, n) => <Cover step={step} n={n} />,
  },
  ...lesson,
  {
    title: "From structure to experience",
    steps: 4,
    render: (step, n) => <Closing step={step} n={n} />,
  },
];

/** One entry per build step, as in the CSS course viewer. */
export const FRAMES = SLIDES.flatMap((slide, index) =>
  Array.from({ length: slide.steps }, (_, step) => ({ slide: index, step })),
);
export const TOTAL_FRAMES = FRAMES.length;
