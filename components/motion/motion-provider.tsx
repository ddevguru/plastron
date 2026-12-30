"use client";

/*
 * Plastron cinematic motion layer.
 *
 * - Lenis for smooth, momentum-based wheel scrolling (native touch scrolling is kept).
 * - GSAP + ScrollTrigger for scroll-reveals, word-by-word headings, image clip/zoom,
 *   parallax backgrounds and a pinned horizontal showcase on desktop.
 * - Pinned, scroll-controlled scenes live in ./scene.tsx; content inside a [data-scene] is
 *   left alone here.
 * - Cinematic route transition: the outgoing scene recedes, two slanted sheets sweep over
 *   it, the route changes, then an iris opens onto the new page. Long jumps to #sections
 *   on the same page use the same transition instead of racing through every scene.
 * - Everything is skipped under prefers-reduced-motion. Content is only pre-hidden when
 *   the `motion-on` class is set by the inline head script (see app/layout.tsx), and the
 *   class is removed again if this provider never finishes initialising.
 *
 * Markup hooks (all optional):
 *   data-reveal="up|left|right|scale|fade"  entrance animation (siblings stagger)
 *   data-parallax="0.08"                         parallax, element must overflow its parent
 *   data-tilt                                    subtle 3D tilt on pointer hover (desktop)
 *   data-hscroll > [data-hscroll-track]          pinned horizontal scroll (desktop)
 *   data-motion-off                              opt an element out of automatic motion
 */

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, SplitText, refreshInOrder, scroller, scrollToY } from "./gsap";

// Elements that the stylesheet pre-hides while JS boots. Keep in sync with globals.css.
const HEADING_SEL = "main h1:not([data-motion-off]), main h2:not([data-motion-off])";
const PARAGRAPH_SEL = "main section p:not([data-motion-off])";
const IMAGE_SEL = "main img:not([data-motion-off])";
const REVEAL_SEL = "[data-reveal]:not([data-motion-off])";
const PARALLAX_SEL = "[data-parallax]";
const HSCROLL_SEL = "[data-hscroll]";

declare global {
  interface Window {
    __motionReady?: boolean;
  }
}

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Elements in `scope` (including itself) matching `selector`. */
function pick(scope: Element, selector: string): HTMLElement[] {
  const list = Array.from(scope.querySelectorAll<HTMLElement>(selector));
  if (scope.matches(selector)) list.unshift(scope as HTMLElement);
  return list.filter((el) => !el.closest("[data-scene]"));
}

const NAV_HEIGHT = 84;

const normalisePath = (path: string) => path.replace(/\/+$/, "") || "/";

const SHEET = {
  below: "polygon(0% 100%, 100% 125%, 100% 125%, 0% 125%)",
  full: "polygon(0% -25%, 100% 0%, 100% 125%, 0% 125%)",
};

/** The on-screen parts of the page that can be scaled without disturbing pinned stages. */
function visibleLayers() {
  return Array.from(document.querySelectorAll<HTMLElement>("main > section, .scene-canvas")).filter(
    (el) => {
      if (el.matches("[data-scene]") || el.querySelector(".pin-spacer")) return false;
      const r = el.getBoundingClientRect();
      if (r.bottom <= 0 || r.top >= window.innerHeight) return false;
      el.style.transformOrigin = `50% ${window.innerHeight / 2 - r.top}px`;
      return true;
    },
  );
}

function markExit(this: gsap.core.Tween) {
  this.targets<HTMLElement>().forEach((el) => el.setAttribute("data-exit", ""));
}

function jumpTo(section: Element) {
  scrollToY(section.getBoundingClientRect().top + window.scrollY, true);
}

export default function MotionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const overlayRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);
  const transitioning = useRef(false);
  const prevPath = useRef<string | null>(null);
  /** Where each page was left, so Back returns to the same moment of the film. */
  const leftAt = useRef(new Map<string, number>());
  const wentBack = useRef(false);

  useEffect(() => {
    const onPop = () => {
      // A #link on the same page fires popstate too, but is not a way back.
      wentBack.current = normalisePath(window.location.pathname) !== normalisePath(prevPath.current ?? "");
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  /* ---------- Smooth scrolling (Lenis) driven by GSAP's ticker ---------- */
  useEffect(() => {
    if (prefersReduced()) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      anchors: true, // smooth in-page #links
    });
    scroller.lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      scroller.lenis = null;
    };
  }, []);

  /* ---------- Cursor tilt on cards (fine pointers only) ---------- */
  useEffect(() => {
    if (
      prefersReduced() ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as Element).closest?.<HTMLElement>("[data-tilt]");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(el, {
        rotateY: px * 7,
        rotateX: -py * 7,
        transformPerspective: 1100,
        duration: 0.6,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    const onOut = (e: PointerEvent) => {
      const el = (e.target as Element).closest?.<HTMLElement>("[data-tilt]");
      if (!el) return;
      const next = e.relatedTarget as Node | null;
      if (next && el.contains(next)) return;
      gsap.to(el, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.9,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);

  /* ---------- Cinematic route transitions ---------- */
  useEffect(() => {
    let safety: number | undefined;

    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }
      const a = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;

      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (prefersReduced()) return;
      if (normalisePath(url.pathname) === normalisePath(window.location.pathname)) {
        const section = url.hash && document.getElementById(url.hash.slice(1));
        if (!section) return;
        const distance = Math.abs(section.getBoundingClientRect().top);
        // Nearby: Lenis glides there. Far away: cut, like a film would.
        if (distance < window.innerHeight * 2.5 || transitioning.current) return;
        e.preventDefault();
        e.stopPropagation();
        cover(() => {
          window.history.pushState(null, "", url.hash);
          jumpTo(section);
          finishTransition();
        });
        return;
      }
      // Direct links to files are not routes.
      if (/\.[a-z0-9]+$/i.test(url.pathname)) return;
      // Ignore extra clicks while the wipe is already running.
      if (transitioning.current) {
        e.preventDefault();
        return;
      }

      const target = url.pathname + url.search + url.hash;
      if (!overlayRef.current) return;

      // Prevents Next's <Link> from navigating itself; we navigate after the wipe.
      e.preventDefault();
      leftAt.current.set(normalisePath(window.location.pathname), window.scrollY);
      cover(() => router.push(target));

      // Safety net: never leave the overlay stuck if navigation stalls.
      window.clearTimeout(safety);
      safety = window.setTimeout(() => {
        if (transitioning.current) finishTransition();
      }, 6000);
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.clearTimeout(safety);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  /** Outgoing: what is on screen recedes while the two sheets sweep over it. */
  function cover(onCovered: () => void) {
    transitioning.current = true;
    const [lead, main] = sheets();
    // The CSS `scale` property is separate from GSAP's transforms, so scenes are undisturbed.
    gsap.to(visibleLayers(), { "--exit": 0.9, duration: 0.8, ease: "power3.in", onStart: markExit });
    gsap
      .timeline({ onComplete: onCovered })
      .set(overlayRef.current, { visibility: "visible", "--hole": "0px" }, 0)
      .fromTo(lead, { clipPath: SHEET.below }, { clipPath: SHEET.full, duration: 0.7, ease: "power4.inOut" }, 0)
      .fromTo(main, { clipPath: SHEET.below }, { clipPath: SHEET.full, duration: 0.7, ease: "power4.inOut" }, 0.13)
      .fromTo(
        markRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.45, ease: "power2.out" },
        0.4,
      );
  }

  /** Incoming: an iris opens from the centre while the new page settles from a push-in. */
  function finishTransition() {
    transitioning.current = false;
    document.querySelectorAll<HTMLElement>("[data-exit]").forEach((el) => {
      el.removeAttribute("data-exit");
      el.style.removeProperty("--exit");
    });
    const radius = Math.hypot(window.innerWidth, window.innerHeight) / 2;
    const layers = visibleLayers();
    layers.forEach((el) => el.setAttribute("data-exit", ""));
    gsap.fromTo(
      layers,
      { "--exit": 1.14 },
      {
        "--exit": 1,
        duration: 1.3,
        ease: "expo.out",
        delay: 0.2,
        onComplete: () => layers.forEach((el) => el.removeAttribute("data-exit")),
      },
    );
    gsap
      .timeline({ delay: 0.1 })
      .to(markRef.current, { opacity: 0, scale: 1.6, duration: 0.5, ease: "power2.in" }, 0)
      .to(overlayRef.current, { "--hole": `${radius + 4}px`, duration: 1, ease: "power3.inOut" }, 0.15)
      .set(overlayRef.current, { visibility: "hidden" });
  }

  function sheets() {
    return Array.from(overlayRef.current?.querySelectorAll<HTMLElement>(".motion-sheet") ?? []);
  }

  /* ---------- Per-page setup: runs before paint on every route change ---------- */
  useLayoutEffect(() => {
    const navigated = prevPath.current !== null && prevPath.current !== pathname;
    prevPath.current = pathname;

    const returnTo =
      navigated && wentBack.current ? leftAt.current.get(normalisePath(pathname)) : undefined;
    wentBack.current = false;

    if (navigated && !window.location.hash) {
      scrollToY(0, true);
    }

    if (prefersReduced()) {
      document.documentElement.classList.remove("motion-on");
      window.__motionReady = true;
      if (transitioning.current) finishTransition();
      return;
    }

    const scope: Scope = {
      ctx: gsap.context(() => {}),
      undo: [],
      introDelay: transitioning.current ? 0.45 : 0,
    };
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node instanceof Element && node.isConnected) initScope(node, scope);
        });
      }
    });

    initScope(document.body, scope);
    scope.introDelay = 0;
    observer.observe(document.body, { childList: true, subtree: true });
    refreshInOrder();
    window.__motionReady = true;

    // Pinned scenes change every section's position, so #links are resolved after setup.
    let hashFrame = 0;
    const toHash = () => {
      if (returnTo !== undefined) {
        scrollToY(returnTo, true);
        return;
      }
      const section =
        window.location.hash && document.getElementById(window.location.hash.slice(1));
      if (section) jumpTo(section);
    };
    if (window.location.hash || returnTo !== undefined) {
      hashFrame = requestAnimationFrame(() => {
        hashFrame = requestAnimationFrame(toHash);
      });
    }

    // Filters, accordions and late images change the page height: re-measure triggers.
    let resizeTimer: number | undefined;
    const main = document.querySelector("main");
    const resize = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(refreshInOrder, 200);
    });
    if (main) resize.observe(main);

    if (transitioning.current) finishTransition();

    return () => {
      cancelAnimationFrame(hashFrame);
      observer.disconnect();
      resize.disconnect();
      window.clearTimeout(resizeTimer);
      scope.ctx.revert();
      scope.undo.forEach((fn) => fn());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <>
      {children}
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="motion-overlay"
      >
        <div className="motion-sheet motion-sheet-lead" />
        <div className="motion-sheet motion-sheet-main" />
        <span ref={markRef} className="motion-overlay-mark">
          Plastron <span>E-commerce</span>
        </span>
      </div>
    </>
  );
}

type Scope = {
  ctx: gsap.Context;
  /** Undo functions that make the next setup start from untouched markup. */
  undo: Array<() => void>;
  /** Extra delay for above-the-fold content while the route wipe is clearing. */
  introDelay: number;
};

/** Claims an element so it is only ever set up once per page. */
function claim(el: HTMLElement, { undo }: Scope) {
  if (el.dataset.motion) return false;
  el.dataset.motion = "1";
  undo.push(() => delete el.dataset.motion);
  return true;
}

/** Plays immediately when `trigger` is already on screen, otherwise on scroll. */
function reveal(
  targets: gsap.TweenTarget,
  trigger: HTMLElement,
  from: gsap.TweenVars,
  to: gsap.TweenVars,
  { ctx, introDelay }: Scope,
  line = 0.9, // how far down the viewport the reveal starts
) {
  const rect = trigger.getBoundingClientRect();
  const onScreen = rect.top < window.innerHeight * line && rect.bottom > 0;
  const vars: gsap.TweenVars = { ease: "expo.out", duration: 1.1, ...to };
  if (onScreen) vars.delay = Number(vars.delay ?? 0) + introDelay;
  else vars.scrollTrigger = { trigger, start: `top ${line * 100}%`, once: true };
  ctx.add(() => {
    gsap.fromTo(targets, from, vars);
  });
}

/** Sets up every motion target inside `root` that has not been set up yet. */
function initScope(root: Element, scope: Scope) {
  const { ctx, undo } = scope;

  // Headings: word-by-word blur-and-rise. Gradient (background-clip: text) spans are
  // animated as one unit, because splitting them makes the gradient text invisible.
  pick(root, HEADING_SEL).forEach((el) => {
    if (!claim(el, scope)) return;
    // Splitting a flex heading would turn every word into a flex item and re-wrap it.
    if (getComputedStyle(el).display.includes("flex")) {
      reveal(
        el,
        el,
        { autoAlpha: 0, y: 32, filter: "blur(8px)" },
        { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1.2, clearProps: "filter,transform" },
        scope,
      );
      return;
    }
    const gradients = Array.from(el.querySelectorAll<HTMLElement>(".bg-clip-text"));
    const split = SplitText.create(el, {
      type: "words",
      wordsClass: "motion-word",
      ignore: gradients,
    });
    gradients.forEach((g) => g.classList.add("motion-word", "motion-inline"));
    const words = Array.from(el.querySelectorAll<HTMLElement>(".motion-word"));
    // Inline-block words cannot break at a hyphen; keep those inline (fade and blur only).
    words.forEach((w) => {
      if (/[-–—/]/.test(w.textContent ?? "")) w.classList.add("motion-inline");
    });
    el.style.opacity = "1"; // the container is visible; the words animate

    let restored = false;
    const restore = () => {
      if (restored) return;
      restored = true;
      gradients.forEach((g) => g.classList.remove("motion-word", "motion-inline"));
      split.revert(); // original markup back, so wrapping and selection are native
    };
    undo.push(() => {
      restore();
      el.style.removeProperty("opacity");
    });

    reveal(
      words,
      el,
      { opacity: 0, yPercent: 45, filter: "blur(8px)" },
      {
        opacity: 1,
        yPercent: 0,
        filter: "blur(0px)",
        duration: 1.2,
        stagger: 0.055,
        clearProps: "all",
        onComplete: restore,
      },
      scope,
    );
  });

  // Paragraphs: gentle fade-up.
  pick(root, PARAGRAPH_SEL).forEach((p) => {
    if (!claim(p, scope)) return;
    reveal(p, p, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0 }, scope, 0.98);
  });

  // Images: clipping-mask reveal with a settling zoom.
  pick(root, IMAGE_SEL).forEach((img) => {
    if (!claim(img, scope)) return;
    reveal(
      img,
      img.parentElement ?? img,
      { autoAlpha: 0, scale: 1.12, clipPath: "inset(10% 10% 10% 10%)" },
      {
        autoAlpha: 1,
        scale: 1,
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1.5,
        clearProps: "clipPath,transform",
      },
      scope,
    );
  });

  // Explicit reveals, with siblings staggered in order.
  pick(root, REVEAL_SEL).forEach((el) => {
    if (!claim(el, scope)) return;
    const siblings = Array.from(el.parentElement?.children ?? []).filter((c) =>
      c.hasAttribute("data-reveal"),
    );
    const index = Math.max(0, siblings.indexOf(el));
    const from: gsap.TweenVars = { autoAlpha: 0 };
    const to: gsap.TweenVars = {
      autoAlpha: 1,
      delay: (index % 3) * 0.09,
      clearProps: "transform",
    };
    switch (el.dataset.reveal) {
      case "left":
        Object.assign(from, { x: -60 });
        Object.assign(to, { x: 0 });
        break;
      case "right":
        Object.assign(from, { x: 60 });
        Object.assign(to, { x: 0 });
        break;
      case "scale":
        Object.assign(from, { scale: 0.92 });
        Object.assign(to, { scale: 1, duration: 1.4 });
        break;
      case "fade":
        break;
      default:
        Object.assign(from, { y: 56 });
        Object.assign(to, { y: 0 });
    }
    reveal(el, el, from, to, scope);
  });

  // Parallax backgrounds and product visuals.
  pick(root, PARALLAX_SEL).forEach((el) => {
    if (!claim(el, scope)) return;
    const shift = (Number(el.dataset.parallax) || 0.08) * 100;
    ctx.add(() => {
      gsap.fromTo(
        el,
        { yPercent: -shift },
        {
          yPercent: shift,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });
  });

  // Horizontal showcases: pinned on desktop when the row fits the screen height.
  // Everywhere else they stay a native, swipeable scroll row.
  pick(root, HSCROLL_SEL).forEach((wrap) => {
    const track = wrap.querySelector<HTMLElement>("[data-hscroll-track]");
    if (!track || !claim(wrap, scope)) return;
    ctx.add(() => {
      gsap.matchMedia().add("(min-width: 1024px)", () => {
        if (wrap.offsetHeight > window.innerHeight - NAV_HEIGHT) return;
        wrap.classList.add("is-pinned");
        const distance = () => Math.max(0, track.offsetWidth - wrap.clientWidth);
        // Cards turn towards the camera as they pass the centre of the screen.
        const depth = () => {
          const x = Number(gsap.getProperty(track, "x"));
          const left = wrap.getBoundingClientRect().left;
          Array.from(track.children as HTMLCollectionOf<HTMLElement>).forEach((card) => {
            const mid = left + x + card.offsetLeft - track.offsetLeft + card.offsetWidth / 2;
            const d = gsap.utils.clamp(-1, 1, mid / window.innerWidth - 0.5);
            gsap.set(card, {
              transformPerspective: 1300,
              rotateY: d * -46,
              z: -Math.abs(d) * 320,
            });
          });
        };
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          onUpdate: depth,
          scrollTrigger: {
            trigger: wrap,
            // Centre the row in the space below the navbar.
            start: () =>
              `top top+=${NAV_HEIGHT + Math.max(0, (window.innerHeight - NAV_HEIGHT - wrap.offsetHeight) / 2)}`,
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onRefresh: depth,
          },
        });

        // Keyboard users: bring a focused off-screen card into view.
        const onFocus = (e: FocusEvent) => {
          const target = e.target as HTMLElement;
          const st = tween.scrollTrigger;
          if (!st || !distance() || !target.matches(":focus-visible")) return;
          const card = target.closest<HTMLElement>("[data-hscroll-track] > *");
          if (card) {
            window.scrollTo(0, st.start + Math.min(card.offsetLeft - track.offsetLeft, distance()));
          }
        };
        track.addEventListener("focusin", onFocus);

        // Filtering changes the row length.
        const ro = new ResizeObserver(() => ScrollTrigger.refresh());
        ro.observe(track);
        return () => {
          ro.disconnect();
          track.removeEventListener("focusin", onFocus);
          wrap.classList.remove("is-pinned");
          gsap.set(track.children, { clearProps: "transform" });
        };
      });
    });
  });
}
