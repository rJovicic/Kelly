import { business, gallery } from "../content/site";
import { ArrowIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function Gallery() {
  return (
    <section className="gallery" id="galerija" aria-labelledby="gallery-title">
      <div className="gallery__grid wrap">
        <div className="gallery__intro">
          <Reveal>
            <h2 id="gallery-title" className="section-title">
              Galerija
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="gallery__text">Pogledajte kako izgleda njega u Kelly Groomingu.</p>
          </Reveal>
          <Reveal delay={0.16}>
            <a className="link" href={business.social.facebook} target="_blank" rel="noopener noreferrer">
              Pogledaj više <ArrowIcon />
              <span className="sr-only"> (Facebook, otvara se u novom prozoru)</span>
            </a>
          </Reveal>
        </div>

        <ul className="gallery__tiles">
          {gallery.map((g, i) => (
            <Reveal as="li" key={g.src} delay={0.1 + i * 0.09} y={36}>
              <figure>
                <img src={g.src} alt={g.alt} width={597} height={435} loading="lazy" />
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
