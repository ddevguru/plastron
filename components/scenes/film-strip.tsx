"use client";

import { ambient, small } from "@/lib/photo";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Scene, charsIn, type Enter, type SceneBuild } from "@/components/motion/scene";
import { followFocus } from "@/components/scenes/follow-focus";

export interface FilmSlide {
  image: string;
  title: string;
  desc: string;
  kicker?: string;
  meta?: string[];
  href?: string;
}

interface FilmStripProps {
  id?: string;
  slides: FilmSlide[];
  intro?: ReactNode;
  cta?: string;
  enter?: Enter;
  hold?: boolean;
}

const PER_SLIDE = 0.76;

/**
 * Horizontal film: framed pictures travel in from the right on a stage lit by their own
 * colours, over the previous one, which drifts back into depth. Inside its frame the picture
 * moves against the travel, like a camera pan.
 */
export function FilmStrip({ id, slides, intro, cta, enter, hold }: FilmStripProps) {
  const frames = slides.length + (intro ? 1 : 0);

  const build: SceneBuild = ({ tl, root, all, chars, onCleanup }) => {
    const panels = all("[data-slide]");
    panels.forEach((panel, i) => {
      const at = i * PER_SLIDE;
      const move = PER_SLIDE * 0.72;
      const img = panel.querySelector("img[data-film]");
      const mat = panel.querySelector("[data-mat]");
      const title = panel.querySelector("[data-title]");
      const copy = panel.querySelectorAll("[data-copy]");
      if (i > 0) {
        const start = at - move;
        tl.fromTo(
          panel,
          { xPercent: 100, borderRadius: 60 },
          { xPercent: 0, borderRadius: 0, duration: move, ease: "power2.inOut" },
          start,
        );
        if (img) {
          tl.fromTo(
            img,
            { xPercent: -45, scale: 1.35 },
            { xPercent: 0, scale: 1.15, duration: move, ease: "power2.inOut" },
            start,
          );
        }
        tl.fromTo(
          panels[i - 1],
          { scale: 1, x: 0, rotateY: 0, transformPerspective: 1600, transformOrigin: "0% 50%" },
          {
            scale: 0.8,
            x: () => -window.innerWidth * 0.18,
            rotateY: 24,
            duration: move,
            ease: "power2.inOut",
          },
          start,
        );
        if (mat) {
          tl.fromTo(
            mat,
            { rotateY: -38, xPercent: 26, transformPerspective: 1500 },
            { rotateY: 0, xPercent: 0, duration: move * 1.1, ease: "power2.out" },
            start,
          );
        }
        if (title) charsIn(tl, chars(title), start + move * 0.55, 0.3);
        tl.fromTo(
          copy,
          { x: 160, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.24, stagger: 0.03, ease: "power2.out" },
          start + move * 0.65,
        );
      }
      // The camera keeps pushing in while the slide is held.
      if (img) tl.to(img, { scale: 1, duration: PER_SLIDE * 0.28 }, at);
    });
    onCleanup(followFocus(root, "[data-slide]", (i) => i * PER_SLIDE + 0.05));
  };

  return (
    <Scene
      id={id}
      enter={enter}
      hold={hold}
      length={(frames - 1) * PER_SLIDE + 0.35}
      build={build}
      className="bg-[#080a22] text-white py-20 px-4 sm:px-6 lg:px-8 cine:p-0"
    >
      <div
        className={`max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 ${
          slides.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
        } gap-6 cine:block cine:max-w-none cine:h-full cine:relative`}
      >
        {intro && (
          <div
            data-slide
            className="col-span-full cine:absolute cine:inset-0 cine:overflow-hidden cine:flex cine:items-center bg-gradient-to-br from-[#080a22] via-[#0e1138] to-[#1a1b4d]"
          >
            <div className="w-full max-w-7xl mx-auto cine:px-4 cine:sm:px-6 cine:lg:px-8" data-enter-zoom>
              {intro}
            </div>
          </div>
        )}
        {slides.map((slide, i) => (
          <article
            key={`${slide.title}-${i}`}
            data-slide
            className="panel group flex flex-col overflow-hidden cine:absolute cine:inset-0 cine:rounded-none cine:before:hidden cine:justify-center bg-[#0b0d2c]"
          >
            <img
              src={ambient(slide.image)}
              alt=""
              aria-hidden
              className="hidden cine:block absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="hidden cine:block absolute inset-0 bg-gradient-to-t from-[#070820] via-[#070820]/55 to-[#070820]/40 lg:bg-gradient-to-r lg:from-[#070820] lg:via-[#070820]/70 lg:to-transparent" />
            <div className="relative w-full max-w-[1500px] mx-auto flex flex-col h-full cine:h-auto cine:px-4 cine:sm:px-8 cine:lg:grid cine:lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] cine:lg:gap-14 cine:lg:items-center">
              <div data-mat className="mat order-first cine:lg:order-last m-3 cine:m-0">
                <div className="mat-in h-60 cine:h-[44vh] cine:lg:h-[72vh]">
                  <img
                    data-film
                    src={small(slide.image)}
                    srcSet={`${small(slide.image)} 1100w, ${slide.image} 2400w`}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    alt={slide.title}
                    loading={i > 1 ? "lazy" : undefined}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="p-6 pt-3 cine:p-0 cine:pt-6 cine:lg:pt-0">
                <div data-copy className="flex items-center gap-3 mb-3 text-xs font-mono font-semibold text-amber-300">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span aria-hidden className="h-px w-8 bg-amber-300/60" />
                  {slide.kicker && <span className="uppercase tracking-widest text-indigo-200">{slide.kicker}</span>}
                </div>
                <h3
                  data-title
                  className="text-xl font-extrabold text-white mb-3 cine:text-[clamp(1.75rem,3.7vw,3.9rem)] cine:leading-[1.05] cine:lg:mb-6"
                >
                  {slide.title}
                </h3>
                <p data-copy className="text-sm text-slate-200 leading-relaxed max-w-xl cine:lg:text-lg mb-5 cine:lg:mb-8">
                  {slide.desc}
                </p>
                <div data-copy className="flex flex-wrap items-center gap-2.5">
                  {slide.meta?.map((m) => (
                    <span
                      key={m}
                      className="px-3.5 py-2 rounded-full bg-emerald-400/15 border border-emerald-300/30 text-xs font-semibold text-emerald-200"
                    >
                      {m}
                    </span>
                  ))}
                  {slide.href && (
                    <Link
                      href={slide.href}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-indigo-700 text-sm font-bold hover:bg-indigo-50 transition-colors"
                    >
                      <span>{cta}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Scene>
  );
}
