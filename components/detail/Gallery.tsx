"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { DetailImage } from "@/data/integrationDetails";

// Transform that makes the big image sit exactly over a slide.
// Animating from/to it makes the image grow out of and back into the page.
function overSlide(slide: DOMRect, big: DOMRect) {
  const x = slide.left - big.left;
  const y = slide.top - big.top;
  return `translate(${x}px, ${y}px) scale(${slide.width / big.width}, ${slide.height / big.height})`;
}

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Swipeable row of images. Below md each slide shows its own caption and the
// next image peeks in. From md one image shows at a time, with the active
// caption and the arrows (2+ images) in one row under it.
export default function Gallery({ images }: { images: DetailImage[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const slideRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState<number | null>(null);
  const hasArrows = images.length >= 2;
  const atStart = active === 0;
  const atEnd = active === images.length - 1;

  // Track which slide is showing from the scroll position.
  function updateActive() {
    const track = trackRef.current;
    if (!track) return;
    const slideWidth = track.scrollWidth / images.length;
    setActive(Math.round(track.scrollLeft / slideWidth));
  }

  function scrollByOne(direction: 1 | -1) {
    const track = trackRef.current;
    track?.scrollBy({ left: direction * track.clientWidth, behavior: "smooth" });
  }

  const bigRef = useRef<HTMLDivElement>(null);
  const bigRect = useRef<DOMRect | null>(null); // big image position, untransformed
  const [closing, setClosing] = useState(false);
  const [zoomRatio, setZoomRatio] = useState(1); // width / height of the opened image

  // Move the big image over the slide (or back to the center).
  // A CSS transition animates it; changing it mid-way just reverses smoothly.
  function placeOverSlide(index: number, over: boolean) {
    const big = bigRef.current;
    const slide = slideRefs.current[index];
    if (!big || !slide || !bigRect.current) return;
    big.style.transform = over ? overSlide(slide.getBoundingClientRect(), bigRect.current) : "";
  }

  function openZoom(index: number) {
    // Size the big image from the slide's own ratio, so it is known before
    // the large file loads and nothing gets cropped.
    const slide = slideRefs.current[index]?.getBoundingClientRect();
    flushSync(() => {
      if (slide) setZoomRatio(slide.width / slide.height);
      setZoomed(index);
    });
    dialogRef.current?.showModal();
    const big = bigRef.current;
    if (!big) return;
    bigRect.current = big.getBoundingClientRect();
    // Start over the slide with no animation, then animate to the center.
    big.style.transition = "none";
    placeOverSlide(index, true);
    big.getBoundingClientRect(); // apply the start position now
    big.style.transition = "";
    setClosing(false);
    placeOverSlide(index, false);
  }

  function closeZoom() {
    if (zoomed === null) return;
    if (prefersReducedMotion()) return finishClose();
    setClosing(true);
    placeOverSlide(zoomed, true);
  }

  // Clicking while it is shrinking grows it again.
  function toggleZoom() {
    if (zoomed === null) return;
    if (closing) {
      setClosing(false);
      placeOverSlide(zoomed, false);
    } else {
      closeZoom();
    }
  }

  function finishClose() {
    dialogRef.current?.close();
    setClosing(false);
    setZoomed(null);
  }

  const caption = images[active]?.caption;

  return (
    <div className="flex flex-col gap-caption-gap">
      <ul
        ref={trackRef}
        onScroll={updateActive}
        className="no-scrollbar -mr-detail-pad flex items-start snap-x snap-mandatory gap-slide-gap overflow-x-auto pr-detail-pad md:mr-0 md:pr-0"
      >
        {images.map((image, i) => (
          <li
            key={image.src}
            className={`shrink-0 snap-start ${hasArrows ? "w-slide-peek md:w-full" : "w-full"}`}
          >
            <figure className="flex flex-col gap-caption-gap">
              <button
                ref={(el) => {
                  slideRefs.current[i] = el;
                }}
                type="button"
                onClick={() => openZoom(i)}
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
              <ArrowButton label="Previous image" disabled={atStart} onClick={() => scrollByOne(-1)} flip />
              <ArrowButton label="Next image" disabled={atEnd} onClick={() => scrollByOne(1)} />
            </div>
          )}
        </div>
      )}

      {/* Enlarged image. <dialog> handles focus and the top layer. */}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault(); // Escape: animate out instead of closing at once
          closeZoom();
        }}
        onClick={toggleZoom}
        aria-label="Enlarged image"
        className="m-auto size-full max-h-none max-w-none cursor-zoom-out bg-transparent p-page backdrop:bg-transparent"
      >
        {zoomed !== null && (
          <>
            <div
              aria-hidden="true"
              className={`fixed inset-0 bg-background/90 transition-opacity duration-(--duration-expand) ease-expand ${closing ? "opacity-0" : "opacity-100"}`}
            />
            <div className="relative flex size-full items-center justify-center">
              <div
                ref={bigRef}
                onTransitionEnd={(e) => {
                  if (e.propertyName === "transform" && closing) finishClose();
                }}
                style={{
                  aspectRatio: zoomRatio,
                  // As wide as fits: screen, max width, and max height at this ratio.
                  width: `min(100%, var(--container-lightbox), calc(var(--spacing-lightbox) * ${zoomRatio}))`,
                }}
                className="relative origin-top-left overflow-hidden rounded-media transition-transform duration-(--duration-expand) ease-expand"
              >
                <Image src={images[zoomed].src} alt={images[zoomed].alt} fill sizes="100vw" className="object-contain" />
              </div>
            </div>
          </>
        )}
      </dialog>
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
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={`size-4 ${flip ? "rotate-180" : ""}`}>
        <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
