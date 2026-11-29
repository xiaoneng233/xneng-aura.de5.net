(function () {
  const translations = {
    zh: {
      pageTitle: "学神小能 | Xiaoneng233 — 个人主页",
      brand: "学神小能",
      navAbout: "关于我",
      navProjects: "作品与日常",
      langBtn: "EN",
      menuBtn: "菜单",
      darkMode: "深色模式",
      lightMode: "浅色模式",
      eyebrow: "PERSONAL HOMEPAGE",
      heroTitle: "你好，我是 <span>学神小能</span>",
      heroAlias: "英文名：Xiaoneng233 / DANenG",
      heroLead: "这里记录我的创作、折腾与日常分享。喜欢做有趣的小工具、写代码、剪辑视频，也喜欢在社区里和大家交流。",
      ctaDiscord: "加入 Discord Server",
      ctaExplore: "看看我在做什么",
      findMeTitle: "找到我",
      findMeDesc: "点击下方按钮直接前往对应平台主页：",
      biliDesc: "视频动态与长片投稿 →",
      ytDesc: "频道合集与日常记录 →",
      dcDesc: "聊天、语音与交流社区 →",
      ghDesc: "开源仓库与代码项目 →",
      aboutTitle: "关于我",
      aboutIntro: "我是学神小能（Xiaoneng233 / DANenG）。保持好奇心，把零散的想法变成看得见、玩得起来的作品。欢迎随时通过上方社交按钮找到我。",
      projectsTitle: "作品与日常",
      card1Title: "独立开发与小工具",
      card1Desc: "动手做游戏、实用脚本与网页小项目，享受从零搭出原型到打磨细节的过程。",
      card2Title: "音视频与剪辑折腾",
      card2Desc: "记录创作过程、教程分享与趣味剪辑，主要发布在 Bilibili 与 YouTube。",
      card3Title: "社区与开源交流",
      card3Desc: "在 Discord Server 一起聊天开黑，也会把有意思的代码项目放在 GitHub 上分享。",
      footerName: "学神小能 (Xiaoneng233 / DANenG)"
    },
    en: {
      pageTitle: "Xiaoneng233 (DANenG) | 学神小能 — Personal Homepage",
      brand: "Xiaoneng233",
      navAbout: "About",
      navProjects: "Projects & Life",
      langBtn: "中文",
      menuBtn: "Menu",
      darkMode: "Dark",
      lightMode: "Light",
      eyebrow: "PERSONAL HOMEPAGE",
      heroTitle: "Hi, I'm <span>Xiaoneng233</span>",
      heroAlias: "Also known as DANenG · 学神小能",
      heroLead: "Welcome to my corner on the web. I enjoy building fun tools, coding, editing videos, and hanging out with the community.",
      ctaDiscord: "Join Discord Server",
      ctaExplore: "Explore My Work",
      findMeTitle: "Find Me Online",
      findMeDesc: "Click any platform below to visit my profile or community:",
      biliDesc: "Videos & updates on Bilibili →",
      ytDesc: "Channel uploads & playlists →",
      dcDesc: "Chat, voice & community hub →",
      ghDesc: "Open-source repos & code →",
      aboutTitle: "About Me",
      aboutIntro: "I'm Xiaoneng233 (DANenG / 学神小能). Driven by curiosity, I love turning scattered ideas into playable, tangible projects. Feel free to connect via any of the links above.",
      projectsTitle: "Projects & Daily Stuff",
      card1Title: "Indie Dev & Utilities",
      card1Desc: "Building games, handy scripts, and web experiments from scratch to polished prototypes.",
      card2Title: "Audio, Video & Editing",
      card2Desc: "Sharing creative workflows, tutorials, and edits across Bilibili and YouTube.",
      card3Title: "Community & Open Source",
      card3Desc: "Hanging out on my Discord Server and sharing code projects on GitHub.",
      footerName: "Xiaoneng233 / DANenG (学神小能)"
    }
  };

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const langToggle = document.getElementById("langToggle");

  let currentLang = localStorage.getItem("lang") === "en" ? "en" : "zh";
  let currentTheme = localStorage.getItem("theme");

  if (currentTheme !== "dark" && currentTheme !== "light") {
    currentTheme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function updateThemeButtonText() {
    if (!themeToggle) return;
    const dict = translations[currentLang];
    themeToggle.textContent = currentTheme === "dark" ? dict.lightMode : dict.darkMode;
  }

  function applyTheme(theme) {
    currentTheme = theme;
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    updateThemeButtonText();
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("lang", lang);
    htmlEl.setAttribute("lang", lang === "zh" ? "zh-CN" : "en");

    const dict = translations[lang];
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key && dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    if (langToggle) {
      langToggle.textContent = dict.langBtn;
    }

    updateThemeButtonText();
  }

  applyTheme(currentTheme);
  applyLanguage(currentLang);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLanguage(currentLang === "zh" ? "en" : "zh");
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
})();
