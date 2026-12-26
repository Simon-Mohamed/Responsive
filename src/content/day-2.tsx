import { cover, section } from "@/components/slides/templates";
import type { Deck } from "@/presentation/types";

export const day2: Deck = {
  day: 2,
  slug: "day-2",
  title: "Responsive Layouts & Techniques",
  slides: [
    cover(
      "d2-welcome",
      "Responsive Layouts & Techniques: turning the fundamentals into flexible layouts.",
    ),
    section("d2-section-demo", 1, "Section title", "Structural demo"),
  ],
};
