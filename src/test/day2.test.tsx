import { describe, expect, it } from "vitest";

import { day2 } from "@/content/day-2";

describe("day 2 Bootstrap course", () => {
  it("has unique slide ids and keeps the welcome first", () => {
    const ids = day2.slides.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids[0]).toBe("d2-welcome");
  });
});
