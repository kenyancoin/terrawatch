(function () {
  const KEY = 'tw_theme';
  const root = document.documentElement;

  const applyTheme = mode => {
    const isDark = mode === 'dark';
    root.classList.toggle('dark-emerald', isDark);
    localStorage.setItem(KEY, isDark ? 'dark' : 'light');
    const btn = document.getElementById('themeToggle');
    if (btn) {
      btn.textContent = isDark ? '☀️' : '🌙';
      btn.title = isDark ? 'Switch to Light Mode' : 'Switch to Dark Emerald Mode';
      btn.setAttribute('aria-label', btn.title);
    }
  };

  // Apply saved theme immediately
  const saved = localStorage.getItem(KEY) || 'light';
  applyTheme(saved);

  const nav = document.getElementById('navLinks');
  if (nav && !document.getElementById('themeToggle')) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'themeToggle';
    btn.className = 'theme-toggle';
    btn.addEventListener('click', () => {
      const next = root.classList.contains('dark-emerald') ? 'light' : 'dark';
      applyTheme(next);
    });
    nav.appendChild(btn);
    applyTheme(saved);
  }
})();
