import { useCallback, useEffect, useState } from "react";
import type { Day } from "@/content/types";

const W = 1280;
const H = 720;
const BAR = 56;

/** Large landscape screens get a scaled 16:9 stage; small or portrait screens reflow. */
function useStageScale() {
  const [scale, setScale] = useState<number | null>(null);
  useEffect(() => {
    const update = () => {
      const { innerWidth: w, innerHeight: h } = window;
      setScale(w >= 900 && w > h ? Math.min(w / W, (h - BAR) / H) : null);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return scale;
}

type Props = { day: Day; slideId?: string | undefined; onSlide: (id: string) => void };

export function Deck({ day, slideId, onSlide }: Props) {
  const index = Math.max(
    0,
    day.slides.findIndex((s) => s.id === slideId),
  );
  const slide = day.slides[index]!;
  const [reveal, setReveal] = useState({ id: slide.id, step: 0 });
  const step = reveal.id === slide.id ? reveal.step : 0;
  const scale = useStageScale();

  const go = useCallback(
    (i: number) => {
      const target = day.slides[Math.min(Math.max(i, 0), day.slides.length - 1)]!;
      setReveal({ id: target.id, step: 0 });
      onSlide(target.id);
    },
    [day, onSlide],
  );
  const next = useCallback(() => {
    if (step < (slide.steps ?? 0)) setReveal({ id: slide.id, step: step + 1 });
    else if (index < day.slides.length - 1) go(index + 1);
  }, [step, slide, index, day, go]);
  const prev = useCallback(() => {
    if (step > 0) setReveal({ id: slide.id, step: step - 1 });
    else if (index > 0) go(index - 1);
  }, [step, slide, index, go]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      // Leave keys alone while someone is using a control inside the slide.
      const el = e.target instanceof Element ? e.target : document.body;
      if (el.closest("input, textarea, select, pre")) return;
      if (e.key === " " && el.closest("button")) return;
      if (["ArrowRight", "PageDown", " "].includes(e.key)) next();
      else if (["ArrowLeft", "PageUp"].includes(e.key)) prev();
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(day.slides.length - 1);
      else if (e.key === "f") {
        if (document.fullscreenElement) void document.exitFullscreen();
        else void document.documentElement.requestFullscreen?.();
      } else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, go, day]);

  return (
    <main className={scale ? "deck" : "deck deck-flow"}>
      <div className="stage-area">
        <article
          key={slide.id}
          className={`slide slide-${slide.kind ?? "content"}`}
          style={
            scale
              ? { width: W, height: H, transform: `translate(-50%, -50%) scale(${scale})` }
              : undefined
          }
        >
          {!slide.kind && <h2 className="slide-title">{slide.title}</h2>}
          <div className="slide-body">{slide.render(step)}</div>
        </article>
      </div>
      <nav className="bar" aria-label="Slide navigation">
        <progress max={day.slides.length} value={index + 1} aria-label="Progress" />
        <span className="bar-day">{day.label}</span>
        <select
          aria-label="Go to slide"
          value={slide.id}
          onChange={(e) => {
            go(day.slides.findIndex((s) => s.id === e.target.value));
            e.target.blur();
          }}
        >
          {day.slides.map((s, i) => (
            <option key={s.id} value={s.id}>
              {i + 1}. {s.title}
            </option>
          ))}
        </select>
        <button onClick={prev} disabled={index === 0 && step === 0}>
          Previous
        </button>
        <output aria-live="polite">
          {index + 1} / {day.slides.length}
        </output>
        <button
          onClick={next}
          disabled={index === day.slides.length - 1 && step >= (slide.steps ?? 0)}
        >
          Next
        </button>
      </nav>
    </main>
  );
}
