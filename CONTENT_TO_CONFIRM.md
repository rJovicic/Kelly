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

Real, supplied by the owner: official logo (`logo*.webp`, background removed), a brown toy poodle and a Yorkshire terrier
(hero, services, gallery tiles 1–2) and the groomer in the pink salon (About). The groomer is not named on the site;
a framed certificate visible in the original photo is cropped out. **Please confirm the owner is happy for the groomer's photo to be public.**

Still stand-ins (cropped from the design mockup, AI-style, upscaled): gallery tiles 3–4 only. Replace
`public/img/gallery-3.webp` and `gallery-4.webp` (or edit `src/content/site.ts`) with real photos; salon interior and
before/after pairs would be especially valuable.

## Other

- Copy for the five service cards (Šišanje, Kupanje, Njega šapa, Frizure po mjeri, Grooming Academy) follows the
  supplied mockup; the one-line descriptions are generic and should be reviewed by the owner.
- Footer states this is a demo and not the official site; remove when going live.
