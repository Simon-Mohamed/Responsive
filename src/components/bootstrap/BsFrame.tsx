import { useEffect, useRef, useState } from "react";
import { bsDoc, type BsOpts } from "./bs";
import "./bs.css";

/**
 * A sandboxed iframe running real Bootstrap. `w` is the logical viewport width, so Bootstrap's
 * media queries respond to it; the frame is then scaled to fit the slide. No same-origin access.
 */
export function BsFrame({
  html,
  w,
  h = 320,
  maxScale = 1.35,
  title = "Bootstrap preview",
  className = "",
  ...opts
}: BsOpts & {
  html: string;
  w?: number;
  h?: number;
  maxScale?: number;
  title?: string;
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [cw, setCw] = useState(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => e && setCw(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const logical = w ?? (cw ? cw / maxScale : 600);
  const scale = cw ? Math.min(maxScale, cw / logical) : 1;
  return (
    <div
      ref={box}
      className={`bs-frame ${className}`}
      style={{ height: h * scale }}
      role="group"
      aria-label={title}
    >
      <iframe
        title={title}
        sandbox={opts.js || opts.script ? "allow-scripts" : ""}
        srcDoc={bsDoc(html, opts)}
        style={{ width: logical, height: h, transform: `scale(${scale})` }}
      />
    </div>
  );
}
