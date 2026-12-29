"use client";

import { fullScreen, small } from "@/lib/photo";
import type { ReactNode } from "react";
import Image from "next/image";
import { Letterbox, Scene, charsIn, expandFromFrame, type SceneBuild } from "@/components/motion/scene";
import { gsap } from "@/components/motion/gsap";

interface ExpandHeroProps {
  image: string;
  title: string;
  /** Left column. Each direct child flies out in turn. */
  children: ReactNode;
  /** Badges on top of the framed picture. */
  overlay: ReactNode;
}

const build: SceneBuild = ({ tl, canvas, one, all, chars, onCleanup }) => {
  const rows = Array.from(one("[data-rows]").children) as HTMLElement[];
  const intro = all("[data-intro]");
  // Opening shot, plays once on arrival (inner elements, so it never fights the scroll).
  const opening = gsap
    .timeline({ delay: 0.15 })
    .fromTo(
      intro,
      { opacity: 0, yPercent: 24, rotateX: -24, transformPerspective: 900 },
      { opacity: 1, yPercent: 0, rotateX: 0, duration: 1.3, ease: "expo.out", stagger: 0.12 },
    );
  onCleanup(() => opening.revert());

  // The copy leaves in layers while the camera moves into the picture.
  tl.fromTo(
    rows,
    { x: 0, y: 0, opacity: 1 },
    {
      x: (i) => -window.innerWidth * (0.12 + i * 0.05),
      y: (i) => -window.innerHeight * (0.34 - i * 0.05),
      opacity: 0,
      duration: 0.6,
      stagger: 0.04,
      ease: "power2.in",
    },
    0,
  );
  const full = expandFromFrame(tl, canvas, one("[data-frame]"), one("[data-visual]"), 0, 0.95);
  tl.fromTo(one("[data-visual-shade]"), { opacity: 0 }, { opacity: 1, duration: 0.35 }, full - 0.3);
  charsIn(tl, chars(one("[data-visual-title] > span")), full - 0.15, 0.5);
  // Slow push-in on the full-screen picture: 100% to 150%.
  tl.fromTo(one("[data-push]"), { scale: 1 }, { scale: 1.5, duration: 1.75 }, full - 0.1);
};

/** Full-screen pinned hero whose framed picture expands until it fills the screen. */
export function ExpandHero({ image, title, children, overlay }: ExpandHeroProps) {
  return (
    <Scene
      length={1.6}
      hold
      build={build}
      className="bg-gradient-to-br from-[#080a22] via-[#0e1138] to-[#1a1b4d] text-white overflow-hidden pt-28 pb-16 cine:pb-8 cine:flex cine:items-center"
    >
      <div className="absolute -top-36 -right-36 w-[440px] h-[440px] bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-36 -left-36 w-[400px] h-[400px] bg-violet-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div data-rows className="lg:col-span-6">
          {children}
        </div>
        <div className="lg:col-span-6 cine:max-lg:hidden">
          <div data-cam="still" className="mat">
            <div data-frame className="mat-in aspect-[4/3]">
              <div className="relative w-full h-full">
                <Image src={small(image)} alt={title} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">{overlay}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Letterbox at={0.85} />
      <div data-visual aria-hidden className="hidden cine:block invisible absolute inset-0 overflow-hidden z-10 pointer-events-none">
        <div data-push className="absolute inset-0">
          <img {...fullScreen(image)} alt="" className="absolute inset-0 w-full h-full object-cover" />
        </div>
        <div data-visual-shade className="absolute inset-0 bg-gradient-to-t from-[#05061a]/95 via-[#05061a]/25 to-transparent flex items-end">
          <div data-visual-title className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-[13vh] font-display font-extrabold tracking-tight text-[clamp(2.4rem,7.5vw,7rem)] leading-[1]">
            <span className="block">{title}</span>
            <div className="lg:hidden mt-6 flex flex-wrap gap-2 font-sans tracking-normal">{overlay}</div>
          </div>
        </div>
      </div>
    </Scene>
  );
}
