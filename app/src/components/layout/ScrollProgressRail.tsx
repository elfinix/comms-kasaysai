import { useEffect, useRef, useState } from "react";

const PADDING_Y = 6;
const MIN_THUMB_PX = 40;

function ScrollProgressRail() {
  const thumbRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    startY: number;
    startScrollY: number;
    maxScroll: number;
    maxTravel: number;
  } | null>(null);

  const [isVisible, setIsVisible] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateThumb = () => {
      const doc = document.documentElement;
      const viewH = window.innerHeight;
      const scrollH = doc.scrollHeight;
      const maxScroll = scrollH - viewH;

      if (maxScroll <= 4) {
        setIsVisible(false);
        return;
      }

      setIsVisible(true);
      const trackH = Math.max(0, viewH - PADDING_Y * 2);
      const ratio = viewH / scrollH;
      const thumbH = Math.max(MIN_THUMB_PX, Math.round(trackH * ratio));
      const maxTravel = Math.max(1, trackH - thumbH);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const offsetY = PADDING_Y + progress * maxTravel;

      const el = thumbRef.current;
      if (el) {
        el.style.height = `${thumbH}px`;
        el.style.transform = `translate3d(0, ${offsetY}px, 0)`;
      }
    };

    const scheduleUpdate = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateThumb);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(document.documentElement);
    if (document.body) observer.observe(document.body);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isDragging) return;

    const onPointerMove = (e: PointerEvent) => {
      const drag = dragStateRef.current;
      if (!drag) return;
      const deltaY = e.clientY - drag.startY;
      const scrollDelta = (deltaY / drag.maxTravel) * drag.maxScroll;
      window.scrollTo({
        top: Math.max(0, Math.min(drag.maxScroll, drag.startScrollY + scrollDelta)),
        behavior: "instant" as ScrollBehavior,
      });
    };

    const onPointerUp = () => {
      dragStateRef.current = null;
      setIsDragging(false);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, [isDragging]);

  const handleThumbPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const viewH = window.innerHeight;
    const scrollH = document.documentElement.scrollHeight;
    const maxScroll = Math.max(1, scrollH - viewH);
    const trackH = Math.max(1, viewH - PADDING_Y * 2);
    const thumbH = thumbRef.current?.offsetHeight ?? MIN_THUMB_PX;
    const maxTravel = Math.max(1, trackH - thumbH);

    dragStateRef.current = {
      startY: e.clientY,
      startScrollY: window.scrollY,
      maxScroll,
      maxTravel,
    };
    setIsDragging(true);
  };

  const handleRailClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === thumbRef.current) return;
    const viewH = window.innerHeight;
    const scrollH = document.documentElement.scrollHeight;
    const maxScroll = Math.max(0, scrollH - viewH);
    const progress = Math.min(
      1,
      Math.max(0, (e.clientY - PADDING_Y) / Math.max(1, viewH - PADDING_Y * 2))
    );
    window.scrollTo({ top: progress * maxScroll, behavior: "smooth" });
  };

  return (
    <div
      ref={railRef}
      onClick={handleRailClick}
      aria-hidden="true"
      className={`group fixed top-0 right-0 z-40 h-screen w-3.5 bg-transparent select-none transition-opacity duration-200 ${
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div
        ref={thumbRef}
        onPointerDown={handleThumbPointerDown}
        className={`absolute top-0 right-1 rounded-full cursor-pointer transition-[width,background-color,opacity] duration-150 ${
          isDragging
            ? "w-2 bg-[#8C5C47] opacity-100"
            : "w-1.5 group-hover:w-2 bg-[#B8823A] hover:bg-[#8C5C47] opacity-85 group-hover:opacity-100"
        }`}
      />
    </div>
  );
}

export default ScrollProgressRail;
