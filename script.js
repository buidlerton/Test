(function() {
  const root = document.documentElement;
  const range = document.getElementById('themeRange');
  const metaTheme = document.getElementById('meta-theme-color');
  const storageKey = 'aiagency.theme';

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#0b0f1a' : '#ffffff');
    try { localStorage.setItem(storageKey, theme); } catch (_) {}
    // Sync slider visually
    if (range) range.value = theme === 'dark' ? 100 : 0;
  }

  function detectPreferredTheme() {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (_) {}
    const systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return systemDark ? 'dark' : 'light';
  }

  // Initialize theme
  setTheme(detectPreferredTheme());

  // Listen to OS changes
  if (window.matchMedia) {
    try {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        const saved = (function(){ try { return localStorage.getItem(storageKey); } catch (_) { return null; } })();
        if (saved !== 'light' && saved !== 'dark') setTheme(e.matches ? 'dark' : 'light');
      });
    } catch (_) {}
  }

  // Slider control
  if (range) {
    const handle = () => {
      const value = Number(range.value || 0);
      setTheme(value >= 50 ? 'dark' : 'light');
    };
    range.addEventListener('input', handle);
    range.addEventListener('change', handle);
  }

  // Intersection animations
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in-view'); });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });

  document.querySelectorAll('[data-animate]').forEach((el) => io.observe(el));

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();