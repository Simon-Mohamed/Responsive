import { cover } from "@/components/slides/templates";
import type { Deck } from "@/presentation/types";
import { ecosystem } from "./ecosystem";
import { intro } from "./intro";
import { components } from "./components";
import { layout } from "./layout";
import { navigation } from "./navigation";
import { responsive } from "./responsive";
import { extras } from "./extras";
import { forms } from "./forms";
import { custom } from "./custom";
import { interactive } from "./interactive";
import { projectContent, projectFinal, projectInteractive, projectLayout } from "./project";
import { utilities } from "./utilities";

export const day2: Deck = {
  day: 2,
  slug: "day-2",
  title: "Bootstrap",
  slides: [
    cover(
      "d2-welcome",
      "Ready-made layouts, components and utilities for responsive interfaces.",
      "Bootstrap",
    ),
    ...ecosystem,
    ...intro,
    ...layout,
    ...projectLayout,
    ...responsive,
    ...utilities,
    ...projectContent,
    ...components,
    ...navigation,
    ...interactive,
    ...projectInteractive,
    ...forms,
    ...custom,
    ...extras,
    ...projectFinal,
  ],
};
