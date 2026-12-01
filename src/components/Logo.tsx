/** Official Kelly Grooming logo (supplied artwork, transparent WebP).
 *  `light` variant swaps the black line-art for blush so it reads on plum. */
export function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <a className={`logo ${className}`} href="#top" aria-label="Kelly Grooming – početak stranice">
      <img
        src={light ? "img/logo-light.webp" : "img/logo.webp"}
        width={360}
        height={334}
        alt=""
      />
    </a>
  );
}
