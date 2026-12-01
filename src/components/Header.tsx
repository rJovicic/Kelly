import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion, type Variants } from "motion/react";
import { nav } from "../content/site";
import { Logo } from "./Logo";
import { CloseIcon, MenuIcon, PawIcon } from "./Icons";

const ease = [0.16, 1, 0.3, 1] as const;
const list: Variants = { open: { transition: { staggerChildren: 0.06, delayChildren: 0.18 } }, closed: {} };
const item: Variants = {
  closed: { opacity: 0, y: 28 },
  open: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

export function Header() {
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  // The menu opens as a circle growing out of the hamburger button.
  const [origin, setOrigin] = useState({ x: 0, y: 0, r: 0 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    // Close if the viewport grows past the mobile breakpoint (rotation, resize).
    const mq = window.matchMedia("(min-width: 961px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    document.documentElement.style.overflow = "hidden";
    const t = window.setTimeout(() => firstLink.current?.focus({ preventScroll: true }), 320);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      document.documentElement.style.overflow = "";
      window.clearTimeout(t);
    };
  }, [open]);

  const toggle = () => {
    if (!open && toggleRef.current) {
      const b = toggleRef.current.getBoundingClientRect();
      const x = b.left + b.width / 2;
      const y = b.top + b.height / 2;
      const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 8;
      setOrigin({ x, y, r });
    }
    setOpen((v) => !v);
  };

  const close = () => setOpen(false);

  return (
    <>
      <header className={`header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
        <div className="header__bar wrap">
          <Logo light={open} />
          <nav className="header__nav" aria-label="Glavna navigacija">
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <a className="btn header__cta" href="#kontakt">
            Rezerviraj termin <PawIcon />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="header__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={toggle}
          >
            <span className="sr-only">{open ? "Zatvori izbornik" : "Otvori izbornik"}</span>
            <AnimatePresence mode="wait" initial={false}>
              <m.span
                key={open ? "x" : "m"}
                className="header__toggle-icon"
                initial={{ opacity: 0, rotate: open ? -60 : 60, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: open ? 60 : -60, scale: 0.7 }}
                transition={{ duration: 0.2 }}
              >
                {open ? <CloseIcon /> : <MenuIcon />}
              </m.span>
            </AnimatePresence>
          </button>
        </div>
      </header>

      {/* Rendered OUTSIDE the header: the header's backdrop-filter would otherwise become the
          containing block of this fixed panel and shrink it to the header's height. */}
      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Izbornik"
            initial={{ clipPath: `circle(0px at ${origin.x}px ${origin.y}px)` }}
            animate={{ clipPath: `circle(${origin.r}px at ${origin.x}px ${origin.y}px)` }}
            exit={{ clipPath: `circle(0px at ${origin.x}px ${origin.y}px)`, transition: { duration: reduce ? 0 : 0.4, ease } }}
            transition={{ duration: reduce ? 0 : 0.7, ease }}
          >
            <m.nav aria-label="Mobilna navigacija" variants={list} initial="closed" animate="open">
              <ul>
                {nav.map((n, i) => (
                  <m.li key={n.href} variants={item}>
                    <a href={n.href} onClick={close} ref={i === 0 ? firstLink : undefined}>
                      {n.label}
                    </a>
                  </m.li>
                ))}
              </ul>
            </m.nav>
            <m.div variants={item} initial="closed" animate="open" transition={{ delay: 0.5 }}>
              <a className="btn btn--light" href="#kontakt" onClick={close}>
                Rezerviraj termin <PawIcon />
              </a>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
