(function () {
  const translations = {
    zh: {
      pageTitle: "学神小能 | Xiaoneng233 / DANenG",
      brand: "学神小能",
      navAbout: "关于我",
      navProjects: "探索与日常",
      menuBtn: "菜单",
      themeToDark: "深色模式",
      themeToLight: "浅色模式",
      langToggleBtn: "EN",
      eyebrow: "PERSONAL HOMEPAGE · XIAONENG233 / DANENG",
      heroGreeting: "你好，我是",
      heroName: "学神小能",
      akaLine: "英文名：Xiaoneng233 / DANenG",
      heroLead: "欢迎来到我的个人空间。这里汇总了我的视频频道、开源代码仓库与交流社区，欢迎随时点击按钮找到我。",
      ctaDiscord: "加入 Discord Server",
      ctaGithub: "访问 GitHub 主页",
      quickTitle: "找到我",
      quickDesc: "点击下方卡片直达各个平台主页：",
      biliSub: "视频动态、日常折腾与投稿 →",
      ytSub: "@xiaoneng233 频道与合集 →",
      dcSub: "加入服务器一起聊天与交流 →",
      ghSub: "开源项目、代码仓库与网站源码 →",
      aboutTitle: "关于我",
      aboutIntro: "我是学神小能（Xiaoneng233 / DANenG），喜欢折腾编程开发、游戏制作、音视频创作与各种有趣的技术小项目。保持好奇，持续创造。",
      projectsTitle: "探索与日常",
      card1Title: "代码与独立项目",
      card1Desc: "在 GitHub 分享个人项目、实用工具、网页与游戏开发相关代码。",
      card2Title: "视频创作与记录",
      card2Desc: "在 Bilibili 与 YouTube 发布视频内容，记录创作过程与灵感分享。",
      card3Title: "社区与即时交流",
      card3Desc: "欢迎加入我的 Discord Server，和大家一起讨论想法、联机与闲聊。",
      footerName: "学神小能 (Xiaoneng233 / DANenG)"
    },
    en: {
      pageTitle: "Xiaoneng233 / DANenG — Personal Homepage",
      brand: "Xiaoneng233",
      navAbout: "About",
      navProjects: "Highlights",
      menuBtn: "Menu",
      themeToDark: "Dark",
      themeToLight: "Light",
      langToggleBtn: "中文",
      eyebrow: "PERSONAL HOMEPAGE · 学神小能",
      heroGreeting: "Hi, I'm ",
      heroName: "Xiaoneng233",
      akaLine: "Also known as DANenG · 学神小能",
      heroLead: "Welcome to my personal corner on the web. Explore my video channels, GitHub repositories, and Discord community using the links above.",
      ctaDiscord: "Join Discord Server",
      ctaGithub: "Visit GitHub",
      quickTitle: "Find Me Online",
      quickDesc: "Jump directly to my official profiles and community:",
      biliSub: "Videos, updates & creative logs →",
      ytSub: "@xiaoneng233 channel & playlists →",
      dcSub: "Chat, hang out & connect on Discord →",
      ghSub: "Open-source repos, tools & site code →",
      aboutTitle: "About Me",
      aboutIntro: "I'm Xiaoneng233 (DANenG / 学神小能). I enjoy coding, game development, audio/video creation, and building fun side projects. Always curious, always creating.",
      projectsTitle: "What I Do",
      card1Title: "Code & Side Projects",
      card1Desc: "Sharing personal projects, utilities, web pages, and game dev experiments on GitHub.",
      card2Title: "Video & Content Creation",
      card2Desc: "Posting creative videos, showcases, and behind-the-scenes logs on Bilibili and YouTube.",
      card3Title: "Community & Chat",
      card3Desc: "Hop into my Discord Server to share ideas, play together, and hang out.",
      footerName: "Xiaoneng233 / DANenG (学神小能)"
    }
  };

  const htmlEl = document.documentElement;
  const yearEl = document.getElementById("year");
  const themeToggle = document.getElementById("themeToggle");
  const langToggle = document.getElementById("langToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  let currentLang = localStorage.getItem("lang");
  if (currentLang !== "zh" && currentLang !== "en") {
    currentLang = navigator.language && navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
  }

  let currentTheme = localStorage.getItem("theme");
  if (currentTheme !== "dark" && currentTheme !== "light") {
    currentTheme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function updateThemeButton() {
    if (!themeToggle) return;
    const dict = translations[currentLang];
    themeToggle.textContent = currentTheme === "dark" ? dict.themeToLight : dict.themeToDark;
  }

  function applyTheme(theme) {
    currentTheme = theme;
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    updateThemeButton();
  }

  function applyLang(lang) {
    currentLang = lang;
    const dict = translations[lang];
    htmlEl.setAttribute("data-lang", lang);
    htmlEl.setAttribute("lang", lang === "zh" ? "zh-CN" : "en");
    localStorage.setItem("lang", lang);
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    if (langToggle) {
      langToggle.textContent = dict.langToggleBtn;
    }
    updateThemeButton();
  }

  applyLang(currentLang);
  applyTheme(currentTheme);

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLang(currentLang === "zh" ? "en" : "zh");
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });
  }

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
})();
