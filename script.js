const menu = document.getElementById('menu');
document.getElementById('burger').onclick = () => menu.classList.toggle('open');
menu.onclick = () => menu.classList.remove('open');
const themes = { violet: '#6c5ce7', green: '#52b97a', ocean: '#0ea5e9', sunset: '#f97316', rose: '#e11d74', slate: '#1e293b' };
const box = document.getElementById('swatches');
const setTheme = t => {
  document.documentElement.dataset.theme = t;
  localStorage.setItem('theme', t);
  box.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.title === t));
};
Object.entries(themes).forEach(([t, c]) => {
  const b = document.createElement('button');
  b.title = t; b.style.background = c; b.setAttribute('aria-label', t + ' theme');
  b.onclick = () => setTheme(t);
  box.append(b);
});
setTheme(localStorage.getItem('theme') in themes ? localStorage.getItem('theme') : 'violet');
document.getElementById('year').textContent = new Date().getFullYear();
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('show'), io.unobserve(e.target))), { threshold: .1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
