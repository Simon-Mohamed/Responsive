import { lesson, section } from "@/components/slides/templates";
import { BsFrame } from "@/components/bootstrap/BsFrame";
import { ClassPlay } from "@/components/bootstrap/ClassPlay";
import { Code } from "@/components/bootstrap/Code";
import { Viewport } from "@/components/bootstrap/Viewport";
import type { SlideDefinition } from "@/presentation/types";

const navbarHtml = `<nav class="navbar navbar-expand-lg bg-body-tertiary rounded">
  <div class="container-fluid">
    <a class="navbar-brand fw-bold" href="#">Learnify</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav" aria-controls="nav" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>
    <div class="collapse navbar-collapse" id="nav">
      <ul class="navbar-nav ms-auto"><li class="nav-item"><a class="nav-link active" href="#">Home</a></li><li class="nav-item"><a class="nav-link" href="#">Courses</a></li><li class="nav-item"><a class="nav-link" href="#">Pricing</a></li></ul>
    </div>
  </div>
</nav>`;

export const navigation: SlideDefinition[] = [
  section("d2-part-nav", 7, "Navigation", "Nav, navbar and dropdowns: the parts of a site header."),
  lesson("d2-nv-nav", "Nav: tabs and pills", () => (
    <ClassPlay
      h={150}
      base="nav"
      html={`<ul class="{cls}"><li class="nav-item"><a class="nav-link active" href="#">Overview</a></li><li class="nav-item"><a class="nav-link" href="#">Lessons</a></li><li class="nav-item"><a class="nav-link" href="#">Reviews</a></li></ul>`}
      show={`<ul class="{cls}">\n  <li class="nav-item">\n    <a class="nav-link active">…</a>\n  </li>\n  …\n</ul>`}
      init={["nav-tabs"]}
      groups={[
        { name: "style", opts: ["nav-tabs", "nav-pills", "nav-underline"], none: true },
        { name: "layout", opts: ["nav-fill", "justify-content-center"], none: true },
      ]}
    />
  )),
  lesson("d2-nv-vs", "Nav vs Navbar", () => (
    <div className="bs-split c2" style={{ alignItems: "stretch" }}>
      <section className="ls-panel">
        <span className="bs-tag">.nav</span>
        <h3 className="ls-panel-title">A list of links</h3>
        <p>A small building block: tabs, pills, sidebars. No branding, no collapse.</p>
      </section>
      <section className="ls-panel is-ink">
        <span className="bs-tag is-soft">.navbar</span>
        <h3 className="ls-panel-title">The whole site header</h3>
        <p>
          Brand, links, toggler and a collapse that changes with the screen. It uses{" "}
          <b>.navbar-nav</b> (a nav) inside.
        </p>
      </section>
    </div>
  )),
  lesson("d2-nv-navbar", "Navbar and responsive collapse", () => (
    <div className="bs-split" style={{ gap: 12 }}>
      <div className="ls-chips">
        {[
          "navbar",
          "navbar-expand-lg",
          "navbar-brand",
          "navbar-toggler",
          "navbar-collapse",
          "navbar-nav",
        ].map((c) => (
          <span key={c} className="bs-pill" style={{ fontSize: 22, padding: "8px 14px" }}>
            {c}
          </span>
        ))}
      </div>
      <Viewport
        start={1100}
        h={250}
        js
        html={navbarHtml}
        presets={[
          ["Phone", 420],
          ["Tablet", 768],
          ["Desktop", 1100],
        ]}
      />
    </div>
  )),
  lesson("d2-nv-position", "Navbar color and placement", () => (
    <ClassPlay
      h={170}
      base="navbar"
      js
      html={`<div style="height:140px;position:relative;overflow:hidden" class="bg-body-secondary rounded"><nav class="{cls}" data-bs-theme="dark"><div class="container-fluid"><span class="navbar-brand">Learnify</span></div></nav><p class="p-3 pt-5 mb-0 text-body-secondary">Page content…</p></div>`}
      show={`<nav class="{cls}" data-bs-theme="dark">\n  <div class="container-fluid">\n    <span class="navbar-brand">Learnify</span>\n  </div>\n</nav>`}
      init={["bg-primary", "sticky-top"]}
      groups={[
        { name: "background", opts: ["bg-primary", "bg-dark", "bg-danger"] },
        { name: "placement", opts: ["fixed-top", "sticky-top", "fixed-bottom"] },
      ]}
    />
  )),
  lesson("d2-nv-dropdown", "Dropdowns", () => (
    <div className="bs-split c2">
      <Code
        size="xs"
        code={`<div class="dropdown">\n  <button class="btn btn-secondary dropdown-toggle"\n    data-bs-toggle="dropdown">Menu</button>\n  <ul class="dropdown-menu">\n    <li><a class="dropdown-item">Profile</a></li>\n    <li><hr class="dropdown-divider"></li>\n    <li><a class="dropdown-item">Log out</a></li>\n  </ul>\n</div>`}
      />
      <BsFrame
        js
        h={200}
        className="is-card"
        html={`<div class="d-flex gap-4 pt-1 pb-5"><div class="dropdown"><button class="btn btn-secondary dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">Menu</button><ul class="dropdown-menu"><li><a class="dropdown-item" href="#">Profile</a></li><li><hr class="dropdown-divider"></li><li><a class="dropdown-item" href="#">Log out</a></li></ul></div><div class="dropdown"><button class="btn btn-outline-secondary dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">Right-aligned</button><ul class="dropdown-menu dropdown-menu-end"><li><a class="dropdown-item" href="#">Settings</a></li></ul></div></div>`}
      />
    </div>
  )),
];
