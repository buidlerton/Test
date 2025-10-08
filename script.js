(function () {
  var htmlEl = document.documentElement;

  function applyTheme(theme, opts) {
    var options = opts || { persist: false };
    var normalized = theme === 'dark' ? 'dark' : 'light';
    htmlEl.setAttribute('data-theme', normalized);
    if (options.persist) {
      try { localStorage.setItem('theme', normalized); } catch (e) {}
    }
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', normalized === 'dark' ? '#0b0f14' : '#ffffff');
    }
    var slider = document.getElementById('theme-slider');
    if (slider) slider.value = normalized === 'dark' ? '1' : '0';
  }

  function getSavedTheme() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }

  function getSystemTheme() {
    return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var slider = document.getElementById('theme-slider');
    var saved = getSavedTheme();
    var current = htmlEl.getAttribute('data-theme') || getSystemTheme();
    applyTheme(saved || current, { persist: false });

    if (slider) {
      slider.addEventListener('input', function () {
        applyTheme(slider.value === '1' ? 'dark' : 'light', { persist: true });
      });
    }

    if (!saved && window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var onChange = function (e) {
        if (!getSavedTheme()) {
          applyTheme(e.matches ? 'dark' : 'light', { persist: false });
        }
      };
      if (typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', onChange);
      } else if (typeof mq.addListener === 'function') {
        mq.addListener(onChange);
      }
    }
  });
})();

