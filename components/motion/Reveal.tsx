"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

type Variant = "up" | "fade" | "wipe" | "left" | "right";

type RevealProps = {
  children: ReactNode;
  /** Which entrance to play. The CSS lives in app/globals.css under "Reveal". */
  variant?: Variant;
  /** Delay in ms, for staggering items in a list. */
  delay?: number;
  as?: "div" | "li" | "section" | "span" | "p" | "dl";
  className?: string;
  style?: CSSProperties;
};

// One observer for the whole page: each element is shown once, then dropped.
let observer: IntersectionObserver | null = null;

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer?.unobserve(entry.target);
          }
        }
      },
      // Start a little before the element is fully in view.
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
  }
  return observer;
}

/**
 * Fades or wipes its content in when it scrolls into view. The content is in
 * the server HTML as usual; only the class that plays the animation is added here.
 * Don't use it on a page's hero headline or main image (it would delay LCP):
 * use the CSS-only `hero-in` classes for those.
 */
export default function Reveal({
  children,
  variant = "up",
  delay = 0,
  as = "div",
  className,
  style,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as ElementType;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = getObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  return (
    <Tag
      ref={ref}
      data-reveal={variant}
      className={className}
      style={
        delay
          ? ({ ...style, "--reveal-delay": `${delay}ms` } as CSSProperties)
          : style
      }
    >
      {children}
    </Tag>
  );
}
