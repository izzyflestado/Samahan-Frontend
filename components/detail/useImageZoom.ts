"use client";

import { useRef, useState, type RefObject } from "react";
import { flushSync } from "react-dom";

// Transform that puts the big image exactly over a slide.
// Animating from/to it makes the image grow out of and back into the page.
function overSlide(slide: DOMRect, big: DOMRect) {
  const x = slide.left - big.left;
  const y = slide.top - big.top;
  return `translate(${x}px, ${y}px) scale(${slide.width / big.width}, ${slide.height / big.height})`;
}

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Open/close logic for the enlarged image. A CSS transition on `transform`
// does the animation, so a click mid-way simply reverses it.
export function useImageZoom(slideRefs: RefObject<(HTMLElement | null)[]>) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const bigRef = useRef<HTMLDivElement>(null);
  const bigRect = useRef<DOMRect | null>(null); // big image position, untransformed
  const [zoomed, setZoomed] = useState<number | null>(null);
  const [ratio, setRatio] = useState(1); // width / height of the opened image
  const [closing, setClosing] = useState(false);

  // Move the big image over its slide, or back to the center.
  function placeOverSlide(index: number, over: boolean) {
    const big = bigRef.current;
    const slide = slideRefs.current[index];
    if (!big || !slide || !bigRect.current) return;
    big.style.transform = over ? overSlide(slide.getBoundingClientRect(), bigRect.current) : "";
  }

  function open(index: number) {
    // Use the slide's ratio so the big image's size is known before it loads.
    const slide = slideRefs.current[index]?.getBoundingClientRect();
    flushSync(() => {
      if (slide) setRatio(slide.width / slide.height);
      setZoomed(index);
    });
    dialogRef.current?.showModal();

    const big = bigRef.current;
    if (!big) return;
    bigRect.current = big.getBoundingClientRect();
    // Jump to the slide with no animation, then animate to the center.
    big.style.transition = "none";
    placeOverSlide(index, true);
    big.getBoundingClientRect(); // apply the start position now
    big.style.transition = "";
    setClosing(false);
    placeOverSlide(index, false);
  }

  function finishClose() {
    dialogRef.current?.close();
    setClosing(false);
    setZoomed(null);
  }

  function close() {
    if (zoomed === null) return;
    if (prefersReducedMotion()) return finishClose();
    setClosing(true);
    placeOverSlide(zoomed, true);
  }

  // Click while shrinking: grow again. Otherwise: shrink.
  function toggle() {
    if (zoomed === null) return;
    if (closing) {
      setClosing(false);
      placeOverSlide(zoomed, false);
    } else {
      close();
    }
  }

  return { dialogRef, bigRef, zoomed, ratio, closing, open, close, toggle, finishClose };
}

export type ImageZoom = ReturnType<typeof useImageZoom>;
