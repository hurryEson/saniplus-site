// Mobile menu toggle
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('mainNav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
  });
}

// Simple carousel
const carousel = document.getElementById('heroCarousel');
if (carousel) {
  const slides = carousel.querySelectorAll('.slide');
  const prev = carousel.querySelector('.prev');
  const next = carousel.querySelector('.next');
  let idx = 0;

  function show(i) {
    slides.forEach(s => s.classList.remove('active'));
    slides[i].classList.add('active');
  }
  if (prev) prev.addEventListener('click', () => { idx = (idx - 1 + slides.length) % slides.length; show(idx); });
  if (next) next.addEventListener('click', () => { idx = (idx + 1) % slides.length; show(idx); });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) {
    setInterval(() => { idx = (idx + 1) % slides.length; show(idx); }, 6000);
  }
}
