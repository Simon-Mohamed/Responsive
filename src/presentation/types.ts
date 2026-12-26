import type { ComponentType } from "react";

export type DayNumber = number;
export interface SlideProps {
  day: DayNumber;
  number: number;
  total: number;
  /** Progressive reveal position. Omitted in print and overview, which show everything. */
  step?: number;
}
export interface SlideDefinition {
  /** Stable and unique across the course; used in ?slide= links. */
  id: string;
  title: string;
  steps?: number;
  /** Positioned on the 1920x1080 canvas, so it is scaled and never reflowed. */
  fixedCanvas?: boolean;
  component: ComponentType<SlideProps>;
}
export interface Deck {
  day: DayNumber;
  displayDay?: DayNumber;
  slug: string;
  title: string;
  slides: readonly SlideDefinition[];
}
export interface DeckSearch {
  slide?: string;
  print?: boolean;
}
export function validateDeckSearch(raw: { slide?: unknown; print?: unknown }): DeckSearch {
  const print = raw.print === true || raw.print === "true" || raw.print === "";
  return {
    ...(typeof raw.slide === "string" ? { slide: raw.slide } : {}),
    ...(print ? { print: true } : {}),
  };
}
export const slideIndex = (slides: readonly SlideDefinition[], id?: string) =>
  Math.max(
    0,
    slides.findIndex((s) => s.id === id),
  );
export function nextIndex(
  index: number,
  total: number,
  action: "next" | "previous" | "first" | "last",
) {
  if (action === "first") return 0;
  if (action === "last") return Math.max(0, total - 1);
  return Math.max(0, Math.min(total - 1, index + (action === "next" ? 1 : -1)));
}
