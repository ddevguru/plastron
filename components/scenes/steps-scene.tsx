"use client";

import type { ReactNode } from "react";
import { small } from "@/lib/photo";
import { Scene, charsIn, type Enter, type SceneBuild } from "@/components/motion/scene";

export interface Step {
  num: string;
  title: string;
  desc: string;
  phase?: string;
  icon?: ReactNode;
  image?: string;
}

interface StepsSceneProps {
  steps: Step[];
  kicker: string;
  title: ReactNode;
  desc: string;
  dark?: boolean;
  enter?: Enter;
  hold?: boolean;
}

const SEG = 0.9;
const LIGHT = ["#f8fafc", "#eef2ff", "#f5f3ff", "#fffbeb"];
const DARK = ["#080a22", "#12133f", "#241553", "#0b2447"];

/** Sticky story: one card tumbles away as the next one rolls up into its place. */
export function StepsScene({ steps, kicker, title, desc, dark, enter, hold }: StepsSceneProps) {
  const colours = dark ? DARK : LIGHT;

  const build: SceneBuild = ({ tl, canvas, one, all, chars }) => {
    const cards = all("[data-step]");
    const numbers = all("[data-number]");
    const bars = all("[data-bar]");
    charsIn(tl, chars(one("h2")), 0, 0.35);
    cards.forEach((card, i) => {
      const at = i * SEG;
      tl.fromTo(bars[i], { scaleX: 0 }, { scaleX: 1, duration: SEG }, at);
      if (i === 0) return;
      const turn = SEG * 0.6;
      const start = at - turn / 2;
      tl.fromTo(
        canvas,
        { backgroundColor: colours[(i - 1) % colours.length] },
        { backgroundColor: colours[i % colours.length], duration: turn, immediateRender: i === 1 },
        start,
      )
        .fromTo(
          cards[i - 1],
          { rotateX: 0, yPercent: 0, z: 0, opacity: 1 },
          { rotateX: 78, yPercent: -62, z: -260, opacity: 0, duration: turn, ease: "power1.in" },
          start,
        )
        .fromTo(
          card,
          { rotateX: -78, yPercent: 62, z: -260, opacity: 0 },
          { rotateX: 0, yPercent: 0, z: 0, opacity: 1, duration: turn, ease: "power1.out" },
          start,
        )
        .fromTo(
          card.querySelectorAll("img"),
          { scale: 1.5 },
          { scale: 1, duration: SEG, ease: "power2.out" },
          start,
        )
        .fromTo(numbers[i - 1], { yPercent: 0 }, { yPercent: -110, duration: turn }, start)
        .fromTo(numbers[i], { yPercent: 110 }, { yPercent: 0, duration: turn }, start);
    });
  };

  return (
    <Scene
      enter={enter}
      hold={hold}
      length={steps.length * SEG}
      build={build}
      className={`py-20 px-4 sm:px-6 lg:px-8 cine:pt-24 cine:pb-10 cine:flex cine:items-center ${
        dark ? "bg-[#080a22] text-white" : "bg-slate-50 text-slate-900"
      }`}
    >
      {/* Giant numerals roll behind the cards */}
      <div aria-hidden className="hidden cine:block absolute right-[-2vw] bottom-[-4vw] w-[60vw] h-[34vw] overflow-hidden pointer-events-none">
        {steps.map((s) => (
          <span
            key={s.num}
            data-number
            className={`absolute inset-0 text-right font-display font-extrabold text-[34vw] leading-none ${
              dark ? "text-white/[0.05]" : "text-indigo-600/[0.07]"
            }`}
          >
            {s.num}
          </span>
        ))}
      </div>

      <div className="relative w-full max-w-7xl mx-auto grid gap-10 cine:lg:grid-cols-2 cine:lg:gap-20 cine:items-center cine:gap-6">
        <div data-enter-zoom>
          <span
            className={`inline-block px-3.5 py-1 rounded-full border text-xs font-bold uppercase tracking-widest mb-4 ${
              dark
                ? "bg-white/10 border-white/15 text-indigo-200"
                : "bg-indigo-50 border-indigo-100 text-indigo-600"
            }`}
          >
            {kicker}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 cine:lg:text-[3.4rem] cine:leading-[1.05]">
            {title}
          </h2>
          <p className={`text-base sm:text-lg max-w-xl ${dark ? "text-slate-300" : "text-slate-600"}`}>
            {desc}
          </p>
          <div aria-hidden className="hidden cine:flex gap-2 mt-6 lg:mt-10 max-w-xl">
            {steps.map((s) => (
              <span key={s.num} className={`h-1 flex-1 rounded-full overflow-hidden ${dark ? "bg-white/15" : "bg-slate-300/60"}`}>
                <span data-bar className="block h-full origin-left bg-gradient-to-r from-indigo-500 to-amber-400" />
              </span>
            ))}
          </div>
        </div>

        <div className={`grid sm:grid-cols-2 gap-6 cine:block cine:relative cine:[perspective:1400px] ${
            steps[0].image ? "cine:h-[min(56vh,480px)] cine:lg:h-[min(68vh,620px)]" : "cine:h-[min(38vh,320px)] cine:lg:h-[min(46vh,360px)]"
          }`}>
          {steps.map((s) => (
            <div
              key={s.num}
              data-step
              className={`${dark ? "panel" : "panel-light"} p-3 cine:absolute cine:inset-0 flex flex-col`}
            >
              {s.image && (
                <div className="mat-in h-52 cine:h-auto cine:flex-1 cine:min-h-0">
                  <img src={small(s.image)} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                </div>
              )}
              <div className={`flex flex-col gap-5 p-4 lg:p-6 ${s.image ? "" : "flex-1 justify-between lg:p-9"}`}>
                <div className="flex items-center justify-between">
                  {s.icon ?? (
                    <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/25">
                      {s.phase}
                    </span>
                  )}
                  <span className={`text-4xl lg:text-5xl font-extrabold font-mono ${dark ? "text-amber-300/90" : "text-indigo-300"}`}>
                    {s.num}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 cine:text-2xl cine:lg:text-3xl">{s.title}</h3>
                  <p className={`text-sm leading-relaxed cine:lg:text-base ${dark ? "text-slate-300" : "text-slate-600"}`}>
                    {s.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Scene>
  );
}
