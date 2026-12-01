import { SHOW_UNVERIFIED, business } from "../content/site";
import { ArrowIcon, FacebookIcon, PawIcon, PhoneIcon, PinIcon } from "./Icons";
import { Reveal } from "./Reveal";

const Flag = ({ verified }: { verified: boolean }) =>
  !verified && SHOW_UNVERIFIED ? <span className="unverified">u provjeri</span> : null;

export function Contact() {
  return (
    <section className="contact" id="kontakt" aria-labelledby="contact-title">
      <div className="contact__grid wrap">
        <div className="contact__info">
          <Reveal>
            <h2 id="contact-title" className="section-title">
              Kontakt
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="contact__lead">Javite nam se i dogovorimo termin za vašeg ljubimca.</p>
          </Reveal>

          <Reveal delay={0.16}>
            <dl className="contact__list">
              <div>
                <dt>
                  <PinIcon /> Adresa
                </dt>
                <dd>
                  <address>
                    {business.address.value}
                    <Flag verified={business.address.verified} />
                  </address>
                </dd>
              </div>
              <div>
                <dt>
                  <PhoneIcon /> Telefon
                </dt>
                <dd>
                  <a href={`tel:${business.phone.tel}`}>{business.phone.display}</a>
                  <Flag verified={business.phone.verified} />
                </dd>
              </div>
              <div>
                <dt>
                  <FacebookIcon /> Facebook
                </dt>
                <dd>
                  <a href={business.social.facebook} target="_blank" rel="noopener noreferrer">
                    Kelly Grooming
                    <span className="sr-only"> (otvara se u novom prozoru)</span>
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.24} className="contact__actions">
            <a className="btn" href={`tel:${business.phone.tel}`}>
              <PhoneIcon /> Nazovi za termin
            </a>
            <a className="btn btn--ghost" href={business.social.facebook} target="_blank" rel="noopener noreferrer">
              <FacebookIcon /> Poruka na Facebooku
              <span className="sr-only"> (otvara se u novom prozoru)</span>
            </a>
            <a className="link" href={business.mapsUrl} target="_blank" rel="noopener noreferrer">
              Upute do salona <ArrowIcon />
              <span className="sr-only"> (Google Maps, otvara se u novom prozoru)</span>
            </a>
          </Reveal>
        </div>

        <Reveal className="contact__place" delay={0.12}>
          <PawIcon className="contact__place-paw" />
          <p className="contact__city" aria-hidden>
            Pula
          </p>
          <p className="contact__region">Istra, Hrvatska</p>
        </Reveal>
      </div>
    </section>
  );
}
