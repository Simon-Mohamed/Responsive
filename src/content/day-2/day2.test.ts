import { describe, expect, it } from "vitest";
import { day2 } from "./index";

describe("Day 2 Bootstrap deck", () => {
  it("has unique d2- slide ids", () => {
    const ids = day2.slides.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every((i) => i.startsWith("d2-"))).toBe(true);
    expect(ids.length).toBeGreaterThan(60);
  });
  it("uses no Bootstrap 4 syntax in sources", async () => {
    const fs = await import("node:fs");
    const dir = "src/content/day-2/";
    const bad =
      /data-toggle|data-target|\bml-\d|\bmr-\d|\bpl-\d|\bpr-\d|float-left|float-right|badge-primary|form-group|custom-select/;
    for (const f of fs
      .readdirSync(dir)
      .filter(
        (x) =>
          /\.tsx?$/.test(x) &&
          !x.includes("test") &&
          !["custom.tsx", "extras.tsx", "intro.tsx"].includes(x),
      )) {
      const text = fs.readFileSync(dir + f, "utf8");
      expect(bad.test(text), f).toBe(false);
    }
  });
});
