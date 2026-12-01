import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { PawIcon } from "./Icons";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "9%"]);

  return (
    <section className="hero" id="top" ref={ref} aria-labelledby="hero-title">
      <m.div
        className="hero__media"
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease }}
      >
        <m.img
          style={{ y: imgY }}
          src="img/hero.webp"
          width={1400}
          height={1575}
          alt="Jorkširski terijer nakon njege stoji na stolu za grooming ispred ružičastog zida"
          fetchPriority="high"
        />
      </m.div>

      <div className="hero__inner wrap">
        <h1 id="hero-title" className="hero__title">
          <span className="hero__line">
            <m.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, ease, delay: 0.1 }}
            >
              Kelly
            </m.span>
          </span>
          <span className="hero__line">
            <m.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, ease, delay: 0.24 }}
            >
              Grooming
            </m.span>
          </span>
        </h1>

        <m.p
          className="hero__tagline"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.6 }}
        >
          Više od šišanja – ljubav, njega i stil.
        </m.p>
        <m.p
          className="hero__sub"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.72 }}
        >
          Salon za njegu pasa i grooming akademija u Puli.
        </m.p>

        <m.div
          className="hero__actions"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.85 }}
        >
          <a className="btn" href="#kontakt">
            Rezerviraj termin <PawIcon />
          </a>
          <svg className="hero__swoosh" viewBox="0 0 360 120" fill="none" aria-hidden>
            <m.path
              d="M4 112C90 120 150 82 190 52c25-19 55-22 60 2 5 26-25 44-45 18-15-22 10-52 40-48 45 6 85-4 111-14"
              stroke="var(--raspberry)"
              strokeWidth="1.6"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.2, ease: "easeInOut", delay: 1.1 }}
            />
          </svg>
        </m.div>
      </div>

      <m.div
        className="hero__badge"
        aria-hidden
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease, delay: 1 }}
      >
        <svg viewBox="0 0 200 200" className="hero__badge-ring">
          <defs>
            <path id="badge-circle" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0" />
          </defs>
          <text>
            <textPath href="#badge-circle" textLength="458" lengthAdjust="spacing">
              GROOMING SALON &amp; ACADEMY • PULA • ISTRA •
            </textPath>
          </text>
        </svg>
        <PawIcon className="hero__badge-paw" />
      </m.div>

      <svg className="hero__wave" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden>
        <path d="M0 78C230 142 470 22 760 56c262 30 450 84 680-8V140H0Z" fill="var(--blush)" />
      </svg>
    </section>
  );
}
