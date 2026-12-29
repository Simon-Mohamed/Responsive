import { useEffect, useRef } from "react";
import { SlideLayout } from "@/presentation/SlideLayout";
import type { Deck, SlideProps } from "@/presentation/types";
import { CONTENT } from "./content";

type Item = { t: string; h: string; init?: (root: HTMLElement) => void };

function Body({ html, init }: { html: string; init?: Item["init"] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.innerHTML = html;
    init?.(el);
  }, [html, init]);
  return <div ref={ref} className="d2" />;
}

export const day2: Deck = {
  day: 2,
  slug: "day-2",
  title: "Bootstrap",
  slides: (CONTENT as Item[]).map((s, i) => ({
    id: i === 0 ? "d2-welcome" : "d2-" + s.t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, ""),
    title: s.t,
    component: (props: SlideProps) => (
      <SlideLayout {...props} kicker="DAY 02">
        <h2 className="d2-title">{s.t}</h2>
        <div className="d2-wrap">
          <Body html={s.h} init={s.init} />
        </div>
      </SlideLayout>
    ),
  })),
};
