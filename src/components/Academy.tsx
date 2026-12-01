import { business } from "../content/site";
import { ArrowIcon, CapIcon, FacebookIcon } from "./Icons";
import { Reveal } from "./Reveal";

const steps = [
  { title: "Teorijski dio", text: "Temelji groominga, dlaka, pasmine i higijena." },
  { title: "Praktični dio", text: "Rad pod vodstvom profesionalne groomerice." },
  { title: "Certifikat", text: "Dobivate certifikat po završetku tečaja." },
];

export function Academy() {
  return (
    <section className="academy on-plum" id="academy" aria-labelledby="academy-title">
      <div className="academy__grid wrap">
        <div className="academy__intro">
          <Reveal>
            <h2 id="academy-title" className="section-title">
              Grooming Academy
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="academy__lead">Prva škola groominga u Istri.</p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="academy__body">
              Uđite u svijet groominga uz individualni Basic tečaj pod vodstvom profesionalne groomerice. Za detalje o
              sadržaju, trajanju i terminima javite nam se izravno.
            </p>
          </Reveal>
          <Reveal delay={0.26} className="academy__actions">
            <a className="btn btn--light" href="#kontakt">
              Upit za tečaj <ArrowIcon />
            </a>
            <a
              className="btn btn--ghost-light"
              href={business.social.facebookSchool}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FacebookIcon /> Stranica škole
              <span className="sr-only"> (otvara se u novom prozoru)</span>
            </a>
          </Reveal>
        </div>

        <Reveal className="academy__card" delay={0.15}>
          <div className="academy__card-head">
            <span className="academy__badge" aria-hidden>
              <CapIcon />
            </span>
            <div>
              <h3>Basic tečaj</h3>
              <p>Individualni program</p>
            </div>
          </div>
          <ol className="academy__steps">
            {steps.map((s) => (
              <li key={s.title}>
                <strong>{s.title}</strong>
                <span>{s.text}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
