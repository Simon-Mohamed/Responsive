import { lesson, section } from "@/components/slides/templates";
import { ClassPlay } from "@/components/bootstrap/ClassPlay";
import { Lab } from "@/components/bootstrap/Lab";
import { Tbl } from "@/components/bootstrap/Tbl";
import type { SlideDefinition } from "@/presentation/types";

export const components: SlideDefinition[] = [
  section(
    "d2-part-comp",
    6,
    "Basic components",
    "Buttons, alerts, cards and friends: built from a base class plus modifiers.",
  ),
  lesson("d2-cm-anatomy", "How a component is built", () => (
    <Tbl
      head={["Component", "Base class", "Modifier (variant)", "Size / part"]}
      mono={[1, 2, 3]}
      rows={[
        ["Button", "btn", "btn-primary · btn-outline-danger", "btn-sm · btn-lg"],
        ["Alert", "alert", "alert-success · alert-warning", "alert-heading · alert-link"],
        ["Badge", "badge", "text-bg-primary", "rounded-pill"],
        ["Card", "card", "text-bg-dark · border-primary", "card-body · card-title · card-footer"],
        ["List group", "list-group", "list-group-flush", "list-group-item-action"],
      ]}
    />
  )),
  lesson("d2-cm-buttons", "Buttons", () => (
    <ClassPlay
      h={130}
      base="btn"
      html={`<div class="p-2"><button type="button" class="{cls}">Enroll now</button></div>`}
      show={`<button type="button" class="{cls}">\n  Enroll now\n</button>`}
      init={["btn-primary"]}
      groups={[
        {
          name: "variant",
          opts: ["btn-primary", "btn-success", "btn-danger", "btn-outline-primary", "btn-link"],
        },
        { name: "size", opts: ["btn-sm", "btn-lg"], none: true },
        { name: "state", opts: ["active", "disabled"], multi: true },
      ]}
    />
  )),
  lesson("d2-cm-groups", "Button groups and badges", () => (
    <Lab
      h={250}
      html={`<div class="btn-group mb-3" role="group" aria-label="Level">\n  <button class="btn btn-outline-primary active">All</button>\n  <button class="btn btn-outline-primary">Beginner</button>\n  <button class="btn btn-outline-primary">Advanced</button>\n</div>\n<p>\n  <button class="btn btn-primary position-relative">Inbox\n    <span class="badge text-bg-danger ms-1">4</span></button>\n  <span class="badge rounded-pill text-bg-success">New</span>\n</p>`}
    />
  )),
  lesson("d2-cm-alerts", "Alerts", () => (
    <ClassPlay
      h={190}
      base="alert"
      html={`<div class="{cls}" role="alert"><h4 class="alert-heading h6">Heads up!</h4>Your course starts <a href="#" class="alert-link">tomorrow</a>.</div>`}
      show={`<div class="{cls}" role="alert">\n  Your course starts\n  <a class="alert-link">tomorrow</a>.\n</div>`}
      init={["alert-warning"]}
      groups={[
        {
          name: "contextual color",
          opts: ["alert-primary", "alert-success", "alert-warning", "alert-danger", "alert-info"],
        },
      ]}
    />
  )),
  lesson("d2-cm-cards", "Cards", () => (
    <Lab
      h={330}
      html={`<div class="card" style="max-width:260px">\n  <div class="card-img-top bg-primary-subtle p-4 text-center fs-1">&lt;/&gt;</div>\n  <div class="card-body">\n    <h5 class="card-title">HTML essentials</h5>\n    <p class="card-text">Structure real pages.</p>\n    <a href="#" class="btn btn-primary">Enroll</a>\n  </div>\n  <div class="card-footer text-body-secondary">12 lessons</div>\n</div>`}
    />
  )),
  lesson("d2-cm-lists", "List groups, breadcrumb and pagination", () => (
    <Lab
      h={330}
      html={`<nav aria-label="breadcrumb"><ol class="breadcrumb">\n  <li class="breadcrumb-item"><a href="#">Home</a></li>\n  <li class="breadcrumb-item active" aria-current="page">Courses</li>\n</ol></nav>\n<div class="list-group mb-3">\n  <a href="#" class="list-group-item list-group-item-action active">HTML</a>\n  <a href="#" class="list-group-item list-group-item-action">CSS</a>\n</div>\n<ul class="pagination">\n  <li class="page-item disabled"><span class="page-link">Prev</span></li>\n  <li class="page-item active"><a class="page-link" href="#">1</a></li>\n  <li class="page-item"><a class="page-link" href="#">2</a></li>\n</ul>`}
    />
  )),
  lesson("d2-cm-progress", "Progress bars and spinners", () => (
    <Lab
      h={250}
      html={`<div class="progress mb-3" role="progressbar" aria-label="Course progress" aria-valuenow="65" aria-valuemin="0" aria-valuemax="100">\n  <div class="progress-bar progress-bar-striped bg-success" style="width: 65%">65%</div>\n</div>\n<div class="spinner-border text-primary" role="status">\n  <span class="visually-hidden">Loading…</span>\n</div>\n<div class="spinner-grow text-danger" role="status"></div>`}
    />
  )),
];
