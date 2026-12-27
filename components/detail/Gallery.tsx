"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import ChevronIcon from "@/components/icons/ChevronIcon";
import Lightbox from "@/components/detail/Lightbox";
import { useImageZoom } from "@/components/detail/useImageZoom";
import type { DetailImage } from "@/data/integrationDetails";

// Swipeable row of images. Below md each slide shows its own caption and the
// next image peeks in. From md one image shows at a time, with the active
// caption and the arrows (2+ images) in one row under it.
export default function Gallery({ images }: { images: DetailImage[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const slideRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const zoom = useImageZoom(slideRefs);

  const hasArrows = images.length >= 2;
  const caption = images[active]?.caption;

  // Track which slide is showing from the scroll position.
  function updateActive() {
    const track = trackRef.current;
    if (!track) return;
    setActive(Math.round(track.scrollLeft / (track.scrollWidth / images.length)));
  }

  // Scroll so the target slide's left edge lines up with the track.
  function goTo(index: number) {
    const slide = slideRefs.current[index];
    trackRef.current?.scrollTo({ left: slide?.offsetLeft ?? 0, behavior: "smooth" });
  }

  return (
    <div className="flex flex-col gap-caption-gap">
      <ul
        ref={trackRef}
        onScroll={updateActive}
        className="no-scrollbar relative -mr-detail-pad flex snap-x snap-mandatory items-start gap-slide-gap overflow-x-auto pr-detail-pad md:mr-0 md:pr-0"
      >
        {images.map((image, i) => (
          <li
            key={image.src}
            ref={(el) => {
              slideRefs.current[i] = el;
            }}
            className={`shrink-0 snap-start ${hasArrows ? "w-slide-peek md:w-full" : "w-full"}`}
          >
            <figure className="flex flex-col gap-caption-gap">
              <button
                type="button"
                onClick={() => zoom.open(i)}
                aria-label={`Enlarge image: ${image.alt}`}
                className="block w-full cursor-zoom-in overflow-hidden rounded-media"
              >
                {/* width/height 0 + h-auto: shown at its own ratio, never cropped */}
                <Image src={image.src} alt={image.alt} width={0} height={0} sizes="(min-width: 768px) 624px, 67vw" className="h-auto w-full" />
              </button>
              {image.caption && (
                <figcaption className="text-caption text-muted md:hidden">{image.caption}</figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>

      {/* Desktop caption row: caption left, arrows right, aligned to its first line */}
      {(caption || hasArrows) && (
        <div className="hidden items-start justify-between gap-field-gap md:flex">
          <p aria-live="polite" className="text-caption text-muted">
            {caption}
          </p>
          {hasArrows && (
            <div className="-my-arrow-offset flex shrink-0 gap-arrow-gap">
              <ArrowButton label="Previous image" disabled={active === 0} onClick={() => goTo(active - 1)} flip />
              <ArrowButton label="Next image" disabled={active === images.length - 1} onClick={() => goTo(active + 1)} />
            </div>
          )}
        </div>
      )}

      <Lightbox images={images} zoom={zoom} />
    </div>
  );
}

type ArrowProps = { label: string; disabled: boolean; onClick: () => void; flip?: boolean };

function ArrowButton({ label, disabled, onClick, flip }: ArrowProps) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-gallery-arrow items-center justify-center rounded-full text-muted transition-colors hover:bg-gallery-arrow-hover hover:text-foreground focus-visible:bg-gallery-arrow-hover disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
    >
      <ChevronIcon flip={flip} />
    </button>
  );
}
