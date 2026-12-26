import { createFileRoute, notFound } from "@tanstack/react-router";
import { findDay } from "@/content";
import { Presentation } from "@/presentation/Presentation";
import { validateDeckSearch } from "@/presentation/types";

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
    return { meta: [{ title }, { property: "og:title", content: title }] };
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
