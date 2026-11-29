'use strict';

const menu = document.querySelector('#menu');
const links = document.querySelector('#links');

function closeMenu() {
  links.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}

menu.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
links.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && links.classList.contains('open')) { closeMenu(); menu.focus(); }
});
document.addEventListener('click', (e) => {
  if (!links.contains(e.target) && !menu.contains(e.target)) closeMenu();
});

const form = document.querySelector('#contactForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!form.reportValidity()) return;
  const d = new FormData(form);
  const name = String(d.get('name')).trim();
  const email = String(d.get('email')).trim();
  const message = String(d.get('message')).trim();
  if (name.length < 2 || message.length < 10) {
    document.querySelector('#formStatus').textContent = 'Атыңызды және жоба сипаттамасын толық енгізіңіз.';
    return;
  }
  const text = [
    'Сәлем! NURIS.dev портфолиосынан хабарлама:',
    `Аты: ${name}`,
    `Email: ${email}`,
    'Жоба:',
    message,
  ].join('\n');
  const url = 'https://wa.me/77022373988?text=' + encodeURIComponent(text);
  document.querySelector('#formStatus').textContent = 'WhatsApp-та хабарламаны растап жіберіңіз. Формадағы мәтін сақталды.';
  window.location.assign(url);
});

const projects = document.querySelector('.projects');
const cards = [...projects.querySelectorAll('.project')];
cards.forEach((card, i) => {
  card.dataset.category = [0, 2, 3, 4].includes(i) ? 'education' : 'business';
});
document.querySelectorAll('[data-filter]').forEach((btn) => btn.addEventListener('click', () => {
  const f = btn.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
  projects.classList.toggle('filtered', f !== 'all');
  cards.forEach((c) => { c.hidden = f !== 'all' && c.dataset.category !== f; });
}));

const progress = document.querySelector('.progress');
function updateProgress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (max > 0 ? 100 * scrollY / max : 0) + '%';
}
addEventListener('scroll', updateProgress, { passive: true });
addEventListener('resize', updateProgress);
updateProgress();

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('reveal'); observer.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll('.project, .section-head, .panel').forEach((el) => observer.observe(el));
}
