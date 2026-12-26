import { cover, section } from "@/components/slides/templates";
import type { Deck } from "@/presentation/types";

export const day2: Deck = {
  day: 2,
  slug: "day-2",
  title: "Bootstrap",
  slides: [
    cover("d2-welcome", "Turning the fundamentals into flexible layouts.", "Bootstrap"),
    section("d2-section-demo", 1, "Section title", "Structural demo"),
  ],
};
