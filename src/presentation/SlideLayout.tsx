import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import type { SlideProps } from "./types";

export function ScaledSlide({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const el = container.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry)
        setScale(Math.min(entry.contentRect.width / 1920, entry.contentRect.height / 1080));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="scaled-slide" ref={container}>
      <div className="slide-wrapper" style={{ transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}

export function SlideLayout({
  children,
  day,
  number,
  total,
  theme = "paper",
  kicker,
  cover = false,
}: SlideProps & {
  children: ReactNode;
  theme?: "paper" | "red" | "ink";
  kicker: string;
  cover?: boolean;
}) {
  return (
    <article
      className={`slide-content slide-${theme}`}
      aria-label={`Day ${day}, slide ${number} of ${total}`}
    >
      <header className="slide-header">
        <span className="slide-kicker">{kicker}</span>
        <div className={`iti-logo ${theme === "paper" ? "iti-logo-pill" : ""}`}>
          <img src={"/iti-logo.png"} alt="ITI" width={114} height={62} fetchPriority="high" />
        </div>
      </header>
      {children}
      {!cover && (
        <div className="slide-footer">
          Responsive Web Design · Day {day} <span>· {String(number).padStart(2, "0")}</span>
        </div>
      )}
      {theme === "paper" ? (
        <div className="slide-tagline">People Develop Countries … We Develop P.E.O.P.L.E.</div>
      ) : (
        <img className="slide-pattern" src={"/iti-pattern.png"} alt="" width={1920} height={80} />
      )}
    </article>
  );
}
