import { PawIcon } from "./Icons";

/** Typographic wordmark: Gloock "Kelly" + tracked "GROOMING", paw over the y. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <a className={`logo ${className}`} href="#top" aria-label="Kelly Grooming – početak stranice">
      <span className="logo__word" aria-hidden>
        Kelly
        <PawIcon className="logo__paw" />
      </span>
      <span className="logo__sub" aria-hidden>
        GROOMING
      </span>
    </a>
  );
}
