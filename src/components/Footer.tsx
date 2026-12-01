import { business, nav } from "../content/site";
import { FacebookIcon, PawIcon } from "./Icons";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="footer on-plum">
      <div className="footer__bar wrap">
        <Logo className="logo--light" />
        <nav aria-label="Podnožje">
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer__social">
          <a href={business.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Kelly Grooming na Facebooku (otvara se u novom prozoru)">
            <FacebookIcon />
          </a>
        </div>
        <a className="btn btn--ghost-light" href="#kontakt">
          Kontaktirajte nas <PawIcon />
        </a>
      </div>
      <p className="footer__note wrap">
        © {new Date().getFullYear()} Kelly Grooming, Pula. Ovo je demo web stranica izrađena kao prijedlog dizajna i nije
        službena stranica salona.
      </p>
    </footer>
  );
}
