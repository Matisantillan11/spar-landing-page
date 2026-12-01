// Renders public/og.png (1200×630) with Chromium from the brand mark, fonts and headline.
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = fileURLToPath(new URL("..", import.meta.url));
const font = async (pkg, file) =>
  (
    await readFile(
      `${root}node_modules/@fontsource-variable/${pkg}/files/${file}`,
    )
  ).toString("base64");
const display = await font(
  "space-grotesk",
  "space-grotesk-latin-wght-normal.woff2",
);
const body = await font("inter", "inter-latin-wght-normal.woff2");
const mark = (
  await readFile(`${root}public/brand/spar-symbol.svg`, "utf8")
).replaceAll("#000000", "#f7f7f9");

const html = `<!doctype html><html><head><style>
@font-face{font-family:D;src:url(data:font/woff2;base64,${display}) format("woff2");font-weight:300 700}
@font-face{font-family:B;src:url(data:font/woff2;base64,${body}) format("woff2");font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{background-image:radial-gradient(ellipse 70% 60% at 100% 0%,#5b2be055,transparent 70%),radial-gradient(ellipse 60% 50% at 85% 100%,#b02a9a40,transparent 70%);width:1200px;height:630px;background-color:#0a0a0f;color:#f7f7f9;font-family:B;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden}
.bg{position:absolute;right:-120px;top:-90px;width:720px;height:720px;opacity:.09}
.bg svg{width:100%;height:100%}
.brand{display:flex;align-items:center;gap:14px;font-family:D;font-weight:700;font-size:34px;letter-spacing:-.5px}
.brand svg{width:48px;height:48px}
h1{font-family:D;font-weight:600;font-size:84px;line-height:.98;letter-spacing:-3.6px;max-width:900px}
p{font-size:26px;color:#a3a3b0}
u{text-decoration:none;background:linear-gradient(transparent 88%,#c8f560 88%,#c8f560 96%,transparent 96%)}
.bg{background:none}
</style></head><body>
<div class="bg">${mark}</div>
<div class="brand">${mark}SPAR</div>
<h1>Your agent writes the code. Spar writes <u>the rules.</u></h1>
<p>The Next.js boilerplate built for AI coding agents.</p>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: `${root}public/og.png` });
await browser.close();
console.log("Wrote public/og.png");
