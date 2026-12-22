// ===== Мобильное меню =====
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
});

// ===== Плавная прокрутка к разделам =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', link.getAttribute('href'));
    nav.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

// ===== Подсветка активного пункта меню =====
const sections = [...document.querySelectorAll('main section[id]')];
const menuLinks = [...nav.querySelectorAll('a')];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      menuLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => observer.observe(s));

// ===== Галерея: просмотр крупно =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('img');
document.querySelectorAll('.card__link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    lightboxImg.src = link.href;
    lightboxImg.alt = link.querySelector('img').alt;
    lightbox.hidden = false;
  });
});
lightbox.addEventListener('click', e => {
  if (e.target !== lightboxImg) lightbox.hidden = true;
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') lightbox.hidden = true; });

// ===== Форма обратной связи: проверка email =====
const form = document.getElementById('feedback');
const status = form.querySelector('.form__status');
form.addEventListener('submit', e => {
  e.preventDefault();
  status.textContent = '';
  let ok = true;
  const name = form.elements.name;
  const email = form.elements.email;
  const message = form.elements.message;
  const emailError = form.querySelector('[data-for="email"]');

  [name, message].forEach(f => {
    const empty = !f.value.trim();
    f.classList.toggle('invalid', empty);
    if (empty) ok = false;
  });

  const value = email.value.trim();
  let error = '';
  if (!value.includes('@')) error = 'Email должен содержать символ «@»';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Проверьте адрес: например, name@example.ru';
  emailError.textContent = error;
  email.classList.toggle('invalid', !!error);
  if (error) ok = false;

  if (!ok) { status.style.color = '#e3165b'; status.textContent = 'Заполните все поля корректно.'; return; }
  status.style.color = '';
  status.textContent = `Спасибо, ${name.value.trim()}! Сообщение отправлено.`;
  form.reset();
});

// ===== Год в футере =====
document.getElementById('year').textContent = new Date().getFullYear();
