import { cover } from "@/components/slides/templates";
import type { Deck } from "@/presentation/types";
import { demo, flow, part, table } from "./kit";
import * as L from "./learnify";

const P = (n: string) => `Learnify · milestone ${n}`;
const box = (n: number) =>
  Array.from({ length: n }, (_, i) => `<div class="cell">${i + 1}</div>`).join("");

export const day2: Deck = {
  day: 2,
  slug: "day-2",
  title: "Bootstrap",
  slides: [
    cover(
      "d2-welcome",
      "From the CSS ecosystem to a finished Bootstrap 5.3 website, in one day.",
      "Bootstrap",
    ),

    part(1, "The CSS landscape", "Where Bootstrap fits."),
    flow(
      "The CSS ecosystem",
      "Several ways to style the web. They overlap, and many projects combine them.",
      [
        ["Traditional CSS", "Stylesheets you write yourself."],
        ["CSS frameworks", "Component-based (Bootstrap, Bulma) or utility-first (Tailwind)."],
        ["CSS-in-JS", "Styles authored in JavaScript."],
        ["CSS Modules / scoped", "Plain CSS with locally scoped class names."],
        ["Headless UI & styling libraries", "Behaviour and accessibility, with your own styling."],
      ],
    ),
    flow(
      "What is a CSS framework?",
      "A ready set of styling conventions, responsive system and components you reuse.",
      [
        [
          "From scratch",
          "Reset, spacing scale, grid, buttons, states, breakpoints: you design and maintain all of it.",
        ],
        ["With a framework", "Those decisions already exist. You assemble, then customise."],
        [
          "Why teams use one",
          "Speed, consistency across pages and people, tested responsive behaviour.",
        ],
      ],
      { arrows: true },
    ),
    table("Popular CSS frameworks", "Different answers to the same problem.", [
      ["Framework", "General approach"],
      ["Bootstrap", "Components, grid and utilities, plus optional JavaScript."],
      ["Tailwind CSS", "Utility-first classes generated from your markup."],
      ["Bulma", "Flexbox-based components, CSS only."],
      ["Foundation", "Flexible responsive toolkit with a grid and components."],
      ["Materialize", "Components following Material Design."],
    ]),
    demo("Bootstrap vs Tailwind", {
      code: `<!-- Bootstrap: a named component -->
<button class="btn btn-primary">Enroll</button>

<div class="card" style="width: 18rem">
  <div class="card-body">
    <h5 class="card-title">CSS Grid</h5>
    <p class="card-text">Six lessons.</p>
  </div>
</div>

<!-- Tailwind: composed from utilities -->
<button class="rounded-md bg-blue-600 px-3 py-2
  text-white hover:bg-blue-700">Enroll</button>

<div class="w-72 rounded-lg border p-4">
  <h5 class="text-xl font-medium">CSS Grid</h5>
  <p class="mt-2">Six lessons.</p>
</div>`,
      render: `<button class="btn btn-primary mb-3">Enroll</button><div class="card" style="width:18rem"><div class="card-body"><h5 class="card-title">CSS Grid</h5><p class="card-text">Six lessons.</p></div></div>`,
      notes: [
        ["Bootstrap", "fast standard UI, opinionated defaults"],
        ["Tailwind", "more design control, you compose everything"],
        ["Neither", "is always better: it depends on the project"],
      ],
    }),
    demo("What is CSS-in-JS?", {
      code: `// styled-components: styles belong to the component
const Button = styled.button\`
  background: \${(p) => (p.$primary ? "#0d6efd" : "#fff")};
  color: \${(p) => (p.$primary ? "#fff" : "#0d6efd")};
\`;
<Button $primary>Enroll</Button>

// Emotion offers a similar API (css prop, styled)

/* CSS Modules is NOT CSS-in-JS:
   Button.module.css is a real stylesheet
   whose class names are scoped. */`,
      render: `<p class="text-body-secondary">What the two buttons would look like:</p><button class="btn btn-primary me-2">$primary</button><button class="btn btn-outline-primary">default</button>`,
      notes: [
        ["Scoped", "styles travel with the component"],
        ["Dynamic", "props change styles"],
      ],
    }),
    table(
      "Choosing an approach",
      "Comparison matrix and decision guide.",
      [
        ["Approach", "Main idea", "Ready components", "Customization", "Choose it when you need"],
        [
          "Traditional CSS",
          "Write CSS manually",
          "No",
          "High",
          "maximum control without a framework",
        ],
        [
          "Bootstrap",
          "Prebuilt components and utilities",
          "Yes",
          "Moderate to high",
          "ready-made components",
        ],
        [
          "Tailwind",
          "Utility-first classes",
          "Limited by default",
          "Very high",
          "utility-driven custom designs",
        ],
        [
          "CSS-in-JS",
          "Styles written through JS",
          "Depends on library",
          "High",
          "JavaScript-driven component styling",
        ],
      ],
      "Now that we understand the CSS ecosystem, let’s explore Bootstrap and see how it simplifies building responsive interfaces.",
    ),

    part(2, "Meet Bootstrap", "Version 5.3 and project setup."),
    table(
      "What and why Bootstrap",
      "A front-end toolkit: responsive grid, utilities, components and optional JavaScript plugins.",
      [
        ["", "Writing CSS from scratch", "Bootstrap 5.3"],
        ["Speed", "Every pattern built by hand", "Standard UI in minutes"],
        ["Consistency", "Depends on discipline", "Shared scale and classes"],
        ["Responsive", "Your media queries", "Mobile-first grid and utilities"],
        ["Limitations", "Time and maintenance", "Sites can look alike; unused CSS unless trimmed"],
      ],
    ),
    flow(
      "Bootstrap architecture",
      "Layers you can adopt separately.",
      [
        ["Sass source", "Variables, maps, mixins."],
        ["CSS", "Reboot, grid, utilities, components."],
        ["JavaScript", "Plugins for interactive components. No jQuery."],
        ["Popper", "Positions dropdowns, tooltips and popovers."],
      ],
      { foot: "New in 5.3: color modes (light and dark) built on CSS variables." },
    ),
    demo("CDN or local install", {
      code: `<!-- A. CDN: add to the page, nothing to install -->
<meta name="viewport"
  content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>

<!-- B. Local: download the dist files, or npm i bootstrap@5.3 -->
<link rel="stylesheet" href="css/bootstrap.min.css">
<script src="js/bootstrap.bundle.min.js"></script>`,
      render: `<table class="table"><tr><th></th><th>CDN</th><th>Local</th></tr><tr><th>Setup</th><td>Two tags</td><td>Files or package</td></tr><tr><th>Offline</th><td>No</td><td>Yes</td></tr><tr><th>Customise with Sass</th><td>No</td><td>Yes (npm / source)</td></tr></table>`,
      notes: [
        ["bundle", "includes Popper"],
        ["bootstrap.min.js", "needs Popper loaded separately"],
        ["viewport meta", "required for responsive behaviour"],
      ],
    }),
    table(
      "Reading the docs and class types",
      "getbootstrap.com/docs/5.3: every page gives a live example, the markup, and its Sass and CSS variables.",
      [
        ["Class type", "Example", "What it does"],
        ["Component", "btn, card, navbar", "A whole pattern with states"],
        ["Modifier", "btn-primary, card-footer", "A variant or part of a component"],
        ["Utility", "mt-3, d-flex, text-center", "One job, one property group"],
        ["Layout", "container, row, col-md-6", "Page structure"],
      ],
    ),

    part(3, "Layout and grid", "Containers, rows, columns, breakpoints."),
    demo("Containers", {
      widths: true,
      options: {
        container: "container",
        "container-md": "container-md",
        "container-fluid": "container-fluid",
      },
      code: `<div class="{x}">
  <div class="cell">{x}</div>
</div>`,
      notes: [
        ["container", "fixed max-width per breakpoint"],
        ["container-md", "full width until md"],
        ["container-fluid", "always 100%"],
      ],
    }),
    table(
      "Breakpoints and class names",
      "Mobile first: a class without a prefix applies everywhere; a prefix applies from that width up.",
      [
        ["Breakpoint", "Infix", "Min width", "Container max-width"],
        ["Extra small", "none", "0", "100%"],
        ["Small", "sm", "576px", "540px"],
        ["Medium", "md", "768px", "720px"],
        ["Large", "lg", "992px", "960px"],
        ["Extra large", "xl", "1200px", "1140px"],
        ["Extra extra large", "xxl", "1400px", "1320px"],
      ],
      "col-md-6 = col (a column) · md (from 768px) · 6 (of 12, so half).",
    ),
    demo("Container, row, column", {
      options: { "Show the column": "border", "Show the gutter": "bg-warning-subtle" },
      code: `<div class="container">        <!-- width and centering -->
  <div class="row">            <!-- flex wrapper -->
    <div class="col">          <!-- space + padding -->
      <div class="{x} p-3">A</div>
    </div>
    <div class="col">
      <div class="{x} p-3">B</div>
    </div>
  </div>
</div>`,
      notes: [["Rule", "content goes in columns; only columns are direct children of a row"]],
    }),
    demo("The 12 column grid", {
      options: { "6 + 6": "6", "4 + 8": "4", "3 + 9": "3", "8 + 4": "8" },
      code: `<div class="row">
  <div class="col-{x}"><div class="cell">col-{x}</div></div>
  <div class="col"><div class="cell">the rest</div></div>
</div>`,
      style: `.col,[class^="col-"]{transition:all .4s}`,
      render: `<div class="row g-1 mb-3">${Array.from({ length: 12 }, (_, i) => `<div class="col-1"><div class="cell p-1">${i + 1}</div></div>`).join("")}</div><div class="row"><div class="col-{x}"><div class="cell">col-{x}</div></div><div class="col"><div class="cell">the rest</div></div></div>`,
    }),
    demo("Column sizing", {
      options: {
        "Equal width": `<div class="col">col</div>\n  <div class="col">col</div>\n  <div class="col">col</div>`,
        "One set": `<div class="col">col</div>\n  <div class="col-6">col-6</div>\n  <div class="col">col</div>`,
        "Fit content": `<div class="col">col</div>\n  <div class="col-auto">col-auto: as wide as me</div>\n  <div class="col">col</div>`,
      },
      code: `<div class="row">
  {x}
</div>`,
      style: `.row>div{border:1px solid #b4303a;background:#f6dedc;padding:12px}`,
      notes: [
        ["col", "shares leftover space"],
        ["col-6", "fixed share"],
        ["col-auto", "variable width"],
      ],
    }),
    demo("Responsive columns", {
      widths: true,
      code: `<div class="row">
  <div class="col-12 col-md-6 col-xl-3">
    <div class="cell">1</div></div>
  <!-- three more identical columns -->
</div>`,
      render: `<div class="container-fluid demo"><div class="row g-3">${'<div class="col-12 col-md-6 col-xl-3"><div class="cell">col-12 col-md-6 col-xl-3</div></div>'.repeat(4)}</div></div>`,
      notes: [
        ["Phone", "1 per line"],
        ["from md", "2 per line"],
        ["from xl", "4 per line"],
      ],
    }),
    demo("Gutters and row columns", {
      options: { "g-0": "g-0", "g-2": "g-2", "g-5": "g-5", "gx-5": "gx-5 gy-1" },
      code: `<div class="row row-cols-2 row-cols-md-3 {x}">
  <div class="col"><div class="cell">1</div></div>
  <!-- ... six columns -->
</div>`,
      render: `<div class="container-fluid demo"><div class="row row-cols-3 {x}">${'<div class="col"><div class="cell">col</div></div>'.repeat(6)}</div></div>`,
      notes: [
        ["g-*", "gutters, 0 to 5"],
        ["gx / gy", "one axis"],
        ["row-cols-*", "the row decides how many per line"],
      ],
    }),
    demo("Nesting and ordering", {
      widths: true,
      code: `<div class="row">
  <div class="col-md-4 order-md-2 cell">Sidebar</div>
  <div class="col-md-8 order-md-1">
    <div class="row">   <!-- nested: a new 12 -->
      <div class="col-6 cell">A</div>
      <div class="col-6 cell">B</div>
    </div>
  </div>
</div>`,
      render: `<div class="container-fluid"><div class="row g-2"><div class="col-md-4 order-md-2"><div class="cell">Sidebar</div></div><div class="col-md-8 order-md-1"><div class="row g-2"><div class="col-6"><div class="cell">A</div></div><div class="col-6"><div class="cell">B</div></div></div></div></div></div>`,
      notes: [
        ["order-*", "visual order only; keep the HTML order meaningful"],
        ["offset-md-2", "pushes a column right"],
      ],
    }),
    demo(
      "Viewport simulator",
      {
        widths: true,
        code: L.hero,
        style: L.brand,
        notes: [["col-md-7 / 5", "stacked on phones, side by side from 768px"]],
      },
      "Mobile first",
    ),
    demo(
      "Learnify 1: structure",
      {
        widths: true,
        code: `${L.nav}\n${L.hero}`,
        style: L.brand,
        notes: [["Your task", "create index.html, link Bootstrap, build navbar and hero"]],
      },
      P("1"),
    ),

    part(4, "Utilities and content", "Small classes, one job each."),
    demo("Colors and typography", {
      options: {
        Primary: "text-primary fs-2 fw-bold",
        Contextual: "text-bg-success p-3 text-center",
        Decorated: "text-danger text-decoration-underline text-uppercase",
        Quiet: "text-body-secondary fw-light lh-lg",
      },
      code: `<p class="{x}">
  Bootstrap utilities change one thing at a time.
</p>`,
      notes: [
        ["text-* / bg-*", "theme colors; text-bg-* sets both"],
        ["fs-1…6", "font size"],
        ["fw-* lh-*", "weight, line height"],
        ["text-wrap / text-truncate", "wrapping"],
      ],
    }),
    demo("Spacing", {
      options: {
        "p-1": "p-1",
        "p-5": "p-5",
        "mt-4": "mt-4 p-2",
        "px-5": "px-5 py-1",
        "mx-auto": "mx-auto w-50 p-2",
        "p-2 p-md-5": "p-2 p-md-5",
      },
      code: `<div class="bg-warning-subtle">
  <div class="{x} bg-primary text-white">Box</div>
</div>`,
      notes: [
        ["m / p", "margin / padding"],
        ["t b s e x y", "sides; s/e = start/end"],
        ["0–5", "0, .25, .5, 1, 1.5, 3rem"],
        ["auto", "centres with a width"],
      ],
    }),
    demo("Sizing, borders, shadows", {
      options: {
        "w-25": "w-25 border",
        "w-100": "w-100 border border-3 border-primary",
        Rounded: "w-50 rounded-4 border shadow-sm",
        Pill: "w-50 rounded-pill border border-danger shadow",
        Viewport: "vh-100 bg-light border",
      },
      code: `<div class="{x} p-3">Box</div>`,
      notes: [
        ["w/h-25…100, auto", "percentage of parent"],
        ["mw-100", "max-width"],
        ["vw-100 / vh-100", "viewport"],
        ["border, rounded, shadow", "effects"],
      ],
    }),
    demo("Display", {
      widths: true,
      code: `<span class="d-block bg-info-subtle mb-2">d-block</span>
<div class="d-none d-md-block alert alert-success">
  Visible from md up
</div>
<div class="d-md-none alert alert-warning">
  Visible below md only
</div>`,
      notes: [
        ["d-none", "hide"],
        ["d-{bp}-{value}", "inline, block, flex, grid…"],
      ],
    }),
    demo("Flex utilities", {
      options: {
        Start: "justify-content-start",
        Between: "justify-content-between align-items-center",
        End: "justify-content-end align-items-end",
        Column: "flex-column align-items-center",
        Wrap: "flex-wrap",
      },
      code: `<div class="d-flex gap-2 border {x}" style="height:220px">
  <div class="cell">A</div>
  <div class="cell">B</div>
  <div class="cell align-self-center">C</div>
  <div class="cell flex-grow-1">D grows</div>
</div>`,
      notes: [
        ["flex-shrink-0", "do not shrink"],
        ["order-*", "reorder"],
        ["gap-*", "space between"],
      ],
    }),
    demo("Position", {
      options: {
        "Top start": "top-0 start-0",
        Center: "top-50 start-50 translate-middle",
        "Bottom end": "bottom-0 end-0",
        Badge: "top-0 start-100 translate-middle",
      },
      code: `<div class="position-relative m-4 bg-light border"
     style="height:200px">
  <span class="position-absolute {x} badge text-bg-danger">
    here
  </span>
</div>`,
      notes: [
        ["position-*", "static, relative, absolute, fixed, sticky"],
        ["sticky-top / fixed-bottom", "shortcuts"],
      ],
    }),
    table("Other utilities", "Small helpers worth knowing.", [
      ["Group", "Classes"],
      ["Overflow", "overflow-auto, overflow-hidden, overflow-x-scroll"],
      ["Visibility and opacity", "visible, invisible, opacity-0 … opacity-100"],
      ["Alignment and media", "align-middle, object-fit-cover, object-fit-contain"],
      ["Interaction", "user-select-none, pe-none, pe-auto, visually-hidden"],
    ]),
    demo("Images and figures", {
      options: {
        Fluid: "img-fluid",
        Thumbnail: "img-thumbnail",
        Rounded: "img-fluid rounded-4",
        Circle: "rounded-circle object-fit-cover",
      },
      code: `<figure class="figure">
  <img src="photo.jpg" class="figure-img {x}"
       alt="A gradient cover" width="320" height="200">
  <figcaption class="figure-caption">Course cover</figcaption>
</figure>`,
      render: `<figure class="figure"><img class="figure-img {x}" width="320" height="200" alt="A gradient cover" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='200'%3E%3Cdefs%3E%3ClinearGradient id='g'%3E%3Cstop stop-color='%235b4bdb'/%3E%3Cstop offset='1' stop-color='%2320c997'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='320' height='200' fill='url(%23g)'/%3E%3C/svg%3E"><figcaption class="figure-caption">Course cover</figcaption></figure>`,
      notes: [["img-fluid", "max-width:100%, height:auto"]],
    }),
    demo("Tables", {
      widths: true,
      options: {
        Striped: "table-striped",
        Hover: "table-hover",
        Bordered: "table-bordered table-sm",
        Dark: "table-dark",
      },
      code: `<div class="table-responsive">
  <table class="table {x} text-nowrap">
    <tr class="table-primary"><th>Course</th><th>Level</th>
      <th>Lessons</th><th>Mentor</th></tr>
    <tr><td>Bootstrap 5</td><td>Intermediate</td>
      <td>24</td><td>Mona Adel</td></tr>
  </table>
</div>`,
      notes: [["table-responsive", "scrolls sideways instead of breaking the page"]],
    }),
    demo("Lists, text and code", {
      code: `<p class="lead">A lead paragraph.</p>
<h1 class="display-6">Display heading</h1>
<ul class="list-unstyled"><li>No bullets</li></ul>
<ul class="list-inline">
  <li class="list-inline-item">HTML</li>
  <li class="list-inline-item">CSS</li>
</ul>
<blockquote class="blockquote">Practice daily.</blockquote>
<p><mark>mark</mark> <small>small</small>
  <code>.row</code> <kbd>Ctrl</kbd> + <kbd>S</kbd></p>`,
    }),

    part(5, "Components", "Base class, then variants."),
    demo("Buttons", {
      options: {
        Solid: "btn-primary",
        Outline: "btn-outline-primary",
        Danger: "btn-danger",
        Large: "btn-success btn-lg",
        Small: "btn-dark btn-sm",
        Active: "btn-outline-dark active",
        Disabled: "btn-primary disabled",
      },
      code: `<button type="button" class="btn {x}">Enroll</button>`,
      notes: [
        ["btn", "base: padding, border, focus"],
        ["btn-{color}", "variant"],
        ["disabled", "use the attribute on real buttons"],
      ],
    }),
    demo("Button groups and states", {
      code: `<div class="btn-group" role="group" aria-label="Level">
  <input type="radio" class="btn-check" name="l" id="a" checked>
  <label class="btn btn-outline-primary" for="a">Beginner</label>
  <input type="radio" class="btn-check" name="l" id="b">
  <label class="btn btn-outline-primary" for="b">Advanced</label>
</div>
<hr>
<button class="btn btn-secondary" data-bs-toggle="button"
  aria-pressed="false">Toggle me</button>`,
    }),
    demo("Badges, alerts, progress, spinners", {
      code: `<h5>Course <span class="badge rounded-pill text-bg-danger">New</span></h5>
<div class="alert alert-warning alert-dismissible fade show" role="alert">
  Seats are limited.
  <button class="btn-close" data-bs-dismiss="alert"
    aria-label="Close"></button>
</div>
<div class="progress mb-3" role="progressbar" aria-label="Done"
  aria-valuenow="60" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar progress-bar-striped
    progress-bar-animated" style="width:60%">60%</div>
</div>
<div class="spinner-border text-primary" role="status">
  <span class="visually-hidden">Loading</span></div>
<div class="spinner-grow text-success" role="status"></div>`,
      notes: [["dismiss", "closing needs the JS bundle"]],
    }),
    demo("Cards", {
      options: { Plain: "", Shadow: "shadow", Outline: "border-primary", Centred: "text-center" },
      code: `<div class="card {x}" style="max-width:20rem">
  <div class="card-header">Track</div>
  <div class="card-body">
    <h5 class="card-title">Frontend</h5>
    <p class="card-text">HTML, CSS, JavaScript.</p>
    <a href="#" class="btn btn-primary">Start</a>
  </div>
  <div class="card-footer text-body-secondary">12 weeks</div>
</div>`,
      notes: [
        ["header / body / footer", "card anatomy"],
        ["card-img-top", "cover image"],
      ],
    }),
    demo("List group, breadcrumb, pagination", {
      code: `<nav aria-label="breadcrumb"><ol class="breadcrumb">
  <li class="breadcrumb-item"><a href="#">Home</a></li>
  <li class="breadcrumb-item active" aria-current="page">Courses</li>
</ol></nav>
<ul class="list-group mb-3">
  <li class="list-group-item active">Lesson 1</li>
  <li class="list-group-item d-flex justify-content-between">
    Lesson 2 <span class="badge text-bg-secondary">12 min</span></li>
</ul>
<nav aria-label="Pages"><ul class="pagination">
  <li class="page-item disabled"><a class="page-link" href="#">Prev</a></li>
  <li class="page-item active"><a class="page-link" href="#">1</a></li>
  <li class="page-item"><a class="page-link" href="#">2</a></li>
</ul></nav>`,
    }),
    demo(
      "Learnify 2: content",
      {
        widths: true,
        code: L.courses,
        style: L.brand,
        notes: [
          ["Your task", "add stats and three course cards under the hero"],
          ["row-cols-md-3", "1 card per line on phones"],
          ["h-100", "equal card heights"],
        ],
      },
      P("2"),
    ),

    part(6, "Navigation and JavaScript", "Behaviour from data attributes or the API."),
    demo("Nav, tabs and pills", {
      options: {
        Tabs: "nav-tabs",
        Pills: "nav-pills",
        Underline: "nav-underline",
        Filled: "nav-pills nav-fill",
      },
      code: `<ul class="nav {x}" role="tablist">
  <li class="nav-item"><button class="nav-link active"
    data-bs-toggle="tab" data-bs-target="#a">About</button></li>
  <li class="nav-item"><button class="nav-link"
    data-bs-toggle="tab" data-bs-target="#b">Syllabus</button></li>
</ul>
<div class="tab-content p-3">
  <div class="tab-pane fade show active" id="a">About this course</div>
  <div class="tab-pane fade" id="b">Eight lessons</div>
</div>`,
      notes: [
        ["Nav", "a list of links or tabs"],
        ["Navbar", "a full site header: brand, collapse, forms"],
      ],
    }),
    demo("Navbar and dropdown", {
      widths: true,
      code: L.nav,
      notes: [
        ["navbar-expand-md", "collapsed below 768px"],
        ["toggler + collapse", "need JS"],
        ["fixed-top / sticky-top", "positioning"],
        ["dropdown", "needs Popper (in bundle)"],
      ],
    }),
    demo("Collapse and accordion", {
      code: `<button class="btn btn-primary mb-2" data-bs-toggle="collapse"
  data-bs-target="#more">Collapse: one panel</button>
<div class="collapse" id="more"><div class="card card-body">
  Hidden until toggled.</div></div>

<!-- Accordion: a group where one stays open -->
<div class="accordion mt-3" id="acc">
  <div class="accordion-item">
    <h2 class="accordion-header"><button class="accordion-button"
      data-bs-toggle="collapse" data-bs-target="#one">Week 1</button></h2>
    <div id="one" class="accordion-collapse collapse show"
      data-bs-parent="#acc"><div class="accordion-body">HTML</div></div>
  </div>
  <div class="accordion-item">
    <h2 class="accordion-header"><button class="accordion-button collapsed"
      data-bs-toggle="collapse" data-bs-target="#two">Week 2</button></h2>
    <div id="two" class="accordion-collapse collapse"
      data-bs-parent="#acc"><div class="accordion-body">CSS</div></div>
  </div>
</div>`,
      notes: [["data-bs-parent", "makes it an accordion"]],
    }),
    demo("Modal and offcanvas", {
      code: `<button class="btn btn-primary" data-bs-toggle="modal"
  data-bs-target="#m">Open modal</button>
<button class="btn btn-outline-primary" data-bs-toggle="offcanvas"
  data-bs-target="#o">Open offcanvas</button>

<div class="modal fade" id="m" tabindex="-1" aria-hidden="true">
  <div class="modal-dialog"><div class="modal-content">
    <div class="modal-body">A focused task or confirmation.</div>
    <div class="modal-footer"><button class="btn btn-secondary"
      data-bs-dismiss="modal">Close</button></div>
  </div></div>
</div>

<div class="offcanvas offcanvas-start" tabindex="-1" id="o">
  <div class="offcanvas-header"><h5>Filters</h5>
    <button class="btn-close" data-bs-dismiss="offcanvas"
      aria-label="Close"></button></div>
  <div class="offcanvas-body">A side panel for menus.</div>
</div>`,
    }),
    demo("Carousel", {
      code: `<div id="c" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner">
    <div class="carousel-item active">
      <div class="p-5 text-center text-bg-primary">Slide 1</div></div>
    <div class="carousel-item">
      <div class="p-5 text-center text-bg-success">Slide 2</div></div>
  </div>
  <button class="carousel-control-prev" type="button"
    data-bs-target="#c" data-bs-slide="prev">
    <span class="carousel-control-prev-icon"></span>
    <span class="visually-hidden">Previous</span></button>
  <button class="carousel-control-next" type="button"
    data-bs-target="#c" data-bs-slide="next">
    <span class="carousel-control-next-icon"></span>
    <span class="visually-hidden">Next</span></button>
</div>`,
      notes: [["Use with care", "users often miss later slides"]],
    }),
    demo("Tooltips and popovers", {
      code: `<button class="btn btn-secondary m-5" data-bs-toggle="tooltip"
  title="A short hint">Hover: tooltip</button>
<button class="btn btn-danger" data-bs-toggle="popover"
  data-bs-title="Details" data-bs-content="Title and longer text.">
  Click: popover</button>`,
      script: `// Opt-in: you must initialise these two
document.querySelectorAll('[data-bs-toggle="tooltip"]')
  .forEach(el => new bootstrap.Tooltip(el));
document.querySelectorAll('[data-bs-toggle="popover"]')
  .forEach(el => new bootstrap.Popover(el));`,
    }),
    demo("Toasts", {
      code: `<button class="btn btn-primary" id="go">Show toast</button>
<div class="toast-container position-fixed bottom-0 end-0 p-3">
  <div id="t" class="toast" role="status">
    <div class="toast-header"><strong class="me-auto">Learnify</strong>
      <button class="btn-close" data-bs-dismiss="toast"
        aria-label="Close"></button></div>
    <div class="toast-body">Course saved.</div>
  </div>
</div>`,
      script: `const t = bootstrap.Toast.getOrCreateInstance('#t', { delay: 3000 });
document.getElementById('go').onclick = () => t.show();`,
    }),
    demo("Scrollspy", {
      code: `<nav id="spy" class="nav nav-pills mb-2">
  <a class="nav-link" href="#s1">Intro</a>
  <a class="nav-link" href="#s2">Grid</a>
  <a class="nav-link" href="#s3">Forms</a>
</nav>
<div data-bs-spy="scroll" data-bs-target="#spy"
  data-bs-smooth-scroll="true" tabindex="0"
  class="position-relative overflow-auto border p-3"
  style="height:200px">
  <h4 id="s1">Intro</h4><p style="height:200px">Scroll me.</p>
  <h4 id="s2">Grid</h4><p style="height:200px">Keep going.</p>
  <h4 id="s3">Forms</h4><p style="height:200px">Done.</p>
</div>`,
    }),
    demo("The JavaScript API", {
      code: `<button class="btn btn-primary" id="open">Open from code</button>
<div class="modal fade" id="m" tabindex="-1">
  <div class="modal-dialog"><div class="modal-content">
    <div class="modal-body">Hello</div>
    <div class="modal-footer"><button class="btn btn-secondary"
      data-bs-dismiss="modal">Close</button></div>
  </div></div>
</div>
<pre id="log" class="mt-3 bg-light p-2"></pre>`,
      script: `const el = document.getElementById('m');
const modal = new bootstrap.Modal(el, { backdrop: 'static' }); // options
document.getElementById('open').onclick = () => modal.show();  // method
// lifecycle events: show → shown → hide → hidden
['show', 'shown', 'hide', 'hidden'].forEach(n =>
  el.addEventListener(n + '.bs.modal', () => log.textContent += n + ' '));
// also: modal.hide(), modal.dispose(), Modal.getInstance(el)`,
      notes: [
        ["data-bs-*", "no code needed"],
        ["API", "when your logic decides"],
      ],
    }),
    demo(
      "Learnify 3: interaction",
      {
        widths: true,
        code: L.interactive,
        script: L.interactiveJs,
        style: L.brand,
        render: `${L.nav}${L.courses}${L.interactive}`,
        notes: [["Your task", "dropdown navbar, FAQ, course modal and a saved toast"]],
      },
      P("3"),
    ),

    part(7, "Forms and validation", "Consistent controls, clear feedback."),
    demo("Form controls", {
      code: `<label class="form-label" for="n">Name</label>
<input class="form-control mb-2" id="n" placeholder="Mona">
<label class="form-label" for="m">Message</label>
<textarea class="form-control mb-2" id="m"></textarea>
<label class="form-label" for="s">Track</label>
<select class="form-select" id="s">
  <option>Frontend</option><option>Design</option></select>`,
      notes: [
        ["form-control", "text inputs and textarea"],
        ["form-select", "select"],
      ],
    }),
    demo("Checks, switches and range", {
      code: `<div class="form-check"><input class="form-check-input"
  type="checkbox" id="c"><label class="form-check-label" for="c">
  Checkbox</label></div>
<div class="form-check"><input class="form-check-input" type="radio"
  name="r" id="r" checked><label class="form-check-label" for="r">
  Radio</label></div>
<div class="form-check form-switch"><input class="form-check-input"
  type="checkbox" role="switch" id="w"><label
  class="form-check-label" for="w">Email updates</label></div>
<label class="form-label mt-3" for="g">Hours per week</label>
<input type="range" class="form-range" id="g" min="1" max="20">`,
    }),
    demo("Input groups, floating labels, states", {
      options: { Small: "sm", Default: "md", Large: "lg" },
      code: `<div class="input-group input-group-{x} mb-3">
  <span class="input-group-text">@</span>
  <input class="form-control" placeholder="username">
</div>
<div class="form-floating mb-3">
  <input class="form-control" id="e" type="email" placeholder="x">
  <label for="e">Email address</label>
</div>
<input class="form-control form-control-{x} mb-2" value="disabled" disabled>
<input class="form-control form-control-{x}" value="readonly" readonly>`,
      notes: [
        ["disabled", "not focusable, not submitted"],
        ["readonly", "focusable and submitted"],
      ],
    }),
    demo("Form layouts", {
      widths: true,
      code: `<form class="row g-3">
  <div class="col-md-6"><label class="form-label">First name</label>
    <input class="form-control"></div>
  <div class="col-md-6"><label class="form-label">Last name</label>
    <input class="form-control"></div>
  <div class="col-12"><label class="form-label">Address</label>
    <input class="form-control"></div>
  <div class="col-12"><button class="btn btn-primary">Save</button></div>
</form>`,
      notes: [
        ["Grid", "lays out forms"],
        ["row-cols-lg-auto", "inline form"],
      ],
    }),
    demo("Validation", {
      code: L.form,
      script: L.formJs,
      notes: [
        ["novalidate", "hide browser bubbles"],
        ["was-validated", "shows states"],
        ["invalid-feedback", "message"],
        ["Server", "must validate too"],
      ],
    }),

    part(8, "Make it yours", "Theming, Sass, RTL and good practice."),
    demo("CSS variables and overrides", {
      options: { Default: "13, 110, 253", ITI: "164, 22, 31", Teal: "15, 118, 110" },
      code: `<button class="btn btn-primary">Themed</button>
<a href="#" class="ms-3">A link</a>`,
      style: `/* load after bootstrap.css */
:root { --bs-link-color-rgb: {x}; }
.btn-primary {
  --bs-btn-bg: rgb({x});
  --bs-btn-border-color: rgb({x});
  --bs-btn-hover-bg: rgb({x});
}`,
      notes: [
        ["Quick", "change a few variables, no build"],
        ["Limit", "components compile their own --bs-btn-* values"],
      ],
    }),
    demo("Sass customization", {
      code: `// custom.scss
@import "bootstrap/scss/functions";

// override variables first
$primary: #a4161f;
$border-radius: .75rem;

@import "bootstrap/scss/variables";
@import "bootstrap/scss/variables-dark";

// add one map entry, keeping the defaults
$theme-colors: map-merge($theme-colors, ("brand": #5b4bdb));

@import "bootstrap/scss/maps";
@import "bootstrap/scss/mixins";
@import "bootstrap/scss/utilities";
@import "bootstrap/scss/root";
@import "bootstrap/scss/reboot";
@import "bootstrap/scss/buttons";   // only what you use
@import "bootstrap/scss/utilities/api";

// npm i bootstrap@5.3 sass@1.77   (Sass 2.x fails on 5.3.3)
// npx sass custom.scss custom.css --load-path=node_modules`,
      render: `<div class="d-grid gap-3 text-center"><div class="cell">Sass variables and maps</div><div>↓ compile</div><div class="cell">bootstrap CSS with your colors</div><div>↓ link</div><div><button class="btn" style="background:#a4161f;color:#fff;border-radius:.75rem">.btn-primary</button> <button class="btn" style="background:#5b4bdb;color:#fff;border-radius:.75rem">.btn-brand</button></div></div>`,
      notes: [
        ["CSS override", "changes values at run time"],
        ["Sass", "regenerates every variant"],
      ],
    }),
    demo("Utility API and color modes", {
      options: { Light: "light", Dark: "dark" },
      code: `<div data-bs-theme="{x}" class="card card-body bg-body text-body">
  <h5>Color mode: {x}</h5>
  <button class="btn btn-primary">Action</button>
</div>

<!-- Utility API (in Sass), creates .cursor-pointer:
$utilities: map-merge($utilities, ("cursor":
  (property: cursor, values: pointer grab)));
@import "bootstrap/scss/utilities/api"; -->`,
      notes: [
        ["data-bs-theme", "on <html> or any element"],
        ["Utility API", "define utilities after importing utilities, before the api file"],
      ],
    }),
    demo("RTL and Arabic", {
      rtl: true,
      code: `<html dir="rtl" lang="ar">
<link rel="stylesheet" href="bootstrap.rtl.min.css">

<div class="card card-body">
  <h5>دورة بوتستراب <span class="badge text-bg-danger ms-2">جديد</span></h5>
  <p class="text-start mb-2">ابدأ من هنا.</p>
  <button class="btn btn-primary me-auto">سجّل الآن</button>
</div>`,
      render: `<div class="card card-body"><h5>دورة بوتستراب <span class="badge text-bg-danger ms-2">جديد</span></h5><p class="text-start mb-2">ابدأ من هنا.</p><button class="btn btn-primary me-auto">سجّل الآن</button></div>`,
      notes: [
        ["start / end", "replace left / right"],
        ["ms me ps pe", "flip automatically"],
        ["Check", "Arabic font, line height, directional icons"],
      ],
    }),
    demo("Icons and accessibility", {
      code: `<!-- Bootstrap Icons is a separate package -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
<button class="btn btn-danger" aria-label="Delete course">
  <i class="bi bi-trash" aria-hidden="true"></i>
</button>
<a class="visually-hidden-focusable" href="#main">Skip to content</a>
<main id="main">…</main>`,
      render: `<button class="btn btn-danger" aria-label="Delete course">🗑</button><p class="mt-3">Icon-only buttons need an accessible name.</p>`,
      notes: [
        ["Semantic HTML", "button, nav, main, label"],
        ["ARIA", "keep the attributes in the docs examples"],
        ["Contrast", "check custom colors"],
      ],
    }),
    table("Mistakes, performance, when not to", "Ship less, and know the limits.", [
      ["Common mistakes", "Performance", "Think twice about Bootstrap when"],
      [
        "Bootstrap 4 names: data-toggle, ml-3, float-left",
        "Import only the Sass parts you use",
        "The design is highly bespoke",
      ],
      ["col outside a row", "Import only the JS plugins you use", "You need almost no components"],
      [
        "Missing viewport meta or JS bundle",
        "Purge unused CSS with care",
        "Another design system is already in place",
      ],
      ["Overriding everything with !important", "Minify and compress", "Every kilobyte matters"],
    ]),
    demo(
      "Learnify 4: final",
      {
        widths: true,
        options: { "English (LTR)": "ltr", "Direction demo (RTL)": "rtl" },
        code: `<html dir="{x}" data-bs-theme="light">
<!-- navbar · hero · courses · FAQ · modal · toast -->
${L.form}`,
        render: `<div dir="{x}">${L.nav}${L.hero}${L.courses}${L.interactive}${L.form}</div>`,
        script: `${L.interactiveJs}\n${L.formJs}`,
        style: L.brand,
        notes: [
          ["Your task", "add registration, validation, theme; test at three widths"],
          ["Full RTL", "use bootstrap.rtl.min.css and dir on <html>"],
        ],
      },
      P("4"),
    ),
    table("Day recap and challenge", "Now build your own page without copying Learnify.", [
      ["You can now", "Challenge requirement"],
      ["Lay out with the grid", "1 column on phones, 3 from lg"],
      ["Style with utilities", "No custom spacing CSS"],
      ["Use components and JS", "Navbar, cards, modal, toast"],
      ["Collect input", "A validated form"],
      ["Customise responsibly", "Your brand color and an accessible contrast"],
    ]),
  ],
};
