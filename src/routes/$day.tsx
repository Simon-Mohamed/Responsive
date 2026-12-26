import { createFileRoute, notFound, useNavigate } from "@tanstack/react-router";
import { useCallback } from "react";
import { Deck } from "@/components/deck/Deck";
import { findDay } from "@/content";

export const Route = createFileRoute("/$day")({
  validateSearch: (s: { slide?: unknown }): { slide?: string } =>
    typeof s.slide === "string" ? { slide: s.slide } : {},
  beforeLoad: ({ params }) => {
    if (!findDay(params.day)) throw notFound();
  },
  head: ({ params }) => {
    const day = findDay(params.day);
    const title = day ? `${day.label}: ${day.title}` : "Responsive Web Design";
    return { meta: [{ title }, { property: "og:title", content: title }] };
  },
  component: DayPage,
});

function DayPage() {
  const { day: slug } = Route.useParams();
  const { slide } = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const onSlide = useCallback(
    (id: string) => void navigate({ search: { slide: id }, replace: true }),
    [navigate],
  );
  const day = findDay(slug)!;
  return <Deck key={day.slug} day={day} slideId={slide} onSlide={onSlide} />;
}
