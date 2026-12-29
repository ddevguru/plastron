import { scrollToY } from "@/components/motion/gsap";

/**
 * Keyboard access for pinned scenes: when focus lands inside step N, scroll to the moment
 * where that step is on screen. `at` returns the position in screens from the scene start.
 */
export function followFocus(
  root: HTMLElement,
  selector: string,
  at: (index: number) => number,
) {
  const onFocus = (e: FocusEvent) => {
    const target = e.target as HTMLElement;
    if (!target.matches(":focus-visible")) return;
    const step = target.closest(selector);
    const index = Array.from(root.querySelectorAll(selector)).indexOf(step as Element);
    if (index >= 0) scrollToY(sceneTop(root) + at(index) * window.innerHeight, true);
  };
  root.addEventListener("focusin", onFocus);
  return () => root.removeEventListener("focusin", onFocus);
}

export const sceneTop = (root: HTMLElement) =>
  root.getBoundingClientRect().top + window.scrollY;
