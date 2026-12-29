/**
 * Learnify: the one website built up through the day. Each stage adds to the previous one,
 * so the slides always show the real, cumulative page (Bootstrap 5.3 markup).
 */
const svg = (a: string, b: string, glyph: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 340"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="600" height="340" fill="url(#g)"/><circle cx="470" cy="90" r="70" fill="#fff" opacity=".18"/><rect x="60" y="210" width="300" height="18" rx="9" fill="#fff" opacity=".5"/><rect x="60" y="244" width="200" height="18" rx="9" fill="#fff" opacity=".35"/><text x="60" y="170" font-family="system-ui,sans-serif" font-size="96" font-weight="800" fill="#fff">${glyph}</text></svg>`,
  )}`;

export const IMG = {
  hero: svg("#6366f1", "#a78bfa", "&lt;/&gt;"),
  html: svg("#f97316", "#fbbf24", "HTML"),
  css: svg("#0ea5e9", "#6366f1", "CSS"),
  js: svg("#eab308", "#f97316", "JS"),
  ux: svg("#14b8a6", "#22c55e", "UX"),
};

export const BRAND_CSS = `:root,[data-bs-theme=light]{--bs-primary:#4f46e5;--bs-primary-rgb:79,70,229;--bs-link-color:#4f46e5;--bs-link-color-rgb:79,70,229;--bs-link-hover-color:#4338ca;--bs-link-hover-color-rgb:67,56,202;--bs-body-bg:#fbfaff}
.btn-primary{--bs-btn-bg:#4f46e5;--bs-btn-border-color:#4f46e5;--bs-btn-hover-bg:#4338ca;--bs-btn-hover-border-color:#4338ca;--bs-btn-active-bg:#3730a3;--bs-btn-active-border-color:#3730a3;--bs-btn-disabled-bg:#4f46e5;--bs-btn-disabled-border-color:#4f46e5}
.btn-outline-primary{--bs-btn-color:#4f46e5;--bs-btn-border-color:#4f46e5;--bs-btn-hover-bg:#4f46e5;--bs-btn-hover-border-color:#4f46e5;--bs-btn-active-bg:#4f46e5;--bs-btn-active-border-color:#4f46e5}
.card,.accordion{--bs-border-radius:1rem}`;

const navbar = `<nav class="navbar navbar-expand-lg bg-body-tertiary border-bottom sticky-top">
  <div class="container">
    <a class="navbar-brand fw-bold" href="#">Learnify</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>
    <div class="collapse navbar-collapse" id="menu">
      <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-2">
        <li class="nav-item"><a class="nav-link active" href="#">Home</a></li>
        <li class="nav-item"><a class="nav-link" href="#courses">Courses</a></li>
        <li class="nav-item dropdown"><a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">Learn</a>
          <ul class="dropdown-menu dropdown-menu-end"><li><a class="dropdown-item" href="#">Web development</a></li><li><a class="dropdown-item" href="#">Design</a></li><li><hr class="dropdown-divider"></li><li><a class="dropdown-item" href="#">All categories</a></li></ul></li>
        <li class="nav-item"><a class="btn btn-primary" href="#join">Sign up</a></li>
      </ul>
    </div>
  </div>
</nav>`;

/** Stage 1 navbar has no dropdown content yet: only brand + links. */
const navbarBasic = `<nav class="navbar navbar-expand-lg bg-body-tertiary border-bottom">
  <div class="container">
    <a class="navbar-brand fw-bold" href="#">Learnify</a>
    <ul class="navbar-nav ms-auto flex-row gap-3 d-none d-md-flex">
      <li class="nav-item"><a class="nav-link active" href="#">Home</a></li>
      <li class="nav-item"><a class="nav-link" href="#">Courses</a></li>
      <li class="nav-item"><a class="nav-link" href="#">About</a></li>
    </ul>
  </div>
</nav>`;

const hero = `<header class="py-5">
  <div class="container">
    <div class="row align-items-center g-4">
      <div class="col-lg-6">
        <span class="badge text-bg-primary mb-3">New: 40+ courses</span>
        <h1 class="display-5 fw-bold">Learn new skills, one lesson at a time</h1>
        <p class="lead text-body-secondary">Short, practical courses taught by working developers.</p>
        <a href="#courses" class="btn btn-primary btn-lg me-2">Browse courses</a>
        <a href="#" class="btn btn-outline-secondary btn-lg">How it works</a>
      </div>
      <div class="col-lg-6"><img src="${IMG.hero}" class="img-fluid rounded-4 shadow" alt="Learning on Learnify"></div>
    </div>
  </div>
</header>`;

const features = `<section class="pb-5"><div class="container">
  <div class="row row-cols-1 row-cols-md-3 g-4">
    <div class="col"><h3 class="h5">Expert instructors</h3><p class="text-body-secondary mb-0">Learn from people who build the web.</p></div>
    <div class="col"><h3 class="h5">Your own pace</h3><p class="text-body-secondary mb-0">Pause, rewind, practise.</p></div>
    <div class="col"><h3 class="h5">Certificates</h3><p class="text-body-secondary mb-0">Prove what you can do.</p></div>
  </div>
</div></section>`;

const categories = `<section class="pb-4"><div class="container">
  <div class="d-flex flex-wrap gap-2 justify-content-center">
    <button class="btn btn-primary rounded-pill">All</button>
    <button class="btn btn-outline-primary rounded-pill">Web <span class="badge text-bg-light">12</span></button>
    <button class="btn btn-outline-primary rounded-pill">Design <span class="badge text-bg-light">8</span></button>
    <button class="btn btn-outline-primary rounded-pill">Data <span class="badge text-bg-light">6</span></button>
  </div>
</div></section>`;

const card = (
  img: string,
  tag: string,
  title: string,
  text: string,
  price: string,
  modal: boolean,
) => `<div class="col">
  <div class="card h-100 shadow-sm">
    <img src="${img}" class="card-img-top" alt="">
    <div class="card-body">
      <span class="badge text-bg-primary-subtle text-primary-emphasis mb-2">${tag}</span>
      <h3 class="card-title h5">${title}</h3>
      <p class="card-text text-body-secondary">${text}</p>
    </div>
    <div class="card-footer bg-transparent d-flex justify-content-between align-items-center">
      <strong>${price}</strong>
      <span>${modal ? `<button class="btn btn-sm btn-outline-secondary me-1" data-bs-toggle="modal" data-bs-target="#courseModal">Details</button>` : ""}<button class="btn btn-sm btn-primary" data-enroll>Enroll</button></span>
    </div>
  </div>
</div>`;

const courses = (modal: boolean) => `<section id="courses" class="pb-5"><div class="container">
  <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
    ${card(IMG.html, "Beginner", "HTML essentials", "Structure real pages.", "$19", modal)}
    ${card(IMG.css, "Beginner", "CSS layouts", "Flexbox and Grid.", "$24", modal)}
    ${card(IMG.js, "Intermediate", "JavaScript basics", "Make pages interactive.", "$29", modal)}
  </div>
</div></section>`;

const stats = `<section class="bg-body-tertiary py-5"><div class="container">
  <div class="row text-center g-4">
    <div class="col-6 col-md-3"><div class="display-6 fw-bold text-primary">40+</div><div class="text-body-secondary">Courses</div></div>
    <div class="col-6 col-md-3"><div class="display-6 fw-bold text-primary">12k</div><div class="text-body-secondary">Students</div></div>
    <div class="col-6 col-md-3"><div class="display-6 fw-bold text-primary">25</div><div class="text-body-secondary">Instructors</div></div>
    <div class="col-6 col-md-3"><div class="display-6 fw-bold text-primary">4.8</div><div class="text-body-secondary">Average rating</div></div>
  </div>
</div></section>`;

const faq = `<section class="py-5"><div class="container" style="max-width:760px">
  <h2 class="h3 mb-4 text-center">Questions</h2>
  <div class="accordion" id="faq">
    <div class="accordion-item"><h3 class="accordion-header"><button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#q1" aria-expanded="true" aria-controls="q1">Do I need experience?</button></h3>
      <div id="q1" class="accordion-collapse collapse show" data-bs-parent="#faq"><div class="accordion-body">No. Beginner courses start from zero.</div></div></div>
    <div class="accordion-item"><h3 class="accordion-header"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q2" aria-expanded="false" aria-controls="q2">Can I get a certificate?</button></h3>
      <div id="q2" class="accordion-collapse collapse" data-bs-parent="#faq"><div class="accordion-body">Yes, after finishing every lesson.</div></div></div>
  </div>
</div></section>`;

const testimonials = `<section class="pb-5"><div class="container" style="max-width:760px">
  <div id="reviews" class="carousel slide">
    <div class="carousel-inner text-center px-5">
      <div class="carousel-item active"><p class="fs-4">“I built my first site in a weekend.”</p><p class="text-body-secondary">Mona, student</p></div>
      <div class="carousel-item"><p class="fs-4">“Short lessons that actually stick.”</p><p class="text-body-secondary">Omar, student</p></div>
    </div>
    <button class="carousel-control-prev" type="button" data-bs-target="#reviews" data-bs-slide="prev"><span class="carousel-control-prev-icon bg-secondary rounded-circle" aria-hidden="true"></span><span class="visually-hidden">Previous</span></button>
    <button class="carousel-control-next" type="button" data-bs-target="#reviews" data-bs-slide="next"><span class="carousel-control-next-icon bg-secondary rounded-circle" aria-hidden="true"></span><span class="visually-hidden">Next</span></button>
  </div>
</div></section>`;

const overlays = `<div class="modal fade" id="courseModal" tabindex="-1" aria-labelledby="courseModalLabel" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered"><div class="modal-content">
    <div class="modal-header"><h2 class="modal-title fs-5" id="courseModalLabel">Course details</h2><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div>
    <div class="modal-body">12 lessons · 4 hours · certificate included.</div>
    <div class="modal-footer"><button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Close</button><button type="button" class="btn btn-primary" data-enroll data-bs-dismiss="modal">Enroll</button></div>
  </div></div>
</div>
<div class="toast-container position-fixed bottom-0 end-0 p-3"><div id="enrollToast" class="toast align-items-center text-bg-success border-0" role="status" aria-live="polite" aria-atomic="true"><div class="d-flex"><div class="toast-body">You are enrolled. Happy learning!</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button></div></div></div>`;

const register = `<section id="join" class="py-5 bg-body-tertiary"><div class="container" style="max-width:640px">
  <h2 class="h3 mb-4">Create your account</h2>
  <form class="needs-validation row g-3" novalidate>
    <div class="col-md-6"><label for="fn" class="form-label">First name</label><input id="fn" class="form-control" required><div class="invalid-feedback">Please enter your name.</div></div>
    <div class="col-md-6"><label for="em" class="form-label">Email</label><input id="em" type="email" class="form-control" required><div class="invalid-feedback">Enter a valid email.</div></div>
    <div class="col-12"><label for="pw" class="form-label">Password</label><input id="pw" type="password" class="form-control" minlength="8" required><div class="form-text">At least 8 characters.</div><div class="invalid-feedback">Too short.</div></div>
    <div class="col-12"><div class="form-check"><input id="tc" class="form-check-input" type="checkbox" required><label for="tc" class="form-check-label">I agree to the terms</label><div class="invalid-feedback">You must agree first.</div></div></div>
    <div class="col-12"><button class="btn btn-primary" type="submit">Sign up</button></div>
  </form>
</div></section>`;

const footer = `<footer class="py-4 border-top text-center text-body-secondary small">© Learnify · Built with Bootstrap 5.3</footer>`;

const SCRIPT = `document.querySelectorAll('[data-enroll]').forEach(function(b){b.addEventListener('click',function(){var t=document.getElementById('enrollToast');if(t)bootstrap.Toast.getOrCreateInstance(t).show()})});
document.querySelectorAll('.needs-validation').forEach(function(f){f.addEventListener('submit',function(e){if(!f.checkValidity()){e.preventDefault();e.stopPropagation()}f.classList.add('was-validated')})});`;

export type Stage = 1 | 2 | 3 | 4;

/** Cumulative Learnify page for a stage (1 layout · 2 content · 3 interactive · 4 forms + theme). */
export function learnify(stage: Stage): { html: string; script: string } {
  const parts: string[] = [];
  parts.push(stage >= 3 ? navbar : navbarBasic, hero);
  if (stage === 1) parts.push(features);
  if (stage >= 2) parts.push(categories, courses(stage >= 3), stats);
  if (stage >= 3) parts.push(testimonials, faq);
  if (stage >= 4) parts.push(register);
  parts.push(footer);
  if (stage >= 3) parts.push(overlays);
  return { html: parts.join("\n"), script: SCRIPT };
}

export const learnifyFragments = {
  navbar,
  navbarBasic,
  hero,
  features,
  categories,
  stats,
  faq,
  register,
};
