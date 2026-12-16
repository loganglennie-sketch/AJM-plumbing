// Sticky nav background
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 20);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Mobile menu
const toggle = document.querySelector('.nav__toggle');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.nav__links a').forEach(a =>
  a.addEventListener('click', () => { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', false); })
);

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 70}ms`;
  io.observe(el);
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Quote form: placeholder handler until a real form endpoint is connected
const form = document.querySelector('.form');
form.addEventListener('submit', e => {
  if (form.getAttribute('action') === '#') {
    e.preventDefault();
    form.querySelector('.form__note').textContent = 'Thanks! We\u2019ll be in touch shortly.';
    form.reset();
  }
});

// Buttons that preselect a service in the quote form
document.querySelectorAll('[data-service]').forEach(btn =>
  btn.addEventListener('click', () => { form.querySelector('select[name="service"]').value = btn.dataset.service; })
);
