/* ==========================================================================
   生成站点全部 SVG 图像资产（原创蓝图风格插图）
   用法：node scripts/build-images.mjs
   ========================================================================== */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "assets", "images");
mkdirSync(OUT, { recursive: true });

/* 品牌色板 */
const C = {
  navy950: "#0b1830", navy900: "#10233f", navy800: "#1a3968", navy700: "#20498a",
  blue: "#2f6bc0", blueSoft: "#9dc0ee", blueFaint: "#3d5a8a",
  ink: "#38404d", gray: "#5c6675", line: "#d8dfe8", lineSoft: "#e8ecf2",
  paper: "#ffffff", paperSoft: "#f4f6fa",
  gold: "#d8b45a", red: "#b3423c", green: "#3a8f6c"
};

const svg = (w, h, body, defs = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><defs>${defs}</defs>${body}</svg>`;

const save = (name, content) => {
  writeFileSync(join(OUT, name), content, "utf8");
  console.log("  ✓", name);
};

/* 通用渐变 */
const grad = `
  <linearGradient id="navyBg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="${C.navy950}"/><stop offset="1" stop-color="${C.navy900}"/>
  </linearGradient>
  <linearGradient id="steel" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e9eef5"/>
  </linearGradient>
  <linearGradient id="bodyWhite" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f6f8fb"/><stop offset="1" stop-color="#e6ebf2"/>
  </linearGradient>
  <linearGradient id="toggleBlue" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${C.navy700}"/><stop offset="1" stop-color="${C.navy800}"/>
  </linearGradient>
  <linearGradient id="glowLine" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="${C.blue}" stop-opacity="0"/><stop offset=".5" stop-color="${C.blueSoft}"/><stop offset="1" stop-color="${C.blue}" stop-opacity="0"/>
  </linearGradient>
  <radialGradient id="softGlow" cx=".5" cy=".35" r=".75">
    <stop offset="0" stop-color="${C.blue}" stop-opacity=".28"/><stop offset="1" stop-color="${C.blue}" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="artBg" cx=".5" cy=".28" r=".9">
    <stop offset="0" stop-color="#f4f7fb"/><stop offset=".6" stop-color="#ffffff"/><stop offset="1" stop-color="#eef2f8"/>
  </radialGradient>`;

/* 蓝图网格 */
function grid(w, h, step = 64, color = C.blue, op = .1) {
  let s = "";
  for (let x = step; x < w; x += step) s += `<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="${color}" stroke-opacity="${op}" stroke-width="1"/>`;
  for (let y = step; y < h; y += step) s += `<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="${color}" stroke-opacity="${op}" stroke-width="1"/>`;
  return s;
}

/* 单极模块（小型断路器） —— 可拼多极 */
function mcbPole(x, y, w, h, model, opt = {}) {
  const toggle = opt.toggle || "on";
  const t = toggle === "on"
    ? `M${x + w * .30} ${y + h * .30} q0 -14 12 -14 h${w * .16} q12 0 12 14 v${h * .06} q0 8 -10 8 h-${w * .20} q-10 0 -10 -8 z`
    : `M${x + w * .30} ${y + h * .42} h${w * .40} q10 0 10 10 v4 q0 10 -10 10 h-${w * .40} q-10 0 -10 -10 v-4 q0 -10 10 -10 z`;
  const tw = w, cx = x + tw / 2;
  return `<g>
    <rect x="${x + 3}" y="${y + 10}" width="${w}" height="${h - 26}" rx="7" fill="url(#bodyWhite)" stroke="${C.line}" stroke-width="1.6"/>
    <rect x="${x + 3}" y="${y + 10}" width="7" height="${h - 26}" rx="3" fill="${C.lineSoft}"/>
    <!-- 接线端子 -->
    <rect x="${x + w * .22}" y="${y + 2}" width="${w * .56}" height="14" rx="3" fill="#cfd8e3"/>
    <circle cx="${cx}" cy="${y + 9}" r="4.6" fill="#9aa6b5"/><rect x="${cx - 1.2}" y="${y + 5}" width="2.4" height="8" rx="1.2" fill="#6e7987"/>
    <rect x="${x + w * .22}" y="${y + h - 26}" width="${w * .56}" height="14" rx="3" fill="#cfd8e3"/>
    <circle cx="${cx}" cy="${y + h - 19}" r="4.6" fill="#9aa6b5"/><rect x="${cx - 1.2}" y="${y + h - 23}" width="2.4" height="8" rx="1.2" fill="#6e7987"/>
    <!-- 脱扣杆 -->
    <path d="${t}" fill="url(#toggleBlue)"/>
    <rect x="${cx - 9}" y="${toggle === "on" ? y + h * .18 : y + h * .47}" width="18" height="5" rx="2.5" fill="#0e2c55" opacity=".55"/>
    <!-- 指示窗 -->
    <rect x="${cx - 6}" y="${y + h * .55}" width="12" height="14" rx="2.5" fill="#ffffff" stroke="${C.line}"/>
    <rect x="${cx - 3.5}" y="${y + h * .58}" width="7" height="8" rx="1.5" fill="${C.navy700}"/>
    <!-- 标识 -->
    <text x="${cx}" y="${y + h * .78}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="${Math.max(9, w * .11)}" fill="${C.navy800}">CHAC</text>
    <text x="${cx}" y="${y + h * .86}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${Math.max(7, w * .085)}" fill="${C.gray}">${model}</text>
  </g>`;
}

/* 产品支架（DIN 导轨 + 阴影） */
function dinRail(x, y, w) {
  return `<g>
    <ellipse cx="${x + w / 2}" cy="${y + 14}" rx="${w * .52}" ry="13" fill="${C.navy800}" opacity=".12"/>
    <rect x="${x + w * .06}" y="${y + 6}" width="${w * .88}" height="10" rx="4" fill="#c9d3e0"/>
    <rect x="${x + w * .06}" y="${y + 6}" width="${w * .88}" height="4" rx="2" fill="#dde4ee"/>
  </g>`;
}

/* 断路器组（n 极） */
function breaker(cx, cy, poles, model, opt = {}) {
  const pw = opt.poleW || 74, ph = opt.poleH || 250, gap = 5;
  const total = poles * pw + (poles - 1) * gap;
  let s = dinRail(cx - total / 2, cy + ph / 2 - 32, total);
  for (let i = 0; i < poles; i++) {
    s += mcbPole(cx - total / 2 + i * (pw + gap), cy - ph / 2, pw, ph, model, opt);
  }
  return s;
}

/* 漏电保护断路器（带试验按钮的加宽体） */
function rccb(cx, cy, poles, model, opt = {}) {
  const pw = 66, ph = 252, wide = opt.elec ? 44 : 40, gap = 5;
  const total = poles * pw + wide + (poles - 1 + 1) * gap;
  let s = dinRail(cx - total / 2, cy + ph / 2 - 30, total);
  const x0 = cx - total / 2;
  for (let i = 0; i < poles; i++) s += mcbPole(x0 + i * (pw + gap), cy - ph / 2, pw, ph, "", opt);
  const ax = x0 + poles * (pw + gap);
  s += `<g>
    <rect x="${ax + 3}" y="${cy - ph / 2 + 10}" width="${wide}" height="${ph - 26}" rx="7" fill="url(#bodyWhite)" stroke="${C.line}" stroke-width="1.6"/>
    <rect x="${ax + 3}" y="${cy - ph / 2 + 10}" width="6" height="${ph - 26}" rx="3" fill="${C.lineSoft}"/>
    <rect x="${ax + wide * .18}" y="${cy - ph / 2 + 2}" width="${wide * .64}" height="14" rx="3" fill="#cfd8e3"/>
    <rect x="${ax + wide * .18}" y="${cy + ph / 2 - 16}" width="${wide * .64}" height="14" rx="3" fill="#cfd8e3"/>
    <circle cx="${ax + wide / 2}" cy="${cy - ph * .16}" r="11" fill="#e9e2d3" stroke="${C.gold}" stroke-width="2"/>
    <text x="${ax + wide / 2}" y="${cy - ph * .155}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="10" fill="${C.ink}">T</text>
    <rect x="${ax + wide / 2 - 7}" y="${cy + ph * .04}" width="14" height="18" rx="3" fill="#fff" stroke="${C.line}"/>
    <rect x="${ax + wide / 2 - 4}" y="${cy + ph * .06}" width="8" height="12" rx="2" fill="${opt.elec ? C.green : C.navy700}"/>
    <text x="${ax + wide / 2}" y="${cy + ph * .3}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="8.5" fill="${C.navy800}">CHAC</text>
    <text x="${ax + wide / 2}" y="${cy + ph * .36}" text-anchor="middle" font-family="Arial, sans-serif" font-size="7" fill="${C.gray}">${model}</text>
  </g>`;
  return s;
}

/* 产品白底图 */
function productArt(body, label) {
  const w = 800, h = 620;
  return svg(w, h,
    `<rect width="${w}" height="${h}" fill="url(#artBg)"/>
     ${grid(w, h, 50, C.navy800, .045)}
     <circle cx="${w / 2}" cy="${h * .42}" r="230" fill="url(#softGlow)"/>
     ${body}
     ${label ? `<text x="${w / 2}" y="${h - 34}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="26" letter-spacing="6" fill="${C.navy800}" opacity=".8">${label}</text>` : ""}`,
    grad);
}

/* ---------------- 产品图 ---------------- */
save("prod-cqb2.svg", productArt(breaker(400, 290, 2, "CQB2-63", { toggle: "on" }), "LEGEND · P SERIES"));
save("prod-cqb2h.svg", productArt(breaker(400, 290, 3, "CQB2H-63", { toggle: "on", poleW: 70 }), "10kA HIGH BREAKING"));
save("prod-cqb5.svg", productArt(breaker(400, 290, 2, "CQB5-63", { toggle: "on", poleW: 78 }), "LEGEND · C SERIES"));
save("prod-cqb47.svg", productArt(breaker(400, 290, 1, "CQB47-63", { toggle: "on", poleW: 92, poleH: 260 }), "CQB47 SERIES"));
save("prod-cqb9.svg", productArt(breaker(400, 290, 3, "CQB9a-63", { toggle: "on", poleW: 68 }), "10kA PERFORMANCE"));
save("prod-cqb2le.svg", productArt(rccb(400, 290, 2, "CQB2LE-40", {}), "RCBO · PROTECTION"));
save("prod-cqb2hl.svg", productArt(rccb(400, 290, 2, "CQB2HL-63", { elec: true }), "ELECTRONIC RCBO"));
save("prod-acc.svg", productArt(
  `<g>${dinRail(250, 400, 300)}
   ${[0, 1].map(i => `<g><rect x="${280 + i * 120}" y="230" width="100" height="170" rx="8" fill="url(#bodyWhite)" stroke="${C.line}" stroke-width="1.6"/>
    <rect x="${316 + i * 120}" y="268" width="28" height="28" rx="4" fill="${C.paperSoft}" stroke="${C.line}"/>
    <rect x="${322 + i * 120}" y="274" width="16" height="16" rx="2" fill="${C.navy700}"/>
    <circle cx="${330 + i * 120}" cy="330" r="10" fill="#e9e2d3" stroke="${C.gold}" stroke-width="2"/>
    <text x="${330 + i * 120}" y="368" text-anchor="middle" font-family="Arial" font-weight="700" font-size="12" fill="${C.navy800}">CHAC</text></g>`).join("")}
  </g>`, "AUXILIARY MODULES"));

save("prod-isolator.svg", productArt(
  `${dinRail(240, 405, 320)}
   <g>
     <rect x="300" y="150" width="200" height="256" rx="10" fill="url(#bodyWhite)" stroke="${C.line}" stroke-width="1.8"/>
     <rect x="360" y="196" width="80" height="96" rx="10" fill="#f2f5fa" stroke="${C.line}"/>
     <path d="M370 268 L432 224" stroke="${C.navy700}" stroke-width="13" stroke-linecap="round"/>
     <circle cx="370" cy="268" r="11" fill="${C.navy800}"/><circle cx="432" cy="224" r="11" fill="${C.navy800}"/>
     <rect x="330" y="322" width="140" height="34" rx="6" fill="${C.paperSoft}" stroke="${C.line}"/>
     <circle cx="352" cy="339" r="6" fill="${C.green}"/>
     <text x="416" y="345" font-family="Arial" font-weight="700" font-size="15" fill="${C.navy800}">OFF</text>
     <text x="400" y="380" text-anchor="middle" font-family="Arial" font-weight="700" font-size="15" fill="${C.navy800}">CHAC CQD4</text>
   </g>`, "ISOLATING SWITCH"));

save("prod-smart.svg", productArt(
  `${dinRail(210, 405, 380)}
   <g>
     <rect x="270" y="140" width="260" height="266" rx="10" fill="url(#bodyWhite)" stroke="${C.line}" stroke-width="1.8"/>
     <rect x="298" y="168" width="204" height="64" rx="8" fill="${C.navy900}"/>
     <text x="316" y="196" font-family="Consolas, monospace" font-size="15" fill="${C.blueSoft}">220.5V  12.4A</text>
     <text x="316" y="216" font-family="Consolas, monospace" font-size="13" fill="#7ee2a8">CLOSED · REMOTE</text>
     <path d="M314 268 q0 -12 10 -12 h70 q10 0 10 12 v26 q0 10 -10 10 h-70 q-10 0 -10 -10 z" fill="url(#toggleBlue)"/>
     <circle cx="436" cy="286" r="13" fill="#e9e2d3" stroke="${C.gold}" stroke-width="2"/>
     <text x="436" y="291" text-anchor="middle" font-family="Arial" font-weight="700" font-size="11" fill="${C.ink}">T</text>
     <rect x="298" y="330" width="204" height="42" rx="6" fill="${C.paperSoft}" stroke="${C.line}"/>
     <text x="400" y="357" text-anchor="middle" font-family="Arial" font-weight="700" font-size="15" fill="${C.navy800}">CHAC · SMART</text>
   </g>`, "SMART BREAKER"));

save("prod-mccb.svg", productArt(
  `<ellipse cx="400" cy="468" rx="230" ry="16" fill="${C.navy800}" opacity=".12"/>
   <g>
     <rect x="220" y="150" width="360" height="310" rx="14" fill="url(#bodyWhite)" stroke="${C.line}" stroke-width="2"/>
     <rect x="220" y="150" width="360" height="34" rx="14" fill="#dbe2ec"/>
     <rect x="322" y="216" width="156" height="104" rx="12" fill="#f2f5fa" stroke="${C.line}"/>
     <path d="M340 300 L456 244" stroke="${C.navy700}" stroke-width="20" stroke-linecap="round"/>
     <circle cx="340" cy="300" r="15" fill="${C.navy800}"/><circle cx="456" cy="244" r="15" fill="${C.navy800}"/>
     <rect x="252" y="352" width="296" height="42" rx="8" fill="${C.navy900}"/>
     <text x="400" y="380" text-anchor="middle" font-family="Arial Black, Arial" font-weight="900" font-size="19" fill="#fff" letter-spacing="2">CHAC CQM3</text>
     <rect x="252" y="414" width="140" height="26" rx="6" fill="${C.paperSoft}" stroke="${C.line}"/>
     <rect x="410" y="414" width="138" height="26" rx="6" fill="${C.paperSoft}" stroke="${C.line}"/>
     <circle cx="286" cy="427" r="7" fill="${C.green}"/>
     <circle cx="444" cy="427" r="7" fill="${C.red}" opacity=".8"/>
   </g>`, "MOLDED CASE · UP TO 630A"));

save("prod-spd.svg", productArt(
  `${dinRail(230, 400, 340)}
   ${[0, 1, 2].map(i => `<g><rect x="${250 + i * 106}" y="200" width="92" height="200" rx="9" fill="url(#bodyWhite)" stroke="${C.line}" stroke-width="1.6"/>
     <rect x="${276 + i * 106}" y="236" width="40" height="26" rx="5" fill="#e7f2ec" stroke="${C.green}"/>
     <rect x="${284 + i * 106}" y="243" width="24" height="12" rx="3" fill="${C.green}"/>
     <path d="M${296 + i * 106} 300 l-14 24 h11 l-9 22 22 -28 h-11 l10 -18 z" fill="${C.gold}"/>
     <text x="${296 + i * 106}" y="380" text-anchor="middle" font-family="Arial" font-weight="700" font-size="11" fill="${C.navy800}">CHAC</text></g>`).join("")}`,
  "SURGE PROTECTION"));

save("prod-socket.svg", productArt(
  `<g>
     <circle cx="400" cy="300" r="150" fill="url(#bodyWhite)" stroke="${C.line}" stroke-width="2.4"/>
     <circle cx="400" cy="300" r="112" fill="#f2f5fa" stroke="${C.line}"/>
     ${[-1, 1].map(s => `<rect x="${392 + s * 42 - 9}" y="238" width="18" height="34" rx="6" fill="#c9d3e0"/>`).join("")}
     <rect x="391" y="308" width="18" height="34" rx="6" fill="#c9d3e0" transform="rotate(180 400 325)"/>
     <text x="400" y="392" text-anchor="middle" font-family="Arial Black, Arial" font-weight="900" font-size="17" fill="${C.navy800}">CHAC</text>
   </g>`, "SOCKET OUTLET"));

save("prod-indicator.svg", productArt(
  `${dinRail(280, 396, 240)}
   <g>
     <rect x="330" y="230" width="140" height="170" rx="10" fill="url(#bodyWhite)" stroke="${C.line}" stroke-width="1.6"/>
     <circle cx="400" cy="288" r="34" fill="#dff0e8" stroke="${C.green}" stroke-width="3"/>
     <circle cx="400" cy="288" r="20" fill="${C.green}"/>
     <circle cx="392" cy="280" r="7" fill="#ffffff" opacity=".5"/>
     <text x="400" y="368" text-anchor="middle" font-family="Arial" font-weight="700" font-size="13" fill="${C.navy800}">CHAC CQIL6</text>
   </g>`, "INDICATOR LIGHT"));

save("prod-bell.svg", productArt(
  `<g>
     <path d="M400 190 a96 96 0 0 1 96 96 v58 h-192 v-58 a96 96 0 0 1 96 -96z" fill="url(#bodyWhite)" stroke="${C.line}" stroke-width="2"/>
     <circle cx="400" cy="286" r="52" fill="#f2f5fa" stroke="${C.line}"/>
     <circle cx="400" cy="286" r="14" fill="${C.navy800}"/>
     <path d="M352 344 h96" stroke="${C.line}" stroke-width="6" stroke-linecap="round"/>
     <path d="M362 372 q38 30 76 0" stroke="${C.blue}" stroke-width="4" fill="none" stroke-linecap="round"/>
     <circle cx="400" cy="330" r="9" fill="${C.gold}"/>
     <text x="400" y="420" text-anchor="middle" font-family="Arial" font-weight="700" font-size="14" fill="${C.navy800}">CHAC CQBE3</text>
   </g>`, " alarms bell".replace(" alarms bell", "ALARM BELL")));

save("prod-box.svg", productArt(
  `<g>
     <rect x="270" y="180" width="260" height="220" rx="12" fill="url(#bodyWhite)" stroke="${C.line}" stroke-width="2"/>
     <rect x="292" y="202" width="216" height="176" rx="8" fill="#f2f5fa" stroke="${C.line}"/>
     ${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<circle cx="${318 + c * 52}" cy="${232 + r * 52}" r="9" fill="#dde4ee" stroke="${C.line}"/><rect x="${314 + c * 52}" y="${228 + r * 52}" width="8" height="8" rx="1.5" fill="#a9b4c2"/>`).join("")).join("")}
     <text x="400" y="432" text-anchor="middle" font-family="Arial" font-weight="700" font-size="14" fill="${C.navy800}">CHAC CQMG03</text>
   </g>`, "JUNCTION BOX"));

/* ---------------- 大场景（英雄区 / 横带） ---------------- */
/* 低压电器元件群 blueprint */
function breakerField(w, h) {
  let s = "";
  const rows = [[h * .52, 4, 130], [h * .70, 6, 96], [h * .86, 5, 112]];
  rows.forEach(([y, n, sc], r) => {
    const pw = 34 * (sc / 130), gap = 4;
    const total = n * pw + (n - 1) * gap;
    for (let i = 0; i < n; i++) {
      const x = w * .5 - total / 2 + i * (pw + gap);
      const op = .16 + r * .07;
      s += `<g opacity="${op}">
        <rect x="${x}" y="${y - sc * .42}" width="${pw}" height="${sc * .84}" rx="4" fill="none" stroke="${C.blueSoft}" stroke-width="1.6"/>
        <rect x="${x + pw * .3}" y="${y - sc * .28}" width="${pw * .4}" height="${sc * .1}" rx="3" fill="${C.blueSoft}"/>
        <line x1="${x}" y1="${y + sc * .42}" x2="${x + pw}" y2="${y + sc * .42}" stroke="${C.blueSoft}" stroke-width="1"/>
      </g>`;
    }
    s += `<line x1="${w * .5 - total / 2 - 30}" y1="${y + sc * .42}" x2="${w * .5 + total / 2 + 30}" y2="${y + sc * .42}" stroke="${C.blueSoft}" stroke-opacity=".3"/>`;
  });
  return s;
}

function heroSlide(name, variant) {
  const w = 1920, h = 1080;
  const deco = {
    1: breakerField(w, h) +
      `<circle cx="1560" cy="300" r="230" fill="none" stroke="${C.blueSoft}" stroke-opacity=".22" stroke-width="1.6"/>
       <circle cx="1560" cy="300" r="150" fill="none" stroke="${C.blueSoft}" stroke-opacity=".3" stroke-width="1.4" stroke-dasharray="6 10"/>
       <path d="M1180 760 h560 M1180 820 h430" stroke="url(#glowLine)" stroke-width="2"/>`,
    2: `<g stroke="${C.blueSoft}" fill="none" stroke-opacity=".5">
         <circle cx="1350" cy="520" r="300" stroke-width="1.2" stroke-dasharray="3 12"/>
         <circle cx="1350" cy="520" r="220" stroke-width="1.4"/>
         <circle cx="1350" cy="520" r="120" stroke-width="1.2"/>
         <path d="M1350 200 v640 M1030 520 h640" stroke-width=".8" stroke-opacity=".35"/>
       </g>
       <path d="M210 180 q470 -90 940 0" stroke="url(#glowLine)" stroke-width="2" fill="none"/>
       ${breakerField(w, h)}`,
    3: `<g fill="none" stroke="${C.blueSoft}">
         <path d="M1260 220 L1700 220 L1700 560" stroke-opacity=".4" stroke-width="1.6"/>
         <circle cx="1260" cy="220" r="7" fill="${C.blueSoft}" stroke="none"/>
         <circle cx="1700" cy="560" r="7" fill="${C.blueSoft}" stroke="none"/>
         <rect x="1180" y="560" width="420" height="300" rx="10" stroke-opacity=".45" stroke-width="1.6"/>
         <line x1="1220" y1="640" x2="1560" y2="640" stroke-opacity=".3"/>
         <line x1="1220" y1="700" x2="1500" y2="700" stroke-opacity=".3"/>
         <line x1="1220" y1="760" x2="1540" y2="760" stroke-opacity=".3"/>
       </g>
       ${breakerField(w, h)}`
  };
  return svg(w, h,
    `<rect width="${w}" height="${h}" fill="url(#navyBg)"/>
     ${grid(w, h, 96, C.blueSoft, .08)}
     ${deco[variant]}
     <circle cx="${w * .72}" cy="${h * .3}" r="420" fill="url(#softGlow)"/>
     <path d="M0 1080 L0 900 Q480 820 960 900 T1920 900 L1920 1080 Z" fill="${C.navy950}" opacity=".55"/>`,
    grad);
}
save("hero-1.svg", heroSlide("hero-1", 1));
save("hero-2.svg", heroSlide("hero-2", 2));
save("hero-3.svg", heroSlide("hero-3", 3));

/* 通用场景底图 */
function scene(name, w, h, extra) {
  save(name, svg(w, h,
    `<rect width="${w}" height="${h}" fill="url(#navyBg)"/>${grid(w, h, 80, C.blueSoft, .07)}${extra}<circle cx="${w * .78}" cy="${h * .24}" r="${h * .38}" fill="url(#softGlow)"/>`,
    grad));
}

scene("scene-city.svg", 1600, 500, `
  <g fill="none" stroke="${C.blueSoft}" stroke-opacity=".4" stroke-width="1.6">
    <rect x="140" y="150" width="150" height="350"/><rect x="330" y="90" width="120" height="410"/>
    <rect x="490" y="200" width="170" height="300"/><rect x="700" y="130" width="130" height="370"/>
    <rect x="870" y="230" width="180" height="270"/><rect x="1090" y="110" width="140" height="390"/>
    <rect x="1270" y="190" width="190" height="310"/>
  </g>
  <g fill="${C.blueSoft}" opacity=".3">
    ${Array.from({ length: 40 }, (_, i) => `<circle cx="${170 + (i * 137) % 1300}" cy="${170 + (i * 83) % 300}" r="3"/>`).join("")}
  </g>`);

scene("scene-factory.svg", 1600, 700, `
  <g fill="none" stroke="${C.blueSoft}" stroke-opacity=".42" stroke-width="1.6">
    <path d="M120 520 v-160 l200 -90 200 90 v160"/>
    <rect x="600" y="330" width="240" height="190"/>
    <path d="M900 520 v-210 l190 -70 190 70 v210"/>
    <rect x="1330" y="380" width="180" height="140"/>
    <path d="M700 330 v-60 M760 330 v-60 M820 330 v-60" stroke-opacity=".3"/>
  </g>
  <g stroke="${C.blueSoft}" stroke-opacity=".25">${breakerField(1600, 700)}</g>`);

scene("scene-contact.svg", 1600, 700, `
  <g fill="none" stroke="${C.blueSoft}" stroke-opacity=".4" stroke-width="1.6">
    <circle cx="360" cy="350" r="170"/><circle cx="360" cy="350" r="110" stroke-dasharray="4 10"/>
    <path d="M240 350 h240 M360 230 v240" stroke-opacity=".3"/>
    <rect x="760" y="220" width="360" height="260" rx="12"/>
    <path d="M800 300 h280 M800 350 h220 M800 400 h250" stroke-opacity=".35"/>
    <rect x="1220" y="280" width="240" height="160" rx="12" stroke-opacity=".5"/>
    <circle cx="1340" cy="330" r="26"/><path d="M1300 400 q40 -40 80 0" stroke-opacity=".4"/>
  </g>`);

scene("scene-world.svg", 1600, 700, `
  <g fill="${C.blueSoft}" opacity=".5">
    ${Array.from({ length: 90 }, (_, i) => {
      const x = 200 + (i * 167) % 1200, y = 150 + (i * 211) % 400;
      return `<circle cx="${x}" cy="${y}" r="${2 + (i % 3)}"/>`;
    }).join("")}
  </g>
  <g fill="none" stroke="${C.blueSoft}" stroke-opacity=".35" stroke-width="1.2">
    <path d="M300 300 q150 -110 320 -40 M660 240 q180 60 300 -30 M980 200 q160 -40 300 60"/>
    <path d="M420 480 q200 80 430 10"/>
  </g>
  <circle cx="300" cy="300" r="6" fill="${C.gold}"/><circle cx="660" cy="240" r="6" fill="${C.gold}"/>
  <circle cx="980" cy="200" r="6" fill="${C.gold}"/><circle cx="1280" cy="260" r="6" fill="${C.gold}"/>
  <circle cx="420" cy="480" r="6" fill="${C.gold}"/><circle cx="850" cy="490" r="6" fill="${C.gold}"/>`);

/* ---------------- 解决方案卡 ---------------- */
function solutionArt(name, body) {
  save(name, svg(800, 1000,
    `<rect width="800" height="1000" fill="url(#navyBg)"/>
     ${grid(800, 1000, 64, C.blueSoft, .07)}
     <circle cx="400" cy="330" r="300" fill="url(#softGlow)"/>
     ${body}
     <path d="M0 1000 L0 880 Q400 810 800 880 L800 1000 Z" fill="${C.navy950}" opacity=".5"/>`,
    grad));
}

solutionArt("sol-rd.svg", `
  <g fill="none" stroke="${C.blueSoft}" stroke-width="2" stroke-opacity=".85">
    <circle cx="400" cy="330" r="150"/><circle cx="400" cy="330" r="94" stroke-dasharray="5 9"/>
    <circle cx="400" cy="330" r="40" fill="${C.blueSoft}" fill-opacity=".18"/>
    <path d="M400 130 v70 M400 460 v70 M200 330 h70 M530 330 h70" />
    <circle cx="400" cy="130" r="8" fill="${C.blueSoft}"/><circle cx="400" cy="530" r="8" fill="${C.blueSoft}"/>
    <circle cx="200" cy="330" r="8" fill="${C.blueSoft}"/><circle cx="600" cy="330" r="8" fill="${C.blueSoft}"/>
  </g>
  <g stroke="${C.blueSoft}" stroke-opacity=".4" fill="none" stroke-width="1.4">
    <path d="M180 640 h440 M180 690 h360 M180 740 h400"/>
    <rect x="180" y="800" width="150" height="64" rx="8"/><rect x="360" y="800" width="150" height="64" rx="8"/><rect x="540" y="800" width="80" height="64" rx="8"/>
  </g>
  <text x="400" y="342" text-anchor="middle" font-family="Arial Black" font-size="30" fill="${C.blueSoft}">R&amp;D</text>`);

solutionArt("sol-smart.svg", `
  ${breakerField(800, 620)}
  <g fill="none" stroke="${C.blueSoft}" stroke-width="2" stroke-opacity=".8">
    <rect x="240" y="680" width="320" height="150" rx="12"/>
    <path d="M270 730 h90 M270 770 h180 M270 806 h140" stroke-opacity=".5"/>
    <circle cx="500" cy="750" r="34"/><path d="M482 750 l14 14 24 -30" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <path d="M120 300 q280 -110 560 0" stroke="url(#glowLine)" stroke-width="2.4" fill="none"/>`);

solutionArt("sol-supply.svg", `
  <g fill="none" stroke="${C.blueSoft}" stroke-width="2" stroke-opacity=".85">
    <rect x="200" y="270" width="400" height="180" rx="14"/>
    <path d="M200 360 h400" stroke-opacity=".4"/>
    <rect x="250" y="310" width="70" height="50" rx="6" stroke-opacity=".6"/>
    <rect x="360" y="310" width="70" height="50" rx="6" stroke-opacity=".6"/>
    <rect x="470" y="310" width="70" height="50" rx="6" stroke-opacity=".6"/>
    <circle cx="400" cy="530" r="70"/><path d="M400 470 v-44 M400 590 v-44 M330 530 h-44 M470 530 h44" stroke-opacity=".6"/>
  </g>
  <g fill="${C.blueSoft}" stroke="none">
    <circle cx="180" cy="700" r="6"/><circle cx="280" cy="740" r="6"/><circle cx="400" cy="700" r="6"/>
    <circle cx="520" cy="740" r="6"/><circle cx="620" cy="700" r="6"/>
  </g>
  <path d="M180 700 Q400 790 620 700" fill="none" stroke="${C.blueSoft}" stroke-opacity=".5" stroke-width="1.6" stroke-dasharray="2 10"/>`);

/* ---------------- 新闻配图（16:10） ---------------- */
function newsArt(name, body, accent = C.blue) {
  save(name, svg(800, 500,
    `<rect width="800" height="500" fill="url(#navyBg)"/>
     ${grid(800, 500, 56, C.blueSoft, .07)}
     <circle cx="620" cy="120" r="220" fill="url(#softGlow)"/>
     ${body}
     <rect x="30" y="30" width="10" height="64" rx="4" fill="${accent}"/>`,
    grad));
}

newsArt("news-cqm6.svg", `
  ${breakerField(800, 380)}
  <g fill="none" stroke="${C.blueSoft}" stroke-width="2" stroke-opacity=".8">
    <rect x="210" y="120" width="380" height="180" rx="12"/>
    <path d="M244 170 h150 M244 210 h120 M244 250 h170" stroke-opacity=".45"/>
  </g>
  <text x="400" y="216" text-anchor="middle" font-family="Arial Black" font-size="30" fill="#fff" opacity=".9" letter-spacing="4">CQM6</text>`, C.gold);

newsArt("news-brics.svg", `
  <g transform="translate(400 235)">
    <circle r="150" fill="none" stroke="${C.gold}" stroke-opacity=".8" stroke-width="2.4"/>
    <circle r="104" fill="none" stroke="${C.gold}" stroke-opacity=".5" stroke-dasharray="4 9"/>
    <path d="M-60 10 L-20 -34 L14 6 L58 -40" fill="none" stroke="${C.gold}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M58 -40 h-26 M58 -40 v24" stroke="${C.gold}" stroke-width="7" stroke-linecap="round"/>
  </g>
  <g fill="${C.gold}" opacity=".8">${Array.from({ length: 12 }, (_, i) => `<circle cx="${120 + i * 50}" cy="${420 - (i % 3) * 26}" r="4"/>`).join("")}</g>`, C.gold);

newsArt("news-digital.svg", `
  <g fill="none" stroke="${C.blueSoft}" stroke-width="1.8" stroke-opacity=".8">
    <rect x="180" y="110" width="440" height="280" rx="14"/>
    ${[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4, 5].map(c =>
      `<rect x="${212 + c * 66}" y="${142 + r * 62}" width="${46 + (c * 7 + r * 11) % 14}" height="34" rx="5" fill="${C.blueSoft}" fill-opacity="${.12 + ((c + r) % 3) * .1}" stroke-opacity=".35"/>`).join("")).join("")}
  </g>
  <path d="M120 430 h560" stroke="url(#glowLine)" stroke-width="2.4"/>`);

newsArt("news-wzu.svg", `
  <g fill="none" stroke="${C.blueSoft}" stroke-width="2" stroke-opacity=".85">
    <path d="M400 120 L620 200 L400 280 L180 200 Z"/>
    <path d="M290 236 v90 q110 60 220 0 v-90" stroke-opacity=".6"/>
    <path d="M620 200 v100" /><circle cx="620" cy="322" r="14" fill="${C.gold}" stroke="none"/>
  </g>
  <text x="400" y="430" text-anchor="middle" font-family="PingFang SC, Microsoft YaHei" font-size="26" fill="${C.blueSoft}" letter-spacing="8" opacity=".85">校企共建</text>`, C.green);

newsArt("news-safety.svg", `
  <g>
    <path d="M400 110 L560 168 v120 q0 90 -160 150 q-160 -60 -160 -150 v-120 Z" fill="none" stroke="${C.blueSoft}" stroke-width="3" stroke-opacity=".9"/>
    <path d="M340 288 l44 44 90 -104" fill="none" stroke="${C.green}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <g stroke="${C.blueSoft}" stroke-opacity=".4" fill="none" stroke-width="1.4">
    <path d="M180 440 h440 M180 470 h300"/>
  </g>`, C.green);

newsArt("news-visit.svg", `
  <g fill="none" stroke="${C.blueSoft}" stroke-width="1.8" stroke-opacity=".8">
    <path d="M140 400 v-60 l120 -60 120 60 v60"/>
    <rect x="440" y="240" width="220" height="160"/>
    <path d="M480 400 v-70 M540 400 v-70 M600 400 v-70" stroke-opacity=".4"/>
    <circle cx="300" cy="330" r="16"/><path d="M300 346 v40 M270 380 h60 M280 362 l-16 18 M320 362 l16 18" stroke-opacity=".6"/>
    <circle cx="520" cy="300" r="16"/><path d="M520 316 v50 M496 380 h48" stroke-opacity=".6"/>
  </g>`);

/* ---------------- 画廊图（4:3 场景） ---------------- */
function galleryArt(name, body) {
  save(name, svg(800, 600,
    `<rect width="800" height="600" fill="url(#navyBg)"/>
     ${grid(800, 600, 56, C.blueSoft, .08)}
     <circle cx="640" cy="130" r="220" fill="url(#softGlow)"/>
     ${body}
     <path d="M0 600 L0 500 Q400 440 800 500 L800 600 Z" fill="${C.navy950}" opacity=".45"/>`,
    grad));
}

galleryArt("gal-facade.svg", `
  <g fill="none" stroke="${C.blueSoft}" stroke-width="2" stroke-opacity=".85">
    <path d="M180 460 v-220 l160 -80 160 80 v220"/>
    <rect x="540" y="300" width="160" height="160"/>
    <rect x="230" y="330" width="60" height="80" stroke-opacity=".5"/>
    <rect x="320" y="330" width="60" height="80" stroke-opacity=".5"/>
    <rect x="230" y="430" width="150" height="30" stroke-opacity=".4"/>
    <path d="M570 300 v-40 M620 300 v-40 M670 300 v-40" stroke-opacity=".4"/>
    <text x="420" y="500" text-anchor="middle" font-family="Arial Black" font-size="26" fill="${C.blueSoft}" letter-spacing="6" stroke="none">CHAC</text>
  </g>`);

galleryArt("gal-workshop.svg", `
  ${breakerField(800, 420)}
  <g fill="none" stroke="${C.blueSoft}" stroke-width="1.8" stroke-opacity=".7">
    <path d="M100 120 h600 M100 120 v60 M700 120 v60"/>
    <rect x="330" y="90" width="140" height="30" rx="8"/>
  </g>`);

galleryArt("gal-smt.svg", `
  <g fill="none" stroke="${C.blueSoft}" stroke-width="1.8" stroke-opacity=".8">
    <path d="M80 300 h640" stroke-width="2.4"/>
    <rect x="120" y="240" width="120" height="60" rx="8"/><rect x="300" y="240" width="120" height="60" rx="8" transform="rotate(-6 360 270)"/><rect x="490" y="240" width="120" height="60" rx="8" transform="rotate(5 550 270)"/>
    <path d="M380 130 v70 M356 200 h48 l-24 40 z" fill="${C.blueSoft}" fill-opacity=".2"/>
    <circle cx="380" cy="130" r="12" fill="${C.blueSoft}" stroke="none"/>
  </g>
  <path d="M120 400 h560" stroke="url(#glowLine)" stroke-width="2"/>`);

galleryArt("gal-inject.svg", `
  <g fill="none" stroke="${C.blueSoft}" stroke-width="2" stroke-opacity=".85">
    <rect x="200" y="200" width="400" height="170" rx="16"/>
    <rect x="150" y="250" width="50" height="70" rx="10"/>
    <path d="M600 260 h80 v50 h-80" stroke-opacity=".6"/>
    <circle cx="400" cy="330" r="34"/><path d="M400 310 v20 l14 12" stroke-opacity=".6"/>
    <path d="M240 430 h320" stroke-dasharray="3 10" stroke-opacity=".5"/>
  </g>`);

galleryArt("gal-lab.svg", `
  <g fill="none" stroke="${C.blueSoft}" stroke-width="1.8" stroke-opacity=".85">
    <rect x="170" y="180" width="200" height="230" rx="14"/>
    <circle cx="270" cy="280" r="56"/><path d="M240 280 h60 M270 250 v60" stroke-opacity=".5"/>
    <rect x="430" y="180" width="200" height="230" rx="14"/>
    <path d="M460 360 l40 -90 40 90" stroke-opacity=".7"/><circle cx="500" cy="230" r="16" stroke-opacity=".7"/>
    <path d="M170 450 h460" />
  </g>
  <text x="400" y="530" text-anchor="middle" font-family="Arial" font-size="20" fill="${C.blueSoft}" letter-spacing="10" opacity=".7">TESTING LAB</text>`);

galleryArt("gal-cqc.svg", `
  <g fill="none" stroke="${C.blueSoft}" stroke-width="1.8" stroke-opacity=".85">
    <rect x="160" y="200" width="480" height="220" rx="14"/>
    <path d="M200 330 h90 M200 370 h60" stroke-opacity=".4"/>
    <path d="M330 260 q60 -30 120 0 t120 0" stroke-width="2.4"/>
    <path d="M330 320 q60 30 120 0 t120 0" stroke-width="2.4" stroke-opacity=".6"/>
    <circle cx="590" cy="290" r="10" fill="${C.gold}" stroke="none"/>
  </g>
  <text x="400" y="510" text-anchor="middle" font-family="Arial" font-size="20" fill="${C.blueSoft}" letter-spacing="10" opacity=".7">ENDURANCE TEST</text>`);

galleryArt("gal-expo.svg", `
  <g fill="none" stroke="${C.blueSoft}" stroke-width="2" stroke-opacity=".85">
    <rect x="150" y="160" width="500" height="180" rx="10"/>
    <text x="400" y="230" text-anchor="middle" font-family="Arial Black" font-size="30" fill="${C.blueSoft}" letter-spacing="6" stroke="none">EXPO</text>
    <path d="M200 280 h400" stroke-opacity=".4"/>
    <rect x="150" y="340" width="500" height="120" rx="10" stroke-opacity=".55"/>
    ${[0, 1, 2, 3].map(i => `<rect x="${190 + i * 115}" y="370" width="86" height="60" rx="6" stroke-opacity=".4"/>`).join("")}
  </g>`);

galleryArt("gal-products.svg", `
  ${breakerField(800, 400)}
  <g fill="none" stroke="${C.blueSoft}" stroke-width="1.6" stroke-opacity=".5">
    <circle cx="180" cy="170" r="60"/><circle cx="640" cy="160" r="46"/>
  </g>`);

galleryArt("gal-smart.svg", `
  <g fill="none" stroke="${C.blueSoft}" stroke-width="2" stroke-opacity=".85">
    <rect x="250" y="140" width="300" height="200" rx="14"/>
    <path d="M285 190 h180 M285 230 h130 M285 268 h160" stroke-opacity=".5"/>
    <circle cx="500" cy="300" r="18" fill="${C.green}" stroke="none" opacity=".8"/>
    <path d="M300 400 q100 60 200 0" stroke-dasharray="2 10"/>
    <circle cx="300" cy="400" r="7" fill="${C.blueSoft}" stroke="none"/>
    <circle cx="500" cy="400" r="7" fill="${C.blueSoft}" stroke="none"/>
  </g>`);

/* ---------------- 关于页主视觉 ---------------- */
save("about-factory.svg", svg(900, 700,
  `<rect width="900" height="700" fill="url(#navyBg)"/>
   ${grid(900, 700, 60, C.blueSoft, .08)}
   <circle cx="640" cy="180" r="260" fill="url(#softGlow)"/>
   <g fill="none" stroke="${C.blueSoft}" stroke-width="2" stroke-opacity=".85">
     <path d="M150 520 v-190 l180 -80 180 80 v190"/>
     <rect x="560" y="380" width="220" height="140"/>
     <rect x="200" y="400" width="70" height="80" stroke-opacity=".5"/>
     <rect x="300" y="400" width="70" height="80" stroke-opacity=".5"/>
     <path d="M600 380 v-50 M650 380 v-50 M700 380 v-50" stroke-opacity=".4"/>
     <text x="330" y="490" text-anchor="middle" font-family="Arial Black" font-size="30" fill="${C.blueSoft}" letter-spacing="8" stroke="none">CHAC</text>
     <text x="330" y="545" text-anchor="middle" font-family="Arial" font-size="15" fill="${C.blueSoft}" letter-spacing="5" stroke="none" opacity=".8">SINCE 1995</text>
   </g>
   ${breakerField(900, 660)}
   <path d="M0 700 L0 620 Q450 560 900 620 L900 700 Z" fill="${C.navy950}" opacity=".5"/>`,
  grad));

/* ---------------- 联系页地图示意 ---------------- */
save("map.svg", svg(1200, 560,
  `<rect width="1200" height="560" fill="#e9eef4"/>
   <g stroke="#ffffff" stroke-width="10" fill="none" opacity=".9">
     <path d="M-20 140 H1220 M-20 300 H1220 M-20 440 H1220"/>
     <path d="M180 -20 V580 M420 -20 V580 M700 -20 V580 M980 -20 V580"/>
   </g>
   <g stroke="#d3dce6" stroke-width="4" fill="none">
     <path d="M-20 220 H1220 M-20 370 H1220 M300 -20 V580 M560 -20 V580 M840 -20 V580"/>
   </g>
   <path d="M0 470 Q300 380 620 440 T1200 420" stroke="#c5d3e2" stroke-width="16" fill="none" opacity=".8"/>
   <rect x="470" y="150" width="130" height="90" rx="8" fill="#cfdae6"/>
   <rect x="640" y="170" width="90" height="70" rx="8" fill="#cfdae6"/>
   <rect x="240" y="180" width="110" height="80" rx="8" fill="#cfdae6"/>
   <circle cx="600" cy="250" r="60" fill="#2f6bc0" opacity=".12"/>
   <circle cx="600" cy="250" r="90" fill="#2f6bc0" opacity=".07"/>
   <path d="M600 196 c-22 0 -40 17 -40 39 0 28 40 62 40 62 s40 -34 40 -62 c0 -22 -18 -39 -40 -39z" fill="#b3423c"/>
   <circle cx="600" cy="236" r="14" fill="#ffffff"/>
   <text x="600" y="335" text-anchor="middle" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="20" fill="#38404d">北白象镇 · 沙洪路 18 号</text>`,
  ""));

console.log("\n全部图像已生成 →", OUT);
