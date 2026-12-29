import { lesson, section } from "@/components/slides/templates";
import { BsFrame } from "@/components/bootstrap/BsFrame";
import { Code } from "@/components/bootstrap/Code";
import { Lab } from "@/components/bootstrap/Lab";
import { Tbl } from "@/components/bootstrap/Tbl";
import type { SlideDefinition } from "@/presentation/types";

export const interactive: SlideDefinition[] = [
  section(
    "d2-part-js",
    8,
    "Interactive components",
    "What needs JavaScript, and how to drive it with data attributes or code.",
  ),
  lesson("d2-js-which", "Which components need JavaScript?", () => (
    <Tbl
      head={["Needs the JS bundle", "Pure CSS"]}
      mono={[0, 1]}
      rows={[
        ["Modal · Offcanvas", "Buttons · Cards · Badges"],
        ["Dropdown · Collapse · Accordion", "Alerts (dismiss needs JS)"],
        ["Carousel · Scrollspy", "Grid · Utilities · Forms"],
        ["Tooltip · Popover · Toast", "Progress · Spinners · Tables"],
      ]}
    />
  )),
  lesson("d2-js-collapse", "Collapse and Accordion", () => (
    <div className="bs-split c2">
      <Code
        size="xs"
        code={`<button data-bs-toggle="collapse"\n  data-bs-target="#more">Details</button>\n<div class="collapse" id="more">…</div>\n\n<div class="accordion" id="faq">\n  <div class="accordion-item">\n    <h2 class="accordion-header">\n      <button class="accordion-button"\n        data-bs-toggle="collapse"\n        data-bs-target="#a1">Q1</button></h2>\n    <div id="a1" class="accordion-collapse collapse show"\n      data-bs-parent="#faq">…</div>\n  </div>\n</div>`}
      />
      <BsFrame
        js
        h={280}
        className="is-card"
        html={`<div class="accordion" id="faq"><div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#a1">Is Bootstrap free?</button></h2><div id="a1" class="accordion-collapse collapse show" data-bs-parent="#faq"><div class="accordion-body">Yes, MIT licensed.</div></div></div><div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#a2">Does it need jQuery?</button></h2><div id="a2" class="accordion-collapse collapse" data-bs-parent="#faq"><div class="accordion-body">No, not since v5.</div></div></div></div>`}
      />
    </div>
  )),
  lesson("d2-js-overlay", "Modal vs Offcanvas", () => (
    <div className="bs-split c2">
      <Code
        size="xs"
        code={`<button data-bs-toggle="modal"\n  data-bs-target="#m">Open</button>\n<div class="modal fade" id="m" tabindex="-1">\n  <div class="modal-dialog modal-dialog-centered">\n    <div class="modal-content">\n      <div class="modal-header">…</div>\n      <div class="modal-body">…</div>\n    </div>\n  </div>\n</div>\n\n<div class="offcanvas offcanvas-end" id="o">…</div>`}
      />
      <BsFrame
        js
        h={300}
        className="is-card"
        html={`<button class="btn btn-primary me-2" data-bs-toggle="modal" data-bs-target="#m">Modal</button><button class="btn btn-outline-primary" data-bs-toggle="offcanvas" data-bs-target="#o">Offcanvas</button><div class="modal fade" id="m" tabindex="-1"><div class="modal-dialog modal-dialog-centered"><div class="modal-content"><div class="modal-header"><h5 class="modal-title">Enroll</h5><button class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div><div class="modal-body">Confirm your enrollment?</div></div></div></div><div class="offcanvas offcanvas-end" tabindex="-1" id="o"><div class="offcanvas-header"><h5>Menu</h5><button class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button></div><div class="offcanvas-body">Side panel content.</div></div>`}
      />
    </div>
  )),
  lesson("d2-js-carousel", "Carousel", () => (
    <div className="bs-split c2">
      <Code
        size="xs"
        code={`<div id="c" class="carousel slide"\n  data-bs-ride="carousel">\n  <div class="carousel-inner">\n    <div class="carousel-item active">…</div>\n    <div class="carousel-item">…</div>\n  </div>\n  <button class="carousel-control-prev"\n    data-bs-target="#c" data-bs-slide="prev">…</button>\n</div>`}
      />
      <BsFrame
        js
        h={260}
        className="is-card"
        html={`<div id="c" class="carousel slide" data-bs-ride="carousel"><div class="carousel-inner rounded"><div class="carousel-item active"><div class="p-5 text-bg-primary text-center fs-3">Learn HTML</div></div><div class="carousel-item"><div class="p-5 text-bg-success text-center fs-3">Learn CSS</div></div><div class="carousel-item"><div class="p-5 text-bg-danger text-center fs-3">Learn JS</div></div></div><button class="carousel-control-prev" data-bs-target="#c" data-bs-slide="prev" aria-label="Previous"><span class="carousel-control-prev-icon"></span></button><button class="carousel-control-next" data-bs-target="#c" data-bs-slide="next" aria-label="Next"><span class="carousel-control-next-icon"></span></button></div>`}
      />
    </div>
  )),
  lesson("d2-js-tips", "Tooltip vs Popover (opt-in)", () => (
    <div className="bs-split c2">
      <Code
        size="xs"
        code={`<button data-bs-toggle="tooltip"\n  data-bs-title="Short hint">Hover</button>\n<button data-bs-toggle="popover"\n  data-bs-title="Title"\n  data-bs-content="Longer body">Click</button>\n\n// opt-in: not automatic!\ndocument\n  .querySelectorAll('[data-bs-toggle="tooltip"]')\n  .forEach(el => new bootstrap.Tooltip(el))`}
      />
      <BsFrame
        js
        h={200}
        className="is-card"
        script={`document.querySelectorAll('[data-bs-toggle="tooltip"],[data-bs-toggle="popover"]').forEach(function(el){new bootstrap[el.dataset.bsToggle==='tooltip'?'Tooltip':'Popover'](el)})`}
        html={`<div class="d-flex gap-3 pt-5"><button class="btn btn-secondary" data-bs-toggle="tooltip" data-bs-title="Short hint">Hover me</button><button class="btn btn-secondary" data-bs-toggle="popover" data-bs-title="Title" data-bs-content="Longer body text.">Click me</button></div>`}
      />
    </div>
  )),
  lesson("d2-js-toast", "Toasts and Scrollspy", () => (
    <div className="bs-split c2">
      <Code
        size="xs"
        code={`<div class="toast-container position-fixed\n  bottom-0 end-0 p-3">\n  <div id="t" class="toast" role="status">\n    <div class="toast-body">Saved!</div>\n  </div>\n</div>\n\n<body data-bs-spy="scroll"\n  data-bs-target="#nav">`}
      />
      <BsFrame
        js
        h={220}
        className="is-card"
        script={`document.getElementById('go').onclick=function(){bootstrap.Toast.getOrCreateInstance(document.getElementById('t')).show()}`}
        html={`<button id="go" class="btn btn-success">Save</button><div class="toast-container position-fixed bottom-0 end-0 p-3"><div id="t" class="toast" role="status" aria-live="polite"><div class="toast-body">Saved successfully!</div></div></div>`}
      />
    </div>
  )),
  section(
    "d2-part-api",
    9,
    "Bootstrap JavaScript API",
    "Data attributes cover most needs; the JS API covers the rest.",
  ),
  lesson("d2-api-two", "Two ways to drive a component", () => (
    <div className="bs-split c2">
      <Code
        size="sm"
        code={`<!-- 1. Data attributes -->\n<button data-bs-toggle="modal"\n  data-bs-target="#m">Open</button>`}
      />
      <Code
        size="sm"
        lang="js"
        code={`// 2. JavaScript API\nconst el = document.getElementById('m')\nconst modal = bootstrap.Modal.getOrCreateInstance(el)\nmodal.show()`}
      />
    </div>
  )),
  lesson("d2-api-events", "Methods, options and events", () => (
    <div className="bs-split c2">
      <Code
        size="xs"
        lang="js"
        code={`const modal = new bootstrap.Modal(el, {\n  backdrop: 'static',\n  keyboard: false\n})\nmodal.show()   // modal.hide()  modal.toggle()\n\nel.addEventListener('shown.bs.modal', () => {\n  input.focus()\n})\nel.addEventListener('hidden.bs.modal', reset)`}
      />
      <Tbl
        head={["Event", "Fires"]}
        mono={[0]}
        rows={[
          ["show.bs.modal", "Before opening"],
          ["shown.bs.modal", "After animation"],
          ["hide.bs.modal", "Before closing"],
          ["hidden.bs.modal", "After animation"],
        ]}
      />
    </div>
  )),
  lesson("d2-api-lab", "Lab: Modal and Toast from JavaScript", () => (
    <Lab
      js
      h={380}
      html={`<button id="open" class="btn btn-primary">Open modal</button>\n<div class="modal fade" id="m" tabindex="-1"><div class="modal-dialog"><div class="modal-content">\n  <div class="modal-body">Enroll in this course?</div>\n  <button id="ok" class="btn btn-primary m-3">Yes</button>\n</div></div></div>\n<div class="toast-container position-fixed bottom-0 end-0 p-3"><div id="t" class="toast"><div class="toast-body">Enrolled!</div></div></div>\n<script>\nconst m = new bootstrap.Modal('#m')\nopen.onclick = () => m.show()\nok.onclick = () => {\n  m.hide()\n  bootstrap.Toast.getOrCreateInstance('#t').show()\n}\n</script>`}
    />
  )),
];
