"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { GalleryImage } from "@/constants/site";
import { CloseIcon, ArrowIcon } from "./Icons";

export default function Gallery({ images }: { images: GalleryImage[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  const current = index !== null ? images[index] : null;

  return (
    <>
      <div className="masonry">
        {images.map((img, i) => (
          <button key={img.src} type="button" className="masonry__item" onClick={() => setIndex(i)} aria-label={`View photo: ${img.alt}`}>
            <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" />
          </button>
        ))}
      </div>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.alt} onClick={close}>
          <button type="button" className="lightbox__close" onClick={close} aria-label="Close">
            <CloseIcon />
          </button>
          <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo">
            <ArrowIcon size={22} style={{ transform: "rotate(180deg)" }} />
          </button>
          <div className="lightbox__frame" onClick={(e) => e.stopPropagation()}>
            <Image src={current.src} alt={current.alt} width={current.width} height={current.height} sizes="90vw" />
            <p className="lightbox__caption">{current.alt}</p>
          </div>
          <button type="button" className="lightbox__nav lightbox__nav--next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo">
            <ArrowIcon size={22} />
          </button>
        </div>
      )}
    </>
  );
}
