// Renders public/og.jpg (1200x630) using the real brand fonts + hero photo.
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const font = (p) => `data:font/woff2;base64,${readFileSync(p).toString("base64")}`;
const gloock = font("node_modules/@fontsource/gloock/files/gloock-latin-400-normal.woff2");
const albert = font("node_modules/@fontsource-variable/albert-sans/files/albert-sans-latin-wght-normal.woff2");
const hero = `data:image/webp;base64,${readFileSync("public/img/hero.webp").toString("base64")}`;
const logo = `data:image/webp;base64,${readFileSync("public/img/logo.webp").toString("base64")}`;
const html = `<style>
@font-face{font-family:G;src:url(${gloock})}
@font-face{font-family:A;src:url(${albert});font-weight:100 900}
body{margin:0;width:1200px;height:630px;background:#F2D5DA;position:relative;overflow:hidden;font-family:A}
img.h{position:absolute;right:0;top:-90px;height:810px;-webkit-mask-image:linear-gradient(to right,transparent,#000 35%)}
h1{position:absolute;left:72px;top:170px;margin:0;font:400 116px/0.92 G;color:#542538;letter-spacing:-4px}
img.l{position:absolute;left:76px;top:44px;height:96px}
p{position:absolute;left:76px;bottom:70px;margin:0;font:600 30px A;color:#542538}
</style><img class="h" src="${hero}"><img class="l" src="${logo}"><h1>Kelly<br>Grooming</h1><p>Salon za pse &amp; Grooming Academy · Pula</p>`;
const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
await pg.setContent(html);
await pg.waitForTimeout(400);
await pg.screenshot({ path: "public/og.jpg", type: "jpeg", quality: 86 });
await b.close();
