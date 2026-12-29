"use client";

/*
 * Scroll scenes.
 *
 * A Scene is <section> > .scene-stage (what GSAP pins) > .scene-canvas (what moves).
 *
 * - `length` > 0: the stage is pinned for that many screens and `build` fills a scrubbed
 *   timeline whose unit is ONE SCREEN of scroll (a tween at 0.5 starts half a screen in).
 * - `length` = 0: a "flow" scene. Tall content scrolls normally with scrubbed depth effects.
 * - `hold`: after its own story the scene stays pinned for one more screen, while the next
 *   scene opens on top of it.
 * - `enter`: how this scene opens over the held scene before it. The canvas is
 *   counter-scrolled so it stands still on screen while a clip-path mask grows.
 *
 * Everything is driven by scroll position, so scrolling back plays it in reverse.
 * Without the `motion-on` class (reduced motion, no JS) or on very short screens nothing
 * here runs and the sections are a normal, static page. See "Scenes" in globals.css.
 */

import { useLayoutEffect, useRef, type DependencyList, type ReactNode } from "react";
import { gsap, ScrollTrigger, SplitText } from "./gsap";

export const SCENE_MEDIA = "(min-height: 600px)";

export type Enter = "circle" | "frame" | "diagonal" | "split" | "diamond" | "rise";

/** Mask shapes in px. w/h: viewport, full: canvas height (may be taller than the viewport). */
const MASKS: Record<
  Exclude<Enter, "rise">,
  (p: number, w: number, h: number, full: number) => string
> = {
  circle: (p, w, h) =>
    `circle(${Math.pow(p, 1.5) * Math.hypot(w, h) * 0.52}px at ${w / 2}px ${h / 2}px)`,
  frame: (p, w, h, full) => {
    const q = 1 - Math.pow(p, 1.3);
    return `inset(${(q * h) / 2}px ${(q * w) / 2}px ${full - h + (q * h) / 2}px ${(q * w) / 2}px round ${q * 48}px)`;
  },
  diagonal: (p, w, h) => {
    const x = p * (w + h * 0.5);
    return `polygon(0px 0px, ${x}px 0px, ${x - h * 0.5}px ${h}px, ${-h * 0.5}px ${h}px)`;
  },
  split: (p, w, h, full) =>
    `inset(0px ${((1 - p) * w) / 2}px ${full - h}px ${((1 - p) * w) / 2}px)`,
  diamond: (p, w, h) => {
    const r = Math.pow(p, 1.3) * (w + h) * 0.52;
    return `polygon(${w / 2}px ${h / 2 - r}px, ${w / 2 + r}px ${h / 2}px, ${w / 2}px ${h / 2 + r}px, ${w / 2 - r}px ${h / 2}px)`;
  },
};

export interface SceneTools {
  tl: gsap.core.Timeline;
  root: HTMLElement;
  canvas: HTMLElement;
  length: number;
  one: (selector: string) => HTMLElement;
  all: (selector: string) => HTMLElement[];
  /** Splits text into animatable characters (gradient words stay whole). */
  chars: (el: Element) => HTMLElement[];
  onCleanup: (fn: () => void) => void;
}

export type SceneBuild = (tools: SceneTools) => void;

/** Position of `el` inside `root`, ignoring transforms. */
function offsetIn(el: HTMLElement, root: HTMLElement) {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== root) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
    if (node && !root.contains(node)) break;
  }
  return { x, y };
}

/** gradient text (background-clip) must not be split, or the gradient disappears */
function splitChars(el: Element, onCleanup: (fn: () => void) => void) {
  const whole = Array.from(el.querySelectorAll<HTMLElement>(".bg-clip-text"));
  const split = SplitText.create(el, {
    type: "words,chars",
    charsClass: "motion-char",
    ignore: whole,
  });
  whole.forEach((w) => w.classList.add("motion-char"));
  onCleanup(() => {
    whole.forEach((w) => w.classList.remove("motion-char"));
    split.revert();
  });
  return Array.from(el.querySelectorAll<HTMLElement>(".motion-char"));
}

/** Scrubbed depth effects for flow scenes, driven by data attributes. */
function flowEffects(
  root: HTMLElement,
  canvas: HTMLElement,
  chars: SceneTools["chars"],
) {
  const pageTop = () => root.getBoundingClientRect().top + window.scrollY;
  // Finish by mid-screen, and always before the scene is held and covered by the next one.
  const scrub = (el: HTMLElement, build: (tl: gsap.core.Timeline) => void, span = 0.55) => {
    const end = () => {
      const vh = window.innerHeight;
      return Math.min(
        pageTop() + offsetIn(el, root).y - vh * 0.45,
        pageTop() + root.offsetHeight - vh * 1.02,
      );
    };
    build(
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: () => end() - window.innerHeight * span,
          end,
          scrub: true,
          invalidateOnRefresh: true,
        },
      }),
    );
  };

  canvas.querySelectorAll<HTMLElement>("h2:not([data-plain])").forEach((h) => {
    const letters = chars(h);
    scrub(h, (tl) =>
      tl.fromTo(
        letters,
        { opacity: 0, yPercent: 70, rotateX: -85, transformPerspective: 600 },
        { opacity: 1, yPercent: 0, rotateX: 0, duration: 0.4, stagger: { amount: 0.6 } },
      ),
    );
  });

  // Paragraphs that light up word by word as they are read.
  canvas.querySelectorAll<HTMLElement>("[data-fill]").forEach((p) => {
    const split = SplitText.create(p, { type: "words" });
    scrub(p, (tl) =>
      tl.fromTo(
        split.words,
        { opacity: 0.14 },
        { opacity: 1, duration: 0.2, stagger: { amount: 0.8 } },
      ),
    );
  });

  // Cards and media arriving from depth.
  const depth: Record<string, gsap.TweenVars> = {
    left: { x: -220, rotateY: 38, z: -320 },
    right: { x: 220, rotateY: -38, z: -320 },
    rise: { y: 170, rotateX: -42, z: -260 },
    deal: { y: 240, rotateZ: 9, rotateY: -34, z: -420 },
  };
  canvas.querySelectorAll<HTMLElement>("[data-depth]").forEach((el) => {
    const order = Array.from(el.parentElement?.children ?? []).indexOf(el) % 4;
    const small = window.innerWidth < 768;
    const from = { ...(depth[el.dataset.depth || "rise"] ?? depth.rise) };
    if (small && typeof from.x === "number") from.x *= 0.3;
    scrub(
      el,
      (tl) =>
        tl.fromTo(
          el,
          { opacity: 0, transformPerspective: 1200, ...from },
          { opacity: 1, x: 0, y: 0, z: 0, rotateX: 0, rotateY: 0, rotateZ: 0, duration: 1 },
          small ? 0 : order * 0.18,
        ),
      0.7,
    );
  });

  // Pictures: a mask opens while the camera pulls back.
  canvas.querySelectorAll<HTMLElement>("[data-iris]").forEach((frame) => {
    const img = frame.querySelector("img");
    scrub(
      frame,
      (tl) => {
        tl.fromTo(
          frame,
          { clipPath: "inset(42% 34% 42% 34% round 40px)" },
          { clipPath: "inset(0% 0% 0% 0% round 16px)", duration: 1 },
          0,
        );
        if (img) tl.fromTo(img, { scale: 1.5 }, { scale: 1, duration: 1 }, 0);
      },
      0.8,
    );
  });

  // Continuous movement for as long as the scene is on screen.
  const through = (el: HTMLElement, from: gsap.TweenVars, to: gsap.TweenVars) =>
    gsap.fromTo(el, from, {
      ...to,
      ease: "none",
      scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
    });
  canvas.querySelectorAll<HTMLElement>("[data-turn]").forEach((el) =>
    through(
      el,
      { rotateY: -32, rotateX: 12, transformPerspective: 1100 },
      { rotateY: 32, rotateX: -12 },
    ),
  );
  canvas.querySelectorAll<HTMLElement>("[data-drift]").forEach((el) => {
    const d = Number(el.dataset.drift) || 120;
    through(el, { y: d }, { y: -d });
  });
}

/**
 * Pointer camera: [data-cam] layers follow the mouse a little, so a pinned shot never feels
 * frozen. "tilt" rotates, "pan" shifts; a "still" tilt lets go as soon as the scene scrolls.
 */
function pointerCamera(canvas: HTMLElement, root: HTMLElement) {
  const layers = Array.from(canvas.querySelectorAll<HTMLElement>("[data-cam]"));
  if (!layers.length || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const rigs = layers.map((el) => {
    const pan = el.dataset.cam === "pan";
    gsap.set(el, pan ? { scale: 1.06 } : { transformPerspective: 1400 });
    const move = (prop: string) => gsap.quickTo(el, prop, { duration: 0.9, ease: "power3.out" });
    return {
      still: el.dataset.cam === "still",
      size: pan ? 2.4 : 5,
      x: move(pan ? "xPercent" : "rotationY"),
      y: move(pan ? "yPercent" : "rotationX"),
      flip: pan ? 1 : -1,
    };
  });
  const aim = (px: number, py: number) => {
    const r = root.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    rigs.forEach((rig) => {
      const on = rig.still && r.top < -8 ? 0 : 1;
      rig.x(px * rig.size * on);
      rig.y(py * rig.size * on * rig.flip);
    });
  };
  const onMove = (e: PointerEvent) =>
    aim(e.clientX / window.innerWidth - 0.5, e.clientY / window.innerHeight - 0.5);
  const onScroll = () => {
    if (rigs.some((rig) => rig.still) && root.getBoundingClientRect().top < -8) aim(0, 0);
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => {
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("scroll", onScroll);
  };
}

interface SceneProps {
  children: ReactNode;
  id?: string;
  /** Classes for the canvas: background, padding, layout. */
  className?: string;
  length?: number;
  hold?: boolean;
  enter?: Enter;
  build?: SceneBuild;
  /** Rebuild when these change. */
  deps?: DependencyList;
}

export function Scene({
  children,
  id,
  className = "",
  length = 0,
  hold = false,
  enter,
  build,
  deps = [],
}: SceneProps) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || !document.documentElement.classList.contains("motion-on")) return;
    const stage = root.firstElementChild as HTMLElement;
    const canvas = stage.firstElementChild as HTMLElement;

    const mm = gsap.matchMedia();
    mm.add(SCENE_MEDIA, () => {
      const cleanups: Array<() => void> = [];
      const onCleanup = (fn: () => void) => cleanups.push(fn);
      const chars = (el: Element) => splitChars(el, onCleanup);
      const holding = hold ? 1 : 0;

      if (enter && enter !== "rise") {
        const mask = MASKS[enter];
        const zoom = root.querySelector<HTMLElement>("[data-enter-zoom]");
        const apply = (self: ScrollTrigger) => {
          const p = self.progress;
          const done = p >= 1;
          gsap.set(canvas, {
            y: done ? 0 : -(1 - p) * (self.end - self.start),
            clipPath: done
              ? "none"
              : mask(p, root.clientWidth, self.end - self.start, canvas.offsetHeight),
          });
          if (zoom) gsap.set(zoom, { scale: 1 + 0.5 * (1 - p) });
        };
        ScrollTrigger.create({
          trigger: root,
          start: "top bottom",
          end: "top top",
          onUpdate: apply,
          onRefresh: apply,
        });
      }

      // While held, the scene recedes into the dark behind the next one.
      const recede = (tl: gsap.core.Timeline, at: number) => {
        // Just after `at`: at time 0 it would already hide the scene this one opens over.
        tl.set(stage, { backgroundColor: "#05061a" }, at + 0.001).fromTo(
          canvas,
          { scale: 1, borderRadius: 0, transformOrigin: "50% calc(100% - 50vh)" },
          { scale: 0.88, borderRadius: 36, duration: 1 },
          at,
        );
      };

      if (length > 0) {
        root.classList.toggle("is-held", hold);
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: () => `+=${(length + holding) * window.innerHeight}`,
            pin: stage,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
        build?.({
          tl,
          root,
          canvas,
          length,
          one: (s) => canvas.querySelector<HTMLElement>(s)!,
          all: (s) => Array.from(canvas.querySelectorAll<HTMLElement>(s)),
          chars,
          onCleanup,
        });
        // Widescreen bars close in for [data-letterbox="start"] and open before the scene ends.
        canvas.querySelectorAll<HTMLElement>("[data-letterbox]").forEach((bars) => {
          tl.fromTo(
            bars.children,
            { scaleY: 0 },
            { scaleY: 1, duration: 0.35, ease: "power2.out" },
            Number(bars.dataset.letterbox),
          ).to(bars.children, { scaleY: 0, duration: 0.25, ease: "power2.in" }, length - 0.25);
        });
        const letGo = pointerCamera(canvas, root);
        if (letGo) onCleanup(letGo);
        if (hold) recede(tl, length);
        tl.set({}, {}, length + holding); // one timeline second is exactly one screen
      } else {
        if (hold) {
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root,
              start: "bottom bottom",
              end: () => `+=${window.innerHeight}`,
              pin: stage,
              pinSpacing: false,
              scrub: true,
            },
          });
          recede(tl, 0);
        }
        flowEffects(root, canvas, chars);
      }

      return () => {
        cleanups.forEach((fn) => fn());
        root.classList.remove("is-held");
      };
    });

    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return (
    <section
      ref={ref}
      id={id}
      data-scene=""
      className={`scene ${length > 0 ? "scene-pinned" : "scene-flow"}`}
    >
      <div className="scene-stage">
        <div className={`scene-canvas ${className}`}>{children}</div>
      </div>
    </section>
  );
}

/** 2.39:1 cinema bars (desktop only). `at`: when they close in, in screens. */
export function Letterbox({ at }: { at: number }) {
  return (
    <div data-letterbox={at} aria-hidden className="hidden cine:lg:block absolute inset-0 z-30 pointer-events-none">
      <div className="absolute inset-x-0 top-0 h-[8vh] bg-black origin-top" />
      <div className="absolute inset-x-0 bottom-0 h-[8vh] bg-black origin-bottom" />
    </div>
  );
}

/* ---------- Shared pieces of choreography ---------- */

/** Characters flip up into place. */
export function charsIn(
  tl: gsap.core.Timeline,
  letters: HTMLElement[],
  at: number,
  duration = 0.4,
) {
  tl.fromTo(
    letters,
    { opacity: 0, yPercent: 90, rotateX: -90, transformPerspective: 700 },
    {
      opacity: 1,
      yPercent: 0,
      rotateX: 0,
      duration: duration * 0.5,
      stagger: { amount: duration * 0.5 },
      ease: "power2.out",
    },
    at,
  );
}

const WIPES: Array<[string, string]> = [
  ["circle(0% at 68% 50%)", "circle(130% at 68% 50%)"],
  [
    "polygon(130% 0%, 130% 0%, 130% 100%, 100% 100%)",
    "polygon(0% 0%, 130% 0%, 130% 100%, -30% 100%)",
  ],
  ["inset(0% 50% 0% 50%)", "inset(0% 0% 0% 0%)"],
  ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"],
];

/** Full-screen images that wipe into each other while the camera keeps pulling back. */
export function imageWipes(
  tl: gsap.core.Timeline,
  layers: HTMLElement[],
  segment: number,
) {
  layers.forEach((layer, i) => {
    const img = layer.querySelector("img");
    const at = i * segment;
    if (i > 0) {
      const [from, to] = WIPES[(i - 1) % WIPES.length];
      tl.fromTo(
        layer,
        { clipPath: from },
        { clipPath: to, duration: segment * 0.6, ease: "power1.inOut" },
        at - segment * 0.3,
      );
    }
    if (img) {
      tl.fromTo(
        img,
        { scale: 1.5 },
        { scale: 1.02, duration: segment * 1.3 },
        Math.max(0, at - segment * 0.3),
      );
    }
  });
}

/**
 * Camera into the picture: a full-screen copy of the framed image starts exactly on top of
 * the frame, then grows until it fills the screen. Falls back to an iris if the frame is
 * not visible (phones).
 */
export function expandFromFrame(
  tl: gsap.core.Timeline,
  canvas: HTMLElement,
  frame: HTMLElement | null,
  visual: HTMLElement,
  at: number,
  duration: number,
) {
  const img = visual.querySelector("img")!;
  const measure = () => {
    // Layout offsets, so running transforms never affect the measurement.
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    const f = { width: frame?.offsetWidth ?? 0, height: frame?.offsetHeight ?? 0 };
    const { x: l, y: t } = frame ? offsetIn(frame, canvas) : { x: 0, y: 0 };
    if (f.width < 40 || t > h * 0.8) {
      return { clip: `inset(${h * 0.62}px ${w * 0.5}px ${h * 0.38}px ${w * 0.5}px round 28px)`, x: 0, y: 0, s: 1.2 };
    }
    const ratio = (img.naturalWidth || 1) / (img.naturalHeight || 1);
    const cover = (bw: number, bh: number) => Math.max(bw, bh * ratio);
    return {
      clip: `inset(${t}px ${w - l - f.width}px ${h - t - f.height}px ${l}px round 16px)`,
      x: l + f.width / 2 - w / 2,
      y: t + f.height / 2 - h / 2,
      s: cover(f.width, f.height) / cover(w, h),
    };
  };
  tl.fromTo(visual, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.03 }, at)
    .fromTo(
      visual,
      { clipPath: () => measure().clip },
      { clipPath: "inset(0px 0px 0px 0px round 0px)", duration, ease: "power2.inOut" },
      at,
    )
    .fromTo(
      img,
      { x: () => measure().x, y: () => measure().y, scale: () => measure().s },
      { x: 0, y: 0, scale: 1, duration, ease: "power2.inOut" },
      at,
    );
  return at + duration;
}
