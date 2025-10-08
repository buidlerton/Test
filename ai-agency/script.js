(function() {
  const root = document.documentElement;
  const slider = document.getElementById('themeSlider');
  const THEME_KEY = 'neo_theme';

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    const themeColor = document.getElementById('theme-color-meta');
    themeColor && themeColor.setAttribute('content', theme === 'dark' ? '#0b0f14' : '#ffffff');
    if (slider) slider.checked = theme === 'dark';
  }

  const saved = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));

  slider && slider.addEventListener('change', function() {
    const next = slider.checked ? 'dark' : 'light';
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });
})();
