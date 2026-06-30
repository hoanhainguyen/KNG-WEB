"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export function HeroCarouselBackground({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const safeImages = images.length ? images : [""];
  const activeImage = safeImages[activeIndex] ?? safeImages[0];
  const hasMultipleImages = safeImages.length > 1;

  function goToPrevious() {
    setActiveIndex((current) => (current === 0 ? safeImages.length - 1 : current - 1));
  }

  function goToNext() {
    setActiveIndex((current) => (current + 1) % safeImages.length);
  }

  return (
    <>
      {activeImage ? (
        <Image
          key={activeImage}
          src={activeImage}
          alt={title}
          fill
          sizes="100vw"
          className="object-cover opacity-42 transition-opacity duration-500"
          priority
        />
      ) : null}
      {hasMultipleImages ? (
        <div className="absolute inset-x-0 top-1/2 z-20 flex -translate-y-1/2 items-center justify-between px-4 sm:px-8">
          <button
            type="button"
            onClick={goToPrevious}
            aria-label="Ảnh trước"
            className="inline-flex h-12 w-12 items-center justify-center rounded-sm border border-white/40 bg-white/18 text-white shadow-lg backdrop-blur transition hover:bg-white/28"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>
          <button
            type="button"
            onClick={goToNext}
            aria-label="Ảnh tiếp theo"
            className="inline-flex h-12 w-12 items-center justify-center rounded-sm border border-white/40 bg-white/18 text-white shadow-lg backdrop-blur transition hover:bg-white/28"
          >
            <ChevronRight className="h-7 w-7" />
          </button>
        </div>
      ) : null}
      {hasMultipleImages ? (
        <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {safeImages.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              aria-label={`Chọn ảnh ${index + 1}`}
              onClick={() => setActiveIndex(index)}
              className={`h-3 w-3 rounded-full border border-white/70 transition ${
                index === activeIndex ? "bg-white" : "bg-white/30"
              }`}
            />
          ))}
        </div>
      ) : null}
    </>
  );
}
