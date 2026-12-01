# Sadržaj koji treba potvrditi (Content requiring confirmation)

The Facebook and Google share links from the brief could not be opened from the
build environment (network allow-list). Facts below come from publicly indexed
snippets of the business's Facebook pages and a Croatian salon directory, and are
**not** confirmed first-hand. Nothing here is invented; unverifiable items were left out.

## Used on the site, but flagged "u provjeri" in the demo

| Item | Value on site | Problem |
|---|---|---|
| Address | Rizzijeva ulica 28, 52100 Pula | Taken from the "Kelly Grooming School" Facebook page. A directory lists **Ul. Alfreda Stiglicha 26, Pula** instead. |
| Phone | +385 99 331 5933 | From the school Facebook page. A directory lists **+385 97 625 4925**. |

Flags are controlled by `VITE_SHOW_UNVERIFIED` (set to `false` in the build to hide them once confirmed)
and `verified` fields in `src/content/site.ts`. Unconfirmed address/phone are deliberately **not** in the JSON-LD.

## Used on the site (from the business's own Facebook wording)

- "Prva škola groominga u Istri" and the individual **Basic** course: theory + practice, certificate on completion.
- Business is located in **Pula**, Istria.

## Left out because it could not be verified

- Opening hours, prices, other courses/dates/duration, team names, reviews/ratings, e-mail, Instagram handle, Google Maps place link (a generic maps search link is used instead).
- Domain / canonical URL, `sitemap.xml` (needs the final domain), absolute `og:image` URL.

## Imagery

No real Kelly Grooming photography was reachable. All photos in `public/img/` are
**stand-ins cropped from the supplied design mockup** (AI-style imagery, upscaled ~2–3×, so slightly soft).
They must be replaced with the salon's own photos before launch. The gallery copy is deliberately neutral
(no claims about specific clients). Replace files keeping names, or edit `src/content/site.ts`.

## Other

- Copy for the five service cards (Šišanje, Kupanje, Njega šapa, Frizure po mjeri, Grooming Academy) follows the
  supplied mockup; the one-line descriptions are generic and should be reviewed by the owner.
- Footer states this is a demo and not the official site; remove when going live.
