/* ==========================================================================
   CHAC 站点脚本：共享骨架渲染 + 交互行为
   无依赖，经典脚本，支持 file:// 直接打开
   ========================================================================== */
(function () {
  "use strict";

  var CHAC = window.CHAC = window.CHAC || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------
     路径工具：子目录页面（product/ news/）需要回退一级
  ------------------------------------------------------------------ */
  var inSubdir = /\/(product|news)\//.test(location.pathname);
  function root() { return inSubdir ? "../" : ""; }
  CHAC.root = root;

  function img(name) { return root() + "assets/images/" + name; }
  CHAC.img = img;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  CHAC.esc = esc;

  /* ------------------------------------------------------------------
     SVG 图标库
  ------------------------------------------------------------------ */
  CHAC.icons = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.7 2.6 4 5.7 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.7-4-9s1.3-6.4 4-9z"/></svg>',
    caret: '<svg class="caret" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    carRight: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',
    arrowRight: '<svg class="ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H4m6-6-6 6 6 6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-3.6 4.4-5.5 8-5.5s6.5 1.9 8 5.5"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H4l2.5-2.5A8 8 0 1 1 21 12z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg>',
    wechat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 4C5.9 4 3 6.4 3 9.4c0 1.7.9 3.2 2.4 4.2L4.7 16l2.6-1.3c.7.2 1.4.3 2.2.3h.4a5 5 0 0 1-.1-1c0-3 2.8-5.4 6.2-5.4h.4C15.7 6 12.9 4 9.5 4z"/><path d="M21 14.6c0-2.4-2.3-4.4-5.2-4.4s-5.2 2-5.2 4.4 2.3 4.4 5.2 4.4c.6 0 1.2-.1 1.8-.3l2.2 1.1-.6-2a4.2 4.2 0 0 0 1.8-3.2z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8.5 11h5M11 8.5v5"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m0 0 4-4m-4 4-4-4M4 19h16"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9z"/><path d="M13 3v6h6"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="5.5"/><path d="m8.8 13.5-1.8 7 5-2.6 5 2.6-1.8-7"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="4" y="6" width="16" height="14" rx="2"/><path d="M8 3v4m8-4v4M4 11h16"/></svg>',
    up: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7h2.4l.4-2.9h-2.8V9.2c0-.8.3-1.4 1.5-1.4h1.4V5.2c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.2H8v2.9h2.5v7z"/></svg>',
    in: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.5 8.8H3.6V21h2.9zM5 7.4a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4zM21 13.8c0-3.3-1.8-5.2-4.3-5.2a3.7 3.7 0 0 0-3.3 1.8V8.8h-2.9V21h2.9v-6.3c0-1.7.8-2.8 2.2-2.8s2.2 1 2.2 2.8V21H21z"/></svg>',
    yt: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 8.2a2.5 2.5 0 0 0-1.8-1.8C18.2 6 12 6 12 6s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 8.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 3.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-3.8zM10 14.7V9.3l5.2 2.7z"/></svg>',
    mission: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/></svg>',
    vision: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    values: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5 14.6 9l5.9.6-4.4 4 1.2 5.8L12 16.5l-5.3 2.9 1.2-5.8-4.4-4L9.4 9z"/></svg>',
    bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 18v-1.6c0-1-.5-1.8-1.2-2.6a6 6 0 1 1 7.4 0c-.7.8-1.2 1.7-1.2 2.6V18"/><path d="M9.5 21h5M10.5 18h3"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.64 8.9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.06a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55h.06a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.06a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1.05z"/></svg>',
    ship: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17c.6.6 1.3 1 2.2 1s1.6-.4 2.2-1c.6.6 1.3 1 2.2 1s1.6-.4 2.2-1c.6.6 1.3 1 2.2 1s1.6-.4 2.2-1c.6.6 1.3 1 2.2 1s1.6-.4 2.2-1"/><path d="M4 17v-2l1.5-5H19l1.5 5v2"/><path d="M12 10V5m0 0h3.5l1 2.5"/></svg>',
    logo: null /* 由 buildLogo 生成 */
  };

  /* 品牌标（原创绘制：CHAC 字标 + 创奇） */
  CHAC.logo = function (height) {
    return '<svg viewBox="0 0 176 60" height="' + (height || 46) + '" role="img" aria-label="CHAC 创奇电气">' +
      '<text x="0" y="40" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="38" letter-spacing="1" fill="#1a3968">CHAC</text>' +
      '<rect x="118" y="14" width="3.4" height="30" rx="1.7" fill="#2f6bc0"/>' +
      '<text x="128" y="30" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-weight="700" font-size="17" fill="#1a3968">创奇</text>' +
      '<text x="128" y="47" font-family="Arial, sans-serif" font-size="8.2" letter-spacing="2.6" fill="#5c6675">ELECTRIC</text>' +
      '</svg>';
  };

  /* ------------------------------------------------------------------
     骨架渲染：头部 / 搜索层 / 悬浮挂件 / 页脚
  ------------------------------------------------------------------ */
  var NAV = [
    { t: "网站首页", u: "index.html" },
    {
      t: "关于我们", u: "about.html", sub: [
        { t: "公司简介", u: "about.html#profile" },
        { t: "发展历程", u: "about.html#history" },
        { t: "荣誉资质", u: "about.html#honors" },
        { t: "企业文化", u: "about.html#culture" }
      ]
    },
    { t: "企业优势", u: "about.html#advantage" },
    {
      t: "产品中心", u: "products.html", sub: (function () {
        return CHAC.series.map(function (s) { return { t: s.name, u: "products.html?cat=" + s.id }; });
      })()
    },
    {
      t: "媒体中心", u: "news.html", sub: [
        { t: "企业动态", u: "news.html?cat=企业动态" },
        { t: "荣誉喜报", u: "news.html?cat=荣誉喜报" },
        { t: "产品动态", u: "news.html?cat=产品动态" },
        { t: "企业相册", u: "gallery.html" }
      ]
    },
    { t: "常见问题", u: "faq.html" },
    { t: "联系我们", u: "contact.html" }
  ];

  function currentPath() {
    var p = location.pathname.split("/").pop() || "index.html";
    return p;
  }

  function renderNav() {
    var page = currentPath();
    var q = location.search;
    var html = '<ul>';
    NAV.forEach(function (item) {
      var isCur = page === item.u.split("?")[0].split("#")[0] && !(item.u.indexOf("#") > -1 && page !== "index.html");
      var cur = (page === "index.html" && item.u === "index.html") ||
        (page === item.u) ||
        (item.u === "products.html" && page === "product.html") ||
        (item.u.indexOf("products.html") === 0 && (page === "products.html" || inSubdir && location.pathname.indexOf("/product/") > -1)) ||
        (item.u.indexOf("news.html") === 0 && (page === "news.html" || location.pathname.indexOf("/news/") > -1)) ||
        (item.u === "about.html" && page === "about.html");
      html += '<li' + (item.sub ? ' class="has-sub"' : '') + '>';
      html += '<a class="nav-link" href="' + root() + item.u + '"' + (cur ? ' aria-current="page"' : '') + '>' + esc(item.t) + (item.sub ? CHAC.icons.caret : '') + '</a>';
      if (item.sub) {
        html += '<ul class="sub-menu">';
        item.sub.forEach(function (s) {
          html += '<li><a href="' + root() + s.u + '">' + esc(s.t) + '</a></li>';
        });
        html += '</ul>';
      }
      html += '</li>';
    });
    html += '</ul>';
    return html;
  }

  function buildChrome() {
    /* 头部 */
    var header = document.querySelector(".site-header");
    if (header && !header.dataset.built) {
      header.dataset.built = "1";
      header.innerHTML =
        '<div class="container header-inner">' +
        '  <a class="brand" href="' + root() + 'index.html" aria-label="CHAC 创奇电气 首页">' + CHAC.logo() + '</a>' +
        '  <nav class="main-nav" id="mainNav" aria-label="主导航">' + renderNav() + '</nav>' +
        '  <div class="header-tools">' +
        '    <div class="lang-wrap" id="langWrap">' +
        '      <button class="tool-btn" id="langBtn" aria-haspopup="true" aria-expanded="false" aria-label="语言选择">' + CHAC.icons.globe + '</button>' +
        '      <div class="lang-menu" role="menu">' +
        '        <span class="current" aria-current="true">中文 <small>简体</small></span>' +
        '        <span class="soon">English <small>敬请期待</small></span>' +
        '      </div>' +
        '    </div>' +
        '    <button class="tool-btn" id="searchBtn" aria-label="打开搜索" aria-expanded="false">' + CHAC.icons.search + '</button>' +
        '    <button class="nav-toggle" id="navToggle" aria-label="打开菜单" aria-expanded="false" aria-controls="mainNav"><span class="bars"></span></button>' +
        '  </div>' +
        '</div>';
    }

    /* 搜索层 */
    if (!document.getElementById("searchLayer")) {
      var layer = document.createElement("div");
      layer.className = "search-layer";
      layer.id = "searchLayer";
      layer.innerHTML =
        '<div class="scrim" data-close-search></div>' +
        '<div class="search-panel" role="dialog" aria-modal="true" aria-label="站内搜索">' +
        '  <div class="container">' +
        '    <form class="search-row" id="searchForm" action="' + root() + 'search.html" method="get">' +
        '      <div class="field">' + CHAC.icons.search +
        '        <input type="search" name="q" id="searchInput" placeholder="搜索产品型号、新闻或页面…" autocomplete="off" />' +
        '      </div>' +
        '      <button class="btn btn-primary" type="submit">搜索</button>' +
        '      <button class="tool-btn" type="button" data-close-search aria-label="关闭搜索">' + CHAC.icons.close + '</button>' +
        '    </form>' +
        '    <p class="search-hints">热门：' +
        '      <button type="button" data-q="CQB2">CQB2</button>' +
        '      <button type="button" data-q="漏电">漏电保护</button>' +
        '      <button type="button" data-q="智能">智能断路器</button>' +
        '      <button type="button" data-q="认证">认证出口</button>' +
        '    </p>' +
        '  </div>' +
        '</div>';
      document.body.appendChild(layer);
    }

    /* 悬浮挂件 */
    if (!document.getElementById("floatWidget")) {
      var fw = document.createElement("div");
      fw.className = "float-widget";
      fw.id = "floatWidget";
      fw.innerHTML =
        '<div class="fw-item">' +
        '  <button class="fw-btn" aria-label="拨打电话 0577-27888888" onclick="location.href=\'tel:0577-27888888\'">' + CHAC.icons.phone + '</button>' +
        '  <div class="fw-pop" role="tooltip"><b>服务热线</b><a href="tel:0577-27888888">0577-27888888</a></div>' +
        '</div>' +
        '<div class="fw-item">' +
        '  <button class="fw-btn" id="wechatBtn" aria-label="微信公众号二维码" aria-expanded="false">' + CHAC.icons.wechat + '</button>' +
        '  <div class="fw-pop" role="tooltip">' +
        '    <b>微信公众号</b>' +
        '    <svg class="qr" viewBox="0 0 29 29" role="img" aria-label="二维码占位图，上线前请替换为真实公众号二维码"><rect width="29" height="29" fill="#fff"/><g fill="#1a3968">' +
              '<rect x="1" y="1" width="7" height="7"/><rect x="3" y="3" width="3" height="3" fill="#fff"/><rect x="21" y="1" width="7" height="7"/><rect x="23" y="3" width="3" height="3" fill="#fff"/><rect x="1" y="21" width="7" height="7"/><rect x="3" y="23" width="3" height="3" fill="#fff"/>' +
              '<rect x="10" y="1" width="2" height="2"/><rect x="13" y="2" width="2" height="2"/><rect x="16" y="1" width="2" height="3"/><rect x="10" y="4" width="3" height="2"/><rect x="14" y="5" width="3" height="2"/>' +
              '<rect x="1" y="10" width="2" height="3"/><rect x="4" y="10" width="2" height="2"/><rect x="7" y="11" width="2" height="2"/><rect x="10" y="10" width="4" height="2"/><rect x="15" y="10" width="2" height="4"/><rect x="18" y="10" width="3" height="2"/><rect x="22" y="10" width="2" height="2"/><rect x="25" y="11" width="3" height="2"/>' +
              '<rect x="2" y="14" width="3" height="2"/><rect x="6" y="14" width="2" height="3"/><rect x="10" y="14" width="2" height="2"/><rect x="13" y="15" width="3" height="2"/><rect x="17" y="14" width="2" height="2"/><rect x="20" y="14" width="4" height="2"/><rect x="25" y="14" width="2" height="3"/>' +
              '<rect x="1" y="17" width="2" height="2"/><rect x="5" y="18" width="2" height="2"/><rect x="9" y="17" width="3" height="2"/><rect x="14" y="18" width="2" height="2"/><rect x="18" y="17" width="3" height="3"/><rect x="22" y="18" width="2" height="2"/><rect x="26" y="18" width="2" height="2"/>' +
              '<rect x="10" y="21" width="2" height="2"/><rect x="13" y="21" width="3" height="2"/><rect x="17" y="21" width="2" height="2"/><rect x="21" y="22" width="2" height="2"/><rect x="24" y="21" width="3" height="3"/><rect x="10" y="24" width="2" height="2"/><rect x="14" y="25" width="2" height="2"/><rect x="17" y="24" width="3" height="2"/><rect x="21" y="25" width="2" height="2"/><rect x="25" y="26" width="2" height="2"/>' +
        '    </g></svg>' +
        '    <span class="placeholder-note">演示占位二维码 · 上线前替换</span>' +
        '  </div>' +
        '</div>' +
        '<div class="fw-item">' +
        '  <button class="fw-btn" aria-label="发送邮件 marketing@chac.cc" onclick="location.href=\'mailto:marketing@chac.cc\'">' + CHAC.icons.mail + '</button>' +
        '  <div class="fw-pop" role="tooltip"><b>商务邮箱</b><a href="mailto:marketing@chac.cc">marketing@chac.cc</a></div>' +
        '</div>' +
        '<div class="fw-item fw-top" id="fwTop">' +
        '  <button class="fw-btn" aria-label="回到顶部" id="toTopBtn">' + CHAC.icons.up + '</button>' +
        '</div>';
      document.body.appendChild(fw);
    }

    /* 页脚 */
    var footer = document.querySelector(".site-footer");
    if (footer && !footer.dataset.built) {
      footer.dataset.built = "1";
      footer.innerHTML =
        '<div class="container">' +
        '  <div class="footer-main">' +
        '    <div class="footer-col footer-about">' +
        '      <h3>关于我们</h3>' +
        '      <p>浙江创奇电气股份有限公司始建于 1995 年，总部坐落于「中国电器之都」浙江省温州市乐清市，是一家集研发、制造、销售于一体的国家级专精特新「小巨人」企业。公司专注低压电气领域三十年，主导产品小型断路器年产量突破一亿极，畅销全球市场。</p>' +
        '      <div class="footer-social">' +
        '        <a href="https://www.facebook.com/chacelectricglobal/" target="_blank" rel="noopener" aria-label="Facebook">' + CHAC.icons.fb + '</a>' +
        '        <a href="https://www.linkedin.com/company/chac-electric/" target="_blank" rel="noopener" aria-label="LinkedIn">' + CHAC.icons.in + '</a>' +
        '        <a href="https://www.youtube.com/@CHACElectric-1995" target="_blank" rel="noopener" aria-label="YouTube">' + CHAC.icons.yt + '</a>' +
        '      </div>' +
        '    </div>' +
        '    <div class="footer-col">' +
        '      <h3>快速链接</h3>' +
        '      <div class="footer-links">' +
        '        <a href="' + root() + 'index.html">' + CHAC.icons.carRight + '网站首页</a>' +
        '        <a href="' + root() + 'about.html">' + CHAC.icons.carRight + '关于我们</a>' +
        '        <a href="' + root() + 'products.html">' + CHAC.icons.carRight + '产品中心</a>' +
        '        <a href="' + root() + 'about.html#advantage">' + CHAC.icons.carRight + '企业优势</a>' +
        '        <a href="' + root() + 'news.html">' + CHAC.icons.carRight + '媒体中心</a>' +
        '        <a href="' + root() + 'faq.html">' + CHAC.icons.carRight + '常见问题</a>' +
        '        <a href="' + root() + 'gallery.html">' + CHAC.icons.carRight + '企业相册</a>' +
        '        <a href="' + root() + 'contact.html">' + CHAC.icons.carRight + '联系我们</a>' +
        '      </div>' +
        '    </div>' +
        '    <div class="footer-col">' +
        '      <h3>联系我们</h3>' +
        '      <ul class="footer-contact">' +
        '        <li>' + CHAC.icons.phone + '<a href="tel:0577-27888888">0577-27888888</a></li>' +
        '        <li>' + CHAC.icons.mail + '<a href="mailto:marketing@chac.cc">marketing@chac.cc</a></li>' +
        '        <li>' + CHAC.icons.pin + '<span>浙江省温州市乐清市北白象镇沙洪路 18 号</span></li>' +
        '      </ul>' +
        '    </div>' +
        '  </div>' +
        '  <div class="footer-btm">' +
        '    <span>Copyright © 浙江创奇电气股份有限公司 版权所有</span>' +
        '    <span class="beian-links">' +
        '      <a href="https://beian.miit.gov.cn" target="_blank" rel="noopener">浙ICP备20028282号-1</a>' +
        '      <a class="beian" href="https://beian.mps.gov.cn/#/query/webSearch?code=33038202004154" target="_blank" rel="noopener">' +
        '        <svg viewBox="0 0 14 14" aria-hidden="true"><rect width="14" height="14" rx="2" fill="#2b5eac"/><path d="M7 2.6 10.6 4v3c0 2.3-1.5 4-3.6 4.7C4.9 11 3.4 9.3 3.4 7V4z" fill="#fff"/></svg>' +
        '        浙公网安备 33038202004154号</a>' +
        '    </span>' +
        '  </div>' +
        '</div>';
    }
  }

  /* ------------------------------------------------------------------
     交互行为
  ------------------------------------------------------------------ */
  function initHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;

    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
      var top = document.getElementById("fwTop");
      if (top) top.classList.toggle("show", window.scrollY > 520);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* 移动端菜单 */
    var nav = document.getElementById("mainNav");
    var toggle = document.getElementById("navToggle");
    if (nav && toggle) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
        document.body.style.overflow = open ? "hidden" : "";
      });
      /* 移动端子菜单 */
      nav.querySelectorAll(".has-sub > a").forEach(function (a) {
        a.addEventListener("click", function (e) {
          if (window.innerWidth <= 900 && a.parentElement.classList.contains("has-sub") && a.nextElementSibling) {
            e.preventDefault();
            a.parentElement.classList.toggle("sub-open");
          }
        });
      });
      /* 移动端点击链接后收起 */
      nav.addEventListener("click", function (e) {
        var a = e.target.closest("a");
        if (a && window.innerWidth <= 900 && !a.parentElement.classList.contains("has-sub")) {
          nav.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
          document.body.style.overflow = "";
        }
      });
    }

    /* 语言菜单 */
    var langWrap = document.getElementById("langWrap");
    var langBtn = document.getElementById("langBtn");
    if (langWrap && langBtn) {
      langBtn.addEventListener("click", function () {
        var open = langWrap.classList.toggle("open");
        langBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
      document.addEventListener("click", function (e) {
        if (!langWrap.contains(e.target)) {
          langWrap.classList.remove("open");
          langBtn.setAttribute("aria-expanded", "false");
        }
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && langWrap.classList.contains("open")) {
          langWrap.classList.remove("open");
          langBtn.setAttribute("aria-expanded", "false");
          langBtn.focus();
        }
      });
    }
  }

  function initSearch() {
    var layer = document.getElementById("searchLayer");
    var btn = document.getElementById("searchBtn");
    if (!layer || !btn) return;
    var input = document.getElementById("searchInput");
    var lastFocus = null;

    function openSearch() {
      lastFocus = document.activeElement;
      layer.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      setTimeout(function () { input && input.focus(); }, reduceMotion ? 0 : 240);
    }
    function closeSearch() {
      layer.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    }
    btn.addEventListener("click", openSearch);
    layer.querySelectorAll("[data-close-search]").forEach(function (el) {
      el.addEventListener("click", closeSearch);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && layer.classList.contains("open")) closeSearch();
    });
    /* 热门词 */
    layer.querySelectorAll("[data-q]").forEach(function (b) {
      b.addEventListener("click", function () {
        input.value = b.getAttribute("data-q");
        document.getElementById("searchForm").submit();
      });
    });
  }

  function initReveal() {
    var items = document.querySelectorAll("[data-reveal]");
    if (!items.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  function initCounters() {
    var els = document.querySelectorAll("[data-count]");
    if (!els.length) return;
    var run = function (el) {
      var target = parseFloat(el.getAttribute("data-count"));
      var decimals = (el.getAttribute("data-count").split(".")[1] || "").length;
      var dur = reduceMotion ? 0 : 1600;
      var start = null;
      function tick(ts) {
        if (!start) start = ts;
        var p = dur === 0 ? 1 : Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals);
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target.toFixed(decimals);
      }
      requestAnimationFrame(tick);
    };
    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach(function (el) {
        el.textContent = parseFloat(el.getAttribute("data-count")).toFixed((el.getAttribute("data-count").split(".")[1] || "").length);
      });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* 产品卡片模板 */
  CHAC.productCard = function (p) {
    var series = (CHAC.series.find(function (s) { return s.id === p.series; }) || {}).name || "";
    return '' +
      '<article class="product-card">' +
      '  <a href="' + root() + 'product/' + p.id + '.html" aria-label="' + esc(p.model + ' ' + p.name) + '">' +
      '  <figure>' +
      '    <img src="' + img(p.img) + '" alt="' + esc(p.model + ' ' + p.name) + '" loading="lazy" />' +
      '    <span class="veil">查看详情</span>' +
      '  </figure>' +
      '  <div class="body">' +
      '    <span class="series-tag">' + esc(series) + '</span>' +
      '    <h3>' + esc(p.model) + ' ' + esc(p.name) + '</h3>' +
      '  </div>' +
      '  </a>' +
      '</article>';
  };

  function initCarousel() {
    document.querySelectorAll("[data-carousel]").forEach(function (track) {
      var wrap = track.closest(".products-wrap") || track.parentElement;
      var prev = wrap.querySelector("[data-prev]");
      var next = wrap.querySelector("[data-next]");
      var step = function () {
        var card = track.querySelector(".product-card");
        return card ? card.getBoundingClientRect().width + 19 : 300;
      };
      function updateBtns() {
        var max = track.scrollWidth - track.clientWidth - 2;
        if (prev) prev.disabled = track.scrollLeft <= 2;
        if (next) next.disabled = track.scrollLeft >= max;
      }
      if (prev) prev.addEventListener("click", function () { track.scrollBy({ left: -step() * (reduceMotion ? 1 : 1), behavior: reduceMotion ? "auto" : "smooth" }); });
      if (next) next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: reduceMotion ? "auto" : "smooth" }); });
      track.addEventListener("scroll", updateBtns, { passive: true });
      updateBtns();

      /* 拖拽 */
      var isDown = false, startX = 0, startLeft = 0, moved = false;
      track.addEventListener("pointerdown", function (e) {
        if (e.pointerType !== "mouse") return;
        isDown = true; moved = false;
        startX = e.clientX; startLeft = track.scrollLeft;
        track.classList.add("dragging");
      });
      window.addEventListener("pointermove", function (e) {
        if (!isDown) return;
        var dx = e.clientX - startX;
        if (Math.abs(dx) > 4) moved = true;
        track.scrollLeft = startLeft - dx;
      });
      window.addEventListener("pointerup", function () {
        if (!isDown) return;
        isDown = false;
        track.classList.remove("dragging");
      });
      track.addEventListener("click", function (e) {
        if (moved) { e.preventDefault(); moved = false; }
      }, true);
    });
  }

  function initTabs() {
    document.querySelectorAll("[data-tabs]").forEach(function (box) {
      var tabs = box.querySelectorAll("[role=tab]");
      var panels = box.querySelectorAll("[role=tabpanel]");
      tabs.forEach(function (tab, i) {
        tab.addEventListener("click", function () { select(i); });
        tab.addEventListener("keydown", function (e) {
          var n = null;
          if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
          if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
          if (n !== null) { tabs[n].focus(); select(n); e.preventDefault(); }
        });
      });
      function select(i) {
        tabs.forEach(function (t, j) {
          t.setAttribute("aria-selected", j === i ? "true" : "false");
          t.setAttribute("tabindex", j === i ? "0" : "-1");
        });
        panels.forEach(function (p, j) { p.hidden = j !== i; });
      }
    });
  }

  function initAccordion() {
    document.querySelectorAll(".faq-item").forEach(function (item) {
      var q = item.querySelector(".faq-q");
      var a = item.querySelector(".faq-a");
      if (!q || !a) return;
      q.setAttribute("aria-expanded", item.classList.contains("open") ? "true" : "false");
      q.addEventListener("click", function () {
        var open = item.classList.toggle("open");
        q.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
    /* 侧栏分类手风琴 */
    document.querySelectorAll(".cat-accordion li").forEach(function (li) {
      var head = li.querySelector(".cat-head");
      if (!head) return;
      head.addEventListener("click", function () {
        var open = li.classList.toggle("open");
        head.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
  }

  /* 灯箱（画廊 + 产品大图共用） */
  var lbIndex = 0, lbItems = [], lbLastFocus = null;
  function ensureLightbox() {
    if (document.getElementById("lightbox")) return;
    var lb = document.createElement("div");
    lb.className = "lightbox";
    lb.id = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "图片查看");
    lb.innerHTML =
      '<div class="lb-scrim" data-lb-close></div>' +
      '<button class="lb-close" data-lb-close aria-label="关闭（Esc）">' + CHAC.icons.close + '</button>' +
      '<button class="lb-btn lb-prev" data-lb-prev aria-label="上一张">' + CHAC.icons.arrowLeft + '</button>' +
      '<button class="lb-btn lb-next" data-lb-next aria-label="下一张">' + CHAC.icons.arrowRight + '</button>' +
      '<figure class="lb-stage"><img id="lbImg" src="" alt="" /><figcaption class="lb-cap"><span id="lbCap"></span><small id="lbIdx"></small></figcaption></figure>';
    document.body.appendChild(lb);

    lb.addEventListener("click", function (e) {
      if (e.target.closest("[data-lb-close]")) closeLb();
      if (e.target.closest("[data-lb-prev]")) stepLb(-1);
      if (e.target.closest("[data-lb-next]")) stepLb(1);
    });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") stepLb(-1);
      if (e.key === "ArrowRight") stepLb(1);
    });
  }
  function showLb() {
    var it = lbItems[lbIndex];
    var lb = document.getElementById("lightbox");
    var im = document.getElementById("lbImg");
    im.src = img(it.img);
    im.alt = it.alt || it.title || "";
    document.getElementById("lbCap").textContent = it.title || "";
    document.getElementById("lbIdx").textContent = (lbIndex + 1) + " / " + lbItems.length;
  }
  function openLb(items, i) {
    ensureLightbox();
    lbItems = items; lbIndex = i;
    lbLastFocus = document.activeElement;
    document.getElementById("lightbox").classList.add("open");
    document.body.style.overflow = "hidden";
    showLb();
    document.querySelector(".lb-close").focus();
  }
  function stepLb(d) {
    lbIndex = (lbIndex + d + lbItems.length) % lbItems.length;
    showLb();
  }
  function closeLb() {
    var lb = document.getElementById("lightbox");
    lb.classList.remove("open");
    document.body.style.overflow = "";
    if (lbLastFocus) lbLastFocus.focus();
  }
  CHAC.openLightbox = openLb;

  function initGallery() {
    var grid = document.getElementById("galleryGrid");
    if (!grid) return;
    var state = { cat: "全部" };
    function render() {
      var items = CHAC.gallery.filter(function (g) { return state.cat === "全部" || g.cat === state.cat; });
      grid.innerHTML = items.map(function (g, i) {
        return '<button class="gallery-item" data-i="' + i + '" aria-label="放大查看：' + esc(g.title) + '">' +
          '<img src="' + img(g.img) + '" alt="' + esc(g.title) + '" loading="lazy" />' +
          '<figcaption>' + esc(g.title) + '</figcaption>' +
          '</button>';
      }).join("");
      grid.querySelectorAll(".gallery-item").forEach(function (btn) {
        btn.addEventListener("click", function () {
          openLb(items, parseInt(btn.getAttribute("data-i"), 10) || 0);
        });
      });
    }
    document.querySelectorAll(".gallery-filter button").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll(".gallery-filter button").forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        state.cat = b.getAttribute("data-cat");
        render();
      });
    });
    render();
  }

  function initToTop() {
    var btn = document.getElementById("toTopBtn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* WeChat 挂件（触屏点按开合） */
  function initWechat() {
    var btn = document.getElementById("wechatBtn");
    if (!btn) return;
    var item = btn.closest(".fw-item");
    btn.addEventListener("click", function () {
      var open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (!item.contains(e.target)) {
        item.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && item.classList.contains("open")) {
        item.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.focus();
      }
    });
  }

  /* 表单校验（演示环境，不真正发送） */
  function initForms() {
    document.querySelectorAll("form[data-demo-form]").forEach(function (form) {
      var status = form.querySelector(".form-status");
      var productInput = form.querySelector('input[name="product"]');
      try {
        var qp = new URLSearchParams(location.search).get("product");
        if (productInput && qp) productInput.value = decodeURIComponent(qp);
      } catch (e) { /* ignore */ }

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var valid = true;
        form.querySelectorAll("[required]").forEach(function (field) {
          var box = field.closest(".field-box");
          var ok = field.value.trim().length > 0;
          if (field.type === "email" && field.value.trim()) {
            ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
          }
          if (field.type === "tel" && field.value.trim()) {
            ok = /^[+\d][\d\s-]{5,}$/.test(field.value.trim());
          }
          if (box) box.classList.toggle("invalid", !ok);
          if (!ok) valid = false;
        });
        if (!status) return;
        if (!valid) {
          status.className = "form-status err";
          status.textContent = "请检查标红字段：姓名、联系电话与留言为必填项。";
          return;
        }
        status.className = "form-status ok";
        status.textContent = "信息已记录（当前为演示环境，表单不会真实发送；正式环境请接入企业邮箱或询盘系统）。";
        form.reset();
      });
      form.addEventListener("input", function (e) {
        var box = e.target.closest(".field-box");
        if (box && box.classList.contains("invalid")) {
          var field = e.target;
          var ok = field.value.trim().length > 0;
          if (field.type === "email" && field.value.trim()) ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
          if (ok) box.classList.remove("invalid");
        }
      });
    });
  }

  /* 产品大图灯箱 */
  function initProductZoom() {
    document.querySelectorAll("[data-zoom-img]").forEach(function (el) {
      el.addEventListener("click", function () {
        openLb([{ img: el.getAttribute("data-zoom-img"), title: el.getAttribute("data-zoom-title") || "", alt: el.getAttribute("data-zoom-title") || "" }], 0);
      });
    });
  }

  /* ------------------------------------------------------------------
     启动
  ------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    buildChrome();
    initHeader();
    initSearch();
    initReveal();
    initCounters();
    initCarousel();
    initTabs();
    initAccordion();
    initGallery();
    initToTop();
    initWechat();
    initForms();
    initProductZoom();
    document.documentElement.classList.add("js-ready");
  });
})();
