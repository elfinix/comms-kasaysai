import { useLayoutEffect, type RefObject } from "react";
import { animate, stagger } from "animejs";

export function useAnimeEntrance(
  containerRef: RefObject<HTMLElement | null>,
  selector = "[data-anime]",
  deps: unknown[] = []
): void {
  useLayoutEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>(selector));
    if (targets.length === 0) return;

    // Ensure clean starting frame to prevent flicker
    for (const el of targets) {
      el.style.opacity = "0";
      el.style.transform = "translateY(10px)";
    }

    const animation = animate(targets, {
      opacity: [0, 1],
      translateY: [10, 0],
      duration: 460,
      delay: stagger(45),
      ease: "outQuint",
      onComplete: () => {
        for (const el of targets) {
          el.style.opacity = "";
          el.style.transform = "";
        }
      },
    });

    return () => {
      animation.pause();
      for (const el of targets) {
        el.style.opacity = "";
        el.style.transform = "";
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef, selector, ...deps]);
}
