/* ============================================================
   AND THAT SWAG — main.js
   ============================================================ */

/* ------------------------------------------------------------
   MOBILE NAV
   ------------------------------------------------------------ */
function initNav() {
  const toggle = document.getElementById('navToggle');
  const drawer = document.getElementById('navDrawer');
  const close  = document.getElementById('navClose');
  const links  = document.querySelectorAll('.nav-overlay-link');

  if (!toggle || !drawer) return;

  const open  = () => drawer.classList.add('open');
  const shut  = () => drawer.classList.remove('open');

  toggle.addEventListener('click', open);
  close.addEventListener('click', shut);
  links.forEach(l => l.addEventListener('click', shut));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });
}

/* ------------------------------------------------------------
   NAV SCROLL STYLE
   ------------------------------------------------------------ */
function initNavScroll() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  const update = () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ------------------------------------------------------------
   CONTACT FORM
   ------------------------------------------------------------ */
function initForm() {
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Placeholder — wire up to Formspree, Netlify Forms, etc.
    note.textContent = "Thanks! We'll be in touch within 24 hours.";
    note.className = 'form-note success';
    form.reset();
  });
}

/* ------------------------------------------------------------
   INIT
   ------------------------------------------------------------ */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initNavScroll();
  initForm();
});
