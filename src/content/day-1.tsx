import { CodeExample } from "@/components/slides/CodeExample";
import { ViewportDemo } from "@/components/slides/ViewportDemo";
import {
  Comparison,
  Concept,
  cover,
  Devices,
  lesson,
  Practice,
  Rules,
  section,
} from "@/components/slides/templates";
import type { Deck } from "@/presentation/types";

// Cover and section are course structure. Slides marked "Structural demo" only
// exercise the templates; delete them when the real Day 1 material arrives.
const demoCss = `.demo {
  display: grid;
  gap: 8px;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
}
.demo > div { padding: 24px; background: #f6d9d7; border-radius: 8px; }`;
const demoHtml = `<div class="demo">
  <div>A</div>
  <div>B</div>
  <div>C</div>
</div>`;

export const day1: Deck = {
  day: 1,
  slug: "day-1",
  title: "Responsive Web Design Fundamentals",
  slides: [
    cover(
      "d1-welcome",
      "Responsive Web Design Fundamentals: building the foundation for pages that work on any screen.",
    ),
    section("d1-section-demo", 1, "Section title", "Structural demo"),
    lesson(
      "d1-demo-concept",
      "Structural demo: concept",
      (step) => (
        <Concept lead="A short statement of the idea goes here.">
          <Rules step={step} items={["First point", "Second point", "Third point"]} />
        </Concept>
      ),
      { steps: 3 },
    ),
    lesson("d1-demo-code", "Structural demo: code", () => (
      <CodeExample
        editable
        preview
        files={[
          { name: "styles.css", lang: "css", code: demoCss },
          { name: "index.html", lang: "html", code: demoHtml },
        ]}
      />
    )),
    lesson("d1-demo-compare", "Structural demo: comparison", () => (
      <Comparison
        left={{ heading: "Before", body: <p>Structural demo</p> }}
        right={{ heading: "After", body: <p>Structural demo</p> }}
      />
    )),
    lesson("d1-demo-diagram", "Structural demo: device diagram", () => <Devices />),
    lesson("d1-demo-interactive", "Structural demo: live viewport", () => (
      <ViewportDemo html={demoHtml} css={demoCss} />
    )),
    lesson("d1-demo-practice", "Structural demo: practice", () => (
      <Practice
        task="State the challenge here."
        checks={["Success check one", "Success check two"]}
      />
    )),
    lesson("d1-demo-recap", "Structural demo: recap", () => (
      <Rules items={["Takeaway one", "Takeaway two", "Takeaway three"]} />
    )),
  ],
};
