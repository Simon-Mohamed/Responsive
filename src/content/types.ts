import type { ReactNode } from "react";

export type Slide = {
  /** Stable and unique across the course; used in ?slide= links. Never renumber. */
  id: string;
  title: string;
  /** Extra Next presses that reveal content before the deck advances. */
  steps?: number;
  /** "cover" and "section" slides draw their own full-bleed layout. */
  kind?: "cover" | "section";
  render: (step: number) => ReactNode;
};

export type Day = { slug: string; label: string; title: string; slides: Slide[] };
