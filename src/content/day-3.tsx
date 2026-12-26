import { cover, section } from "@/components/slides/templates";
import type { Deck } from "@/presentation/types";

export const day3: Deck = {
  day: 3,
  slug: "day-3",
  title: "Tailwind CSS",
  slides: [
    cover("d3-welcome", "Applying what you know to complete, real pages.", "Tailwind CSS"),
    section("d3-section-demo", 1, "Section title", "Structural demo"),
  ],
};
