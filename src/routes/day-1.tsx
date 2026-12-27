import { createFileRoute } from "@tanstack/react-router";
import { CssDeck } from "@/css-deck/CssDeck";
import deckCss from "../css-deck.css?url";
import editorialCss from "../css-deck/editorial.css?url";
import extrasCss from "../css-deck/extras.css?url";
import artCss from "../css-deck/day1-art.css?url";

// Day 1 uses the CSS course's own stylesheet and fonts, so it is loaded only here.
export const Route = createFileRoute("/day-1")({
  validateSearch: (search: Record<string, unknown>): { slide: number; print?: true } => {
    const slide = Number(search["slide"]);
    const print = search["print"];
    return {
      slide: Number.isSafeInteger(slide) && slide > 0 ? slide : 1,
      ...(print !== undefined && print !== false && print !== "false" && print !== "0"
        ? { print: true as const }
        : {}),
    };
  },
  head: () => ({
    meta: [{ title: "Day 1 — ITI Responsive Web Design Course" }],
    links: [
      { rel: "stylesheet", href: editorialCss },
      { rel: "stylesheet", href: deckCss },
      { rel: "stylesheet", href: extrasCss },
      { rel: "stylesheet", href: artCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Inter:wght@100..900&family=Roboto:wght@300;400;500;700&family=Open+Sans:wght@300..800&family=Montserrat:wght@300..800&family=Playfair+Display:wght@400..800&family=Dancing+Script:wght@600;700&family=Bowlby+One&family=DM+Sans:opsz,wght@9..40,100..900&family=JetBrains+Mono:wght@500;600;700&family=Cairo:wght@400;600;700;800;900&display=swap",
      },
    ],
  }),
  component: Day1,
});

function Day1() {
  return <CssDeck search={Route.useSearch()} />;
}
