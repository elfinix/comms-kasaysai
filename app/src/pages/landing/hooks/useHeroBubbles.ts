import { useEffect, type RefObject } from "react";

const BUBBLE_COLORS = [
  "rgba(1, 97, 128, 0.24)",   // Deep teal
  "rgba(74, 140, 176, 0.26)", // Steel blue
  "rgba(140, 92, 71, 0.22)",  // Terracotta
  "rgba(184, 132, 60, 0.22)", // Warm ochre
];

export function useHeroBubbles(
  sectionRef: RefObject<HTMLElement | null>,
  layerRef: RefObject<HTMLDivElement | null>
): void {
  useEffect(() => {
    const section = sectionRef.current;
    const layer = layerRef.current;
    if (!section || !layer) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || isCoarsePointer) return;

    let lastSpawnTime = 0;
    let lastX = -999;
    let lastY = -999;

    const spawnBubble = (x: number, y: number) => {
      const bubble = document.createElement("span");
      const size = 6 + Math.random() * 9; // 6px – 15px
      const driftX = (Math.random() - 0.5) * 26;
      const riseY = 20 + Math.random() * 24;
      const duration = 700 + Math.random() * 350;
      const color = BUBBLE_COLORS[Math.floor(Math.random() * BUBBLE_COLORS.length)];
      const isRing = Math.random() > 0.45;

      bubble.className =
        "ks-hero-bubble pointer-events-none absolute rounded-full will-change-transform";
      bubble.style.left = `${x}px`;
      bubble.style.top = `${y}px`;
      bubble.style.width = `${size}px`;
      bubble.style.height = `${size}px`;
      bubble.style.setProperty("--bx", `${driftX.toFixed(1)}px`);
      bubble.style.setProperty("--by", `${riseY.toFixed(1)}px`);
      bubble.style.setProperty("--bd", `${duration.toFixed(0)}ms`);

      if (isRing) {
        bubble.style.border = `1.5px solid ${color}`;
        bubble.style.backgroundColor = "rgba(255, 255, 255, 0.25)";
      } else {
        bubble.style.backgroundColor = color;
      }

      bubble.addEventListener("animationend", () => bubble.remove(), { once: true });
      layer.appendChild(bubble);

      // Safety cap so rapid movement never leaves stale nodes
      if (layer.childElementCount > 26) {
        layer.firstElementChild?.remove();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      const rect = section.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const dist = Math.hypot(x - lastX, y - lastY);
      if (now - lastSpawnTime < 65 || dist < 18) return;

      lastSpawnTime = now;
      lastX = x;
      lastY = y;
      spawnBubble(x, y);
    };

    section.addEventListener("pointermove", onPointerMove);
    return () => {
      section.removeEventListener("pointermove", onPointerMove);
      layer.replaceChildren();
    };
  }, [sectionRef, layerRef]);
}
