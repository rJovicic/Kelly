import { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { business } from "../content/site";
import { PawIcon, PhoneIcon } from "./Icons";

/** Thumb-reach action bar for phones: appears once the hero has scrolled away and
 *  steps aside when the contact section or footer is on screen (they carry the same actions). */
export function MobileBar() {
  const [pastHero, setPastHero] = useState(false);
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const hits = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) hits.add(e.target);
        else hits.delete(e.target);
      }
      setCovered(hits.size > 0);
    });
    document.querySelectorAll("#kontakt, .footer").forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <AnimatePresence>
      {pastHero && !covered && (
        <m.div
          className="mobile-bar"
          role="group"
          aria-label="Brze radnje"
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: "spring", stiffness: 380, damping: 34 }}
        >
          <a className="btn btn--ghost" href={`tel:${business.phone.tel}`}>
            <PhoneIcon /> Nazovi
          </a>
          <a className="btn" href="#kontakt">
            Rezerviraj termin <PawIcon />
          </a>
        </m.div>
      )}
    </AnimatePresence>
  );
}
