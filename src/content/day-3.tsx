import { cover, section } from "@/components/slides/templates";
import type { Deck } from "@/presentation/types";

export const day3: Deck = {
  day: 3,
  slug: "day-3",
  title: "Advanced Responsive Design & Practical Application",
  slides: [
    cover(
      "d3-welcome",
      "Advanced Responsive Design & Practical Application: applying what you know to complete, real pages.",
    ),
    section("d3-section-demo", 1, "Section title", "Structural demo"),
  ],
};
