import { createFileRoute, notFound } from "@tanstack/react-router";
import { findDay } from "@/content";
import { Presentation } from "@/presentation/Presentation";
import { validateDeckSearch } from "@/presentation/types";
import appCss from "../styles.css?url";

export const Route = createFileRoute("/$day")({
  validateSearch: validateDeckSearch,
  beforeLoad: ({ params }) => {
    if (!findDay(params.day)) throw notFound();
  },
  head: ({ params }) => {
    const day = findDay(params.day);
    const title = day
      ? `Day ${day.day} — ITI Responsive Web Design Course`
      : "ITI Responsive Web Design";
    return {
      meta: [{ title }, { property: "og:title", content: title }],
      links: [
        { rel: "stylesheet", href: appCss },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=JetBrains+Mono:wght@500;700&display=swap",
        },
      ],
    };
  },
  component: DayPresentation,
});

function DayPresentation() {
  const { day } = Route.useParams();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const deck = findDay(day)!;
  return (
    <Presentation
      key={deck.slug}
      deck={deck}
      search={search}
      onSlideChange={(slide) => {
        void navigate({ to: ".", search: (previous) => ({ ...previous, slide }), replace: true });
      }}
    />
  );
}
