import { lesson, section } from "@/components/slides/templates";
import { ClassPlay } from "@/components/bootstrap/ClassPlay";
import { Lab } from "@/components/bootstrap/Lab";
import type { SlideDefinition } from "@/presentation/types";

export const forms: SlideDefinition[] = [
  section(
    "d2-part-forms",
    10,
    "Forms and validation",
    "Consistent controls, layouts and instant feedback.",
  ),
  lesson("d2-fm-controls", "Form controls", () => (
    <Lab
      h={330}
      html={`<div class="mb-3">\n  <label for="e" class="form-label">Email</label>\n  <input type="email" class="form-control" id="e" placeholder="you@iti.eg">\n</div>\n<div class="mb-3">\n  <label for="s" class="form-label">Track</label>\n  <select class="form-select" id="s"><option>Web</option><option>Mobile</option></select>\n</div>\n<textarea class="form-control" rows="2" aria-label="Notes"></textarea>`}
    />
  )),
  lesson("d2-fm-checks", "Checks, radios, switches and range", () => (
    <Lab
      h={330}
      html={`<div class="form-check"><input class="form-check-input" type="checkbox" id="c1" checked><label class="form-check-label" for="c1">Send updates</label></div>\n<div class="form-check"><input class="form-check-input" type="radio" name="r" id="r1" checked><label class="form-check-label" for="r1">Beginner</label></div>\n<div class="form-check form-switch"><input class="form-check-input" type="checkbox" role="switch" id="sw"><label class="form-check-label" for="sw">Dark mode</label></div>\n<label for="rg" class="form-label mt-2">Hours per week</label>\n<input type="range" class="form-range" id="rg">`}
    />
  )),
  lesson("d2-fm-groups", "Input groups and floating labels", () => (
    <Lab
      h={300}
      html={`<div class="input-group mb-3">\n  <span class="input-group-text">@</span>\n  <input class="form-control" placeholder="Username" aria-label="Username">\n  <button class="btn btn-primary">Go</button>\n</div>\n<div class="form-floating">\n  <input type="email" class="form-control" id="f" placeholder="name@example.com">\n  <label for="f">Email address</label>\n</div>`}
    />
  )),
  lesson("d2-fm-sizing", "Size, disabled and readonly", () => (
    <ClassPlay
      h={150}
      base="form-control"
      html={`<input class="{cls}" value="Learnify" aria-label="Demo">`}
      show={`<input class="{cls}" value="Learnify">`}
      init={[]}
      groups={[
        { name: "size", opts: ["form-control-sm", "form-control-lg"], none: true },
        { name: "plain", opts: ["form-control-plaintext"], none: true },
      ]}
    />
  )),
  lesson("d2-fm-validate", "Lab: validation states", () => (
    <Lab
      js
      h={360}
      html={`<form class="needs-validation" novalidate>\n  <label for="n" class="form-label">Name</label>\n  <input id="n" class="form-control" required>\n  <div class="invalid-feedback">Please enter your name.</div>\n  <div class="valid-feedback">Looks good!</div>\n  <button class="btn btn-primary mt-3">Submit</button>\n</form>\n<script>\ndocument.querySelector('form').addEventListener('submit', e => {\n  e.preventDefault()\n  e.target.classList.add('was-validated')\n})\n</script>`}
    />
  )),
];
