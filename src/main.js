const nav = document.querySelector('.nav');
const hero = document.querySelector('.hero');
const copy = document.querySelector('.hero-copy');
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let ticking = false;
function updateScroll() {
  if (reduceMotion.matches) {
    copy.style.opacity = '1';
    copy.style.transform = 'none';
  } else {
    const travel = Math.max(1, hero.offsetHeight * 0.68);
    const progress = Math.min(1, Math.max(0, window.scrollY / travel));
    copy.style.opacity = String(1 - progress);
    copy.style.transform = `translate3d(0, ${-progress * 28}px, 0)`;
  }
  nav.classList.toggle('scrolled', window.scrollY > 24);
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { window.requestAnimationFrame(updateScroll); ticking = true; }
}, { passive: true });
reduceMotion.addEventListener?.('change', updateScroll);
updateScroll();
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  toggle.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
  links.classList.toggle('is-open', !open);
  nav.classList.toggle('nav-open', !open);
  links.style.visibility = open ? '' : 'visible';
  links.style.opacity = open ? '' : '1';
  links.style.transform = open ? '' : 'none';
});
links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open navigation');
  links.classList.remove('is-open'); nav.classList.remove('nav-open');
  links.style.visibility = ''; links.style.opacity = ''; links.style.transform = '';
}));
document.querySelector('#year').textContent = new Date().getFullYear();
