import { Cover, Section } from "@/components/slides/templates";
import type { Day } from "./types";

export const day2: Day = {
  slug: "day-2",
  label: "Day 2",
  title: "Responsive Layouts & Techniques",
  slides: [
    {
      id: "d2-welcome",
      title: "Welcome",
      kind: "cover",
      render: () => (
        <Cover
          day={2}
          title="Responsive Layouts & Techniques"
          purpose="Turning the fundamentals into flexible layouts."
        />
      ),
    },
    {
      id: "d2-section-demo",
      title: "Section divider",
      kind: "section",
      render: () => <Section title="Section title" note="Structural demo" />,
    },
  ],
};
