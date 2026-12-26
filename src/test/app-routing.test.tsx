import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { days } from "@/content";
import { FRAMES, SLIDES } from "@/css-deck/frames";
import { routeTree } from "@/routeTree.gen";

describe("course", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
  const route = (path: string) => router.matchRoutes(path).at(-1)?.routeId;

  it("serves Day 1 from the CSS deck and the other days from the shared deck", () => {
    expect(route("/day-1")).toBe("/day-1");
    expect(days.map((d) => route(`/${d.slug}`))).toEqual(["/$day", "/$day"]);
  });

  it("keeps every Day 1 slide and build step", () => {
    expect(SLIDES).toHaveLength(173);
    expect(FRAMES).toHaveLength(184);
  });
});
