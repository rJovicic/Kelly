import { business, gallery } from "../content/site";
import { ImageGallery } from "@/components/ui/image-gallery";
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

        {/* 21st.dev "Image Gallery" (@my/image-gallery): masonry tiles, shared-layout lightbox,
            swipe / arrow-key paging, focus trap. Themed through src/styles/tailwind.css. */}
        <ImageGallery
          items={gallery}
          layout="masonry"
          columns={4}
          minColumnWidth={150}
          filterable={false}
          label="Galerija fotografija"
          className="gallery__component"
        />
      </div>
    </section>
  );
}
