"use client";

import Marquee from "@/components/motion/Marquee";
import { TICKER } from "@/lib/content";

/** Running strip between hero and manifesto. Scroll nudges it sideways. */
export default function Ticker() {
  return (
    <section className="relative border-y border-cream/10 bg-surface py-6">
      <Marquee
        items={TICKER}
        speed={34}
        className="font-display text-[clamp(1.1rem,2.4vw,1.9rem)] text-cream/80"
      />
    </section>
  );
}
