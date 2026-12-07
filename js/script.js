document.documentElement.classList.add('js');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- Mobile navigation ---------- */
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
function closeNav() {
  nav.classList.remove('is-open');
  toggle.setAttribute('aria-expanded', 'false');
}
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.addEventListener('click', (e) => { if (e.target.tagName === 'A') closeNav(); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeNav(); toggle.focus(); }
});

/* ---------- Scroll progress, back-to-top ---------- */
const progress = document.getElementById('progress');
const toTop = document.getElementById('to-top');
function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
  toTop.classList.toggle('show', window.scrollY > 600);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

/* ---------- Reveal on scroll ---------- */
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reduceMotion) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  revealEls.forEach((el, i) => { el.style.transitionDelay = (i % 4) * 60 + 'ms'; io.observe(el); });
} else {
  revealEls.forEach((el) => el.classList.add('in'));
}

/* ---------- Active nav link ---------- */
const links = [...nav.querySelectorAll('a')];
const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => spy.observe(s));
}

/* ---------- Cursor spotlight + card glow + photo tilt (mouse only) ---------- */
if (finePointer && !reduceMotion) {
  const spot = document.getElementById('spotlight');
  window.addEventListener('pointermove', (e) => {
    spot.style.setProperty('--x', e.clientX + 'px');
    spot.style.setProperty('--y', e.clientY + 'px');
    spot.classList.add('on');
  });
  document.addEventListener('pointerleave', () => spot.classList.remove('on'));

  document.querySelectorAll('.project').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', e.clientX - r.left + 'px');
      card.style.setProperty('--my', e.clientY - r.top + 'px');
    });
  });

  const tilt = document.getElementById('tilt');
  const frame = tilt.querySelector('.photo-frame');
  tilt.addEventListener('pointermove', (e) => {
    const r = tilt.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    frame.style.transform = 'rotateY(' + px * 14 + 'deg) rotateX(' + -py * 14 + 'deg)';
  });
  tilt.addEventListener('pointerleave', () => { frame.style.transform = ''; });
}

/* ---------- Typing effect ---------- */
const typedEl = document.getElementById('typed');
const phrases = ['ordering systems', 'visitor logging tools', 'reservation systems', 'ideas into working apps'];
if (!reduceMotion) {
  let p = 0, c = 0, deleting = false;
  (function tick() {
    const word = phrases[p];
    c += deleting ? -1 : 1;
    typedEl.textContent = word.slice(0, c);
    let delay = deleting ? 35 : 75;
    if (!deleting && c === word.length) { deleting = true; delay = 1400; }
    else if (deleting && c === 0) { deleting = false; p = (p + 1) % phrases.length; delay = 350; }
    setTimeout(tick, delay);
  })();
}

/* ---------- Project accordion ---------- */
const projects = document.querySelectorAll('.project');
function setProject(card, open) {
  card.classList.toggle('is-open', open);
  card.querySelector('.project-toggle').setAttribute('aria-expanded', String(open));
}
projects.forEach((card) => {
  card.querySelector('.project-toggle').addEventListener('click', () => {
    setProject(card, !card.classList.contains('is-open'));
  });
});
document.getElementById('expand-all').addEventListener('click', () => projects.forEach((c) => setProject(c, true)));
document.getElementById('collapse-all').addEventListener('click', () => projects.forEach((c) => setProject(c, false)));

/* ---------- Certificate viewer ---------- */
const dialog = document.getElementById('cert-dialog');
const dialogImg = document.getElementById('cert-dialog-img');
document.querySelectorAll('.cert-thumb').forEach((btn) => {
  btn.addEventListener('click', () => {
    dialogImg.src = btn.dataset.full;
    dialogImg.alt = btn.dataset.alt;
    dialog.showModal();
  });
});
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

/* ---------- Copy email ---------- */
const copyBtn = document.getElementById('copy-email');
const copyStatus = document.getElementById('copy-status');
copyBtn.addEventListener('click', async () => {
  const email = 'madelinresulta@gmail.com';
  try {
    await navigator.clipboard.writeText(email);
    copyBtn.textContent = 'Copied!';
    copyStatus.textContent = 'Email address copied to clipboard.';
  } catch (err) {
    copyBtn.textContent = 'Press Ctrl+C to copy';
    window.getSelection().selectAllChildren(copyBtn.previousElementSibling);
  }
  setTimeout(() => { copyBtn.textContent = 'Copy email'; }, 2000);
});

/* ---------- Contact form (opens the visitor's email app, no server needed) ---------- */
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;
  form.querySelectorAll('input, textarea').forEach((input) => {
    const ok = input.checkValidity() && input.value.trim() !== '';
    input.closest('.field').classList.toggle('invalid', !ok);
    input.setAttribute('aria-invalid', String(!ok));
    if (!ok) valid = false;
  });
  status.classList.toggle('error', !valid);
  if (!valid) {
    status.textContent = 'Please fill in your name, a valid email, and a message.';
    return;
  }
  const name = form.name.value.trim();
  const body = form.message.value.trim() + '\n\nFrom: ' + name + ' (' + form.email.value.trim() + ')';
  const subject = 'Portfolio message from ' + name;
  status.textContent = 'Opening your email app...';
  window.location.href = 'mailto:madelinresulta@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
});

/* ---------- Footer year ---------- */
document.getElementById('year').textContent = new Date().getFullYear();
