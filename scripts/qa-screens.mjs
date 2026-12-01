// Visual QA: scrolls the whole page (to fire reveals) and captures full-page screenshots.
// Usage: node scripts/qa-screens.mjs [baseUrl] [outDir]
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const base = process.argv[2] ?? "http://127.0.0.1:4173/";
const out = process.argv[3] ?? "qa";
mkdirSync(out, { recursive: true });

const sizes = [
  { name: "desktop-1440", width: 1440, height: 900 },
  { name: "laptop-1024", width: 1024, height: 768 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "mobile-390", width: 390, height: 844 },
];

const browser = await chromium.launch();
const problems = [];
for (const s of sizes) {
  const ctx = await browser.newContext({ viewport: { width: s.width, height: s.height }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && problems.push(`${s.name} console ${m.type()}: ${m.text()}`));
  page.on("pageerror", (e) => problems.push(`${s.name} pageerror: ${e.message}`));
  page.on("requestfailed", (r) => problems.push(`${s.name} requestfailed: ${r.url()}`));
  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForTimeout(2200);
  await page.screenshot({ path: `${out}/${s.name}-fold.png` });
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += Math.round(s.height * 0.6)) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(250);
  }
  await page.waitForTimeout(1500);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (overflow > 0) problems.push(`${s.name}: horizontal overflow ${overflow}px`);
  await page.screenshot({ path: `${out}/${s.name}-full.png`, fullPage: true });
  await ctx.close();
}
await browser.close();
console.log(problems.length ? problems.join("\n") : "no console errors / overflow");
