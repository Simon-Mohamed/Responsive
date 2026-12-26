import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { Deck } from "@/components/deck/Deck";
import { days } from "@/content";
import { routeTree } from "@/routeTree.gen";

describe("course", () => {
  it("matches every day route", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const d of days) expect(router.matchRoutes(`/${d.slug}`).at(-1)?.routeId).toBe("/$day");
  });

  it("has unique slide ids across the course", () => {
    const ids = days.flatMap((d) => d.slides.map((s) => s.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("moves forward from the keyboard", () => {
    const onSlide = vi.fn();
    render(<Deck day={days[0]!} onSlide={onSlide} />);
    expect(screen.getByText(`1 / ${days[0]!.slides.length}`)).toBeTruthy();
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(onSlide).toHaveBeenCalledWith(days[0]!.slides[1]!.id);
  });
});
