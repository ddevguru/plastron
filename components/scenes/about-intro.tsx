"use client";

import { fullScreen } from "@/lib/photo";
import type { ReactNode } from "react";
import { Scene, type SceneBuild } from "@/components/motion/scene";
import { gsap } from "@/components/motion/gsap";

const build: SceneBuild = ({ tl, one, all, onCleanup }) => {
  const opening = gsap
    .timeline({ delay: 0.15 })
    .fromTo(
      all("[data-intro]"),
      { opacity: 0, yPercent: 30, rotateX: -30, transformPerspective: 900 },
      { opacity: 1, yPercent: 0, rotateX: 0, duration: 1.3, ease: "expo.out", stagger: 0.12 },
    );
  onCleanup(() => opening.revert());

  const word = one("[data-word]");
  const letter = one("[data-letter]");
  const rows = Array.from(one("[data-rows]").children) as HTMLElement[];
  tl.fromTo(
    rows,
    { z: 0, y: 0, opacity: 1, transformPerspective: 900 },
    { z: 420, y: (i) => -160 + i * 90, opacity: 0, duration: 0.45, stagger: 0.05, ease: "power2.in" },
    0,
  )
    // The word lights up with film inside it, then the camera flies through its "l".
    .fromTo(word, { opacity: 0.07 }, { opacity: 1, duration: 0.45 }, 0.1)
    .fromTo(
      word,
      {
        scale: 1,
        transformOrigin: () =>
          `${letter.offsetLeft + letter.offsetWidth / 2}px ${letter.offsetTop + letter.offsetHeight * 0.5}px`,
      },
      { scale: 42, duration: 0.95, ease: "power3.in" },
      0.5,
    )
    .fromTo(one("[data-mask]"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.12 }, 1.36)
    .fromTo(one("[data-film] img"), { scale: 1.45 }, { scale: 1, duration: 2.1 }, 0)
    .fromTo(
      all("[data-fact]"),
      { z: -1300, y: 160, rotateX: -50, opacity: 0, transformPerspective: 1000 },
      { z: 0, y: 0, rotateX: 0, opacity: 1, duration: 0.42, stagger: 0.07, ease: "power2.out" },
      1.35,
    );
};

/** Immersive intro: the brand name is a window onto the studio, and the camera flies through it. */
export function AboutIntro({
  image,
  children,
  facts,
}: {
  image: string;
  children: ReactNode;
  facts: Array<{ num: string; label: string }>;
}) {
  return (
    <Scene
      length={2.1}
      hold
      build={build}
      className="bg-gradient-to-br from-[#080a22] via-[#0e1138] to-[#1a1b4d] text-white pt-32 pb-20 cine:py-0 cine:flex cine:items-center isolate"
    >
      <div data-film aria-hidden className="hidden cine:block absolute inset-0 overflow-hidden">
        <img {...fullScreen(image)} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05061a]/85 via-[#05061a]/20 to-transparent" />
      </div>
      <div
        data-mask
        aria-hidden
        className="hidden cine:flex absolute inset-0 items-center justify-center overflow-hidden bg-[#080a22] mix-blend-multiply"
      >
        <div data-word className="relative whitespace-nowrap font-display font-extrabold tracking-tight text-white text-[22vw] leading-none opacity-[0.07]">
          P<span data-letter>l</span>astron
        </div>
      </div>

      <div data-rows className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>

      <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 cine:absolute cine:inset-x-0 cine:bottom-[9vh]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {facts.map((m) => (
            <div key={m.label} data-fact className="rounded-2xl bg-[#12154a]/90 border border-white/15 px-5 py-4 lg:py-7">
              <div className="text-2xl sm:text-3xl lg:text-5xl font-extrabold font-display text-amber-300">{m.num}</div>
              <div className="text-xs sm:text-sm text-slate-200 font-medium mt-1">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </Scene>
  );
}
