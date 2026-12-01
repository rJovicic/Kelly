import { m } from "motion/react";
import { PawIcon, ArrowIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section className="about" id="o-nama" aria-labelledby="about-title">
      <div className="about__grid wrap">
        <div className="about__text">
          <PawIcon className="about__paw" />
          <Reveal>
            <h2 id="about-title" className="section-title">
              O nama
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="about__lead">
              U <strong>Kelly Grooming</strong> salonu vjerujemo da svaki pas zaslužuje vrhunsku njegu, puno pažnje i
              dozu ljubavi.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="about__body">
              Naš salon je mjesto gdje se vaš ljubimac osjeća sigurno, opušteno i posebno. U Puli uz salon radi i prva
              škola groominga u Istri.
            </p>
          </Reveal>
          <Reveal delay={0.26}>
            <a className="link" href="#usluge">
              Saznaj više <ArrowIcon />
            </a>
          </Reveal>
        </div>

        <m.figure
          className="about__photo"
          initial={{ clipPath: "inset(0 0 100% 0 round 44px)" }}
          whileInView={{ clipPath: "inset(0 0 0% 0 round 44px)" }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src="img/groomer.webp"
            width={984}
            height={560}
            loading="lazy"
            alt="Groomerica u ružičastoj uniformi šiša bijelog pudla na stolu za grooming"
          />
        </m.figure>
      </div>
    </section>
  );
}
