// Generates the static frames used as references / overlays for the launch film.
//   node build/build-frames.mjs         -> writes build/render/*.html
//   ./build/render.sh                   -> screenshots them into assets/frames + assets/refs
//
// Every frame is plain HTML on the real brand fonts and tokens, rendered at 2x
// by headless Chrome. Nothing is hand-drawn, so the set is reproducible.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = resolve(ROOT, "build/render");
mkdirSync(OUT, { recursive: true });

const F = "../../assets/fonts";
const SCREENS = "../../assets/screens";

const BASE = `
@font-face{font-family:Fraunces;src:url(${F}/Fraunces-Variable.ttf) format('truetype');font-weight:100 900;font-style:normal;font-display:block}
@font-face{font-family:Fraunces;src:url(${F}/Fraunces-Italic-Variable.ttf) format('truetype');font-weight:100 900;font-style:italic;font-display:block}
@font-face{font-family:InstrumentSans;src:url(${F}/InstrumentSans-Variable.ttf) format('truetype');font-weight:100 900;font-style:normal;font-display:block}
@font-face{font-family:InstrumentSans;src:url(${F}/InstrumentSans-Italic-Variable.ttf) format('truetype');font-weight:100 900;font-style:italic;font-display:block}
:root{
  --paper:#f6f3ea; --paper2:#fffdf7; --ink:#101c1a; --forest:#0c2a25;
  --pine:#17453c; --teal:#2f6a60; --lime:#d9ff6b; --clay:#e4593a;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:transparent}
body{font-family:InstrumentSans,sans-serif;-webkit-font-smoothing:antialiased;
  font-variation-settings:'wdth' 100}
.frame{position:relative;overflow:hidden;isolation:isolate}
.grain{position:absolute;inset:0;z-index:5;pointer-events:none;opacity:.055;
  mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.86' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E")}
.dark{color:var(--paper2);
  background:
    radial-gradient(1100px 780px at 74% 12%, rgba(217,255,107,.10), transparent 62%),
    radial-gradient(1300px 1000px at 8% 92%, rgba(47,106,96,.55), transparent 68%),
    linear-gradient(158deg,#12362d 0%,#0c2a25 46%,#071b18 100%)}
.paper{color:var(--ink);
  background:
    radial-gradient(900px 620px at 82% 4%, rgba(217,255,107,.30), transparent 66%),
    radial-gradient(1000px 800px at 4% 96%, rgba(228,89,58,.07), transparent 70%),
    linear-gradient(172deg,#fbf8ef 0%,#f6f3ea 55%,#efe9db 100%)}
.disp{font-family:Fraunces,serif;font-weight:400;font-variation-settings:'opsz' 144,'SOFT' 0,'WONK' 0;letter-spacing:-.028em;line-height:.94}
.disp em{font-style:italic;font-variation-settings:'opsz' 144,'SOFT' 0,'WONK' 0}
.kick{font-size:15px;font-weight:600;letter-spacing:.26em;text-transform:uppercase;line-height:1}
.rule{background:currentColor;opacity:.16;height:1px;width:100%}
.sub{font-size:24px;font-weight:400;letter-spacing:-.005em;line-height:1.5}
.watermark{position:absolute;z-index:0;opacity:.05}
`;

const markLight = `<img src="../../assets/logo/telemex-mark-light.svg" style="width:38px;display:block">`;
const markDark = `<img src="../../assets/logo/telemex-mark.svg" style="width:38px;display:block">`;
const lockLight = (h) =>
  `<img src="../../assets/logo/telemex-lockup-light.svg" style="height:${h}px;display:block">`;
const lockDark = (h) =>
  `<img src="../../assets/logo/telemex-lockup-dark.svg" style="height:${h}px;display:block">`;

function page({ w, h, css = "", body, transparent = false, cls = "dark" }) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${BASE}
  .frame{width:${w}px;height:${h}px}
  html,body{background:${
    transparent
      ? "transparent"
      : cls === "paper"
        ? "#f6f3ea"
        : "#0c2a25"
  }}
  ${transparent ? "html,body,.frame{background:transparent!important}" : ""}
  ${css}</style></head><body><div class="frame ${cls}">${body}</div></body></html>`;
}

const frames = {};

/* ---------------------------------------------------------------- 01 hook 16:9 */
frames["01-hook-16x9"] = page({
  w: 1920,
  h: 1080,
  css: `.pad{position:absolute;inset:0;padding:88px 104px 84px;display:flex;flex-direction:column;justify-content:space-between}
  .top{display:flex;align-items:center;justify-content:space-between}
  .live{display:flex;align-items:center;gap:12px;opacity:.9}
  .dot{width:9px;height:9px;border-radius:50%;background:var(--lime);box-shadow:0 0 0 5px rgba(217,255,107,.12)}
  h1{font-size:152px;margin-bottom:40px}
  h1 em{color:var(--lime)}
  .lede{max-width:1000px;color:rgba(255,255,255,.72)}
  .foot{display:flex;align-items:flex-end;justify-content:space-between;padding-top:28px;border-top:1px solid rgba(255,255,255,.14);font-size:14px;letter-spacing:.06em;color:rgba(255,255,255,.55)}
  .foot b{font-weight:500;color:rgba(255,255,255,.8)}
  .wm{right:-120px;bottom:-190px;width:760px}`,
  body: `<div class="grain"></div>
  <img class="watermark wm" src="../../assets/logo/telemex-mark-lime.svg">
  <div class="pad">
    <div class="top">
      ${lockLight(30)}
      <div class="live"><span class="kick" style="color:rgba(255,255,255,.62);font-size:12px">Launching today</span><span class="dot"></span></div>
    </div>
    <div>
      <p class="kick" style="color:var(--lime);margin-bottom:34px">One patient record</p>
      <h1 class="disp">One record.<br>Every <em>care team.</em></h1>
      <p class="lede sub">A modular HMIS for hospitals and laboratories — outpatient care, laboratory, finance and reporting working from the same patient record.</p>
    </div>
    <div class="foot">
      <span>Hospital &nbsp;·&nbsp; Laboratory &nbsp;·&nbsp; Finance &nbsp;·&nbsp; Reporting</span>
      <span><b>telemex.com.ng</b></span>
    </div>
  </div>`,
});

/* ------------------------------------------------------------- 02 product 16:9 */
frames["02-product-16x9"] = page({
  w: 1920,
  h: 1080,
  css: `.pad{position:absolute;inset:0;padding:84px 96px;display:grid;grid-template-columns:520px 1fr;gap:64px;align-items:center}
  h2{font-size:66px;margin-bottom:30px}
  h2 em{color:var(--lime)}
  .note{font-size:16px;line-height:1.6;color:rgba(255,255,255,.6);max-width:420px}
  .rule{width:440px;margin:30px 0 22px}
  .cap{font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.42);display:flex;gap:18px}
  .stage{position:relative}
  .glow{position:absolute;inset:-80px -40px;background:radial-gradient(closest-side,rgba(217,255,107,.14),transparent);filter:blur(10px)}
  .plate{position:relative;width:1100px;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.18);box-shadow:0 70px 130px -50px rgba(0,0,0,.8),0 0 0 9px rgba(255,255,255,.03)}
  .plate img{display:block;width:100%}
  .plate-cap{margin-top:20px;font-size:12.5px;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.4);display:flex;justify-content:space-between;width:1100px}`,
  body: `<div class="grain"></div>
  <div class="pad">
    <div>
      <p class="kick" style="color:var(--lime);margin-bottom:30px">Inside the platform</p>
      <h2 class="disp">The record<br>moves with<br><em>the patient.</em></h2>
      <p class="note">Registration fills the chart. The chart fills the order. The order fills the result, the prescription and the invoice.</p>
      <div class="rule rule"></div>
      <div class="cap"><span>One record</span><span>One audit trail</span></div>
    </div>
    <div class="stage">
      <span class="glow"></span>
      <div class="plate"><img src="${SCREENS}/admin-dashboard.webp"></div>
      <div class="plate-cap"><span>Admin dashboard · demo data</span><span>telemex.com.ng</span></div>
    </div>
  </div>`,
});

/* --------------------------------------------------------------- 03 quote 16:9 */
frames["03-quote-16x9"] = page({
  w: 1920,
  h: 1080,
  cls: "paper",
  css: `.pad{position:absolute;inset:0;padding:110px 150px;display:flex;flex-direction:column;justify-content:center}
  .bar{width:64px;height:4px;background:var(--clay);margin-bottom:46px}
  blockquote{font-size:82px;line-height:1.08;letter-spacing:-.02em;max-width:1500px}
  blockquote em{color:var(--teal)}
  .who{margin-top:52px;font-size:15px;letter-spacing:.22em;text-transform:uppercase;color:rgba(16,28,26,.5)}
  .corner{position:absolute;right:104px;bottom:96px;width:120px;opacity:.9}`,
  body: `<div class="grain"></div>
  <div class="pad">
    <p class="kick" style="color:var(--clay);margin-bottom:60px">The operating principle</p>
    <div class="bar"></div>
    <blockquote class="disp">A hospital does not run on paperwork.<br>It runs on <em>the same record,</em><br>everywhere.</blockquote>
    <p class="who">Telemex</p>
  </div>
  <img class="corner" src="../../assets/logo/telemex-mark.svg">`,
});

/* ---------------------------------------------------------------- 04 live 16:9 */
frames["04-live-16x9"] = page({
  w: 1920,
  h: 1080,
  css: `.pad{position:absolute;inset:0;padding:80px 96px 72px;display:flex;flex-direction:column;align-items:center;justify-content:space-between}
  h1{font-size:148px;text-align:center}
  h1 em{color:var(--lime)}
  .mid{display:flex;flex-direction:column;align-items:center}
  .avail{display:flex;gap:0;margin-top:56px;border-top:1px solid rgba(255,255,255,.16);border-bottom:1px solid rgba(255,255,255,.16)}
  .avail div{display:flex;align-items:center;gap:14px;padding:22px 46px;font-size:19px;color:rgba(255,255,255,.86)}
  .avail div+div{border-left:1px solid rgba(255,255,255,.16)}
  .dot{width:10px;height:10px;border-radius:50%;background:var(--lime);box-shadow:0 0 0 6px rgba(217,255,107,.12)}
  .cta{margin-top:56px;display:inline-flex;align-items:center;gap:16px;background:var(--lime);color:var(--ink);font-size:24px;font-weight:600;padding:26px 46px;border-radius:999px}
  .foot{font-size:14px;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.45)}
  .wm{left:-160px;bottom:-240px;width:720px}`,
  body: `<div class="grain"></div>
  <img class="watermark wm" src="../../assets/logo/telemex-mark-lime.svg">
  <div class="pad">
    ${lockLight(34)}
    <div class="mid">
      <h1 class="disp">Telemex is <em>live.</em></h1>
      <div class="avail">
        <div><span class="dot"></span>Hospital — available now</div>
        <div><span class="dot"></span>Laboratory — available now</div>
      </div>
      <div class="cta">telemex.com.ng <span style="font-size:20px">↗</span></div>
    </div>
    <p class="foot">Book a demo &nbsp;·&nbsp; White-label deployment</p>
  </div>`,
});

/* --------------------------------------------------------------- 05 hook 9:16 */
frames["05-hook-9x16"] = page({
  w: 1080,
  h: 1920,
  css: `.pad{position:absolute;inset:0;padding:84px 68px 76px;display:flex;flex-direction:column;justify-content:space-between}
  .top{display:flex;justify-content:space-between;align-items:center}
  h1{font-size:112px;line-height:.98;margin-bottom:38px}
  h1 em{color:var(--lime)}
  .lede{font-size:24px;max-width:830px;color:rgba(255,255,255,.72)}
  .facts{display:flex;flex-direction:column;gap:16px;margin-top:52px}
  .facts span{display:flex;align-items:center;gap:14px;font-size:19px;color:rgba(255,255,255,.8)}
  .dot{width:9px;height:9px;border-radius:50%;background:var(--lime)}
  .dot.s{background:transparent;border:1px solid rgba(255,255,255,.4)}
  .foot{display:flex;justify-content:space-between;align-items:center;padding-top:24px;border-top:1px solid rgba(255,255,255,.14);font-size:14px;letter-spacing:.06em;color:rgba(255,255,255,.55)}
  .wm{right:-260px;bottom:120px;width:700px}`,
  body: `<div class="grain"></div>
  <img class="watermark wm" src="../../assets/logo/telemex-mark-lime.svg">
  <div class="pad">
    <div class="top">${lockLight(28)}<span class="kick" style="font-size:11px;color:rgba(255,255,255,.6)">Live today</span></div>
    <div>
      <p class="kick" style="color:var(--lime);margin-bottom:28px;font-size:13px">One patient record</p>
      <h1 class="disp">One record.<br>Every<br><em>care team.</em></h1>
      <p class="lede">A modular HMIS for hospitals and laboratories.</p>
      <div class="facts">
        <span><i class="dot"></i>Hospital available now</span>
        <span><i class="dot"></i>Laboratory available now</span>
        <span><i class="dot s"></i>More modules coming soon</span>
      </div>
    </div>
    <div class="foot"><span>telemex.com.ng</span><span>Book a demo ↗</span></div>
  </div>`,
});

/* ---------------------------------------------------------------- 06 live 9:16 */
frames["06-live-9x16"] = page({
  w: 1080,
  h: 1920,
  css: `.pad{position:absolute;inset:0;padding:92px 68px 84px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center}
  h1{font-size:108px;line-height:.96}
  h1 em{color:var(--lime)}
  .avail{display:flex;flex-direction:column;margin-top:56px;border-top:1px solid rgba(255,255,255,.16)}
  .avail div{display:flex;align-items:center;gap:14px;padding:24px 6px;font-size:21px;color:rgba(255,255,255,.86);border-bottom:1px solid rgba(255,255,255,.16)}
  .dot{width:10px;height:10px;border-radius:50%;background:var(--lime);box-shadow:0 0 0 6px rgba(217,255,107,.12)}
  .cta{margin-top:52px;background:var(--lime);color:var(--ink);font-size:26px;font-weight:600;padding:28px 56px;border-radius:999px}
  .foot{font-size:14px;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.45)}
  .wm{left:-220px;bottom:-200px;width:640px}`,
  body: `<div class="grain"></div>
  <img class="watermark wm" src="../../assets/logo/telemex-mark-lime.svg">
  <div class="pad">
    ${lockLight(32)}
    <div>
      <h1 class="disp">Telemex<br>is <em>live.</em></h1>
      <div class="avail">
        <div><span class="dot"></span>Hospital available now</div>
        <div><span class="dot"></span>Laboratory available now</div>
      </div>
      <div class="cta">telemex.com.ng ↗</div>
    </div>
    <p class="foot">Book a demo</p>
  </div>`,
});

/* --------------------------------------------------------------- 07 key art 1:1 */
frames["07-keyart-1x1"] = page({
  w: 1080,
  h: 1080,
  css: `.pad{position:absolute;inset:0;padding:70px;display:flex;flex-direction:column;justify-content:space-between}
  h1{font-size:104px;line-height:.98}
  h1 em{color:var(--lime)}
  .foot{display:flex;align-items:center;justify-content:space-between;padding-top:24px;border-top:1px solid rgba(255,255,255,.14);font-size:16px;color:rgba(255,255,255,.6)}
  .chip{display:inline-flex;align-items:center;gap:10px;border:1px solid rgba(217,255,107,.5);color:var(--lime);border-radius:999px;padding:9px 18px;font-size:12px;letter-spacing:.2em;text-transform:uppercase}
  .wm{right:-200px;bottom:-160px;width:620px}`,
  body: `<div class="grain"></div>
  <img class="watermark wm" src="../../assets/logo/telemex-mark-lime.svg">
  <div class="pad">
    <div style="display:flex;justify-content:space-between;align-items:flex-start">
      ${lockLight(28)}<span class="chip"><span class="dot" style="width:8px;height:8px;border-radius:50%;background:var(--lime)"></span>Now live</span>
    </div>
    <div>
      <p class="kick" style="color:rgba(255,255,255,.55);margin-bottom:26px;font-size:13px">The modular HMIS</p>
      <h1 class="disp">One record.<br>Every <em>care team.</em></h1>
    </div>
    <div class="foot"><span>telemex.com.ng</span><span>Hospital &nbsp;·&nbsp; Laboratory</span></div>
  </div>`,
});

/* --------------------------------------------------------- 08 lower third plate */
frames["08-lower-third"] = page({
  w: 1920,
  h: 1080,
  transparent: true,
  css: `.chip{position:absolute;left:96px;bottom:120px;display:inline-flex;align-items:center;gap:14px;
    background:rgba(12,42,37,.92);border:1px solid rgba(255,255,255,.18);border-radius:999px;
    padding:16px 28px;color:#fffdf7;font-size:16px;letter-spacing:.2em;text-transform:uppercase;
    backdrop-filter:blur(8px);box-shadow:0 30px 60px -30px rgba(0,0,0,.8)}
  .chip b{font-weight:600;letter-spacing:.2em}
  .chip span{opacity:.55;letter-spacing:.14em}
  .dot{width:9px;height:9px;border-radius:50%;background:var(--lime);box-shadow:0 0 0 5px rgba(217,255,107,.14)}`,
  body: `<div class="chip"><span class="dot"></span><b>Telemex</b><span>·</span><span style="opacity:.9">Live now</span></div>`,
});

/* ------------------------------------------------ motion mattes: 16:9 / 9:16 / 1:1 */
// The screen recording is 1512×945 (16:10). It is fitted by height and matted,
// never cropped, so no product UI is ever cut off. These plates are the matte
// the editor lays the motion clips onto.
const matteCss = (w, h, top, vh) => `
  .halo{position:absolute;inset:0;
    background:radial-gradient(${w}px ${h * 0.7}px at 50% ${top + vh / 2}px, rgba(47,106,96,.30), transparent 70%)}
  .edge{position:absolute;left:0;right:0;height:1px;background:rgba(255,255,255,.10)}
  .edge.t{top:${top}px}.edge.b{top:${top + vh}px}
  .brand{position:absolute;left:0;right:0;display:flex;justify-content:center;opacity:.55}
  .wm{position:absolute;opacity:.045}`;

frames["bg-16x9"] = page({
  w: 1920,
  h: 1080,
  cls: "dark",
  css: matteCss(1920, 1080, 0, 1080) + `
  .side{position:absolute;top:0;bottom:0;width:1px;background:rgba(255,255,255,.10)}
  .side.l{left:96px}.side.r{left:1824px}
  .brand{display:none}`,
  body: `<div class="grain"></div><span class="halo"></span>
  <span class="side l"></span><span class="side r"></span>
  <img class="wm" src="../../assets/logo/telemex-mark-lime.svg" style="width:520px;right:-150px;bottom:-190px">`,
});

frames["bg-9x16"] = page({
  w: 1080,
  h: 1920,
  cls: "dark",
  css: matteCss(1080, 1920, 600, 675) + `
  .brand{bottom:150px}
  .brand img{width:260px;display:block}`,
  body: `<div class="grain"></div><span class="halo"></span>
  <span class="edge t"></span><span class="edge b"></span>
  <div class="brand"><img src="../../assets/logo/telemex-lockup-light.svg"></div>`,
});

frames["bg-1x1"] = page({
  w: 1080,
  h: 1080,
  cls: "dark",
  css: matteCss(1080, 1080, 202, 675) + `
  .brand{bottom:86px}
  .brand img{width:230px;display:block}`,
  body: `<div class="grain"></div><span class="halo"></span>
  <span class="edge t"></span><span class="edge b"></span>
  <img class="wm" src="../../assets/logo/telemex-mark-lime.svg" style="width:420px;right:-140px;top:640px">
  <div class="brand"><img src="../../assets/logo/telemex-lockup-light.svg"></div>`,
});

/* ------------------------------------------------------------- step plates */
// One chip per beat, transparent PNG for the editor to lay over live motion.
const STEPS = [
  ["01", "Register"],
  ["02", "Schedule"],
  ["03", "Consult"],
  ["04", "Order"],
  ["05", "Bill"],
  ["06", "Report"],
];
for (const [num, name] of STEPS) {
  frames[`plate-${num}-${name.toLowerCase()}`] = page({
    w: 1400,
    h: 240,
    transparent: true,
    css: `.wrap{position:absolute;inset:0;display:flex;align-items:center;padding-left:20px}
    .chip{display:inline-flex;align-items:center;gap:20px;
      background:rgba(12,42,37,.92);border:1px solid rgba(255,255,255,.18);border-radius:999px;
      padding:20px 40px 20px 34px;color:#fffdf7;
      box-shadow:0 34px 60px -30px rgba(0,0,0,.85)}
    .n{font-size:17px;font-weight:600;letter-spacing:.26em;color:var(--lime)}
    .sep{width:1px;height:24px;background:rgba(255,255,255,.22)}
    .t{font-size:27px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;line-height:1}`,
    body: `<div class="wrap"><div class="chip"><span class="n">${num}</span><span class="sep"></span><span class="t">${name}</span></div></div>`,
  });
}

/* ------------------------------------------------------------- refs/brand sheet */
const swatches = [
  ["Paper", "#F6F3EA", "#f6f3ea", true],
  ["Forest", "#0C2A25", "#0c2a25", false],
  ["Pine", "#17453C", "#17453c", false],
  ["Teal", "#2F6A60", "#2f6a60", false],
  ["Lime", "#D9FF6B", "#d9ff6b", true],
  ["Clay", "#E4593A", "#e4593a", false],
];

frames["brand-sheet"] = page({
  w: 1920,
  h: 1080,
  css: `.pad{position:absolute;inset:0;padding:64px 76px;display:flex;flex-direction:column}
  .hd{display:flex;justify-content:space-between;align-items:flex-end;padding-bottom:24px;border-bottom:1px solid rgba(255,255,255,.16)}
  .hd h2{font-size:44px}
  .hd p{font-size:13px;letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,.48)}
  .cols{display:grid;grid-template-columns:1.02fr .92fr 1.2fr;gap:52px;margin-top:36px;align-content:start}
  .strip{display:grid;grid-template-columns:repeat(6,1fr);gap:12px;margin-top:34px}
  .th{border-radius:7px;overflow:hidden;border:1px solid rgba(255,255,255,.16);background:#08201c;aspect-ratio:16/9}
  .th img{width:100%;height:100%;object-fit:cover;display:block}
  .thl{margin-top:8px;font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.42)}
  .spacer{flex:1}
  .lbl{font-size:12px;letter-spacing:.22em;text-transform:uppercase;color:var(--lime);margin-bottom:18px}
  .card{background:var(--paper);border-radius:14px;padding:26px;display:flex;align-items:center;justify-content:center}
  .row{display:flex;gap:20px;align-items:center}
  .sw{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
  .swi{border-radius:10px;padding:16px;height:132px;display:flex;flex-direction:column;justify-content:flex-end;border:1px solid rgba(255,255,255,.14)}
  .swi b{font-size:12px;font-weight:600}
  .swi span{font-size:11px;opacity:.72;font-variant-numeric:tabular-nums}
  .type{border-top:1px solid rgba(255,255,255,.14);padding-top:22px;margin-top:22px}
  .type p{color:rgba(255,255,255,.62);font-size:13px;letter-spacing:.06em}
  .spec{font-size:74px;line-height:1.05}
  .sans{font-size:30px;line-height:1.32;font-weight:400}
  .sans b{font-weight:600}
  .notes{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin-top:34px;padding-top:26px;border-top:1px solid rgba(255,255,255,.16);font-size:13.5px;line-height:1.55;color:rgba(255,255,255,.62)}
  .notes b{display:block;color:var(--paper2);font-weight:600;margin-bottom:6px;font-size:13px;letter-spacing:.04em}`,
  body: `<div class="grain"></div>
  <div class="pad">
    <div class="hd">
      <div style="display:flex;align-items:center;gap:26px">${lockLight(26)}<span style="width:1px;height:34px;background:rgba(255,255,255,.2)"></span><h2 class="disp">Brand sheet</h2></div>
      <p>Launch film reference · 2026</p>
    </div>
    <div class="cols">
      <div>
        <p class="lbl">Logo</p>
        <div class="card" style="background:transparent;border:1px solid rgba(255,255,255,.16);justify-content:flex-start;padding:22px">${lockLight(24)}</div>
        <div class="card" style="margin-top:14px;background:var(--paper);justify-content:flex-start;padding:22px">${lockDark(24)}</div>
        <div class="row" style="margin-top:14px">
          <div class="card" style="flex:1;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.16)"><img src="../../assets/logo/telemex-mark-lime.svg" style="width:92px"></div>
          <div class="card" style="flex:1;background:var(--paper);"><img src="../../assets/logo/telemex-mark.svg" style="width:92px"></div>
        </div>
        <p style="margin-top:16px;font-size:12.5px;line-height:1.5;color:rgba(255,255,255,.45)">Mark: bars 45°, lime centre square. Clear space ≥ the mark's height. Never rotate further, recolour the lime, or re-space the wordmark.</p>
      </div>
      <div>
        <p class="lbl">Palette</p>
        <div class="sw">
          ${swatches
            .map(
              ([name, hex, css, darkText]) =>
                `<div class="swi" style="background:${css};color:${darkText ? "#101c1a" : "#f6f3ea"}"><b>${name}</b><span>${hex}</span></div>`
            )
            .join("")}
        </div>
        <p style="margin-top:16px;font-size:12.5px;line-height:1.5;color:rgba(255,255,255,.45)">Forest carries the frame. Paper carries the pause. Lime is a signal — dots, one italic phrase, the call to action. Clay is for emphasis marks only.</p>
      </div>
      <div>
        <p class="lbl">Type</p>
        <p style="font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.4);margin-bottom:8px">Fraunces · display</p>
        <div class="spec disp">One record.<br><em style="color:var(--lime)">Every care team.</em></div>
        <div class="type">
          <p style="font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.4);margin-bottom:8px">Instrument Sans · text</p>
          <div class="sans">Outpatient care, laboratory, finance and reporting <b>on one patient record.</b></div>
          <p style="margin-top:20px;font-size:12.5px;letter-spacing:.05em;color:rgba(255,255,255,.45)">Display 152 · Headline 78 · Sub 24 · Kicker 15 · (: none) 13</p>
        </div>
      </div>
    </div>
    <div class="strip">
      ${[
        ["Hook", "../../assets/frames/01-hook-16x9.png"],
        ["Product", "../../assets/frames/02-product-16x9.png"],
        ["Pause", "../../assets/frames/03-quote-16x9.png"],
        ["Live", "../../assets/frames/04-live-16x9.png"],
        ["Front desk", `${SCREENS}/front-desk-dashboard.webp`],
        ["Laboratory", `${SCREENS}/lab-dashboard-reception.webp`],
      ]
        .map(
          ([label, src]) =>
            `<div><div class="th"><img src="${src}"></div><p class="thl">${label}</p></div>`
        )
        .join("")}
    </div>
    <div class="spacer"></div>
    <div class="notes">
      <div><b>Frame</b>Warm ivory or deep forest, never pure white or black. Paper grain at 5%, hairlines at 16%.</div>
      <div><b>Motion</b>Long eases, 700–1200 ms, cubic-bezier(.16,1,.3,1). Masked line reveals, slow parallax, no bounce.</div>
      <div><b>Claims</b>Say Hospital and Laboratory are available now. Never "full HMIS", "all-in-one" or unshipped modules.</div>
    </div>
  </div>`,
});

/* --------------------------------------------------------------- refs/storyboard */
// Twelve bands across 45 s. Every picture is either real recorded motion
// (a still from the same take) or one of the two typeset cards.
const STILL = "../../assets/stills";
const panels = [
  ["00:00–00:04", "01 Register", "One form. The chart starts here.", `${STILL}/01-register-patient.jpg`],
  ["00:04–00:08", "02 Schedule", "The calendar already knows the clinic.", `${STILL}/06-schedule-event.jpg`],
  ["00:08–00:12", "03 Consult", "The chart arrives with the patient.", `${STILL}/09-consultation-space.jpg`],
  ["00:12–00:17", "Diagnosis", "Findings, diagnosis, plan — one tab.", `${STILL}/12-diagnosis.jpg`],
  ["00:17–00:21", "Investigation", "The order is written once.", `${STILL}/15-investigation-sent.jpg`],
  ["00:21–00:25", "04 Order", "Front desk raises it. The lab receives it.", `${STILL}/17-lab-order.jpg`],
  ["00:25–00:29", "05 Bill", "One bill. Nothing re-typed.", `${STILL}/23-cashier-bill.jpg`],
  ["00:29–00:33", "Results", "Entered, verified, released.", `${STILL}/29-result-entry-mp.jpg`],
  ["00:33–00:37", "Release", "The report is signed and out.", `${STILL}/32-results-released.jpg`],
  ["00:37–00:41", "06 Report", "The doctor reads the released report.", `${STILL}/33-doctor-lab-results.jpg`],
  ["00:41–00:42.4", "Pause", "A hospital runs on the same record.", "../../assets/frames/03-quote-16x9.png"],
  ["00:42.4–00:45", "Live", "Telemex is live.", "../../assets/frames/04-live-16x9.png"],
];

frames["storyboard"] = page({
  w: 1920,
  h: 1080,
  cls: "paper",
  css: `.pad{position:absolute;inset:0;padding:46px 54px 40px;display:flex;flex-direction:column}
  .hd{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:22px}
  .hd h2{font-size:38px}
  .hd p{font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:rgba(16,28,26,.45);text-align:right;line-height:1.9}
  .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px 14px;flex:1}
  .p{display:flex;flex-direction:column;min-width:0}
  .shot{position:relative;border-radius:8px;overflow:hidden;background:var(--forest);border:1px solid rgba(16,28,26,.12);aspect-ratio:16/9}
  .shot img{width:100%;height:100%;object-fit:cover;object-position:top center;display:block}
  .meta{display:flex;justify-content:space-between;gap:8px;margin-top:7px;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:rgba(16,28,26,.45);white-space:nowrap}
  .meta b{font-weight:600;color:rgba(16,28,26,.7)}
  .cap{font-size:13.5px;line-height:1.25;margin-top:3px;color:var(--ink)}
  .num{position:absolute;left:8px;top:8px;z-index:2;background:rgba(12,42,37,.86);color:var(--lime);font-size:10px;letter-spacing:.16em;padding:4px 7px;border-radius:4px}`,
  body: `<div class="grain"></div>
  <div class="pad" style="background:var(--paper)">
    <div class="hd">
      <div style="display:flex;align-items:center;gap:18px">${lockDark(24)}<span style="width:1px;height:30px;background:rgba(16,28,26,.18)"></span><h2 class="disp">Launch film · 45 seconds</h2></div>
      <p>Six handovers, one continuous take<br>1920×1080 · 30 fps · picture lock</p>
    </div>
    <div class="grid">
      ${panels
        .map(
          ([tc, beat, cap, src], i) => `<div class="p">
        <div class="shot"><span class="num">${String(i + 1).padStart(2, "0")}</span><img src="${src}"></div>
        <div class="meta"><b>${tc}</b><span>${beat}</span></div>
        <div class="cap">${cap}</div>
      </div>`
        )
        .join("")}
    </div>
  </div>`,
});

/* ------------------------------------------------------- transparent logo PNGs */
const logoExports = {
  "logo-lockup-light": ["telemex-lockup-light.svg", 1600, 460, 380],
  "logo-lockup-dark": ["telemex-lockup-dark.svg", 1600, 460, 380],
  "logo-mark-light": ["telemex-mark-light.svg", 520, 520, 400],
  "logo-mark-lime": ["telemex-mark-lime.svg", 520, 520, 400],
};
for (const [name, [file, w, h, size]] of Object.entries(logoExports)) {
  frames[name] = page({
    w,
    h,
    transparent: true,
    css: `.wrap{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
    img{height:${size}px;display:block}`,
    body: `<div class="wrap"><img src="../../assets/logo/${file}"></div>`,
  });
}

for (const [name, html] of Object.entries(frames)) {
  writeFileSync(resolve(OUT, `${name}.html`), html);
  console.log(`render/${name}.html`);
}
