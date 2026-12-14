"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import ImagePlaceholder from "@/components/ImagePlaceholder";

export default function ProductGallery({ images = [], name, color }) {
  const [active, setActive] = useState(0);
  const scrollerRef = useRef(null);

  function onScroll() {
    const el = scrollerRef.current;
    if (!el) return;
    setActive(Math.round(el.scrollLeft / el.clientWidth));
  }

  function goTo(i) {
    const el = scrollerRef.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  }

  if (!images.length) {
    return (
      <div className="aspect-[4/5] rounded-md overflow-hidden">
        <ImagePlaceholder className="w-full h-full" label="Add product photo" />
      </div>
    );
  }

  return (
    <>
      {/* ---------- Mobile: swipe carousel ---------- */}
      <div className="sm:hidden">
        <div
          ref={scrollerRef}
          onScroll={onScroll}
          className="snap-row no-scrollbar flex rounded-md"
        >
          {images.map((src, i) => (
            <div
              key={src}
              className="relative w-full min-w-full aspect-[4/5] bg-nude-tint"
            >
              <Image
                src={src}
                alt={`${name} in ${color} — view ${i + 1}`}
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: "50% 20%" }}
              />
            </div>
          ))}
        </div>
        {images.length > 1 && (
          <div className="flex justify-center gap-1.5 mt-3">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to image ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === active ? "w-6 bg-burgundy" : "w-1.5 bg-ink/20"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* ---------- Desktop: thumbnails + main ---------- */}
      <div className="hidden sm:flex gap-4">
        {images.length > 1 && (
          <div className="flex flex-col gap-3">
            {images.map((src, i) => (
              <button
                key={src}
                onClick={() => setActive(i)}
                aria-label={`View image ${i + 1}`}
                className={`relative w-[76px] h-[96px] rounded overflow-hidden ring-1 transition-all ${
                  i === active
                    ? "ring-burgundy ring-2"
                    : "ring-ink/10 hover:ring-ink/30 opacity-80 hover:opacity-100"
                }`}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="76px"
                  className="object-cover"
                  style={{ objectPosition: "50% 25%" }}
                />
              </button>
            ))}
          </div>
        )}
        <div className="relative flex-1 aspect-[4/5] rounded-md overflow-hidden bg-nude-tint">
          <Image
            key={images[active]}
            src={images[active]}
            alt={`${name} in ${color}`}
            fill
            priority
            sizes="50vw"
            className="object-cover"
            style={{ objectPosition: "50% 22%" }}
          />
        </div>
      </div>
    </>
  );
}
