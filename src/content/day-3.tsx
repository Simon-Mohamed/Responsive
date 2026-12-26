import { Cover, Section } from "@/components/slides/templates";
import type { Day } from "./types";

export const day3: Day = {
  slug: "day-3",
  label: "Day 3",
  title: "Advanced Responsive Design & Practical Application",
  slides: [
    {
      id: "d3-welcome",
      title: "Welcome",
      kind: "cover",
      render: () => (
        <Cover
          day={3}
          title="Advanced Responsive Design & Practical Application"
          purpose="Applying what you know to complete, real pages."
        />
      ),
    },
    {
      id: "d3-section-demo",
      title: "Section divider",
      kind: "section",
      render: () => <Section title="Section title" note="Structural demo" />,
    },
  ],
};
