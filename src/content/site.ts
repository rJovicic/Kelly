/**
 * Single source of truth for all business facts shown on the page.
 *
 * Sources (publicly visible business profiles, researched via web search –
 * the Facebook / Google share links themselves are not reachable from the
 * build sandbox):
 *  - Facebook: "Kelly Grooming – grooming salon & grooming academy"
 *  - Facebook: "Kelly Grooming School" (Pula)
 *  - Croatian directory listing of dog-grooming salons in Istria
 *
 * Anything with `verified: false` is shown with a discreet "u provjeri"
 * marker in the demo build (see `SHOW_UNVERIFIED`) and is intentionally
 * excluded from structured data. See CONTENT_TO_CONFIRM.md.
 */

export const SHOW_UNVERIFIED = import.meta.env.VITE_SHOW_UNVERIFIED !== "false";

export const business = {
  name: "Kelly Grooming",
  descriptor: "Grooming salon & grooming academy",
  city: "Pula",
  region: "Istra",
  country: "HR",
  // Two public sources disagree on the street address and the phone number.
  // Neither is confirmed, so both are flagged until the owner confirms.
  address: { value: "Rizzijeva ulica 28, 52100 Pula", verified: false },
  phone: {
    display: "+385 99 331 5933",
    tel: "+385993315933",
    verified: false,
  },
  social: {
    facebook:
      "https://www.facebook.com/p/Kelly-Grooming-grooming-salon-grooming-academy-100063552461930/",
    facebookSchool: "https://www.facebook.com/p/Kelly-Grooming-School-100063652546910/",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Kelly+Grooming+Pula",
} as const;

export const nav = [
  { href: "#o-nama", label: "O nama" },
  { href: "#usluge", label: "Usluge" },
  { href: "#academy", label: "Grooming Academy" },
  { href: "#galerija", label: "Galerija" },
  { href: "#kontakt", label: "Kontakt" },
] as const;

export type ServiceIcon = "scissors" | "bath" | "paw" | "bow" | "cap";

export const services: {
  id: string;
  icon: ServiceIcon;
  title: string;
  text: string;
}[] = [
  {
    id: "sisanje",
    icon: "scissors",
    title: "Šišanje",
    text: "Higijensko i frizersko šišanje prilagođeno pasmini, dlaci i karakteru vašeg ljubimca.",
  },
  {
    id: "kupanje",
    icon: "bath",
    title: "Kupanje",
    text: "Nježno kupanje, njega dlake i sušenje u opuštenoj atmosferi.",
  },
  {
    id: "sape",
    icon: "paw",
    title: "Njega šapa",
    text: "Njega šapica i kandži da se vaš pas ugodno i sigurno kreće.",
  },
  {
    id: "frizure",
    icon: "bow",
    title: "Frizure po mjeri",
    text: "Od praktične do posebne frizure: dogovorimo stil koji pristaje vama i psu.",
  },
  {
    id: "academy",
    icon: "cap",
    title: "Grooming Academy",
    text: "Teorija i praksa uz profesionalnu groomericu, s certifikatom po završetku.",
  },
];

export const gallery = [
  { src: "img/gallery-1.webp", w: 720, h: 900, alt: "Smeđi toy pudl s urednom frizurom nakon šišanja" },
  { src: "img/gallery-2.webp", w: 720, h: 900, alt: "Jorkširski terijer s mašnicom nakon njege dlake" },
  { src: "img/gallery-3.webp", w: 597, h: 435, alt: "Pomeranac s urednom, pahuljastom dlakom" },
  { src: "img/gallery-4.webp", w: 597, h: 435, alt: "Bijeli pudl s ružičastom ogrlicom nakon njege" },
] as const;
