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

document.addEventListener('DOMContentLoaded', function() {
  initThemeToggle();
  setCurrentYear();
});

