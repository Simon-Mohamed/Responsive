import { lesson } from "@/components/slides/templates";
import { Viewport } from "@/components/bootstrap/Viewport";
import { learnify, BRAND_CSS, type Stage } from "./learnify";
import type { SlideDefinition } from "@/presentation/types";

const step = (
  id: string,
  title: string,
  stage: Stage,
  kicker: string,
  start = 1100,
): SlideDefinition =>
  lesson(
    id,
    title,
    () => {
      const p = learnify(stage);
      return (
        <Viewport
          js
          h={400}
          start={start}
          html={p.html}
          script={p.script}
          css={BRAND_CSS}
          presets={[
            ["Phone", 390],
            ["Tablet", 768],
            ["Desktop", 1280],
          ]}
        />
      );
    },
    { kicker },
  );

export const projectLayout = [
  step("d2-pr-layout", "Learnify: layout and grid", 1, "Project · step 1"),
];
export const projectContent = [
  step("d2-pr-content", "Learnify: content and utilities", 2, "Project · step 2"),
];
export const projectInteractive = [
  step("d2-pr-interactive", "Learnify: interactive parts", 3, "Project · step 3"),
];
export const projectFinal = [
  step("d2-pr-final", "Learnify: the finished landing page", 4, "Project · final"),
];
