"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ParallaxProps = {
  children: ReactNode;
  /** How much slower than the page the content drifts. 0.1 is subtle. */
  speed?: number;
  className?: string;
};

/**
 * Drifts a background image a little slower than the page. Put it inside a
 * `relative overflow-hidden` box with a `fill` image as its child: it is 20%
 * taller than the box, so the drift never shows an edge.
 * Works with Lenis, which scrolls the real window.
 */
export default function Parallax({
  children,
  speed = 0.1,
  className = "",
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let visible = false;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      // Distance of the box's centre from the viewport's centre.
      const offset = rect.top + rect.height / 2 - window.innerHeight / 2;
      // The wrapper overhangs by 10% of the box (1/12 of its own height) each way.
      const limit = rect.height / 12;
      const y = Math.max(-limit, Math.min(limit, -offset * speed));
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (visible && !frame) frame = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      onScroll();
    });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [speed]);

  return (
    <div
      ref={ref}
      className={`absolute inset-x-0 -top-[10%] -bottom-[10%] will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
