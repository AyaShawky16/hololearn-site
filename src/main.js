// HoloLearn marketing site — tiny progressive enhancement (no framework runtime).
import { initChatbot } from './chatbot.js';
initChatbot();

// Current year in the footer.
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Mobile menu toggle.
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  // Close the menu after tapping a link (mobile).
  links.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );
}

// On-scroll reveal — respects prefers-reduced-motion (the CSS already no-ops it).
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const reveals = document.querySelectorAll('.reveal');
if (reduce || !('IntersectionObserver' in window)) {
  reveals.forEach((el) => el.classList.add('in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => io.observe(el));
}

// Scroll progress bar + nav shrink + back-to-top (one scroll handler, rAF-throttled).
const progress = document.getElementById('scrollProgress');
const nav = document.querySelector('.nav');
const toTop = document.getElementById('toTop');
let ticking = false;
function onScroll() {
  const sc = window.scrollY;
  const h = document.documentElement.scrollHeight - window.innerHeight;
  if (progress) progress.style.width = (h > 0 ? (sc / h) * 100 : 0) + '%';
  if (nav) nav.classList.toggle('scrolled', sc > 12);
  if (toTop) toTop.classList.toggle('show', sc > 600);
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
}, { passive: true });
onScroll();
if (toTop) toTop.addEventListener('click', () =>
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

// Animated count-up for stats when they enter view.
const counters = document.querySelectorAll('[data-count]');
if (counters.length && 'IntersectionObserver' in window && !reduce) {
  const co = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseInt(el.dataset.count, 10) || 0;
      const dur = 900; const t0 = performance.now();
      const step = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = String(Math.round(p * target));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      co.unobserve(el);
    });
  }, { threshold: 0.6 });
  counters.forEach((c) => co.observe(c));
} else {
  counters.forEach((c) => (c.textContent = c.dataset.count));
}

// Subtle pointer tilt on cards (desktop, fine-pointer, motion-OK only).
if (!reduce && window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.card, .role, .pcard, .vark').forEach((card) => {
    card.addEventListener('pointermove', (ev) => {
      const r = card.getBoundingClientRect();
      const px = (ev.clientX - r.left) / r.width - 0.5;
      const py = (ev.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
}

// Interactive VARK cards — tap to expand the "what you get" detail (accordion).
const varkCards = document.querySelectorAll('[data-vark]');
varkCards.forEach((c) => {
  c.addEventListener('click', () => {
    const open = c.classList.contains('active');
    varkCards.forEach((o) => { o.classList.remove('active'); o.setAttribute('aria-pressed', 'false'); });
    if (!open) { c.classList.add('active'); c.setAttribute('aria-pressed', 'true'); }
  });
});

// Cursor spotlight + magnetic buttons (desktop, fine-pointer, motion-ok).
if (!reduce && window.matchMedia('(pointer: fine)').matches) {
  const spot = document.getElementById('spotlight');
  window.addEventListener('pointermove', (e) => {
    if (spot) {
      spot.classList.add('on');
      spot.style.setProperty('--x', e.clientX + 'px');
      spot.style.setProperty('--y', e.clientY + 'px');
    }
  }, { passive: true });

  document.querySelectorAll('.btn--primary').forEach((b) => {
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.25;
      const y = (e.clientY - r.top - r.height / 2) * 0.35;
      b.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
}

// Newsletter (front-end only) — opens a pre-filled email; shows a confirmation.
const nl = document.getElementById('newsletter');
if (nl) {
  nl.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = (document.getElementById('nlEmail') || {}).value || '';
    const msg = document.getElementById('nlMsg');
    if (msg) msg.textContent = 'Thanks! We\'ll be in touch at ' + email;
    window.location.href = 'mailto:ayashawky2441907@gmail.com?subject=HoloLearn%20updates&body=Please%20add%20' +
      encodeURIComponent(email) + '%20to%20your%20updates%20list.';
  });
}

// Active-nav highlight: mark the link of the section currently in view.
const navAnchors = Array.from(document.querySelectorAll('#navLinks a[href^="#"]'));
const sections = navAnchors
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);
if (sections.length && 'IntersectionObserver' in window) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const id = '#' + e.target.id;
        navAnchors.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === id));
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );
  sections.forEach((s) => spy.observe(s));
}
