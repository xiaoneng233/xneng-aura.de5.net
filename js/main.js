(function () {
  const htmlEl = document.documentElement;
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  function syncThemeUI(theme, themeToggle) {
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

  function initSiteChrome() {
    const themeToggle = document.getElementById("themeToggle");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const socialGroup = document.getElementById("socialGroup");

    function applyTheme(theme) {
      htmlEl.setAttribute("data-theme", theme);
      try {
        localStorage.setItem("theme", theme);
      } catch (e) {}
      syncThemeUI(theme, themeToggle);
    }

    const currentTheme = htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
    syncThemeUI(currentTheme, themeToggle);

    if (themeToggle && !themeToggle.dataset.bound) {
      themeToggle.dataset.bound = "true";
      themeToggle.addEventListener("click", () => {
        const active = htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
        applyTheme(active === "dark" ? "light" : "dark");
      });
    }

    function closeMenu() {
      if (navLinks) navLinks.classList.remove("open");
      if (socialGroup) socialGroup.classList.remove("open");
      if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    }

    if (menuToggle && !menuToggle.dataset.bound) {
      menuToggle.dataset.bound = "true";
      menuToggle.addEventListener("click", () => {
        const nextOpen = !(navLinks && navLinks.classList.contains("open"));
        if (navLinks) navLinks.classList.toggle("open", nextOpen);
        if (socialGroup) socialGroup.classList.toggle("open", nextOpen);
        menuToggle.setAttribute("aria-expanded", String(nextOpen));
      });

      document.querySelectorAll(".site-header a").forEach((link) => {
        link.addEventListener("click", closeMenu);
      });
    }

    return { closeMenu, themeToggle };
  }

  let chromeState = initSiteChrome();

  window.addEventListener("DOMContentLoaded", () => {
    chromeState = initSiteChrome();
  });

  window.addEventListener("pageshow", () => {
    document.body.classList.remove("page-leaving");
    chromeState = initSiteChrome();
    chromeState.closeMenu();
    const latestTheme = htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
    syncThemeUI(latestTheme, chromeState.themeToggle);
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
    chromeState.closeMenu();
    document.body.classList.add("page-leaving");
    setTimeout(() => {
      window.location.href = link.href;
    }, 90);
  });
})();

// 鼠标悬停或触控开始时预取同源站内页面，加快点击后的加载速度
  const prefetchedUrls = new Set();

  function prefetchSameOriginLink(link) {
    if (!link) return;
    const href = link.getAttribute("href");
    if (
      !href ||
      href.startsWith("#") ||
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      link.target === "_blank"
    ) {
      return;
    }

    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin) return;

    const normalized = url.pathname + url.search;
    if (prefetchedUrls.has(normalized)) return;
    prefetchedUrls.add(normalized);

    const hint = document.createElement("link");
    hint.rel = "prefetch";
    hint.href = url.href;
    document.head.appendChild(hint);
  }

  document.addEventListener("pointerenter", (event) => {
    const link = event.target.closest("a");
    if (link) prefetchSameOriginLink(link);
  }, true);

  document.addEventListener("touchstart", (event) => {
    const link = event.target.closest("a");
    if (link) prefetchSameOriginLink(link);
  }, { passive: true });