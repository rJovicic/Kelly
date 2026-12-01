# Kelly Grooming – demo website

Premium "Pink Editorial" one-page site for **Kelly Grooming** (dog grooming salon & grooming academy, Pula, Croatia).
This is an unofficial **design demo**; it does not touch the business's existing website or accounts.

**Live demo:** https://rjovicic.github.io/Kelly/ (GitHub Pages, deployed by `.github/workflows/pages.yml`)

**Stack:** Vite 8 · React 19 · TypeScript · [Motion](https://motion.dev) (`motion/react`, LazyMotion) · plain CSS with design tokens ·
self-hosted fonts (Gloock, Albert Sans via Fontsource) · no runtime third-party requests.
The gallery uses the 21st.dev **Image Gallery** component (`@my/image-gallery`, vendored in `src/components/ui/`, MIT-style registry code), which needs Tailwind v4 – loaded as theme + utilities only (no preflight) in `src/styles/tailwind.css`, mapped to the Kelly palette.

```bash
npm install
npm run dev        # local dev server
npm run lint && npm run typecheck
npm run build      # production build -> dist/
npm run preview    # serve dist/ on :4173
# QA (needs Playwright + a running preview):
node scripts/qa-screens.mjs   # screenshots at 1440/1024/768/390 + console/overflow check
node scripts/qa-interact.mjs  # nav, mobile menu, service picker, links, a11y, reduced-motion
node scripts/qa-mobile.mjs    # emulated iPhone: menu-while-scrolled regression, action bar, gallery lightbox, tap targets
node scripts/make-og.mjs      # regenerate public/og.jpg
```

## Structure

```
src/content/site.ts     all business facts + verified flags (single source of truth)
src/components/         Header, Hero, About, Services, Academy, Gallery, Contact, Footer, Reveal, Icons, Logo
src/styles/             tokens.css (palette, type, space) · base.css · layout.css · sections.css
public/img/             WebP photography (stand-ins, see CONTENT_TO_CONFIRM.md)
```

Palette `#FFF5F5 #F2D5DA #E7A8B7 #C65378 #542538`. `#C65378` fails 4.5:1 on blush, so body-size text uses `--raspberry-text`.
Motion respects `prefers-reduced-motion` (`MotionConfig reducedMotion="user"`, CSS badge spin disabled).

## Before launch

See **[CONTENT_TO_CONFIRM.md](CONTENT_TO_CONFIRM.md)** – unverified address/phone, missing hours, real photos, domain.
Set `VITE_SHOW_UNVERIFIED=false` to hide the "u provjeri" markers once data is confirmed.

## Hosting the free public demo

The build is fully static and path-relative (`base: "./"`), so it works at a domain root or a `/Kelly/` sub-path.
The repository is currently **private**. Options (no visibility change has been made):

1. **GitHub Pages** (`.github/workflows/pages.yml` included): free only for *public* repos (private repos need a paid plan).
   Making the repo public exposes all source and history – only do so deliberately.
2. **Cloudflare Pages / Netlify / Vercel** (free tiers): import the private repo, build `npm run build`, output `dist`.
   Keeps the repo private; the demo URL is public.
