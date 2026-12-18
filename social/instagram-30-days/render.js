// Renders every post in posts.js to 1080x1350 PNG carousel slides.
// Usage: node render.js <output-dir> <fonts-dir>
//   fonts-dir holds playfair-display-latin-600-normal.woff2, playfair-display-latin-600-italic.woff2,
//   inter-latin-400-normal.woff2, inter-latin-600-normal.woff2 (from @fontsource on npm).
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const posts = require("./posts");

const OUT = path.resolve(process.argv[2] || "out");
const FONTS = path.resolve(process.argv[3] || "fonts");
const BRAND = path.join(__dirname, "../../malang/brand");

// Freedom Founders brand: pine field, cream paper, orange accent; Playfair Display + Inter.
const C = { pine: "#2D402D", pineDeep: "#22321F", cream: "#EDE4CC", paper: "#F6F1E3", orange: "#E46C26", ink: "#171717", mute: "#5B5B52" };

const b64 = f => fs.readFileSync(f).toString("base64");
const font = (fam, file, style, weight) =>
  `@font-face{font-family:"${fam}";src:url(data:font/woff2;base64,${b64(path.join(FONTS, file))}) format("woff2");font-style:${style};font-weight:${weight}}`;
const FONT_CSS = [
  font("Playfair Display", "playfair-display-latin-600-normal.woff2", "normal", 600),
  font("Playfair Display", "playfair-display-latin-600-italic.woff2", "italic", 600),
  font("Inter", "inter-latin-400-normal.woff2", "normal", 400),
  font("Inter", "inter-latin-600-normal.woff2", "normal", 600),
].join("");
const ICON = `data:image/png;base64,${b64(path.join(BRAND, "ff-icon.png"))}`;
const LOGO = `data:image/png;base64,${b64(path.join(BRAND, "ff-logo-horizontal.png"))}`;

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const em = s => esc(s).replace(/\*(.+?)\*/g, "<em>$1</em>");
const lines = arr => arr.filter(Boolean).map(l => `<span class="ln">${em(l)}</span>`).join(" ");

const CSS = `${FONT_CSS}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1350px}
.s{width:1080px;height:1350px;position:relative;overflow:hidden;padding:96px 96px 0;display:flex;flex-direction:column;font-family:Inter,sans-serif}
.dark{background:${C.pine};color:${C.cream}}
.light{background:${C.paper};color:${C.pine}}
.hot{background:${C.orange};color:${C.pineDeep}}
.mark{width:64px;height:80px;-webkit-mask:url(${ICON}) center/contain no-repeat;mask:url(${ICON}) center/contain no-repeat;background:${C.orange}}
.hot .mark{background:${C.pineDeep}}
.logo{width:420px;height:125px;-webkit-mask:url(${LOGO}) left center/contain no-repeat;mask:url(${LOGO}) left center/contain no-repeat;background:${C.pineDeep}}
.tag{font:600 26px Inter;letter-spacing:.14em;text-transform:uppercase;color:${C.orange}}
.hot .tag{color:${C.pineDeep}}
h1,h2,p.big{font-family:"Playfair Display",Georgia,serif;font-weight:600;letter-spacing:-.02em}
h1{font-size:116px;line-height:1.02}
h2{font-size:84px;line-height:1.06}
p.big{font-size:76px;line-height:1.1}
em{font-style:italic;color:${C.orange}}
.hot em{color:${C.cream}}
.ln{display:block}
.mid{flex:1;display:flex;flex-direction:column;justify-content:center;gap:40px}
.num{font:600 italic 220px/0.8 "Playfair Display",serif;color:${C.orange}}
.body{font:400 46px/1.45 Inter;color:${C.ink};max-width:880px}
.foot{height:120px;display:flex;align-items:center;justify-content:space-between;font:600 26px Inter;opacity:.8;border-top:2px solid currentColor;border-color:rgba(127,127,127,.25)}
.bar{position:absolute;left:0;bottom:0;height:10px;background:${C.orange}}
.hot .bar{background:${C.pineDeep}}
.swipe{font:600 30px Inter;color:${C.orange};display:flex;align-items:center;gap:14px}
.pill{display:inline-block;background:${C.pineDeep};color:${C.cream};font:600 88px/1 "Playfair Display",serif;letter-spacing:.04em;padding:30px 52px 36px;border-radius:999px}
.cta-body{font:400 40px/1.45 Inter;max-width:860px}
.cta-body b{font-weight:600}
`;

function slideHTML(post, i, n, kind, data) {
  const foot = `<div class="foot"><span>@freedomfoundrs</span><span>${i}/${n}</span></div><div class="bar" style="width:${(i / n) * 100}%"></div>`;
  let cls, inner;
  if (kind === "hook") {
    cls = "dark";
    inner = `<div class="mark"></div><div class="mid"><div class="tag">${esc(post.theme)}</div><h1>${lines(data)}</h1></div>
      <div class="swipe" style="margin-bottom:40px">Swipe <span style="font-size:40px">→</span></div>`;
  } else if (kind === "hook2") {
    cls = "light";
    inner = `<div class="mark"></div><div class="mid"><h2>${lines(data)}</h2></div>`;
  } else if (kind === "stack") {
    cls = "light";
    inner = `<div class="mid" style="gap:44px;padding-bottom:60px"><div class="num">${String(data.k).padStart(2, "0")}</div>
      <h2 style="font-size:78px">${em(data.t)}</h2><div class="body">${em(data.b)}</div></div>`;
  } else if (kind === "payoff") {
    cls = "dark";
    inner = `<div class="mark"></div><div class="mid"><div class="tag">The payoff</div><p class="big">${lines(data)}</p></div>`;
  } else {
    cls = "hot";
    inner = `<div class="logo"></div><div class="mid" style="gap:44px"><h2 style="font-size:76px">${em(data)}</h2>
      <div class="cta-body">Comment the word below and we'll send you the <b>Freedom Flywheel</b>.</div>
      <div><span class="pill">FLYWHEEL</span></div>
      <div class="cta-body">And <b>follow @freedomfoundrs</b> for more on winning clients without chasing them.</div></div>`;
  }
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body><div class="s ${cls}">${inner}${foot}</div></body></html>`;
}

function slidesFor(post) {
  const s = [["hook", post.hook], ["hook2", post.hook2]];
  post.stack.forEach(([t, b], k) => s.push(["stack", { k: k + 1, t, b }]));
  s.push(["payoff", post.payoff], ["cta", post.cta]);
  return s;
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  const problems = [];
  for (const [d, post] of posts.entries()) {
    const slides = slidesFor(post);
    if (slides.length < 6 || slides.length > 8) problems.push(`${post.date}: ${slides.length} slides`);
    const dir = path.join(OUT, `day-${String(d + 1).padStart(2, "0")}_${post.date}`);
    fs.mkdirSync(dir, { recursive: true });
    for (const [i, [kind, data]] of slides.entries()) {
      await page.setContent(slideHTML(post, i + 1, slides.length, kind, data));
      await page.evaluate(() => document.fonts.ready);
      // flag any text that overflows the slide
      const over = await page.evaluate(() => {
        const m = document.querySelector(".mid");
        return m && m.scrollHeight > m.clientHeight + 2;
      });
      if (over) problems.push(`${post.date} slide ${i + 1} (${kind}) overflows`);
      await page.screenshot({ path: path.join(dir, `slide-${i + 1}.png`) });
    }
  }
  await browser.close();
  console.log(`Rendered ${posts.length} posts to ${OUT}`);
  if (problems.length) { console.log("PROBLEMS:\n" + problems.join("\n")); process.exitCode = 1; }
})();
