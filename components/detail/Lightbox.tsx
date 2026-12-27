import Image from "next/image";
import type { DetailImage } from "@/data/integrationDetails";
import type { ImageZoom } from "@/components/detail/useImageZoom";

type Props = { images: DetailImage[]; zoom: ImageZoom };

// Enlarged image. <dialog> handles focus, the top layer and Escape.
export default function Lightbox({ images, zoom }: Props) {
  const { dialogRef, bigRef, zoomed, ratio, closing, close, toggle, finishClose } = zoom;
  const image = zoomed === null ? null : images[zoomed];

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault(); // Escape: animate out instead of closing at once
        close();
      }}
      onClick={toggle}
      aria-label="Enlarged image"
      className="m-auto size-full max-h-none max-w-none cursor-zoom-out bg-transparent p-page backdrop:bg-transparent"
    >
      {image && (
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
                aspectRatio: ratio,
                // As wide as fits: the screen, the max width, and the max height at this ratio.
                width: `min(100%, var(--container-lightbox), calc(var(--spacing-lightbox) * ${ratio}))`,
              }}
              className="relative origin-top-left overflow-hidden rounded-media transition-transform duration-(--duration-expand) ease-expand"
            >
              <Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-contain" />
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
