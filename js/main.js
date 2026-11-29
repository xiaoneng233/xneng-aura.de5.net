(function () {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  function syncThemeUI(theme) {
    if (themeToggle) {
      themeToggle.textContent = theme === "dark" ? "浅色模式" : "深色模式";
    }
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#121417" : "#faf7f2");
    }
    const discordWidget = document.getElementById("discordWidget");
    if (discordWidget) {
      try {
        const widgetUrl = new URL(discordWidget.src);
        widgetUrl.searchParams.set("theme", theme === "dark" ? "dark" : "light");
        if (discordWidget.src !== widgetUrl.toString()) {
          discordWidget.src = widgetUrl.toString();
        }
      } catch (e) {}
    }
  }

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
    syncThemeUI(theme);
  }

  const currentTheme = htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
  syncThemeUI(currentTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const active = htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(active === "dark" ? "light" : "dark");
    });
  }

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  function closeMenu() {
    if (navLinks && menuToggle) {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  window.addEventListener("pageshow", () => {
    document.body.classList.remove("page-leaving");
    closeMenu();
    const latestTheme = htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
    syncThemeUI(latestTheme);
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
    closeMenu();
    document.body.classList.add("page-leaving");
    setTimeout(() => {
      window.location.href = link.href;
    }, 90);
  });
})();