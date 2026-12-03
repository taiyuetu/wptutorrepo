/* 搜索结果页：读取 ?q= 并检索站点索引 */
(function () {
  "use strict";
  var CHAC = window.CHAC;

  var input = document.getElementById("q");
  var meta = document.getElementById("searchMeta");
  var box = document.getElementById("results");

  var q = "";
  try { q = (new URLSearchParams(location.search).get("q") || "").trim(); } catch (e) { /* ignore */ }
  input.value = q;

  function escHtml(s) { return CHAC.esc(s); }
  function mark(text, kw) {
    var t = escHtml(text);
    if (!kw) return t;
    var k = escHtml(kw).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    /* 仅在文本（已转义）上做高亮：先转义关键词再匹配转义后的文本 */
    return t.replace(new RegExp(k, "gi"), function (m) { return "<mark>" + m + "</mark>"; });
  }

  function search(kw) {
    var k = kw.toLowerCase();
    if (!k) return [];
    /* 支持空格分隔的多词，全部命中才算匹配 */
    var words = k.split(/\s+/).filter(Boolean);
    return CHAC.searchIndex.filter(function (item) {
      var hay = (item.title + " " + (item.desc || "") + " " + (item.keys || "")).toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) > -1; });
    });
  }

  function render(kw) {
    var list = search(kw);
    if (!kw) {
      meta.textContent = "请输入关键词进行搜索，例如产品型号「CQB2」或「漏电保护」。";
      box.innerHTML = "";
      return;
    }
    if (!list.length) {
      meta.innerHTML = "关键词 <b>“" + escHtml(kw) + "”</b> 没有匹配到任何内容。";
      box.innerHTML = '<div class="empty-state">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8.5 11h5M11 8.5v5"/></svg>' +
        '<p>试试更短的关键词，或浏览以下常用入口：</p>' +
        '<div style="display:flex;gap:.7rem;justify-content:center;flex-wrap:wrap">' +
        '<a class="btn btn-primary" href="products.html">产品中心</a>' +
        '<a class="btn btn-ghost" href="news.html">媒体中心</a>' +
        '<a class="btn btn-ghost" href="faq.html">常见问题</a></div></div>';
      return;
    }
    meta.innerHTML = "关键词 <b>“" + escHtml(kw) + "”</b> — 共找到 <b>" + list.length + "</b> 条结果。";

    var groups = {};
    list.forEach(function (it) {
      var g = it.cat || "其它";
      (groups[g] = groups[g] || []).push(it);
    });
    var order = ["产品", "新闻", "页面", "其它"];
    var html = "";
    order.forEach(function (g) {
      var items = groups[g];
      if (!items || !items.length) return;
      html += '<section class="result-group"><h2>' + g + ' <span class="n">(' + items.length + ')</span></h2>';
      items.forEach(function (it) {
        var url = (location.pathname.indexOf("/product/") > -1 || location.pathname.indexOf("/news/") > -1 ? "../" : "") + it.url;
        html += '<a class="result-item" href="' + url + '">' +
          '<span class="r-cat">' + escHtml(it.cat) + '</span>' +
          '<h3>' + mark(it.title, kw) + '</h3>' +
          '<p>' + mark(it.desc || "", kw) + '</p>' +
          '<span class="r-path">' + escHtml(it.url) + '</span>' +
          '</a>';
      });
      html += '</section>';
    });
    box.innerHTML = html;
  }

  document.getElementById("searchPageForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var kw = input.value.trim();
    try { history.replaceState(null, "", location.pathname + (kw ? "?q=" + encodeURIComponent(kw) : "")); } catch (err) { /* ignore */ }
    render(kw);
    input.focus();
  });

  render(q);
})();
