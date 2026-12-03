/* 新闻列表页：分类筛选 */
(function () {
  "use strict";
  var CHAC = window.CHAC;
  var state = { cat: "" };
  try {
    var c = new URLSearchParams(location.search).get("cat");
    if (c) state.cat = c;
  } catch (e) { /* ignore */ }

  function render() {
    var grid = document.getElementById("newsGrid");
    var list = CHAC.news.filter(function (n) { return !state.cat || n.cat === state.cat; });
    if (!list.length) {
      grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><p>该分类暂无内容，敬请期待。</p></div>';
      return;
    }
    grid.innerHTML = list.map(function (n) {
      var d = n.date.split("-");
      return '' +
        '<article class="news-card card">' +
        '  <figure><img src="assets/images/' + n.img + '" alt="" loading="lazy" />' +
        '    <span class="date-chip" aria-hidden="true"><b>' + d[2] + '</b><span>' + d[1] + '月 ' + d[0] + '</span></span>' +
        '  </figure>' +
        '  <div class="body">' +
        '    <span class="cat">' + CHAC.esc(n.cat) + '</span>' +
        '    <h3><a href="news/' + n.id + '.html">' + CHAC.esc(n.title) + '</a></h3>' +
        '    <p>' + CHAC.esc(n.excerpt) + '</p>' +
        '    <a class="more" href="news/' + n.id + '.html">查看更多' +
        '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg></a>' +
        '  </div>' +
        '</article>';
    }).join("");
  }

  var chips = document.querySelectorAll("#newsFilter button");
  chips.forEach(function (b) {
    var active = b.getAttribute("data-cat") === state.cat;
    b.classList.toggle("active", active);
    b.addEventListener("click", function () {
      chips.forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      state.cat = b.getAttribute("data-cat");
      try {
        history.replaceState(null, "", location.pathname + (state.cat ? "?cat=" + encodeURIComponent(state.cat) : ""));
      } catch (e) { /* ignore */ }
      render();
    });
  });
  render();
})();
