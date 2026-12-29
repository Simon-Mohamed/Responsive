import { lesson, section } from "@/components/slides/templates";
import { Code } from "@/components/bootstrap/Code";
import { Lab } from "@/components/bootstrap/Lab";
import { Tbl } from "@/components/bootstrap/Tbl";
import type { SlideDefinition } from "@/presentation/types";

export const extras: SlideDefinition[] = [
  section(
    "d2-part-extras",
    13,
    "Production habits",
    "Icons, accessibility, pitfalls, performance and knowing when to stop.",
  ),
  lesson("d2-ex-icons", "Bootstrap Icons", () => (
    <div className="bs-split c2">
      <Code
        size="xs"
        code={`<link rel="stylesheet"\n  href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">\n\n<i class="bi bi-heart-fill text-danger"></i>\n<i class="bi bi-person-circle fs-2"></i>\n<button class="btn btn-primary">\n  <i class="bi bi-cart me-1" aria-hidden="true"></i>Cart\n</button>`}
      />
      <Tbl
        head={["Tip", ""]}
        rows={[
          ["Size", "fs-* utilities"],
          ["Color", "text-* utilities"],
          ["Decorative", 'aria-hidden="true"'],
          ["Icon-only button", "aria-label"],
        ]}
      />
    </div>
  )),
  lesson("d2-ex-a11y", "Accessibility and semantic HTML", () => (
    <Tbl
      head={["Do", "Because"]}
      rows={[
        ["Use <nav>, <main>, <button>", "Bootstrap styles it; semantics give meaning"],
        ["aria-label on icon-only controls", "Screen readers need a name"],
        [".visually-hidden for hidden text", "Hidden visually, read aloud"],
        ["Label every input (for/id)", "Click targets and announcements"],
        ["Keep color contrast ≥ 4.5:1", "Custom themes can break it"],
      ]}
    />
  )),
  lesson("d2-ex-mistakes", "Common mistakes", () => (
    <Tbl
      head={["Mistake", "Fix"]}
      mono={[0]}
      rows={[
        ["Row without a container", "Wrap in .container / .container-fluid"],
        ["Content directly inside .row", "Put it inside .col-*"],
        ["data-toggle (Bootstrap 4)", "data-bs-toggle"],
        ["Missing viewport meta", "Add width=device-width, initial-scale=1"],
        ["Tooltips never show", "Initialize with new bootstrap.Tooltip()"],
      ]}
    />
  )),
  lesson("d2-ex-perf", "Performance", () => (
    <Tbl
      head={["Habit", "Effect"]}
      rows={[
        ["Load only what you use (Sass imports)", "Smaller CSS"],
        ["Use the bundle only when JS components are needed", "Less script"],
        ["Place the script at the end of body", "Faster first paint"],
        ["Use a CDN with SRI, or self-host", "Caching and integrity"],
        ["Avoid long custom override chains", "Simpler cascade"],
      ]}
    />
  )),
  lesson("d2-ex-not", "When NOT to use Bootstrap", () => (
    <div className="bs-split c2" style={{ alignItems: "stretch" }}>
      <section className="ls-panel">
        <h3 className="ls-panel-title">Think twice when</h3>
        <p>
          You need a unique brand design with no “Bootstrap look”, a tiny page where 200 KB is too
          much, or a design system already exists.
        </p>
      </section>
      <section className="ls-panel is-ink">
        <h3 className="ls-panel-title">Alternatives</h3>
        <p>
          Tailwind for custom utility-first design, plain CSS for tiny pages, a component library
          for app-style UIs.
        </p>
      </section>
    </div>
  )),
];
