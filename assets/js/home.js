/* 首页专属：Hero 轮播 + 精选产品 + 最新新闻 */
(function () {
  "use strict";
  var CHAC = window.CHAC;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Hero 轮播 ---------- */
  (function hero() {
    var slides = Array.prototype.slice.call(document.querySelectorAll(".hero-slide"));
    if (!slides.length) return;
    var dotsBox = document.getElementById("heroDots");
    var cur = document.getElementById("heroCur");
    var total = document.getElementById("heroTotal");
    var i = 0, timer = null;
    var INTERVAL = Math.round(parseFloat(getComputedStyle(document.querySelector(".hero-slides")).getPropertyValue("--hero-interval")) * 1000) || 6500;
    if (total) total.textContent = slides.length;

    slides.forEach(function (_, n) {
      var b = document.createElement("button");
      b.setAttribute("aria-label", "第 " + (n + 1) + " 张");
      b.setAttribute("role", "tab");
      b.innerHTML = '<span class="fill"></span>';
      b.addEventListener("click", function () { go(n); restart(); });
      dotsBox.appendChild(b);
    });
    var dots = Array.prototype.slice.call(dotsBox.children);

    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle("active", k === i); });
      dots.forEach(function (d, k) {
        d.classList.remove("active");
        if (k === i) {
          /* 强制重启动画 */
          var fill = d.querySelector(".fill");
          fill.style.animation = "none";
          void fill.offsetWidth;
          fill.style.animation = "";
          d.classList.add("active");
        }
      });
      if (cur) cur.textContent = i + 1;
    }
    function restart() {
      if (timer) clearInterval(timer);
      if (reduceMotion) return;
      timer = setInterval(function () { go(i + 1); }, INTERVAL);
    }
    document.getElementById("heroPrev").addEventListener("click", function () { go(i - 1); restart(); });
    document.getElementById("heroNext").addEventListener("click", function () { go(i + 1); restart(); });
    var hero = document.getElementById("hero");
    hero.addEventListener("mouseenter", function () { if (timer) clearInterval(timer); });
    hero.addEventListener("mouseleave", restart);
    /* 触屏滑动 */
    var sx = null;
    hero.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener("touchend", function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 46) { go(i + (dx < 0 ? 1 : -1)); restart(); }
      sx = null;
    }, { passive: true });
    /* 键盘 */
    hero.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { go(i - 1); restart(); }
      if (e.key === "ArrowRight") { go(i + 1); restart(); }
    });
    go(0); restart();
  })();

  /* ---------- 精选产品 ---------- */
  (function featured() {
    var track = document.getElementById("featuredTrack");
    if (!track) return;
    var items = CHAC.products.filter(function (p) { return p.featured; });
    track.innerHTML = items.map(CHAC.productCard).join("");
  })();

  /* ---------- 最新新闻（前 3 条） ---------- */
  (function latestNews() {
    var box = document.getElementById("homeNews");
    if (!box) return;
    var items = CHAC.news.slice(0, 3);
    box.innerHTML = items.map(function (n) {
      var d = n.date.split("-");
      return '' +
        '<article class="news-card card" data-reveal>' +
        '  <figure><img src="assets/images/' + n.img + '" alt="" loading="lazy" />' +
        '    <span class="date-chip" aria-hidden="true"><b>' + d[2] + '</b><span>' + d[1] + '月 ' + d[0] + '</span></span>' +
        '  </figure>' +
        '  <div class="body">' +
        '    <span class="cat">' + CHAC.esc(n.cat) + ' · ' + n.date + '</span>' +
        '    <h3><a href="news/' + n.id + '.html">' + CHAC.esc(n.title) + '</a></h3>' +
        '    <p>' + CHAC.esc(n.excerpt) + '</p>' +
        '    <a class="more" href="news/' + n.id + '.html">查看更多' +
        '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg></a>' +
        '  </div>' +
        '</article>';
    }).join("");
    /* 重新触发 reveal（动态插入的节点） */
    document.dispatchEvent(new CustomEvent("chac:content-updated"));
  })();
})();
