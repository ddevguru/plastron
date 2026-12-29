"use client";

import { fullScreen } from "@/lib/photo";
import type { ReactNode } from "react";
import { Scene, charsIn, type Enter, type SceneBuild } from "@/components/motion/scene";

interface CtaSceneProps {
  image: string;
  kicker?: ReactNode;
  title: ReactNode;
  desc: string;
  action: ReactNode;
  enter?: Enter;
}

const build: SceneBuild = ({ tl, one, all, chars }) => {
  // Slow camera zoom-out: the picture shrinks from full bleed into a lit frame.
  tl.fromTo(one("[data-back] img"), { scale: 1.9 }, { scale: 1, duration: 1.2 }, 0)
    .fromTo(
      one("[data-back]"),
      { clipPath: "inset(0% 0% 0% 0% round 0px)" },
      { clipPath: "inset(13% 6% 7% 6% round 40px)", duration: 0.8, ease: "power2.inOut" },
      0.4,
    )
    .fromTo(one("[data-title]"), { scale: 1.7 }, { scale: 1, duration: 1, ease: "power2.out" }, 0);
  charsIn(tl, chars(one("h2")), 0.05, 0.7);
  tl.fromTo(
    all("[data-after]"),
    { y: 90, opacity: 0, rotateX: -40, transformPerspective: 800 },
    { y: 0, opacity: 1, rotateX: 0, duration: 0.35, stagger: 0.1, ease: "power2.out" },
    0.65,
  );
};

/** Closing shot: full-screen picture, camera pulls back, large type and one action. */
export function CtaScene({ image, kicker, title, desc, action, enter }: CtaSceneProps) {
  return (
    <Scene
      length={1.35}
      enter={enter}
      build={build}
      className="bg-gradient-to-br from-[#080a22] via-[#0e1138] to-[#1a1b4d] text-white py-24 cine:py-0 cine:flex cine:items-center"
    >
      <div data-back aria-hidden className="absolute inset-0 overflow-hidden">
        <img {...fullScreen(image)} alt="" loading="lazy" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_70%_at_50%_50%,rgba(8,10,34,0.8),rgba(8,10,34,0.42)_60%,rgba(20,22,80,0.05))]" />
      </div>
      <div className="relative w-full max-w-6xl mx-auto px-6 text-center">
        {kicker}
        <div data-title>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-6 cine:text-[clamp(2.4rem,7vw,6.5rem)] cine:leading-[1.02]">
            {title}
          </h2>
        </div>
        <p data-after className="text-lg sm:text-xl text-slate-200 mb-10 max-w-2xl mx-auto">
          {desc}
        </p>
        <div data-after className="flex justify-center">{action}</div>
      </div>
    </Scene>
  );
}
