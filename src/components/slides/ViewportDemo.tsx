import { useState } from "react";
import { buildDoc } from "./build-doc";

const presets = { Phone: 360, Tablet: 768, Desktop: 1080 };

/** The iframe has its own viewport, so media queries inside it respond to the slider. */
export function ViewportDemo({ html, css }: { html: string; css: string }) {
  const [width, setWidth] = useState(presets.Desktop);
  return (
    <div className="viewport-demo">
      <div className="viewport-controls">
        {Object.entries(presets).map(([name, w]) => (
          <button key={name} aria-pressed={width === w} onClick={() => setWidth(w)}>
            {name}
          </button>
        ))}
        <input
          type="range"
          min={280}
          max={1080}
          value={width}
          aria-label="Viewport width"
          onChange={(e) => setWidth(Number(e.target.value))}
        />
        <output>{width}px</output>
      </div>
      <div className="viewport-stage">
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
