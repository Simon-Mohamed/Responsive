import { day1 } from "./day-1";
import { day2 } from "./day-2";
import { day3 } from "./day-3";
import type { Deck } from "@/presentation/types";

export const days: Deck[] = [day1, day2, day3];
export const findDay = (slug: string) => days.find((d) => d.slug === slug);
