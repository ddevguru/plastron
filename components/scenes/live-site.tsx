"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Globe, MousePointerClick, X } from "lucide-react";
import { Letterbox, Scene, charsIn, type Enter, type SceneBuild } from "@/components/motion/scene";
import { BrowserFrame, Clip, Phone } from "@/components/scenes/devices";
import { liveSite as site } from "@/lib/work-data";

const START = 1.55; // the window has landed and chapter one begins
const SEG = 0.95;
const LENGTH = START + site.chapters.length * SEG;

const build: SceneBuild = ({ tl, one, all, chars }) => {
  const wide = () => window.innerWidth >= 1024;
  const vw = (n: number) => () => (window.innerWidth * n) / 100;
  const vh = (n: number) => () => (window.innerHeight * n) / 100;

  // Title card. The window rises out of the floor behind it and the camera flies through.
  charsIn(tl, chars(one("h2")), 0, 0.4);
  tl.fromTo(
    one("[data-title]"),
    { scale: 1, autoAlpha: 1, y: 0 },
    { scale: 2.6, autoAlpha: 0, y: () => -window.innerHeight * 0.12, duration: 0.55, ease: "power2.in" },
    0.42,
  );
  const frame = one("[data-window]");
  tl.fromTo(
    frame,
    { y: vh(62), z: -900, rotateX: 58, rotateY: 0, x: 0, scale: 0.9 },
    { y: 0, z: 0, rotateX: 0, scale: 1, duration: 0.9, ease: "power2.out" },
    0.24,
  )
    .fromTo(one("[data-glow]"), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1.2, duration: 1.1 }, 0.1)
    // The window steps aside and turns towards the story.
    .to(
      frame,
      {
        x: () => (wide() ? window.innerWidth * 0.205 : 0),
        y: () => (wide() ? 0 : -window.innerHeight * 0.2),
        scale: () => (wide() ? 0.75 : 0.98),
        rotateY: () => (wide() ? -17 : 0),
        rotateX: 5,
        duration: 0.45,
        ease: "power2.inOut",
      },
      1.15,
    )
    .to(frame, { rotateY: () => (wide() ? 13 : 0), rotateX: -3, duration: SEG * 1.7 }, START + 0.05);

  all("[data-chapter]").forEach((chapter, i, list) => {
    const at = START + i * SEG;
    const title = chapter.querySelector("h3")!;
    tl.fromTo(chapter, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.02 }, at - 0.12);
    charsIn(tl, chars(title), at - 0.1, 0.32);
    tl.fromTo(
      chapter.querySelectorAll("[data-line]"),
      { x: -70, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.2, stagger: 0.05, ease: "power2.out" },
      at + 0.02,
    );
    if (i < list.length - 1) {
      tl.to(chapter, { y: -110, autoAlpha: 0, duration: 0.2, ease: "power2.in" }, at + SEG - 0.33);
    }
  });

  // Last chapter: the phone version flies past the camera and lands in front.
  tl.fromTo(
    one("[data-phone]"),
    { x: vw(70), y: vh(30), z: 500, rotateY: -80, rotateZ: 14, autoAlpha: 0 },
    { x: 0, y: 0, z: 90, rotateY: -14, rotateZ: 0, autoAlpha: 1, duration: 0.6, ease: "power2.out" },
    START + 2 * SEG - 0.25,
  ).to(one("[data-phone]"), { rotateY: 12, duration: 0.6 }, START + 2 * SEG + 0.35);
};

/** A real client website, playing inside a browser window. One click opens the live site. */
export function LiveSite({ enter, hold }: { enter?: Enter; hold?: boolean }) {
  const [live, setLive] = useState(false);

  return (
    <Scene
      id="live-work"
      enter={enter}
      hold={hold}
      length={LENGTH}
      build={build}
      className="bg-[#0a0508] text-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden cine:p-0"
    >
      <div
        data-glow
        aria-hidden
        className="absolute -inset-[10%] bg-[radial-gradient(circle_at_55%_55%,rgba(190,52,24,0.55),rgba(90,16,20,0.28)_38%,transparent_66%)]"
      />
      <Letterbox at={0.9} />

      <div
        data-title
        className="relative z-10 max-w-7xl mx-auto mb-10 text-center cine:absolute cine:inset-x-4 cine:top-[17vh] cine:mb-0"
      >
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-amber-200 text-xs font-bold uppercase tracking-widest mb-5">
          <Globe className="w-3.5 h-3.5" />
          <span>Live Website Preview</span>
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold cine:text-[clamp(2.5rem,8vw,7.5rem)] cine:leading-[0.98]">
          Don&apos;t read about it. Walk in.
        </h2>
      </div>

      <div className="relative max-w-6xl mx-auto cine:absolute cine:inset-0 cine:max-w-none cine:flex cine:items-center cine:justify-center cine:[perspective:1700px]">
        <div data-window className="w-full cine:w-[min(92vw,128vh)] will-change-transform">
          <BrowserFrame address={site.host}>
            <Clip src={site.video} label={`Scrolling through the ${site.name} website`} />
          </BrowserFrame>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto mt-10 grid gap-8 md:grid-cols-3 cine:absolute cine:inset-x-0 cine:bottom-[5vh] cine:mt-0 cine:block cine:h-[40vh] cine:lg:inset-y-0 cine:lg:h-auto cine:lg:bottom-0 cine:pointer-events-none">
        {site.chapters.map((c, i) => (
          <article
            key={c.label}
            data-chapter
            className="cine:absolute cine:inset-x-4 cine:top-0 cine:sm:inset-x-6 cine:lg:inset-x-8 cine:lg:top-1/2 cine:lg:-translate-y-1/2 cine:lg:w-[34vw] cine:lg:max-w-[560px]"
          >
            <div data-line className="flex items-center gap-3 mb-3 text-xs font-mono font-semibold uppercase tracking-widest text-amber-300">
              <span>0{i + 1}</span>
              <span className="text-slate-300">{c.label}</span>
            </div>
            <h3 className="text-xl font-extrabold mb-3 cine:text-[clamp(1.6rem,3.7vw,3.6rem)] cine:leading-[1.03] cine:lg:mb-5">
              {c.title}
            </h3>
            <p data-line className="text-sm text-slate-200 leading-relaxed cine:sm:text-base cine:lg:text-lg">
              {c.text}
            </p>
            {i === site.chapters.length - 1 && (
              <div data-line className="flex flex-wrap gap-3 mt-5 lg:mt-8 cine:pointer-events-auto">
                <button
                  onClick={() => setLive(true)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-amber-400 text-slate-950 text-sm font-bold hover:bg-amber-300 transition-colors cursor-pointer"
                >
                  <MousePointerClick className="w-4 h-4" />
                  <span>Try It Live</span>
                </button>
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 border border-white/20 text-sm font-semibold hover:bg-white/20 transition-colors"
                >
                  <span>Visit Website</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </article>
        ))}
      </div>

      <div className="hidden cine:block absolute z-20 right-[5vw] top-[13vh] w-[23vw] lg:right-[4vw] lg:top-auto lg:bottom-[11vh] lg:w-[min(15vw,31vh)] [perspective:1400px] pointer-events-none">
        <div data-phone>
          <Phone>
            <Clip src={site.mobileVideo} label={`${site.name} on a phone`} />
          </Phone>
        </div>
      </div>

      {live &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${site.name}, live website`}
            data-lenis-prevent
            className="fixed inset-0 z-[60] bg-[#05061a]/90 backdrop-blur-md p-2 sm:p-6 flex flex-col"
            onClick={() => setLive(false)}
            onKeyDown={(e) => e.key === "Escape" && setLive(false)}
          >
            <div
              className="flex-1 min-h-0 flex flex-col rounded-2xl overflow-hidden border border-white/15 bg-[#11132e]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 px-4 h-12 bg-[#1b1e42] text-white">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono text-slate-200 truncate">{site.host}</span>
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-amber-300 hover:text-amber-200"
                >
                  New tab <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  autoFocus
                  onClick={() => setLive(false)}
                  aria-label="Close live preview"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <iframe
                src={site.url}
                title={`${site.name}, live website`}
                className="flex-1 w-full bg-black"
                sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>,
          document.body,
        )}
    </Scene>
  );
}
