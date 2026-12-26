import { CodeExample } from "@/components/slides/CodeExample";
import { ViewportDemo } from "@/components/slides/ViewportDemo";
import {
  Comparison,
  Concept,
  Cover,
  Devices,
  Practice,
  Recap,
  Reveal,
  Section,
} from "@/components/slides/templates";
import type { Day } from "./types";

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

export const day1: Day = {
  slug: "day-1",
  label: "Day 1",
  title: "Responsive Web Design Fundamentals",
  slides: [
    {
      id: "d1-welcome",
      title: "Welcome",
      kind: "cover",
      render: () => (
        <Cover
          day={1}
          title="Responsive Web Design Fundamentals"
          purpose="Building the foundation for pages that work on any screen."
        />
      ),
    },
    {
      id: "d1-section-demo",
      title: "Section divider",
      kind: "section",
      render: () => <Section title="Section title" note="Structural demo" />,
    },
    {
      id: "d1-demo-concept",
      title: "Structural demo: concept",
      steps: 3,
      render: (step) => (
        <Concept lead="Structural demo: a short statement of the idea goes here.">
          <ul className="points">
            {["First point", "Second point", "Third point"].map((p, i) => (
              <Reveal key={p} show={step > i}>
                <li>{p}</li>
              </Reveal>
            ))}
          </ul>
        </Concept>
      ),
    },
    {
      id: "d1-demo-code",
      title: "Structural demo: code",
      render: () => (
        <CodeExample
          editable
          preview
          files={[
            { name: "styles.css", lang: "css", code: demoCss },
            { name: "index.html", lang: "html", code: demoHtml },
          ]}
        />
      ),
    },
    {
      id: "d1-demo-compare",
      title: "Structural demo: comparison",
      render: () => (
        <Comparison
          left={{ heading: "Before", body: <p>Structural demo</p> }}
          right={{ heading: "After", body: <p>Structural demo</p> }}
        />
      ),
    },
    { id: "d1-demo-diagram", title: "Structural demo: device diagram", render: () => <Devices /> },
    {
      id: "d1-demo-interactive",
      title: "Structural demo: live viewport",
      render: () => <ViewportDemo html={demoHtml} css={demoCss} />,
    },
    {
      id: "d1-demo-practice",
      title: "Structural demo: practice",
      render: () => (
        <Practice
          task="Structural demo: state the challenge here."
          checks={["Success check one", "Success check two"]}
        />
      ),
    },
    {
      id: "d1-demo-recap",
      title: "Structural demo: recap",
      render: () => <Recap items={["Takeaway one", "Takeaway two", "Takeaway three"]} />,
    },
  ],
};
