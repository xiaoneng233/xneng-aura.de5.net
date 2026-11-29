(function () {
  const htmlEl = document.documentElement;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  let widgetSwitchTimer = null;
  let ignoreNextPopstate = false;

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
    if (themeToggle) {
      themeToggle.textContent = theme === "dark" ? "浅色模式" : "深色模式";
    }
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#121417" : "#faf7f2");
    }

    const discordWidget = document.getElementById("discordWidget");
    if (discordWidget) {
      if (theme === "dark") {
        // 深色模式下先保持/切到浅色，再平滑过渡成深色
        setWidgetThemeSmooth(discordWidget, "light", 0);
        setWidgetThemeSmooth(discordWidget, "dark", opts.immediateDark ? 60 : 260);
      } else {
        // 浅色模式直接变回浅色
        setWidgetThemeSmooth(discordWidget, "light", opts.softLight ? 120 : 0);
      }
    }
  }

  function initSiteChrome() {
    const themeToggle = document.getElementById("themeToggle");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const socialGroup = document.getElementById("socialGroup");

    function applyTheme(theme, options) {
      htmlEl.setAttribute("data-theme", theme);
      try {
        localStorage.setItem("theme", theme);
      } catch (e) {}
      syncThemeUI(theme, themeToggle, options);
    }

    const currentTheme = htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
    syncThemeUI(currentTheme, themeToggle, { immediateDark: true });

    if (themeToggle && !themeToggle.dataset.bound) {
      themeToggle.dataset.bound = "true";
      themeToggle.addEventListener("click", () => {
        const active = htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
        const nextTheme = active === "dark" ? "light" : "dark";
        applyTheme(nextTheme, { softLight: nextTheme === "light" });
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

    return { closeMenu, themeToggle, applyTheme };
  }

  let chromeState = initSiteChrome();

  // 压入一个当前页历史记录，便于点击“返回”时留在当前页并切回浅色
  try {
    if (window.history && window.history.state !== "stay-here-light") {
      window.history.pushState("stay-here-light", "", window.location.href);
    }
  } catch (e) {}

  window.addEventListener("popstate", () => {
    if (ignoreNextPopstate) {
      ignoreNextPopstate = false;
      return;
    }
    try {
      ignoreNextPopstate = true;
      window.history.pushState("stay-here-light", "", window.location.href);
    } catch (e) {}

    // 不离开当前页面，直接在本页面变成浅色
    document.body.classList.remove("page-leaving");
    chromeState = initSiteChrome();
    chromeState.applyTheme("light", { softLight: false });
  });

  window.addEventListener("DOMContentLoaded", () => {
    chromeState = initSiteChrome();
  });

  window.addEventListener("pageshow", () => {
    document.body.classList.remove("page-leaving");
    chromeState = initSiteChrome();
    chromeState.closeMenu();
    const latestTheme = htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
    syncThemeUI(latestTheme, chromeState.themeToggle, { immediateDark: true });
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