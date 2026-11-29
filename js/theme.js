(function () {
  const root = document.documentElement;
  const button = document.getElementById('theme-toggle');
  const icon = document.getElementById('theme-icon') || button;
  const storageKey = 'plp-theme';
  let savedTheme;

  try {
    savedTheme = localStorage.getItem(storageKey);
  } catch {
    // El tema sigue disponible si el navegador bloquea el almacenamiento.
  }

  function applyTheme(theme) {
    const dark = theme === 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    icon.textContent = dark ? '☀️' : '🌙';
    button.title = dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
    button.setAttribute('aria-label', button.title);
  }

  applyTheme(savedTheme);
  button.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      // La elección se conserva en la página actual.
    }
  });
})();
