import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { services, type ServiceIcon } from "../content/site";
import { ArrowIcon, BathIcon, BowIcon, CapIcon, PawIcon, ScissorsIcon } from "./Icons";
import { Reveal } from "./Reveal";

const icons: Record<ServiceIcon, typeof PawIcon> = {
  scissors: ScissorsIcon,
  bath: BathIcon,
  paw: PawIcon,
  bow: BowIcon,
  cap: CapIcon,
};

export function Services() {
  const [active, setActive] = useState(services[0].id);
  const current = services.find((s) => s.id === active) ?? services[0];

  return (
    <section className="services" id="usluge" aria-labelledby="services-title">
      <m.div
        className="services__photo"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <img
          src="img/services.webp"
          width={1100}
          height={1100}
          loading="lazy"
          alt="Smeđi toy pudl nakon šišanja sjedi na stolu za grooming"
        />
      </m.div>

      <div className="services__content">
        <Reveal>
          <h2 id="services-title" className="section-title">
            Naše usluge
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="services__tagline">Kompletna njega za sretnog i zdravog psa.</p>
        </Reveal>

        <ul className="services__list" aria-label="Popis usluga">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            const on = s.id === active;
            return (
              <Reveal as="li" key={s.id} delay={0.12 + i * 0.07} y={20}>
                <button
                  type="button"
                  className={`service${on ? " is-active" : ""}`}
                  aria-pressed={on}
                  onClick={() => setActive(s.id)}
                >
                  <span className="service__disc">
                    {on && (
                      <m.span
                        layoutId="service-ring"
                        className="service__ring"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <Icon />
                  </span>
                  <span className="service__label">{s.title}</span>
                </button>
              </Reveal>
            );
          })}
        </ul>

        <div className="services__detail" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28 }}
            >
              <h3>{current.title}</h3>
              <p>{current.text}</p>
            </m.div>
          </AnimatePresence>
          <a className="btn btn--ghost" href="#kontakt">
            Dogovori termin <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
