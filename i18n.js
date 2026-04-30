// AURA i18n — toggles between Japanese and English
// Usage: add data-jp="..." data-en="..." to any element. The textContent will be swapped.
// Persists choice in localStorage.

(function () {
  const KEY = 'aura-lang';
  let current = localStorage.getItem(KEY) || 'ja';

  function applyLang(lang) {
    current = lang;
    localStorage.setItem(KEY, lang);
    document.documentElement.lang = lang;
    document.body.classList.toggle('lang-en', lang === 'en');
    document.body.classList.toggle('lang-ja', lang === 'ja');

    document.querySelectorAll('[data-jp]').forEach(el => {
      const txt = el.dataset[lang === 'ja' ? 'jp' : 'en'];
      if (txt !== undefined) el.textContent = txt;
    });
    document.querySelectorAll('[data-jp-html]').forEach(el => {
      const html = el.dataset[lang === 'ja' ? 'jpHtml' : 'enHtml'];
      if (html !== undefined) el.innerHTML = html;
    });
    document.querySelectorAll('[data-jp-placeholder]').forEach(el => {
      const ph = el.dataset[lang === 'ja' ? 'jpPlaceholder' : 'enPlaceholder'];
      if (ph !== undefined) el.placeholder = ph;
    });

    // Update toggle button state
    document.querySelectorAll('.lang-toggle').forEach(btn => {
      btn.innerHTML = lang === 'ja'
        ? '<b>JP</b> <span style="opacity:0.4">/ EN</span>'
        : '<span style="opacity:0.4">JP /</span> <b>EN</b>';
    });

    // Notify listeners
    window.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  function toggle() {
    applyLang(current === 'ja' ? 'en' : 'ja');
  }

  window.AURA_I18N = { applyLang, toggle, get current() { return current; } };

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.lang-toggle').forEach(btn => {
      btn.addEventListener('click', e => { e.preventDefault(); toggle(); });
    });
    applyLang(current);
  });
})();
