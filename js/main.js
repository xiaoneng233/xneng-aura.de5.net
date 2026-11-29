(function () {
  const translations = {
    zh: {
      htmlLang: "zh-CN",
      pageTitle: "学神小能 - 个人主页",
      pageDesc: "学神小能的个人主页，欢迎关注我的 Bilibili、YouTube、GitHub 或加入我的 Discord 服务器！",
      name: "学神小能",
      navAria: "主导航",
      navAbout: "关于我",
      navProjects: "作品与日常",
      langToggleText: "EN",
      langToggleAria: "切换到英文",
      themeToggleAria: "切换深浅色主题",
      themeDark: "深色模式",
      themeLight: "浅色模式",
      menu: "菜单",
      menuToggleAria: "展开或收起菜单",
      eyebrow: "个人主页",
      heroGreeting: "你好，我是 ",
      heroLead: "这里记录我的创作、折腾与日常分享。喜欢做有趣的小工具、写代码、剪辑视频，也喜欢在社区里和大家交流。",
      ctaDiscord: "加入 Discord Server",
      ctaProjects: "看看我在做什么",
      quickCardAria: "快速跳转卡片",
      findMeTitle: "找到我",
      findMeDesc: "点击下方按钮直接前往对应平台主页：",
      linkBiliDesc: "视频动态与长片投稿 →",
      linkYtDesc: "频道合集与日常记录 →",
      linkDcDesc: "聊天、语音与交流社区 →",
      linkGhDesc: "开源代码与项目仓库 →",
      aboutTitle: "关于我",
      aboutDesc: "保持好奇心，把零散的想法变成看得见、玩得起来的作品。欢迎随时通过上方社交按钮找到我。",
      projectsTitle: "作品与日常",
      card1Title: "独立开发与小工具",
      card1Desc: "动手做游戏、实用脚本与网页小项目，享受从零搭出原型到打磨细节的过程。",
      card2Title: "音视频与剪辑折腾",
      card2Desc: "记录创作过程、教程分享与趣味剪辑，主要发布在 Bilibili 与 YouTube。",
      card3Title: "社区与闲聊空间",
      card3Desc: "Discord Server 是平时交流想法、分享灵感和一起玩耍的基地，欢迎加入。",
      footerOwner: "学神小能 (Xiaoneng233). 保留所有权利。"
    },
    en: {
      htmlLang: "en",
      pageTitle: "Xiaoneng233 - Personal Homepage",
      pageDesc: "Xiaoneng233's personal homepage. Connect with me on Bilibili, YouTube, GitHub, or join my Discord Server!",
      name: "Xiaoneng233",
      navAria: "Main navigation",
      navAbout: "About",
      navProjects: "Projects",
      langToggleText: "中文",
      langToggleAria: "Switch to Chinese",
      themeToggleAria: "Toggle light or dark theme",
      themeDark: "Dark",
      themeLight: "Light",
      menu: "Menu",
      menuToggleAria: "Toggle navigation menu",
      eyebrow: "PERSONAL HOMEPAGE",
      heroGreeting: "Hi, I'm ",
      heroLead: "A space for my creations, tech experiments, and daily highlights. I love building fun tools, coding, editing videos, and hanging out with the community.",
      ctaDiscord: "Join Discord Server",
      ctaProjects: "See What I'm Building",
      quickCardAria: "Quick links",
      findMeTitle: "Find Me",
      findMeDesc: "Jump straight to my profiles and community:",
      linkBiliDesc: "Videos & updates →",
      linkYtDesc: "Channel & highlights →",
      linkDcDesc: "Chat, voice & community →",
      linkGhDesc: "Open-source code & repos →",
      aboutTitle: "About Me",
      aboutDesc: "Staying curious and turning scattered ideas into things you can see and play with. Feel free to reach out through any of the links above.",
      projectsTitle: "Projects & Life",
      card1Title: "Indie Dev & Tools",
      card1Desc: "Building games, handy scripts, and small web projects — from initial prototype to final polish.",
      card2Title: "Videos & Creative Edits",
      card2Desc: "Sharing creative workflows, tutorials, and fun edits across Bilibili and YouTube.",
      card3Title: "Community & Hangout",
      card3Desc: "My Discord Server is the go-to spot to share ideas, swap inspiration, and hang out together.",
      footerOwner: "Xiaoneng233. All rights reserved."
    }
  };

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const htmlEl = document.documentElement;
  const metaDesc = document.querySelector('meta[name="description"]');
  const themeToggle = document.getElementById("themeToggle");
  const langToggle = document.getElementById("langToggle");

  let currentLang = localStorage.getItem("lang");
  if (currentLang !== "zh" && currentLang !== "en") {
    const browserLang = (navigator.language || "zh").toLowerCase();
    currentLang = browserLang.startsWith("zh") ? "zh" : "en";
  }

  let currentTheme = localStorage.getItem("theme");
  if (currentTheme !== "dark" && currentTheme !== "light") {
    currentTheme =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
  }

  function updateThemeButtonText() {
    if (!themeToggle) return;
    const dict = translations[currentLang];
    themeToggle.textContent = currentTheme === "dark" ? dict.themeLight : dict.themeDark;
  }

  function applyTheme(theme) {
    currentTheme = theme;
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    updateThemeButtonText();
  }

  function applyLang(lang) {
    currentLang = lang;
    const dict = translations[lang];
    htmlEl.setAttribute("lang", dict.htmlLang);
    localStorage.setItem("lang", lang);

    document.title = dict.pageTitle;
    if (metaDesc) {
      metaDesc.setAttribute("content", dict.pageDesc);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key && dict[key] !== undefined) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    if (langToggle) {
      langToggle.textContent = dict.langToggleText;
    }

    updateThemeButtonText();
  }

  applyTheme(currentTheme);
  applyLang(currentLang);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLang(currentLang === "zh" ? "en" : "zh");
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
