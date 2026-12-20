import { useEffect, type RefObject } from "react";
import { animate, stagger } from "animejs";

export function useAnimeEntrance(
  containerRef: RefObject<HTMLElement | null>,
  selector = "[data-anime]",
  deps: unknown[] = []
): void {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const targets = root.querySelectorAll(selector);
    if (targets.length === 0) return;

    const animation = animate(targets, {
      opacity: [0, 1],
      translateY: [18, 0],
      duration: 520,
      delay: stagger(65),
      ease: "outCubic",
    });

    return () => {
      animation.pause();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef, selector, ...deps]);
}
