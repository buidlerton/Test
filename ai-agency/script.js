function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('theme', theme); } catch (e) {}
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#0b1220' : '#ffffff');
}

function initThemeToggle() {
  const switchInput = document.getElementById('themeSwitch');
  if (!switchInput) return;
  const current = document.documentElement.dataset.theme;
  switchInput.checked = current === 'dark';
  switchInput.setAttribute('aria-checked', String(switchInput.checked));
  switchInput.addEventListener('change', function() {
    const next = this.checked ? 'dark' : 'light';
    applyTheme(next);
    this.setAttribute('aria-checked', String(this.checked));
  });

  try {
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    mql.addEventListener('change', (e) => {
      const stored = localStorage.getItem('theme');
      if (stored) return; // respect explicit choice
      applyTheme(e.matches ? 'dark' : 'light');
      switchInput.checked = e.matches;
      switchInput.setAttribute('aria-checked', String(switchInput.checked));
    });
  } catch (e) {}
}

function setCurrentYear() {
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

function initHeaderOnScroll() {
  var header = document.querySelector('.site-header');
  if (!header) return;
  var last = 0;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (y > 8 && !header.classList.contains('scrolled')) header.classList.add('scrolled');
    else if (y <= 8 && header.classList.contains('scrolled')) header.classList.remove('scrolled');
    last = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initRevealAnimations() {
  var prefersReduced = false;
  try { prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  if (prefersReduced) return;
  var els = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (!('IntersectionObserver' in window) || els.length === 0) {
    els.forEach(function(el){ el.classList.add('in'); });
    return;
  }
  var observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(function(el){ observer.observe(el); });
}

function initSmoothAnchor() {
  document.addEventListener('click', function(e){
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href');
    if (id.length <= 1) return;
    var target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.pushState(null, '', id);
  });
}

function initFormUX() {
  var form = document.querySelector('.contact-form');
  if (!form) return;

  function setError(input, message) {
    var label = input.closest('label');
    var msg = label ? label.querySelector('.error-text') : null;
    input.classList.add('invalid');
    if (msg) msg.textContent = message || '';
  }
  function clearError(input) {
    var label = input.closest('label');
    var msg = label ? label.querySelector('.error-text') : null;
    input.classList.remove('invalid');
    if (msg) msg.textContent = '';
  }
  function validate() {
    var name = form.querySelector('input[name="name"]');
    var email = form.querySelector('input[name="email"]');
    var message = form.querySelector('textarea[name="message"]');
    var ok = true;

    clearError(name); clearError(email); clearError(message);

    if (!name.value || name.value.trim().length < 2) { setError(name, 'Введите имя (мин. 2 символа)'); ok = false; }

    var ev = email.value.trim();
    var emailOk = /.+@.+\..+/.test(ev);
    if (!emailOk) { setError(email, 'Введите корректный email'); ok = false; }

    var mv = message.value.trim();
    if (mv.length < 10) { setError(message, 'Сообщение (мин. 10 символов)'); ok = false; }

    return ok;
  }

  form.addEventListener('input', function(e){
    var el = e.target;
    if (!(el && (el.name === 'name' || el.name === 'email' || el.name === 'message'))) return;
    clearError(el);
  });

  form.addEventListener('submit', function(e){
    if (!validate()) {
      e.preventDefault();
      var firstInvalid = form.querySelector('.invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }
    var btn = form.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    setTimeout(function(){ if (btn) btn.disabled = false; }, 3000);
  });
}

function initAgentModal() {
  var dialog = document.getElementById('agentModal');
  if (!dialog) return;
  var titleEl = document.getElementById('modalTitle');
  var descEl = document.getElementById('modalDesc');
  var btns = Array.prototype.slice.call(document.querySelectorAll('.card .more'));
  btns.forEach(function(btn){
    btn.addEventListener('click', function(){
      var card = btn.closest('.card');
      if (!card) return;
      var h3 = card.querySelector('h3');
      var p = card.querySelector('p');
      titleEl.textContent = h3 ? h3.textContent : 'Агент';
      descEl.textContent = p ? p.textContent : '';
      try { dialog.showModal(); } catch (e) { dialog.setAttribute('open', ''); }
    });
  });
  dialog.addEventListener('click', function(e){
    var rect = dialog.getBoundingClientRect();
    var inside = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
    if (!inside) dialog.close();
  });
}

document.addEventListener('DOMContentLoaded', function() {
  initThemeToggle();
  setCurrentYear();
  initHeaderOnScroll();
  initRevealAnimations();
  initSmoothAnchor();
  initFormUX();
  initAgentModal();
});

