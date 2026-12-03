/* 产品中心页：目录渲染 + 分类筛选 + 搜索 + 排序 */
(function () {
  "use strict";
  var CHAC = window.CHAC;

  var state = { cat: "all", sub: "", q: "", sort: "default" };

  /* URL 参数 */
  try {
    var sp = new URLSearchParams(location.search);
    if (sp.get("cat")) state.cat = sp.get("cat");
    if (sp.get("sub")) state.sub = sp.get("sub");
    if (sp.get("q")) state.q = sp.get("q");
  } catch (e) { /* ignore */ }

  function seriesName(id) {
    var s = CHAC.series.find(function (x) { return x.id === id; });
    return s ? s.name : "";
  }

  /* 分类树 */
  function renderTree() {
    var tree = document.getElementById("catTree");
    var counts = {};
    CHAC.products.forEach(function (p) { counts[p.series] = (counts[p.series] || 0) + 1; });
    var html = '<li>' +
      '<button type="button" class="cat-link' + (state.cat === "all" ? " active" : "") + '" data-cat="all">全部产品' +
      '<span class="n">' + CHAC.products.length + '</span></button></li>';
    CHAC.series.forEach(function (s) {
      var open = state.cat === s.id;
      var cats = CHAC.cats[s.id] || [];
      html += '<li class="' + (open ? "open" : "") + '">';
      html += '<button type="button" class="cat-head" data-cat="' + s.id + '" aria-expanded="' + (open ? "true" : "false") + '">';
      html += '<span>' + s.name + '<span class="n">（' + (counts[s.id] || 0) + '）</span></span>';
      html += '<svg class="car" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
      html += '</button><div class="cat-sub">';
      cats.forEach(function (c) {
        var n = CHAC.products.filter(function (p) { return p.series === s.id && p.cat === c; }).length;
        var act = open && state.sub === c;
        html += '<a href="#" data-cat="' + s.id + '" data-sub="' + c + '" class="' + (act ? "active" : "") + '">' + c + '<span class="n">' + n + '</span></a>';
      });
      html += '</div></li>';
    });
    tree.innerHTML = html;

    tree.querySelectorAll("[data-cat]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        if (el.classList.contains("cat-head")) {
          /* 系列标题：点击选中该系列并展开 */
          var li = el.parentElement;
          if (!li.classList.contains("open")) {
            tree.querySelectorAll("li.open").forEach(function (o) { o.classList.remove("open"); });
            li.classList.add("open");
          }
          setFilter(el.getAttribute("data-cat"), "");
        } else {
          setFilter(el.getAttribute("data-cat"), el.getAttribute("data-sub") || "");
        }
      });
    });
  }

  /* 列表 */
  function filtered() {
    var list = CHAC.products.slice();
    if (state.cat !== "all") list = list.filter(function (p) { return p.series === state.cat; });
    if (state.sub) list = list.filter(function (p) { return p.cat === state.sub; });
    if (state.q) {
      var q = state.q.toLowerCase();
      list = list.filter(function (p) {
        return (p.model + " " + p.name + " " + p.cat + " " + seriesName(p.series)).toLowerCase().indexOf(q) > -1;
      });
    }
    if (state.sort === "model") list.sort(function (a, b) { return a.model < b.model ? -1 : 1; });
    if (state.sort === "series") list.sort(function (a, b) { return a.series < b.series ? -1 : 1; });
    return list;
  }

  function renderGrid() {
    var grid = document.getElementById("catalogGrid");
    var list = filtered();
    document.getElementById("resultCount").innerHTML = "共 <b>" + list.length + "</b> 款产品" +
      (state.cat !== "all" ? " · " + CHAC.esc(seriesName(state.cat)) : "") +
      (state.sub ? " · " + CHAC.esc(state.sub) : "") +
      (state.q ? " · 关键词“" + CHAC.esc(state.q) + "”" : "");
    if (!list.length) {
      grid.innerHTML = '<div class="empty-state">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8.5 11h5M11 8.5v5"/></svg>' +
        '<p>没有找到符合条件的产品。换个关键词，或浏览全部产品。</p>' +
        '<button class="btn btn-primary" type="button" id="clearFilter">清除筛选</button></div>';
      grid.querySelector("#clearFilter").addEventListener("click", function () {
        state.q = ""; state.cat = "all"; state.sub = "";
        document.getElementById("sideQ").value = "";
        syncUrl(); renderTree(); renderGrid();
      });
      return;
    }
    grid.innerHTML = list.map(CHAC.productCard).join("");
  }

  function syncCrumbs() {
    var cr = document.querySelector(".crumbs");
    var name = state.cat === "all" ? "" : seriesName(state.cat) + (state.sub ? " · " + state.sub : "");
    if (cr) {
      cr.innerHTML = '<a href="index.html">网站首页</a><span class="sep">/</span>' +
        (name
          ? '<a href="products.html">产品中心</a><span class="sep">/</span><span aria-current="page">' + CHAC.esc(name) + '</span>'
          : '<span aria-current="page">产品中心</span>');
    }
    var h1 = document.querySelector(".page-banner h1");
    if (h1) h1.textContent = name || "产品中心";
  }

  function setFilter(cat, sub) {
    state.cat = cat || "all";
    state.sub = sub || "";
    syncUrl(); renderTree(); renderGrid(); syncCrumbs();
  }
  function syncUrl() {
    try {
      var sp = new URLSearchParams();
      if (state.cat !== "all") sp.set("cat", state.cat);
      if (state.sub) sp.set("sub", state.sub);
      if (state.q) sp.set("q", state.q);
      var qs = sp.toString();
      history.replaceState(null, "", location.pathname + (qs ? "?" + qs : ""));
    } catch (e) { /* ignore */ }
  }

  /* 排序 */
  document.getElementById("sortSel").addEventListener("change", function () {
    state.sort = this.value;
    renderGrid();
  });

  /* 侧栏搜索 */
  document.getElementById("sideSearch").addEventListener("submit", function (e) {
    e.preventDefault();
    state.q = document.getElementById("sideQ").value.trim();
    syncUrl(); renderGrid();
  });

  /* 侧栏新闻 */
  (function sideNews() {
    var box = document.getElementById("sideNews");
    box.innerHTML = CHAC.news.slice(0, 3).map(function (n) {
      return '<li><a href="news/' + n.id + '.html">' + CHAC.esc(n.title) + '<time>' + n.date + '</time></a></li>';
    }).join("");
  })();

  /* 面包屑同步（初始状态） */
  syncCrumbs();

  renderTree();
  renderGrid();
})();
