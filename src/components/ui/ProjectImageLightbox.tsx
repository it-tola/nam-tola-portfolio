"use client";

import { useEffect, useState } from "react";
import Image, { type StaticImageData } from "next/image";

type ProjectImageLightboxProps = {
  image: StaticImageData;
  title: string;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
  imageClassName?: string;
};

export function ProjectImageLightbox({
  image,
  title,
  fill = false,
  priority = false,
  sizes,
  className = "",
  imageClassName = "",
}: ProjectImageLightboxProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Zoom preview for ${title}`}
        className={`relative z-20 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${className}`}
      >
        <Image
          src={image}
          alt={`${title} preview`}
          fill={fill}
          width={fill ? undefined : image.width}
          height={fill ? undefined : image.height}
          priority={priority}
          sizes={sizes}
          quality={fill ? 65 : undefined}
          className={imageClassName}
        />
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} zoomed preview`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 sm:p-8"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close zoomed preview"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-2xl font-bold text-ink shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            ×
          </button>
          <div className="flex max-h-[calc(100vh-4rem)] max-w-[calc(100vw-2rem)] items-center justify-center overflow-auto rounded-lg bg-white p-2 shadow-2xl">
            <Image
              src={image}
              alt={`${title} zoomed preview`}
              width={image.width}
              height={image.height}
              sizes="100vw"
              className="h-auto max-h-[calc(100vh-5rem)] w-auto max-w-[calc(100vw-3rem)] object-contain"
              priority
            />
          </div>
        </div>
      )}
    </>
  );
}
