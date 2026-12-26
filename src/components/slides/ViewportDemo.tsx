import { useState } from "react";
import { buildDoc } from "./build-doc";

const presets = { Phone: 360, Tablet: 768, Desktop: 1440 };

/** The iframe has its own viewport, so media queries inside it respond to the slider. */
export function ViewportDemo({ html, css }: { html: string; css: string }) {
  const [width, setWidth] = useState(presets.Desktop);
  return (
    <div className="rwd-viewport ls-stack">
      <div className="ls-btnrow ls-slider">
        {Object.entries(presets).map(([name, w]) => (
          <button
            key={name}
            className={width === w ? "ls-btn is-on" : "ls-btn"}
            aria-pressed={width === w}
            onClick={() => setWidth(w)}
          >
            {name}
          </button>
        ))}
        <input
          type="range"
          min={280}
          max={1440}
          value={width}
          aria-label="Viewport width"
          onChange={(e) => setWidth(Number(e.target.value))}
        />
        <output className="ls-mono">{width}px</output>
      </div>
      <div className="rwd-stage">
        <iframe
          title="Resizable preview"
          sandbox=""
          style={{ width }}
          srcDoc={buildDoc(html, css)}
        />
      </div>
    </div>
  );
}
