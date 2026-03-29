const themeToggle = document.querySelector('.theme-toggle');
const root = document.documentElement;
const storageKey = 'netflix-theme';

function applyTheme(theme) {
  if (theme === 'light') {
    root.classList.add('light-theme');
    themeToggle.textContent = 'Modo escuro';
    themeToggle.setAttribute('aria-label', 'Ativar modo escuro');
  } else {
    root.classList.remove('light-theme');
    themeToggle.textContent = 'Modo claro';
    themeToggle.setAttribute('aria-label', 'Ativar modo claro');
  }
}

function getStoredTheme() {
  return localStorage.getItem(storageKey);
}

function getPreferredTheme() {
  const stored = getStoredTheme();
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function toggleTheme() {
  const nextTheme = root.classList.contains('light-theme') ? 'dark' : 'light';
  applyTheme(nextTheme);
  localStorage.setItem(storageKey, nextTheme);
}

applyTheme(getPreferredTheme());

if (themeToggle) {
  themeToggle.addEventListener('click', toggleTheme);
}


