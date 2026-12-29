"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import type Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true });

// On a slow connection this code can arrive after the 4s failsafe in app/layout.tsx has
// already shown the static page. Nobody has scrolled yet: switch the film back on.
if (typeof window !== "undefined") {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced && window.scrollY < 40) document.documentElement.classList.add("motion-on");
  window.__motionReady = true;
}

/** The page's Lenis instance, shared so scenes can move the scroll position. */
const scroller: { lenis: Lenis | null } = { lenis: null };

export function scrollToY(y: number, immediate = false) {
  if (scroller.lenis) {
    scroller.lenis.resize(); // a new page may be taller than the limit Lenis remembers
    scroller.lenis.scrollTo(y, { immediate, force: true });
  } else window.scrollTo(0, y);
}

/** Re-measures every trigger from the top of the page down, so pins add up correctly. */
export function refreshInOrder() {
  ScrollTrigger.sort((a: ScrollTrigger, b: ScrollTrigger) => {
    const [x, y] = [a.trigger, b.trigger];
    if (!x || !y || x === y) return 0;
    return x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
  });
  ScrollTrigger.refresh();
}

export { gsap, ScrollTrigger, SplitText, scroller };
