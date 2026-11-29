(function () {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");

  function syncThemeButton(theme) {
    if (themeToggle) {
      themeToggle.textContent = theme === "dark" ? "浅色模式" : "深色模式";
    }
  }

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
    syncThemeButton(theme);
  }

  const currentTheme = htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
  syncThemeButton(currentTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const active = htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(active === "dark" ? "light" : "dark");
    });
  }

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  window.addEventListener("pageshow", () => {
    document.body.classList.remove("page-leaving");
    const latestTheme = htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
    syncThemeButton(latestTheme);
  });

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) return;

    const href = link.getAttribute("href");
    if (
      !href ||
      href.startsWith("#") ||
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      link.target === "_blank" ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin) return;

    event.preventDefault();
    document.body.classList.add("page-leaving");
    setTimeout(() => {
      window.location.href = link.href;
    }, 150);
  });
})();