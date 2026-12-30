"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Maximize2, Pause, Play } from "lucide-react";
import type { Shot } from "@/lib/films";
import { fullScreen, small } from "@/lib/photo";
import { Making } from "@/components/film/making";
import { Screen } from "@/components/film/screen";
import { clipOf } from "@/lib/projects";

interface FilmPlayerProps {
  shots: Shot[];
  /** Always on screen, top left: where am I. */
  heading: ReactNode;
  /** Buttons next to the caption. */
  actions?: ReactNode;
  /** Not the first section of its page: keeps clear of the back-to-top button. */
  inPage?: boolean;
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/**
 * A silent, captioned film made of short shots. It starts by itself, can be paused, and every
 * chapter can be opened from the timeline. It rests while it is off screen, and with reduced
 * motion it waits for the visitor to press play. Styles: "Film" in globals.css.
 */
export function FilmPlayer({ shots, heading, actions, inPage }: FilmPlayerProps) {
  const root = useRef<HTMLDivElement>(null);
  const bars = useRef<Array<HTMLSpanElement | null>>([]);
  const time = useRef<HTMLSpanElement>(null);
  const elapsed = useRef(0);
  const [index, setIndex] = useState(0);
  const [before, setBefore] = useState<number | null>(null);
  const [take, setTake] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [canExpand, setCanExpand] = useState(false);
  const running = playing && onScreen;
  const total = shots.reduce((sum, s) => sum + s.seconds, 0);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setCanExpand(document.fullscreenEnabled);
    let inView = false;
    const update = () => setOnScreen(inView && !document.hidden);
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        update();
      },
      { threshold: 0.25 },
    );
    io.observe(root.current!);
    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  const open = useCallback(
    (next: number) => {
      elapsed.current = 0;
      if (next === index) setTake((t) => t + 1);
      else {
        setBefore(index);
        setIndex(next);
      }
    },
    [index],
  );

  // The clock writes straight to the page, so React only renders when the shot changes.
  useEffect(() => {
    const start = shots.slice(0, index).reduce((sum, s) => sum + s.seconds, 0);
    const draw = () => {
      const { seconds } = shots[index];
      bars.current.forEach((bar, i) => {
        const p = i < index ? 1 : i > index ? 0 : Math.min(1, elapsed.current / seconds);
        if (bar) bar.style.transform = `scaleX(${p})`;
      });
      if (time.current) time.current.textContent = clock(start + elapsed.current);
    };
    draw();
    if (!running) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      elapsed.current += Math.min(0.1, (now - last) / 1000);
      last = now;
      draw();
      if (elapsed.current >= shots[index].seconds) open((index + 1) % shots.length);
      else frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [index, take, running, shots, open]);

  const expand = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void root.current?.requestFullscreen().catch(() => {});
  };

  const shot = shots[index];
  const upNext = (index + 1) % shots.length;
  const layers = Array.from(new Set([before, upNext, index].filter((i): i is number => i !== null)));

  return (
    <div
      ref={root}
      data-film-player
      data-playing={running}
      className="film relative w-full h-[100svh] min-h-[600px] overflow-hidden bg-[#05061a] text-white"
    >
      <div aria-hidden className="absolute inset-0">
        {layers.map((i) => (
          <div
            key={`${i}-${take}`}
            className={`film-layer ${
              i === index ? `film-shown film-wipe-${i % 4} z-[2]` : i === before ? "film-shown z-[1]" : "opacity-0"
            }`}
          >
            <Picture shot={shots[i]} on={i === index} running={running} />
          </div>
        ))}
      </div>
      <div
        className={`absolute inset-0 z-[3] pointer-events-none ${
          shot.screen
            ? "bg-[linear-gradient(to_top,rgba(5,6,26,0.92)_40%,transparent_52%)] lg:bg-[linear-gradient(to_right,rgba(5,6,26,0.8),rgba(5,6,26,0.45)_30%,transparent_44%)]"
            : "bg-[linear-gradient(to_top,rgba(5,6,26,0.94),rgba(5,6,26,0.55)_38%,transparent_64%,rgba(5,6,26,0.6))] lg:bg-[linear-gradient(to_top,rgba(5,6,26,0.9),transparent_45%,transparent_80%,rgba(5,6,26,0.55)),linear-gradient(to_right,rgba(5,6,26,0.86),rgba(5,6,26,0.6)_32%,transparent_62%)]"
        }`}
      />

      <div className="relative z-[4] h-full max-w-[1500px] mx-auto px-4 sm:px-8 pt-24 lg:pt-28 pb-5 lg:pb-7 flex flex-col">
        <div>{heading}</div>

        <div className="mt-auto lg:max-w-[46%]">
          <div key={`${index}-${take}`} aria-hidden data-caption>
            <p className="film-line inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-widest text-amber-300 mb-3">
              <span className="font-mono">{String(index + 1).padStart(2, "0")}</span>
              <span className="h-px w-8 bg-amber-300/70" />
              {shot.chapter}
            </p>
            <p className={`film-line font-display font-extrabold tracking-tight mb-3 lg:mb-4 ${
                shot.title.length > 60
                  ? "leading-[1.22] text-[clamp(1.25rem,2.1vw,2.3rem)]"
                  : shot.title.length > 32
                    ? "leading-[1.1] text-[clamp(1.6rem,2.8vw,3rem)]"
                    : "leading-[1.06] text-[clamp(1.75rem,3.6vw,3.7rem)]"
              }`}>
              {shot.title}
            </p>
            {shot.text && (
              <p className="film-line text-base lg:text-xl text-slate-100 leading-relaxed max-w-2xl">{shot.text}</p>
            )}
            {shot.chips && (
              <p className="film-line flex flex-wrap gap-2.5">
                {shot.chips.map((chip) => (
                  <span key={chip} className="px-4 py-2 rounded-full bg-emerald-400/20 border border-emerald-300/40 text-sm font-bold text-emerald-100">
                    {chip}
                  </span>
                ))}
              </p>
            )}
          </div>
          {(actions || shot.link) && (
            <div className="film-actions flex flex-wrap gap-2.5 lg:gap-3 mt-5 lg:mt-7">
              {actions}
              {shot.link && (
                <Link
                  href={shot.link.href}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 font-semibold transition-colors"
                >
                  {shot.link.label}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          )}
        </div>

        <div className={`mt-5 lg:mt-8 flex items-center gap-3 lg:gap-5 ${inPage ? "pr-14 min-[1660px]:pr-0" : ""}`}>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause film" : "Play film"}
            className="w-12 h-12 shrink-0 rounded-full bg-white text-indigo-700 flex items-center justify-center hover:bg-indigo-50 transition-colors cursor-pointer"
          >
            {playing ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
          </button>
          <div className="flex-1 flex gap-1.5 lg:gap-2.5">
            {shots.map((s, i) => (
              <button
                key={s.chapter}
                type="button"
                onClick={() => open(i)}
                aria-label={`Chapter ${i + 1}: ${s.chapter}`}
                aria-current={i === index ? "step" : undefined}
                className="group flex-1 min-w-0 py-3 text-left cursor-pointer"
              >
                <span className="block h-1 rounded-full bg-white/25 group-hover:bg-white/40 overflow-hidden transition-colors">
                  <span
                    ref={(el) => {
                      bars.current[i] = el;
                    }}
                    style={{ transform: "scaleX(0)" }}
                    className="block h-full origin-left bg-gradient-to-r from-indigo-400 to-amber-300"
                  />
                </span>
                <span className={`hidden lg:block mt-2 text-xs font-semibold truncate ${i === index ? "text-white" : "text-slate-300"}`}>
                  {s.chapter}
                </span>
              </button>
            ))}
          </div>
          <span className="hidden sm:block shrink-0 font-mono text-xs text-slate-200 tabular-nums">
            <span ref={time}>0:00</span> / {clock(total)}
          </span>
          {canExpand && (
            <button
              type="button"
              onClick={expand}
              aria-label="Full screen"
              className="w-10 h-10 shrink-0 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* The whole story as text, for screen readers and search engines */}
      <ol className="sr-only">
        {shots.map((s) => (
          <li key={s.chapter}>
            {s.title}. {s.text}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Picture({ shot, on, running }: { shot: Shot; on: boolean; running: boolean }) {
  if (shot.clip) return <Footage src={shot.clip} focus={shot.focus} on={on} running={running} />;
  if (shot.screen) {
    const { id, n, project } = shot.screen;
    return (
      <Screen project={project} poster={clipOf(id, n).replace(/mp4$/, "webp")}>
        <Footage src={clipOf(id, n)} on={on} running={running} />
      </Screen>
    );
  }
  if (shot.making) return <Making {...shot.making} />;
  if (shot.wall) {
    return (
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,#3730a3,#0e1138_55%,#05061a)]">
        <div className="absolute inset-x-4 top-48 sm:inset-x-8 lg:left-[46%] lg:right-[4%] lg:inset-y-0 grid grid-cols-3 gap-3 lg:gap-5 items-center">
          {shot.wall.map((src, i) => (
            <div key={src} className={`film-deal mat ${i === 1 ? "lg:-mt-16" : "lg:mt-10"}`} style={{ animationDelay: `${0.3 + i * 0.35}s` }}>
              <div className="mat-in aspect-[1/2] lg:aspect-[3/5]">
                <img src={small(src)} alt="" className="absolute inset-0 w-full h-full object-cover" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  const problem = shot.look === "problem";
  return (
    <div className={shot.studio ? "film-studio" : shot.aside ? "film-aside" : "absolute inset-0"}>
      <img
        {...fullScreen(shot.photo!)}
        alt=""
        className={`film-push absolute inset-0 w-full h-full object-cover ${problem ? "grayscale contrast-75 brightness-[0.6]" : ""}`}
      />
      {problem && <div className="absolute inset-0 bg-[#3b0d1f] mix-blend-color opacity-70" />}
    </div>
  );
}

function Footage({ src, focus, on, running }: { src: string; focus?: string; on: boolean; running: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (on && ref.current) ref.current.currentTime = 0;
  }, [on]);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (on && running) void video.play().catch(() => {});
    else video.pause();
  }, [on, running]);
  return (
    <video
      ref={ref}
      src={src}
      poster={src.replace(/\.mp4$/, ".webp")}
      muted
      loop
      playsInline
      preload="auto"
      tabIndex={-1}
      style={{ objectPosition: focus }}
      className="absolute inset-0 w-full h-full object-cover"
    />
  );
}
