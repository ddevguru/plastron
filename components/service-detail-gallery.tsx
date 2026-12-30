"use client";

import { useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Scene, imageWipes, type SceneBuild } from "@/components/motion/scene";
import Image from "next/image";
import { Expand, X, ChevronLeft, ChevronRight } from "lucide-react";

const shotLabels = [
  "Primary Hero Angle",
  "Studio Detail & Context",
  "Alternate Composition",
];

const build: SceneBuild = ({ tl, one, all, length }) => {
  const shots = all("[data-shot]");
  const seg = length / shots.length;
  imageWipes(tl, shots, seg);
  // The heading drifts back as the second picture takes over.
  tl.fromTo(
    one("[data-heading]"),
    { y: 0, scale: 1, opacity: 1, transformOrigin: "0% 0%" },
    { y: -90, scale: 0.8, opacity: 0, duration: seg * 0.5, ease: "power2.in" },
    seg * 0.4,
  );
};

export default function ServiceDetailGallery({
  images,
  labels = shotLabels,
  children,
}: {
  images: string[];
  /** One caption per picture. */
  labels?: string[];
  /** Section heading, shown above the frames. */
  children: ReactNode;
}) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  return (
    <Scene
      enter="diagonal"
      hold
      length={Math.max(1, images.length) * 0.95}
      build={build}
      className="bg-slate-50 cine:bg-[#080a22] pt-20 pb-6 cine:p-0"
    >
      <div
        data-heading
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 cine:pt-28 cine:pointer-events-none"
      >
        {children}
      </div>
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 cine:max-w-none cine:p-0 cine:block cine:absolute cine:inset-0 grid gap-5 ${
          images.length === 2
            ? "grid-cols-1 md:grid-cols-2"
            : "grid-cols-1 md:grid-cols-12"
        }`}
      >
        {images.map((src, idx) => {
          const isLead = images.length >= 3 && idx === 0;
          const colSpan =
            images.length === 2
              ? ""
              : isLead
              ? "md:col-span-7 md:row-span-2"
              : "md:col-span-5";

          return (
            <div
              key={`${src}-${idx}`}
              data-shot
              onClick={() => setLightboxIdx(idx)}
              className={`group relative overflow-hidden rounded-3xl bg-slate-100 border border-slate-200/80 shadow-md hover:shadow-2xl transition-shadow duration-500 cursor-zoom-in cine:absolute cine:inset-0 cine:rounded-none cine:border-0 cine:transition-none ${colSpan} ${
                isLead ? "min-h-[320px] md:min-h-[460px]" : "min-h-[220px]"
              }`}>
              <Image
                src={src || "/placeholder.svg"}
                alt={`Portfolio item ${idx + 1}`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 768px) 100vw, 55vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="hidden cine:block absolute inset-0 bg-gradient-to-br from-[#05061a]/70 via-transparent to-transparent" />

              <div className="absolute top-4 right-4 cine:top-28 cine:right-8 w-9 h-9 rounded-full bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all">
                <Expand className="w-4 h-4" />
              </div>

              <div className="absolute bottom-4 left-5 right-5 cine:bottom-10 cine:lg:left-8 cine:lg:right-28 flex items-end justify-between text-white">
                <div>
                  <span className="text-[11px] font-mono text-indigo-300 uppercase tracking-wider block">
                    Shot {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm sm:text-base font-bold cine:text-2xl cine:lg:text-5xl">
                    {labels[idx] || `Showcase Frame ${idx + 1}`}
                  </p>
                </div>
                <span className="text-xs font-medium text-slate-300 cine:max-lg:hidden">
                  Click to zoom
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {lightboxIdx !== null && createPortal(
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            onClick={() => setLightboxIdx(null)}
            aria-label="Close lightbox"
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {images.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx(
                    (lightboxIdx - 1 + images.length) % images.length
                  );
                }}
                aria-label="Previous image"
                className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx + 1) % images.length);
                }}
                aria-label="Next image"
                className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            className="relative max-w-4xl w-full max-h-[82vh] aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[lightboxIdx] || "/placeholder.svg"}
              alt={`Expanded project ${lightboxIdx + 1}`}
              fill
              className="object-contain bg-black"
              sizes="90vw"
            />
          </div>
        </div>,
        document.body,
      )}
    </Scene>
  );
}
