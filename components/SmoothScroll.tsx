"use client";

import { ReactLenis } from "lenis/react";

// Site-wide smooth scrolling with Lenis. `anchors` makes in-page links like
// "#product" glide to their section too.
export default function SmoothScroll() {
  return <ReactLenis root options={{ lerp: 0.1, anchors: true, autoRaf: true }} />;
}
