"use client";

import { useMemo, useState } from "react";
import { Smartphone } from "lucide-react";
import { Letterbox, Scene, charsIn, type Enter, type SceneBuild } from "@/components/motion/scene";
import { ScrollTrigger } from "@/components/motion/gsap";
import { BrowserFrame, Clip, Phone } from "@/components/scenes/devices";
import { appStories, type AppStory } from "@/lib/work-data";

const INTRO = 0.95;
const SEG = 1.2;
const LENGTH = INTRO + appStories.length * SEG;

/** The app's own onboarding, one swipe per screen. */
function Onboarding({ story }: { story: AppStory }) {
  const { items, background, ink, accent } = story.screens!;
  return (
    <div className="absolute inset-0 [container-type:inline-size]" style={{ background, color: ink }}>
      <div data-swipe className="flex h-full" style={{ width: `${items.length * 100}%` }}>
        {items.map((s, i) => (
          <div key={s.title} className="h-full flex flex-col justify-center px-[2%]" style={{ width: `${100 / items.length}%` }}>
            <img src={s.image} alt="" loading="lazy" className="w-full aspect-square object-cover rounded-[8cqw]" />
            <p className="mt-[9cqw] text-center font-extrabold leading-tight text-[8.4cqw]">{s.title}</p>
            <p className="mt-[4cqw] px-[4cqw] text-center leading-snug text-[5.2cqw] opacity-75">{s.text}</p>
            <div className="mt-[9cqw] flex justify-center gap-[2cqw]">
              {items.map((d, k) => (
                <span
                  key={d.title}
                  className="h-[1.8cqw] rounded-full"
                  style={{ width: k === i ? "8cqw" : "1.8cqw", background: accent, opacity: k === i ? 1 : 0.35 }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Devices({ story, active }: { story: AppStory; active: boolean }) {
  const solo = !story.phones && !story.screens;
  return (
    <div data-device className="relative w-full h-full [transform-style:preserve-3d]">
      {story.wide && (
        <div
          data-wide
          className={`absolute left-0 ${solo ? "w-full top-1/2 -translate-y-1/2" : "w-[94%] top-[3%] lg:w-full lg:top-[7%]"}`}
        >
          <BrowserFrame ratio={story.wide.page ? "aspect-[1280/800]" : "aspect-[1280/630]"}>
            {story.wide.video ? (
              <Clip src={story.wide.video} label={story.wide.label} active={active} />
            ) : (
              <img data-page src={story.wide.page} alt={story.wide.label} loading="lazy" className="w-full h-auto" />
            )}
          </BrowserFrame>
        </div>
      )}
      {story.phones?.map((p, i) => (
        <div
          key={p.video}
          data-front
          className={`absolute w-[min(25%,14vh)] lg:w-[min(25%,29vh)] ${i ? "right-[2%] bottom-[16%] lg:bottom-[13%]" : "right-[30%] bottom-[10%] lg:bottom-[7%]"}`}
        >
          <Phone>
            <Clip src={p.video} label={p.label} active={active} />
          </Phone>
        </div>
      ))}
      {story.screens && (
        <div data-front className="absolute inset-0 flex items-center justify-center">
          <Phone className="w-[160px] sm:w-[205px] cine:w-[min(46%,22vh)] cine:lg:w-[min(46%,36vh)]">
            <Onboarding story={story} />
          </Phone>
        </div>
      )}
    </div>
  );
}

/** App films: one device turns over to reveal the next project, problem first. */
export function AppStories({ enter, hold }: { enter?: Enter; hold?: boolean }) {
  const [active, setActive] = useState(0);

  const build = useMemo<SceneBuild>(
    () =>
      ({ tl, root, one, all, chars, onCleanup }) => {
        // Title card: the letters land, then the camera flies through them.
        charsIn(tl, chars(one("h2")), 0, 0.4);
        tl.fromTo(
          one("[data-title]"),
          { scale: 1, autoAlpha: 1, rotateZ: 0 },
          { scale: 3.2, autoAlpha: 0, rotateZ: -5, duration: 0.5, ease: "power2.in" },
          INTRO - 0.42,
        );

        const last = appStories.length - 1;
        all("[data-chapter]").forEach((chapter, i) => {
          const at = INTRO + i * SEG;
          const end = at + SEG;
          const q = (s: string) => Array.from(chapter.querySelectorAll<HTMLElement>(s));
          const [device] = q("[data-device]");

          tl.fromTo(chapter, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.02 }, at - 0.2)
            .fromTo(q("[data-glow]"), { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1.1, duration: 0.5 }, at - 0.2)
            // The device turns in on its edge ...
            .fromTo(
              device,
              { rotateY: 92, x: () => window.innerWidth * 0.16, z: -300, transformPerspective: 1700 },
              { rotateY: 16, x: 0, z: 0, duration: 0.42, ease: "power2.out" },
              at - 0.2,
            )
            // ... keeps orbiting while it is on show ...
            .to(device, { rotateY: -12, duration: SEG - 0.42 }, at + 0.22);
          // ... with its layers at different depths.
          tl.fromTo(q("[data-wide]"), { z: -60 }, { z: -160, duration: SEG }, at)
            .fromTo(q("[data-front]"), { z: 40, y: () => window.innerHeight * 0.05 }, { z: 110, y: () => -window.innerHeight * 0.015, duration: SEG, stagger: 0.04 }, at - 0.1)
            .fromTo(
              q("[data-word]"),
              { xPercent: 12 },
              { xPercent: -28, duration: SEG + 0.2 },
              at - 0.2,
            );
          charsIn(tl, chars(q("h3")[0]), at - 0.08, 0.3);
          tl.fromTo(
            q("[data-line]"),
            { y: 60, opacity: 0, rotateX: -35, transformPerspective: 800 },
            { y: 0, opacity: 1, rotateX: 0, duration: 0.22, stagger: 0.07, ease: "power2.out" },
            at + 0.02,
          );

          // Inside the screen: one swipe per onboarding page, or a scroll down the dashboard.
          const [swipe] = q("[data-swipe]");
          if (swipe) {
            const pages = swipe.children.length;
            const step = (SEG - 0.55) / pages;
            for (let p = 1; p < pages; p++) {
              tl.fromTo(
                swipe,
                { xPercent: (-100 / pages) * (p - 1) },
                { xPercent: (-100 / pages) * p, duration: step * 0.5, ease: "power2.inOut", immediateRender: false },
                at + 0.25 + step * (p - 0.35),
              );
            }
          }
          const [page] = q("[data-page]");
          if (page) {
            tl.fromTo(
              page,
              { y: 0 },
              {
                y: () => Math.min(0, (page.parentElement?.offsetHeight ?? 0) - page.offsetHeight),
                duration: SEG * 0.45,
                ease: "power1.inOut",
              },
              at + 0.35,
            );
          }

          if (i < last) {
            tl.to(q("[data-copy]"), { y: -140, autoAlpha: 0, duration: 0.22, ease: "power2.in" }, end - 0.44)
              .to(device, { rotateY: -92, x: () => -window.innerWidth * 0.1, z: -300, duration: 0.24, ease: "power2.in" }, end - 0.44)
              .to(q("[data-glow], [data-word]"), { opacity: 0, duration: 0.2 }, end - 0.35)
              .to(chapter, { autoAlpha: 0, duration: 0.02 }, end - 0.2);
          }
        });

        const follow = ScrollTrigger.create({
          trigger: root,
          start: "top top",
          end: () => `+=${LENGTH * window.innerHeight}`,
          onUpdate: (self) =>
            setActive(Math.max(0, Math.min(last, Math.floor((self.progress * LENGTH - INTRO + 0.25) / SEG)))),
        });
        onCleanup(() => follow.kill());
      },
    [],
  );

  return (
    <Scene
      id="app-stories"
      enter={enter}
      hold={hold}
      length={LENGTH}
      build={build}
      className="bg-[#060818] text-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden cine:p-0"
    >
      <Letterbox at={INTRO} />
      <div
        data-title
        className="max-w-7xl mx-auto mb-12 text-center cine:absolute cine:inset-4 cine:mb-0 cine:flex cine:flex-col cine:items-center cine:justify-center"
      >
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-indigo-200 text-xs font-bold uppercase tracking-widest mb-5">
          <Smartphone className="w-3.5 h-3.5 text-amber-400" />
          <span>App Stories</span>
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold max-w-6xl cine:text-[clamp(2.4rem,7.4vw,7rem)] cine:leading-[1]">
          Every app starts as somebody&apos;s problem
        </h2>
      </div>

      {appStories.map((story, i) => (
        <article
          key={story.id}
          data-chapter
          className="relative py-10 cine:py-0 cine:absolute cine:inset-0"
        >
          <div
            data-glow
            aria-hidden
            className="absolute inset-0"
            style={{ background: `radial-gradient(circle at 68% 48%, ${story.glow}, transparent 58%)` }}
          />
          <div
            data-word
            aria-hidden
            className="hidden cine:block absolute left-0 bottom-[-1vw] whitespace-nowrap font-display font-extrabold leading-none text-[19vw] text-white/[0.045] pointer-events-none"
          >
            {story.name}
          </div>
          <div className="relative max-w-7xl 2xl:max-w-[1500px] mx-auto grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-14 items-center cine:h-full cine:px-4 cine:sm:px-6 cine:lg:px-8 cine:pt-20 cine:pb-6 cine:lg:pt-0 cine:lg:pb-0 cine:grid-rows-[1fr_auto] cine:lg:grid-rows-1">
            <div data-copy className="cine:max-lg:row-start-2 [perspective:900px]">
              <div data-line className="flex items-center gap-3 mb-2 lg:mb-4 text-xs font-mono font-semibold uppercase tracking-widest">
                <span className="text-amber-300">0{i + 1}</span>
                <span className="text-indigo-200">{story.type}</span>
              </div>
              <h3 className="text-2xl font-extrabold mb-3 lg:mb-6 cine:text-[clamp(1.9rem,4.6vw,4.4rem)] cine:leading-[1]">
                {story.name}
              </h3>
              <p data-line className="text-sm sm:text-base text-slate-300 leading-relaxed mb-2.5 lg:mb-4 lg:text-lg">
                <span className="block text-[11px] font-bold uppercase tracking-widest text-rose-300 mb-1">The problem</span>
                {story.problem}
              </p>
              <p data-line className="text-sm sm:text-base text-white leading-relaxed mb-4 lg:mb-7 lg:text-lg">
                <span className="block text-[11px] font-bold uppercase tracking-widest text-emerald-300 mb-1">What we built</span>
                {story.build}
              </p>
              <div data-line className="flex flex-wrap gap-2">
                {story.tags.map((t) => (
                  <span key={t} className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-slate-100">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative h-[360px] sm:h-[460px] cine:h-full cine:min-h-0 cine:lg:h-[76vh] [perspective:1700px]">
              <Devices story={story} active={active === i} />
            </div>
          </div>
        </article>
      ))}
    </Scene>
  );
}
