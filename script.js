
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const saved = localStorage.getItem('theme');
if (saved === 'light') root.classList.add('light');
if (!saved && window.matchMedia('(prefers-color-scheme: light)').matches) {
  root.classList.add('light');
}
themeToggle?.addEventListener('click', () => {
  root.classList.toggle('light');
  localStorage.setItem('theme', root.classList.contains('light') ? 'light' : 'dark');
  themeToggle.textContent = root.classList.contains('light') ? '🌙' : '🌙'; // keep icon simple
});


const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
navToggle?.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});


const revealables = document.querySelectorAll('.sr');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('revealed');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
revealables.forEach(el => io.observe(el));


document.querySelector('.back-to-top')?.addEventListener('click', (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


document.getElementById('year').textContent = new Date().getFullYear();


const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const data = Object.fromEntries(fd.entries());
  let errors = [];

  if (!data.name || String(data.name).trim().length < 2) errors.push('Please enter your name.');
  if (!/\S+@\S+\.\S+/.test(String(data.email))) errors.push('Please enter a valid email.');
  if (!data.budget) errors.push('Please choose a budget.');
  if (!data.message || String(data.message).trim().length < 10) errors.push('Please provide a short message.');

  if (errors.length) {
    formMsg.textContent = errors[0];
    formMsg.style.color = 'salmon';
    return;
  }
  // Simulate send
  formMsg.textContent = 'Thanks! We’ll get back to you soon.';
  formMsg.style.color = 'mediumseagreen';
  form.reset();
});
