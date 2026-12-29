"use client";

import { useEffect, useRef, useState } from "react";
import { Scene, charsIn, type SceneBuild } from "@/components/motion/scene";
import { fullScreen, small } from "@/lib/photo";
import { Users, CheckSquare, Award, Sparkles } from "lucide-react";

const statDefinitions = [
  { target: 500, label: "Happy Clients", suffix: "+", icon: Users, photo: "/photos/h/impact-a.webp" },
  { target: 1000, label: "Projects Completed", suffix: "+", icon: CheckSquare, photo: "/photos/h/impact-b.webp" },
  { target: 5, label: "Years Experience", suffix: "+", icon: Award },
  { target: 50, label: "Team Members", suffix: "+", icon: Sparkles },
];

/** Bento: one big tile, one wide, two small. */
const BENTO = ["lg:col-span-2 lg:row-span-2", "lg:col-span-2", "", ""];

// The numbers fly in from deep space, one after another, while the camera pulls back.
const build: SceneBuild = ({ tl, one, all, chars }) => {
  const small = window.innerWidth < 1024;
  tl.fromTo(one("[data-back]"), { scale: 1.6 }, { scale: 1, duration: 1.5 }, 0);
  charsIn(tl, chars(one("h2")), 0, 0.4);
  all("[data-stat]").forEach((card, i) => {
    tl.fromTo(
      card,
      {
        z: -1600,
        x: small ? 0 : (1.5 - i) * 260,
        rotateY: small ? 0 : (i - 1.5) * 40,
        rotateX: small ? -60 : 0,
        opacity: 0,
        transformPerspective: 1100,
      },
      { z: 0, x: 0, rotateY: 0, rotateX: 0, opacity: 1, duration: 0.55, ease: "power2.out" },
      0.15 + i * 0.18,
    );
  });
};

export default function ImpactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);

  useEffect(() => {
    let intervalId: ReturnType<typeof setInterval> | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          intervalId = setInterval(() => {
            setCounts((prev) => {
              const next = prev.map((val, idx) =>
                Math.min(
                  val + Math.ceil(statDefinitions[idx].target / 40),
                  statDefinitions[idx].target
                )
              );
              const done = next.every(
                (v, idx) => v >= statDefinitions[idx].target
              );
              if (done && intervalId) {
                clearInterval(intervalId);
              }
              return next;
            });
          }, 30);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  return (
    <Scene
      id="impact"
      enter="rise"
      hold
      length={1.35}
      build={build}
      className="py-28 cine:py-0 cine:pt-20 px-4 sm:px-6 lg:px-8 overflow-hidden flex items-center bg-[#040924]"
    >
      <div data-back className="absolute inset-0">
        <img {...fullScreen("/photos/h/impact.webp")} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#040924]/85 via-[#091642]/60 to-[#040924]/85" />

      <div ref={sectionRef} className="max-w-6xl mx-auto relative z-10 w-full">
        <div className="text-center mb-14 cine:mb-6">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-indigo-200 text-xs font-bold uppercase tracking-widest mb-4">
            Proven Numbers
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl cine:lg:text-6xl font-extrabold text-white">
            Our{" "}
            <span className="bg-gradient-to-r from-indigo-300 to-amber-300 bg-clip-text text-transparent">
              Impact
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 cine:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 cine:lg:grid-cols-4 lg:grid-rows-2 gap-5 cine:max-lg:gap-3 lg:h-[min(58vh,560px)]">
          {statDefinitions.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                data-stat
                className={`panel p-3 flex flex-col ${BENTO[idx]}`}
              >
                {stat.photo && (
                  <div className="mat-in min-h-32 flex-1 lg:absolute lg:inset-3 lg:min-h-0">
                    <img src={small(stat.photo)} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0e33] via-[#0c0e33]/35 to-transparent" />
                  </div>
                )}
                <div className={`relative flex flex-col p-4 cine:max-lg:p-2 ${stat.photo ? "mt-auto lg:p-6" : "h-full justify-between gap-3"}`}>
                  <span className="w-11 h-11 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center mb-3 cine:max-lg:mb-2">
                    <Icon className="w-5 h-5 text-white" />
                  </span>
                  <div>
                    <div className={`font-extrabold font-display text-white leading-none mb-1.5 ${idx === 0 ? "text-5xl lg:text-8xl" : "text-4xl lg:text-5xl"}`}>
                      {counts[idx]}
                      <span className="text-amber-300">{stat.suffix}</span>
                    </div>
                    <p className="text-sm sm:text-base font-medium text-slate-200">{stat.label}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Scene>
  );
}
