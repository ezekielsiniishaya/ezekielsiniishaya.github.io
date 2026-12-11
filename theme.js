(() => {
  const storageKey = "portfolio-theme";
  const validThemes = ["system", "light", "dark"];
  let theme = "system";

  try {
    const saved = localStorage.getItem(storageKey);
    if (validThemes.includes(saved)) theme = saved;
  } catch {
    // The theme can still be changed for this page when storage is unavailable.
  }

  function applyTheme(value) {
    document.documentElement.dataset.theme = value;
  }

  applyTheme(theme);

  document.addEventListener("DOMContentLoaded", () => {
    const select = document.querySelector("[data-theme-select]");
    if (!select) return;

    select.value = theme;
    select.closest("label").hidden = false;
    select.addEventListener("change", () => {
      applyTheme(select.value);
      try {
        localStorage.setItem(storageKey, select.value);
      } catch {
        // Keep the selected theme for this page.
      }
    });
  });
})();
