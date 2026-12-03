/* ==========================================================================
   生成产品详情页（product/*.html）与新闻详情页（news/*.html）
   数据源：assets/js/data.js
   用法：node scripts/generate-pages.mjs
   ========================================================================== */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

/* 在受控作用域中执行 data.js，取回站点数据 */
const dataSrc = readFileSync(join(ROOT, "assets", "js", "data.js"), "utf8");
const CHAC = new Function("window", "var CHAC = window.CHAC = window.CHAC || {};\n" + dataSrc + "\nreturn window.CHAC;")({});

const esc = (s) =>
  String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const favicon = (zone) =>
  `<link rel="icon" href="${zone}data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%231a3968'/%3E%3Ctext x='16' y='21' font-family='Arial' font-weight='900' font-size='12' fill='white' text-anchor='middle'%3EC%3C/text%3E%3C/svg%3E" />`;

const scripts = (zone) =>
  `<script src="${zone}assets/js/data.js"><\/script>\n<script src="${zone}assets/js/main.js"><\/script>`;

/* 共享页脚/页头占位（由 main.js 渲染） */
const shellTop = (title, desc, zone, bannerEn, bannerCn, crumbsHtml) => `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(title)} — 浙江创奇电气股份有限公司</title>
<meta name="description" content="${esc(desc)}" />
${favicon(zone)}
<link rel="stylesheet" href="${zone}assets/css/main.css" />
</head>
<body>
<a class="skip-link" href="#main">跳到主要内容</a>

<header class="site-header"></header>

<main id="main">
  <section class="page-banner">
    <div class="container">
      <span class="en-cap">${esc(bannerEn)}</span>
      <div class="banner-title">${esc(bannerCn)}</div>
      <nav class="crumbs" aria-label="面包屑">${crumbsHtml}</nav>
    </div>
  </section>
`;

const shellBottom = scripts;

/* ---------------- 产品详情页 ---------------- */
mkdirSync(join(ROOT, "product"), { recursive: true });

function productPage(p) {
  const series = CHAC.series.find((s) => s.id === p.series);
  const related = CHAC.products.filter((x) => x.series === p.series && x.id !== p.id).slice(0, 4);
  const fallback = CHAC.products.filter((x) => x.series !== p.series && x.featured).slice(0, 4);
  const rel = related.length ? related : fallback;
  const zone = "../";
  const title = `${p.model} ${p.name}`;
  const facts = [
    { k: "所属系列", v: series ? series.name : "—" },
    { k: "极数", v: p.poles || "—" },
    { k: "额定电流", v: p.amps || "—" },
    { k: "符合标准", v: p.standard || "—" }
  ];

  const specRows = [
    ["产品型号", p.model],
    ["产品名称", p.name],
    ["极数", p.poles || "—"],
    ["额定电流", p.amps || "—"],
    ...(p.breaking ? [["额定分断能力", p.breaking]] : []),
    ...(p.residual ? [["额定剩余动作电流", p.residual]] : []),
    ["符合标准", p.standard || "—"]
  ];

  const crumbs = `<a href="../index.html">网站首页</a><span class="sep">/</span>
        <a href="../products.html">产品中心</a><span class="sep">/</span>
        <a href="../products.html?cat=${encodeURIComponent(p.series)}">${esc(series ? series.name : "")}</a><span class="sep">/</span>
        <span aria-current="page">${esc(p.model)}</span>`;

  return shellTop(
    `${title} · ${series ? series.name : ""}`,
    `${title}：${p.intro.slice(0, 78)}…`,
    zone,
    "Product Detail",
    "产品中心",
    crumbs
  ) +
`  <section class="product-detail" aria-label="产品详情">
    <div class="container pd-layout">
      <div class="pd-main">
        <div class="pd-head">
          <h1>${esc(title)}</h1>
          <span class="series-tag">${esc(series ? series.name : "")}</span>
        </div>

        <div class="pd-gallery solo">
          <div class="pd-stage">
            <img src="../assets/images/${p.img}" alt="${esc(title)} 产品图" data-zoom-img="${p.img}" data-zoom-title="${esc(title)}" id="pdZoomImg" />
            <span class="zoom-hint"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8.5 11h5M11 8.5v5"/></svg>点击查看大图</span>
          </div>
        </div>

        <div class="pd-facts">
          ${facts.map((f) => `<div class="pd-fact"><span>${esc(f.k)}</span><b>${esc(f.v)}</b></div>`).join("\n          ")}
        </div>

        <div class="pd-tabs" data-tabs>
          <div class="pd-tablist" role="tablist" aria-label="产品信息选项卡">
            <button id="tab-0" role="tab" aria-selected="true" aria-controls="panel-0">产品概况</button>
            <button id="tab-1" role="tab" aria-selected="false" aria-controls="panel-1" tabindex="-1">技术参数</button>
            <button id="tab-2" role="tab" aria-selected="false" aria-controls="panel-2" tabindex="-1">资料与证书</button>
          </div>
          <div class="pd-panel" id="panel-0" role="tabpanel" aria-labelledby="tab-0">
            <h3><span class="no">01</span>产品概况</h3>
            <p>${esc(p.intro)}</p>
            ${p.usage ? `<h3 style="margin-top:1.4em"><span class="no">02</span>适用范围</h3><p>${esc(p.usage)}</p>` : ""}
          </div>
          <div class="pd-panel" id="panel-1" role="tabpanel" aria-labelledby="tab-1" hidden>
            <h3><span class="no">03</span>技术参数</h3>
            <table class="spec-table">
              <tbody>
                ${specRows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("\n                ")}
              </tbody>
            </table>
            <p class="form-note" style="margin-top:1em">以上为核心参数摘要，完整技术参数以产品说明书为准，欢迎向我方索取。</p>
          </div>
          <div class="pd-panel" id="panel-2" role="tabpanel" aria-labelledby="tab-2" hidden>
            <h3><span class="no">04</span>资料下载</h3>
            <ul class="download-list">
              <li><a href="../contact.html?product=${encodeURIComponent(p.model + " " + p.name)}"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>产品说明书 · ${esc(p.model)}</a><span class="fmt">PDF · 请联系获取</span></li>
            </ul>
            <h3 style="margin-top:1.6em"><span class="no">05</span>认证证书</h3>
            <div class="cert-badges">
              <span class="cert-badge"><b>CCC</b><span>强制性产品认证</span></span>
              <span class="cert-badge"><b>CE</b><span>欧盟市场准入</span></span>
              <span class="cert-badge"><b>CB</b><span>国际认证体系</span></span>
              <span class="cert-badge"><b>RoHS</b><span>环保合规</span></span>
            </div>
            <p class="form-note" style="margin-top:1em">证书扫描件可向我方索取；具体认证配置因型号与市场而异。</p>
          </div>
        </div>

        <div class="pd-cta">
          <div>
            <b>需要 ${esc(p.model)} 的报价或技术支持？</b>
            <p>告诉我们您的型号、数量与目标市场，团队将在工作日尽快回复。</p>
          </div>
          <a class="btn" href="../contact.html?product=${encodeURIComponent(p.model + " " + p.name)}">立即询盘</a>
        </div>

        <div class="related">
          <h3>相关产品</h3>
          <div class="grid">
            ${rel.map((r) => CHAC_PRODUCT_CARD(r)).join("\n            ")}
          </div>
        </div>
      </div>

      <aside class="catalog-side" aria-label="产品筛选">
        <div class="side-panel">
          <h3>产品搜索</h3>
          <form class="side-search" action="../products.html" role="search">
            <label class="visually-hidden" for="sideQ">搜索产品</label>
            <input id="sideQ" name="q" type="search" placeholder="输入型号，如 CQB2…" />
            <button type="submit" aria-label="搜索">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            </button>
          </form>
        </div>
        <div class="side-panel">
          <h3>更多产品</h3>
          <ul class="cat-accordion">
            ${CHAC.series.map((s) => `<li><a class="cat-link" style="border-top:1px solid var(--line);border-bottom:0" href="../products.html?cat=${encodeURIComponent(s.id)}"><span>${esc(s.name)}</span><svg class="car" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></a></li>`).join("\n            ")}
          </ul>
        </div>
        <div class="side-panel">
          <h3>最近新闻</h3>
          <ul class="side-news">
            ${CHAC.news.slice(0, 3).map((n) => `<li><a href="../news/${n.id}.html">${esc(n.title)}<time>${n.date}</time></a></li>`).join("\n            ")}
          </ul>
        </div>
      </aside>
    </div>
  </section>
</main>

<footer class="site-footer"></footer>

${scripts(zone)}
</body>
</html>
`;
}

function CHAC_PRODUCT_CARD(p) {
  const series = CHAC.series.find((s) => s.id === p.series);
  return `<article class="product-card">
        <a href="${p.id}.html" aria-label="${esc(p.model + " " + p.name)}">
        <figure><img src="../assets/images/${p.img}" alt="${esc(p.model + " " + p.name)}" loading="lazy" /><span class="veil">查看详情</span></figure>
        <div class="body"><span class="series-tag">${esc(series ? series.name : "")}</span><h3>${esc(p.model)} ${esc(p.name)}</h3></div>
        </a>
      </article>`;
}

/* ---------------- 新闻详情页 ---------------- */
mkdirSync(join(ROOT, "news"), { recursive: true });

function newsPage(n, idx) {
  const zone = "../";
  const prev = CHAC.news[idx + 1];
  const next = CHAC.news[idx - 1];
  const crumbs = `<a href="../index.html">网站首页</a><span class="sep">/</span>
        <a href="../news.html">媒体中心</a><span class="sep">/</span>
        <span aria-current="page">${esc(n.cat)}</span>`;

  return shellTop(n.title, n.excerpt, zone, "News", "媒体中心", crumbs) +
`  <section class="article-section" aria-label="新闻正文">
    <div class="container article-layout">
      <article class="article">
        <header class="article-head">
          <span class="cat">${esc(n.cat)}</span>
          <h1>${esc(n.title)}</h1>
          <div class="article-meta">
            <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="4" y="6" width="16" height="14" rx="2"/><path d="M8 3v4m8-4v4M4 11h16"/></svg>${n.date}</span>
            <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.7 2.6 4 5.7 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.7-4-9s1.3-6.4 4-9z"/></svg>浙江创奇电气股份有限公司</span>
          </div>
        </header>
        <div class="article-body">
          ${n.body.map((para, i) => (i === 0 ? `<div class="figure"><img src="../assets/images/${n.img}" alt="${esc(n.title)} 配图" /></div>` : "") + `<p>${esc(para)}</p>`).join("\n          ")}
          <div class="article-quote">创奇电气 · 让安全用电步入智慧时代。如需了解文中产品或方案，欢迎<a href="../contact.html">与我们联系</a>。</div>
        </div>
        <nav class="article-nav" aria-label="上一篇下一篇">
          ${prev ? `<a class="prev" href="${prev.id}.html"><span class="lab">上一篇</span><b>${esc(prev.title)}</b></a>` : '<span></span>'}
          ${next ? `<a class="next" href="${next.id}.html"><span class="lab">下一篇</span><b>${esc(next.title)}</b></a>` : '<span></span>'}
        </nav>
      </article>

      <aside class="catalog-side" aria-label="侧栏">
        <div class="side-panel">
          <h3>最近新闻</h3>
          <ul class="side-news">
            ${CHAC.news.filter((x) => x.id !== n.id).slice(0, 4).map((x) => `<li><a href="${x.id}.html">${esc(x.title)}<time>${x.date}</time></a></li>`).join("\n            ")}
          </ul>
        </div>
        <div class="side-panel">
          <h3>热门产品</h3>
          <ul class="side-news">
            ${CHAC.products.filter((p) => p.featured).slice(0, 4).map((p) => `<li><a href="../product/${p.id}.html">${esc(p.model)} ${esc(p.name)}<time>${esc(CHAC.series.find((s) => s.id === p.series).name)}</time></a></li>`).join("\n            ")}
          </ul>
        </div>
      </aside>
    </div>
  </section>
</main>

<footer class="site-footer"></footer>

${scripts(zone)}
</body>
</html>
`;
}

CHAC.products.forEach((p) => {
  writeFileSync(join(ROOT, "product", p.id + ".html"), productPage(p), "utf8");
});
CHAC.news.forEach((n, i) => {
  writeFileSync(join(ROOT, "news", n.id + ".html"), newsPage(n, i), "utf8");
});

console.log(`已生成 ${CHAC.products.length} 个产品详情页与 ${CHAC.news.length} 个新闻详情页。`);
