// Shared across all pages: mobile nav toggle, page loader, scroll-reveal.

const __loaderStart = Date.now();
window.addEventListener('load', () => {
  const loader = document.getElementById('pageLoader');
  if (!loader) return;
  const elapsed = Date.now() - __loaderStart;
  const minVisible = 700; // ms — long enough for the animation to read clearly
  setTimeout(() => loader.classList.add('loaded'), Math.max(0, minVisible - elapsed));
});

function initScrollReveal(root = document) {
  const els = root.querySelectorAll('.reveal:not(.observed)');
  if (!els.length) return;

  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }

  if (!window.__revealObserver) {
    window.__revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
  }

  els.forEach(el => {
    el.classList.add('observed');
    window.__revealObserver.observe(el);
  });
}
window.initScrollReveal = initScrollReveal;

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
    links.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => links.classList.remove('open'))
    );
  }

  // stagger fade-in delay for any group of reveal items (e.g. gig cards)
  document.querySelectorAll('[data-stagger]').forEach(group => {
    group.querySelectorAll(':scope > .reveal').forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i, 8) * 90}ms`;
    });
  });

  initScrollReveal();
});
