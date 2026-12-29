import { useEffect, useRef } from "react";
import { cover } from "@/components/slides/templates";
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
  slides: [
    cover("d2-welcome", "From the CSS ecosystem to responsive interfaces with Bootstrap 5.3.", "Bootstrap"),
    ...(CONTENT as Item[]).slice(1).map((s) => ({
    id: "d2-" + s.t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, ""),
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
    {
      id: "d2-closing",
      title: "Thank you",
      component: (props: SlideProps) => (
        <SlideLayout {...props} theme="red" kicker="Information Technology Institute" cover>
          <div className="cover-content">
            <div className="slide-kicker cover-kicker">That’s a wrap for Day 02</div>
            <h1 className="slide-title-lg">
              Thank you
              <br />
              <span className="cover-title-soft">Questions?</span>
            </h1>
            <p className="slide-body-lg cover-description">
              You can now set up Bootstrap, lay out a responsive page and style it with utilities.
              Your task: finish the Learnify layout and check it on phone, tablet and desktop.
            </p>
            <div className="cover-status">
              <span className="status-dot" />
              <span className="slide-caption">Next: Bootstrap components</span>
            </div>
          </div>
        </SlideLayout>
      ),
    },
  ],
};
