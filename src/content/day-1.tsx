import { cover } from "@/components/slides/templates";
import type { Deck } from "@/presentation/types";
import { importedSlides } from "./day-1-source";

export const day1: Deck = {
  day: 1,
  slug: "day-1",
  title: "Responsive Web Design Fundamentals",
  slides: [
    cover(
      "d1-welcome",
      "Responsive Web Design Fundamentals: building the foundation for pages that work on any screen.",
    ),
    ...importedSlides,
  ],
};
