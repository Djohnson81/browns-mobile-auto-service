const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav nav');
if (menu && nav) {
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }));
}
document.getElementById('year').textContent = new Date().getFullYear();
const form = document.getElementById('estimate-form');
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const labels = ['name','phone','email','year','vehicle','service','details','zip','parts'];
  const body = labels.map(key => `${key.toUpperCase()}: ${data.get(key) || 'Not provided'}`).join('\n');
  document.getElementById('form-status').textContent = 'Opening your email app. Press send there to finish your request. If nothing opens, call 943-240-8024 or email brownsautoservice@outlook.com.';
  location.href = `mailto:brownsautoservice@outlook.com?subject=${encodeURIComponent('Free Estimate Request - Browns Mobile Auto Service')}&body=${encodeURIComponent(body)}`;
});