// ===== Header shrink on scroll =====
const header = document.getElementById('header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

// ===== Mobile nav =====
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger?.addEventListener('click', () => {
  nav.classList.toggle('is-open');
  burger.classList.toggle('is-active');
});

// ===== Price tabs =====
const tabs = document.querySelectorAll('.price-tab');
const panels = document.querySelectorAll('.price-panel');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('is-active'));
    panels.forEach((p) => p.classList.remove('is-active'));
    tab.classList.add('is-active');
    document.querySelector(`.price-panel[data-panel="${tab.dataset.tab}"]`).classList.add('is-active');
  });
});

// ===== FAQ accordion =====
document.querySelectorAll('.faq-item__q').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const wasOpen = item.classList.contains('is-open');
    document.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('is-open'));
    if (!wasOpen) item.classList.add('is-open');
  });
});

// ===== Modal =====
const modal = document.getElementById('modal');
document.querySelectorAll('[data-open-modal]').forEach((btn) => {
  btn.addEventListener('click', () => modal.classList.add('is-open'));
});
document.querySelectorAll('[data-close-modal]').forEach((btn) => {
  btn.addEventListener('click', () => modal.classList.remove('is-open'));
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') modal.classList.remove('is-open');
});

// ===== Lead forms =====
// NOTE: draft only — replace this handler with a real submit to your
// CRM/telegram-bot/email endpoint before going live.
document.querySelectorAll('[data-lead-form]').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('[name="name"]')?.value || '';
    form.reset();
    modal.classList.remove('is-open');
    alert(`Спасибо${name ? ', ' + name : ''}! Заявка принята — мы перезвоним в течение 10 минут.`);
  });
});
