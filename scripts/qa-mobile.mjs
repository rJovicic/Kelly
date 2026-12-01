// Mobile QA on an emulated iPhone: menu-while-scrolled (regression), action bar, services,
// 21st gallery lightbox (tap, swipe, Escape), overflow, console errors.
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
const require = createRequire(import.meta.url);
const { chromium, devices } = require("playwright");
const base = process.argv[2] ?? "http://127.0.0.1:4173/";
const out = process.argv[3] ?? "qa-mobile";
mkdirSync(out, { recursive: true });
const results = [];
const ok = (n, p, i = "") => { results.push(p); console.log(`${p ? "PASS" : "FAIL"}  ${n}${i ? " – " + i : ""}`); };

const b = await chromium.launch();
const ctx = await b.newContext({ ...devices["iPhone 14"] });
const page = await ctx.newPage();
const errors = [];
page.on("console", (m) => ["error", "warning"].includes(m.type()) && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(e.message));
await page.goto(base, { waitUntil: "networkidle" });
await page.waitForTimeout(2200);
await page.screenshot({ path: `${out}/01-fold.png` });

ok("action bar hidden on hero", (await page.locator(".mobile-bar").count()) === 0);
await page.evaluate(() => window.scrollTo(0, 1500));
await page.waitForTimeout(900);
ok("action bar visible after hero", await page.locator(".mobile-bar").isVisible());
await page.screenshot({ path: `${out}/02-scrolled-bar.png` });

// regression: menu opened while header is in its scrolled (backdrop-filter) state
await page.locator(".header__toggle").tap();
await page.waitForTimeout(1300);
const box = await page.locator("#mobile-menu").boundingBox();
const vh = page.viewportSize().height;
ok("menu fills viewport when scrolled", box && box.height >= vh - 2 && box.y <= 1, JSON.stringify(box && { y: Math.round(box.y), h: Math.round(box.height), vh }));
ok("menu is opaque plum", (await page.locator("#mobile-menu").evaluate((e) => getComputedStyle(e).backgroundColor)) === "rgb(84, 37, 56)");
await page.screenshot({ path: `${out}/03-menu.png` });
await page.locator("#mobile-menu >> text=Galerija").tap();
await page.waitForTimeout(1500);
ok("menu closes + navigates", (await page.locator("#mobile-menu").count()) === 0 && (await page.evaluate(() => document.getElementById("galerija").getBoundingClientRect().top)) < 200);

// gallery lightbox
await page.locator("#galerija").scrollIntoViewIfNeeded();
await page.waitForTimeout(1200);
await page.screenshot({ path: `${out}/04-gallery.png` });
const tiles = page.locator("#galerija button[aria-haspopup=dialog]");
ok("gallery has 4 tiles", (await tiles.count()) === 4);
await tiles.first().tap();
await page.waitForTimeout(900);
ok("lightbox opens", await page.locator("[role=dialog]").first().isVisible());
await page.screenshot({ path: `${out}/05-lightbox.png` });
const before = await page.locator("[role=dialog] img").first().getAttribute("src");
await page.keyboard.press("ArrowRight"); await page.waitForTimeout(700);
const after = await page.locator("[role=dialog] img").first().getAttribute("src");
ok("lightbox pages", before !== after, `${before} → ${after}`);
await page.keyboard.press("Escape"); await page.waitForTimeout(700);
ok("Escape closes lightbox", (await page.locator("[role=dialog]").count()) === 0);

// services + academy + contact
await page.locator("#usluge").scrollIntoViewIfNeeded(); await page.waitForTimeout(1200);
await page.locator(".service", { hasText: "Njega šapa" }).tap(); await page.waitForTimeout(600);
ok("service ring follows selection", (await page.locator(".service.is-active .service__ring").count()) === 1);
await page.screenshot({ path: `${out}/06-services.png` });
await page.locator("#academy").scrollIntoViewIfNeeded(); await page.waitForTimeout(1200);
const pad = await page.locator(".academy__steps li").first().evaluate((e) => e.getBoundingClientRect().left - e.parentElement.parentElement.getBoundingClientRect().left);
await page.screenshot({ path: `${out}/07-academy.png` });
await page.locator("#kontakt").scrollIntoViewIfNeeded(); await page.waitForTimeout(1200);
ok("action bar hidden at contact", (await page.locator(".mobile-bar").count()) === 0);
await page.screenshot({ path: `${out}/08-contact.png` });

const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
ok("no horizontal overflow", overflow <= 0, `${overflow}px`);
const small = await page.$$eval("a,button", (els) => els.filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.height < 40 || r.width < 40) && !e.classList.contains("skip-link") && !e.classList.contains("link") && !e.closest(".sr-only") && getComputedStyle(e).display !== "inline"; }).map((e) => `${e.tagName}.${e.className}:${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`));
ok("tap targets ≥40px (non-inline)", small.length === 0, small.slice(0, 6).join(" | "));
const linkMiss = await page.$$eval("a.link", (els) => els.filter((e) => { e.scrollIntoView({ block: "center", behavior: "instant" }); const r = e.getBoundingClientRect(); if (!r.width) return false; const hit = (y) => { const t = document.elementFromPoint(r.left + r.width / 2, y); return t && (t === e || e.contains(t)); }; return !(hit(r.top - 8) || hit(r.bottom + 8)); }).length);
ok("text links have ≥44px hit area", linkMiss === 0, `${linkMiss} miss`);
ok("no console errors", errors.length === 0, errors.slice(0, 3).join(" | "));
await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(500);
await page.screenshot({ path: `${out}/09-full.png`, fullPage: true });
await b.close();
process.exit(results.every(Boolean) ? 0 : 1);
