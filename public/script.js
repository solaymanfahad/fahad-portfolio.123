const $ = s => document.querySelector(s);
window.lucide?.createIcons();
$('#yr').textContent = new Date().getFullYear();
// Light by default; remember the visitor's choice
const root = document.documentElement;
try { root.classList.toggle('dark', localStorage.theme === 'dark'); } catch {}
$('#theme').onclick = () => {
  const dark = root.classList.toggle('dark');
  try { localStorage.theme = dark ? 'dark' : 'light'; } catch {}
};
$('#menu').onclick = e => e.currentTarget.setAttribute('aria-expanded', $('nav').classList.toggle('open'));
$('nav').onclick = () => $('nav').classList.remove('open');
// Lightbox (native dialog: Esc closes it)
const lb = $('#lb');
document.querySelectorAll('.shot').forEach(b => b.onclick = () => {
  lb.querySelector('img').src = b.querySelector('img').src;
  lb.querySelector('img').alt = lb.querySelector('p').textContent = b.dataset.cap;
  lb.showModal();
});
lb.onclick = e => { if (e.target === lb || e.target.closest('button')) lb.close(); };
$('#copy').onclick = async e => {
  const b = e.currentTarget, m = b.dataset.email;
  try { await navigator.clipboard.writeText(m); b.textContent = 'Copied'; } catch { b.textContent = m; }
  setTimeout(() => b.textContent = 'Copy ' + m, 2000);
};
