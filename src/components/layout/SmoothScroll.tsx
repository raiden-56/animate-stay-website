"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

/** Inertial scrolling. Everything scroll-linked on the page rides on this. */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.085,
        duration: 1.25,
        smoothWheel: true,
        wheelMultiplier: 0.95,
      }}
    >
      {children}
    </ReactLenis>
  );
}
