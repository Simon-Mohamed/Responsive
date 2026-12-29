import { lesson, section } from "@/components/slides/templates";
import { BsFrame } from "@/components/bootstrap/BsFrame";
import { Code } from "@/components/bootstrap/Code";
import { Lab } from "@/components/bootstrap/Lab";
import { Tbl } from "@/components/bootstrap/Tbl";
import type { SlideDefinition } from "@/presentation/types";

export const custom: SlideDefinition[] = [
  section(
    "d2-part-custom",
    11,
    "Customization",
    "Make it yours: variables first, Sass when you need depth.",
  ),
  lesson("d2-cu-levels", "Three levels of customization", () => (
    <Tbl
      head={["Level", "How", "Needs build step?"]}
      mono={[1]}
      rows={[
        ["1 · Override", "Your CSS after Bootstrap", "No"],
        ["2 · CSS variables", "--bs-primary, --bs-body-font-family", "No"],
        ["3 · Sass", "$primary, $font-family-base, maps", "Yes"],
      ]}
    />
  )),
  lesson("d2-cu-vars", "Lab: CSS variables", () => (
    <Lab
      h={280}
      css={``}
      html={`<style>\n:root {\n  --bs-primary: #7a1f2b;\n  --bs-primary-rgb: 122, 31, 43;\n  --bs-border-radius: 1rem;\n}\n.btn-primary {\n  --bs-btn-bg: var(--bs-primary);\n  --bs-btn-border-color: var(--bs-primary);\n}\n</style>\n<button class="btn btn-primary">Enroll</button>\n<span class="badge text-bg-primary">New</span>\n<div class="alert alert-primary mt-3">Themed alert</div>`}
    />
  )),
  lesson("d2-cu-sass", "Sass: variables, maps and custom build", () => (
    <div className="bs-split c2">
      <Code
        size="xs"
        lang="scss"
        code={`// custom.scss\n$primary: #7a1f2b;\n$font-family-base: "Cairo", sans-serif;\n$enable-rounded: true;\n\n$theme-colors: (\n  "primary": $primary,\n  "brand": #e0a030\n);\n\n@import "bootstrap/scss/bootstrap";`}
      />
      <Code
        size="xs"
        lang="scss"
        code={`// Utility API: add your own\n$utilities: map-merge(\n  $utilities,\n  (\n    "opacity": (\n      property: opacity,\n      values: (25: .25, 75: .75)\n    )\n  )\n);\n// Import only what you use:\n@import "bootstrap/scss/functions";\n@import "bootstrap/scss/variables";`}
      />
    </div>
  )),
  lesson("d2-cu-mode", "Color modes and dark mode", () => (
    <div className="bs-split c2">
      <Code
        size="sm"
        code={`<html data-bs-theme="dark">\n\n<!-- or per component -->\n<div class="card" data-bs-theme="light">…</div>\n\n// toggle with JS\ndocument.documentElement\n  .setAttribute('data-bs-theme', 'dark')`}
      />
      <BsFrame
        js
        h={240}
        className="is-card"
        script={`document.getElementById('t').onclick=function(){var h=document.documentElement;h.setAttribute('data-bs-theme',h.getAttribute('data-bs-theme')==='dark'?'light':'dark')}`}
        html={`<div class="card"><div class="card-body"><h5 class="card-title">Learnify</h5><p class="card-text">Colors follow <code>data-bs-theme</code>.</p><button id="t" class="btn btn-primary">Toggle theme</button></div></div>`}
      />
    </div>
  )),
  section(
    "d2-part-rtl",
    12,
    "RTL and internationalization",
    "Arabic layouts without rewriting your CSS.",
  ),
  lesson("d2-rtl-lab", "RTL: one attribute, mirrored layout", () => (
    <Lab
      rtl
      h={300}
      html={`<div class="d-flex align-items-center gap-3 p-3 border rounded">\n  <div class="ms-auto">ابدأ رحلتك مع Learnify</div>\n  <button class="btn btn-primary">سجل الآن</button>\n</div>\n<ul class="list-group mt-3">\n  <li class="list-group-item">HTML</li>\n  <li class="list-group-item">CSS</li>\n</ul>`}
    />
  )),
  lesson("d2-rtl-logical", "Logical properties and Arabic tips", () => (
    <Tbl
      head={["Instead of", "Use", "Why"]}
      mono={[0, 1]}
      rows={[
        ["ml-* / mr-*", "ms-* / me-*", "start/end flip with direction"],
        ["text-left", "text-start", "follows reading direction"],
        ["float-left", "float-start", "mirrors in RTL"],
        ["Latin-only font", "Cairo / Noto Naskh", "Arabic glyph support"],
      ]}
    />
  )),
];
