(function () {
  const path = window.location.pathname;
  const inSubdir =
    path.includes("/videos/") ||
    path.includes("/community/") ||
    path.endsWith("/videos") ||
    path.endsWith("/community");

  const prefix = inSubdir ? "../" : "./";
  const homeHref = inSubdir ? "../index.html" : "./index.html";
  const videosHref = inSubdir ? "../videos/" : "./videos/";
  const communityHref = inSubdir ? "../community/" : "./community/";

  const isVideosPage = path.includes("/videos");
  const isCommunityPage = path.includes("/community");
  const isHomePage = !isVideosPage && !isCommunityPage;

  const links = {
    github: "https://github.com/xiaoneng233",
    bilibili: "https://space.bilibili.com/1996138719",
    youtube: "https://www.youtube.com/@xiaoneng233",
    discord: "https://discord.gg/d6mM3H3jTJ"
  };

  function renderHeader() {
    if (document.querySelector("header.site-header")) return;

    const header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML = `
      <div class="container nav-inner">
        <div class="nav-left">
          <a href="${homeHref}" class="brand">
            <img src="${prefix}assets/avatar.png" alt="学神小能" class="brand-avatar" />
            <span class="brand-name">学神小能</span>
          </a>
          <nav class="nav-links" id="navLinks" aria-label="主导航">
            <a href="${homeHref}" class="${isHomePage ? "active-nav" : ""}">主页</a>
            <a href="${videosHref}" class="${isVideosPage ? "active-nav" : ""}">代表作视频</a>
            <a href="${communityHref}" class="${isCommunityPage ? "active-nav" : ""}">Discord 社区</a>
          </nav>
        </div>

        <div class="nav-right">
          <div class="social-group" id="socialGroup">
            <a class="social-btn gh" href="${links.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a class="social-btn bili" href="${links.bilibili}" target="_blank" rel="noopener noreferrer">Bilibili</a>
            <a class="social-btn yt" href="${links.youtube}" target="_blank" rel="noopener noreferrer">YouTube</a>
            <a class="social-btn dc" href="${links.discord}" target="_blank" rel="noopener noreferrer">Discord</a>
          </div>
          <div class="header-actions">
            <button type="button" class="theme-toggle" id="themeToggle" aria-label="切换深浅色主题">
              深色模式
            </button>
            <button type="button" class="menu-toggle" id="menuToggle" aria-label="展开或收起菜单" aria-expanded="false">
              菜单
            </button>
          </div>
        </div>
      </div>
    `;

    document.body.prepend(header);
  }

  function renderFooter() {
    if (document.querySelector("footer.site-footer")) return;

    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container footer-inner">
        <div class="footer-left">
          <span>© 2026 xiaoneng233. All rights reserved.</span>
        </div>
        <div class="footer-right">
          <div class="footer-links">
            <a href="${links.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="${links.bilibili}" target="_blank" rel="noopener noreferrer">Bilibili</a>
            <a href="${links.youtube}" target="_blank" rel="noopener noreferrer">YouTube</a>
            <a href="${links.discord}" target="_blank" rel="noopener noreferrer">Discord</a>
          </div>
        </div>
      </div>
    `;

    document.body.append(footer);
  }

  renderHeader();
  renderFooter();
})();