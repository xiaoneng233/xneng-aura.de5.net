(function () {
  const htmlEl = document.documentElement;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  let widgetSwitchTimer = null;

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch (e) {}
    const attrTheme = htmlEl.getAttribute("data-theme");
    if (attrTheme === "dark" || attrTheme === "light") return attrTheme;
    try {
      if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        return "dark";
      }
    } catch (e) {}
    return "light";
  }

  function setWidgetThemeSmooth(widgetEl, targetWidgetTheme, delayMs) {
    if (!widgetEl) return;
    if (widgetSwitchTimer) {
      clearTimeout(widgetSwitchTimer);
      widgetSwitchTimer = null;
    }

    const boxEl = widgetEl.closest(".discord-widget-box");
    const applySrc = () => {
      try {
        const url = new URL(widgetEl.src);
        if (url.searchParams.get("theme") !== targetWidgetTheme) {
          url.searchParams.set("theme", targetWidgetTheme);
          widgetEl.src = url.toString();
        }
      } catch (e) {}
      if (boxEl) {
        boxEl.classList.remove("is-switching");
      }
    };

    if (delayMs > 0) {
      if (boxEl) boxEl.classList.add("is-switching");
      widgetSwitchTimer = setTimeout(applySrc, delayMs);
    } else {
      applySrc();
    }
  }

  function syncThemeUI(theme, themeToggle, options) {
    const opts = options || {};
    htmlEl.setAttribute("data-theme", theme);

    if (themeToggle) {
      themeToggle.textContent = theme === "dark" ? "浅色模式" : "深色模式";
    }
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#121417" : "#faf7f2");
    }

    const discordWidget = document.getElementById("discordWidget");
    if (discordWidget) {
      if (theme === "dark") {
        setWidgetThemeSmooth(discordWidget, "light", 0);
        setWidgetThemeSmooth(discordWidget, "dark", opts.immediateDark ? 60 : 260);
      } else {
        setWidgetThemeSmooth(discordWidget, "light", opts.softLight ? 120 : 0);
      }
    }
  }

  function initSiteChrome(options) {
    const themeToggle = document.getElementById("themeToggle");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const socialGroup = document.getElementById("socialGroup");

    const activeTheme = getSavedTheme();
    try {
      localStorage.setItem("theme", activeTheme);
    } catch (e) {}
    syncThemeUI(activeTheme, themeToggle, options);

    if (themeToggle && !themeToggle.dataset.bound) {
      themeToggle.dataset.bound = "true";
      themeToggle.addEventListener("click", () => {
        const current = htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
        const nextTheme = current === "dark" ? "light" : "dark";
        try {
          localStorage.setItem("theme", nextTheme);
        } catch (e) {}
        syncThemeUI(nextTheme, themeToggle, { softLight: nextTheme === "light" });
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

  let chromeState = initSiteChrome({ immediateDark: true });

  window.addEventListener("DOMContentLoaded", () => {
    chromeState = initSiteChrome({ immediateDark: true });
  });

  window.addEventListener("pageshow", () => {
    document.body.classList.remove("page-leaving");
    chromeState = initSiteChrome({ immediateDark: true });
    chromeState.closeMenu();
  });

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
    }, 75);
  });
})();