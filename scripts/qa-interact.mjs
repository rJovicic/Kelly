// Functional QA: nav anchors, mobile menu, service picker, contact links, a11y basics.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const base = process.argv[2] ?? "http://127.0.0.1:4173/";
const results = [];
const ok = (name, pass, info = "") => { results.push(pass); console.log(`${pass ? "PASS" : "FAIL"}  ${name}${info ? " – " + info : ""}`); };

const b = await chromium.launch();
// ---- Desktop
let page = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await page.goto(base, { waitUntil: "networkidle" });
ok("lang=hr", (await page.getAttribute("html", "lang")) === "hr");
ok("single h1", (await page.locator("h1").count()) === 1);
for (const [label, id] of [["O nama","o-nama"],["Usluge","usluge"],["Grooming Academy","academy"],["Galerija","galerija"],["Kontakt","kontakt"]]) {
  await page.locator(`header nav >> text="${label}"`).first().click();
  await page.waitForTimeout(900);
  const top = await page.evaluate((i) => Math.round(document.getElementById(i).getBoundingClientRect().top), id);
  ok(`nav → #${id}`, Math.abs(top) < 140, `top=${top}`);
}
// service picker
await page.locator("#usluge").scrollIntoViewIfNeeded();
await page.locator(".service", { hasText: "Kupanje" }).click();
await page.waitForTimeout(500);
ok("service picker updates detail", (await page.locator(".services__detail h3").innerText()) === "Kupanje");
ok("service aria-pressed", (await page.locator(".service", { hasText: "Kupanje" }).getAttribute("aria-pressed")) === "true");
// links
const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")));
const ids = await page.$$eval("[id]", (e) => e.map((x) => x.id));
const badAnchors = hrefs.filter((h) => h.startsWith("#") && h.length > 1 && !ids.includes(h.slice(1)));
ok("all #anchors resolve", badAnchors.length === 0, badAnchors.join(","));
ok("tel link", hrefs.includes("tel:+385993315933"));
ok("external links noopener", (await page.$$eval('a[target=_blank]', (as) => as.every((a) => /noopener/.test(a.rel)))));
const imgsNoAlt = await page.$$eval("img", (is) => is.filter((i) => !i.hasAttribute("alt")).length);
ok("all imgs have alt", imgsNoAlt === 0);
const broken = await page.$$eval("img", (is) => is.filter((i) => i.complete && i.naturalWidth === 0).length);
ok("no broken images", broken === 0);
// skip link focus
page = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await page.goto(base, { waitUntil: "networkidle" }); await page.keyboard.press("Tab");
ok("skip-link first tab stop", (await page.evaluate(() => document.activeElement?.className)) === "skip-link");
// external link status (best-effort: sandbox blocks facebook) – just report hrefs
console.log("external:", [...new Set(hrefs.filter((h) => h.startsWith("http")))].join("\n          "));

// ---- Mobile menu
page = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
await page.goto(base, { waitUntil: "networkidle" });
const toggle = page.locator(".header__toggle");
ok("mobile menu closed initially", (await toggle.getAttribute("aria-expanded")) === "false");
await toggle.click();
ok("mobile menu opens", (await toggle.getAttribute("aria-expanded")) === "true" && await page.locator("#mobile-menu").isVisible());
await page.keyboard.press("Escape");
ok("Escape closes menu", (await toggle.getAttribute("aria-expanded")) === "false");
await toggle.click();
await page.locator("#mobile-menu >> text=Galerija").click();
await page.waitForTimeout(900);
ok("menu link navigates + closes", (await toggle.getAttribute("aria-expanded")) === "false" && (await page.evaluate(() => document.getElementById("galerija").getBoundingClientRect().top)) < 160);
// reduced motion: content visible
const rm = await (await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" })).newPage();
await rm.goto(base, { waitUntil: "networkidle" }); await rm.waitForTimeout(600);
await rm.locator("#kontakt").scrollIntoViewIfNeeded(); await rm.waitForTimeout(1800);
ok("reduced-motion: contact content visible", await rm.locator(".contact__city").evaluate((e) => getComputedStyle(e.parentElement).opacity === "1"));
await b.close();
process.exit(results.every(Boolean) ? 0 : 1);
