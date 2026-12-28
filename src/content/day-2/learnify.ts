// Learnify grows through the day. Each milestone renders everything built so far.
export const brand = `:root{--bs-primary:#5b4bdb;--bs-primary-rgb:91,75,219}body{background:#fbfaff;padding:0!important}.btn-primary{--bs-btn-bg:#5b4bdb;--bs-btn-border-color:#5b4bdb;--bs-btn-hover-bg:#4a3cc0;--bs-btn-hover-border-color:#4a3cc0}`;

export const nav = `<nav class="navbar navbar-expand-md bg-body border-bottom">
  <div class="container">
    <a class="navbar-brand fw-bold text-primary" href="#">Learnify</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
      data-bs-target="#menu" aria-controls="menu" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="menu">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link" href="#courses">Courses</a></li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Tracks</a>
          <ul class="dropdown-menu"><li><a class="dropdown-item" href="#">Frontend</a></li>
            <li><a class="dropdown-item" href="#">Design</a></li></ul>
        </li>
        <li class="nav-item"><a class="nav-link" href="#join">Join</a></li>
      </ul>
    </div>
  </div>
</nav>`;

export const hero = `<header class="container py-5">
  <div class="row align-items-center g-4">
    <div class="col-md-7">
      <h1 class="display-5 fw-bold">Learn skills that ship.</h1>
      <p class="lead text-body-secondary">Short, practical courses with real projects.</p>
      <a class="btn btn-primary btn-lg" href="#courses">Browse courses</a>
    </div>
    <div class="col-md-5">
      <div class="ratio ratio-4x3 rounded-4 bg-primary-subtle"></div>
    </div>
  </div>
</header>`;

const card = (
  t: string,
  level: string,
  tone: string,
) => `<div class="col"><div class="card h-100 shadow-sm">
  <div class="ratio ratio-16x9 bg-${tone}-subtle card-img-top"></div>
  <div class="card-body">
    <span class="badge text-bg-${tone} mb-2">${level}</span>
    <h3 class="h5 card-title">${t}</h3>
    <button class="btn btn-outline-primary btn-sm" data-bs-toggle="modal" data-bs-target="#details">Details</button>
  </div></div></div>`;

export const courses = `<main class="container" id="courses">
  <div class="row text-center g-3 mb-4">
    <div class="col-4"><b class="fs-3 d-block">40</b>courses</div>
    <div class="col-4"><b class="fs-3 d-block">12</b>mentors</div>
    <div class="col-4"><b class="fs-3 d-block">3</b>tracks</div>
  </div>
  <h2 class="h3 mb-3">Popular courses</h2>
  <div class="row row-cols-1 row-cols-md-3 g-4">
    ${card("HTML & CSS", "Beginner", "success")}${card("Bootstrap 5", "Intermediate", "primary")}${card("JavaScript", "Advanced", "warning")}
  </div>
</main>`;

export const interactive = `<section class="container py-5">
  <h2 class="h3">Questions</h2>
  <div class="accordion" id="faq">
    <div class="accordion-item">
      <h3 class="accordion-header"><button class="accordion-button collapsed" type="button"
        data-bs-toggle="collapse" data-bs-target="#q1">Do I need experience?</button></h3>
      <div id="q1" class="accordion-collapse collapse" data-bs-parent="#faq">
        <div class="accordion-body">Only basic HTML and CSS.</div></div>
    </div>
  </div>
</section>
<div class="modal fade" id="details" tabindex="-1" aria-labelledby="dt" aria-hidden="true">
  <div class="modal-dialog"><div class="modal-content">
    <div class="modal-header"><h2 class="modal-title h5" id="dt">Course details</h2>
      <button class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div>
    <div class="modal-body">8 lessons and one project.</div>
    <div class="modal-footer"><button class="btn btn-primary" data-bs-dismiss="modal" id="save">Save course</button></div>
  </div></div>
</div>
<div class="toast-container position-fixed bottom-0 end-0 p-3">
  <div class="toast" id="saved" role="status"><div class="toast-body">Course saved.</div></div>
</div>`;

export const interactiveJs = `document.getElementById('save').addEventListener('click', () => {
  bootstrap.Toast.getOrCreateInstance('#saved').show();
});`;

export const form = `<section class="container pb-5" id="join">
  <h2 class="h3">Join Learnify</h2>
  <form class="row g-3 needs-validation" novalidate>
    <div class="col-md-6"><label class="form-label" for="n">Name</label>
      <input class="form-control" id="n" required><div class="invalid-feedback">Enter your name.</div></div>
    <div class="col-md-6"><label class="form-label" for="e">Email</label>
      <input class="form-control" id="e" type="email" required><div class="invalid-feedback">Enter a valid email.</div></div>
    <div class="col-12"><button class="btn btn-primary">Register</button></div>
  </form>
</section>`;

export const formJs = `document.querySelectorAll('.needs-validation').forEach(f =>
  f.addEventListener('submit', e => {
    if (!f.checkValidity()) e.preventDefault();
    f.classList.add('was-validated');
  }));`;
