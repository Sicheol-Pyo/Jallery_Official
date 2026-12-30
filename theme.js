(() => {
  const storageKey = "jallery-site-theme";
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const page = document.documentElement;
  const browserColor = document.querySelector('meta[name="theme-color"]');
  let selectedTheme;
  let toggle;

  try {
    const savedTheme = window.localStorage.getItem(storageKey);
    if (savedTheme === "light" || savedTheme === "dark") {
      selectedTheme = savedTheme;
    }
  } catch {
    selectedTheme = undefined;
  }

  function applyTheme() {
    const dark = selectedTheme ? selectedTheme === "dark" : systemTheme.matches;
    page.dataset.theme = dark ? "dark" : "light";
    browserColor.content = dark ? "#1c1b1a" : "#efe4d1";
    toggle?.setAttribute("aria-pressed", String(dark));
  }

  applyTheme();
  systemTheme.addEventListener("change", applyTheme);

  document.addEventListener("DOMContentLoaded", () => {
    toggle = document.querySelector(".theme-toggle");
    applyTheme();
    toggle.hidden = false;

    toggle.addEventListener("click", () => {
      selectedTheme = page.dataset.theme === "dark" ? "light" : "dark";
      applyTheme();
      try {
        window.localStorage.setItem(storageKey, selectedTheme);
      } catch {}
    });
  });
})();
