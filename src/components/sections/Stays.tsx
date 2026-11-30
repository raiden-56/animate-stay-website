"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { STAYS } from "@/lib/content";

/**
 * Sticky card stack. Each room pins to the viewport and shrinks slightly as
 * the next one slides over it, so the four rooms deal like a deck of cards.
 */
export default function Stays() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <section id="stays" className="relative bg-ink pt-28 md:pt-40">
      <div className="edge">
        <Reveal className="mb-14 flex items-center gap-4">
          <span className="eyebrow text-ember">{"// 02"}</span>
          <span className="eyebrow">The rooms</span>
          <span className="hairline flex-1" />
        </Reveal>

        <div className="mb-20 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display d2 max-w-2xl text-cream">
            Six rooms, each one
            <br />
            named for what it does
          </h2>
          <p className="max-w-xs text-[0.95rem] leading-relaxed text-cream/55">
            No room numbers, no floor plans that repeat. Rates are per night and
            include breakfast at the kitchen table.
          </p>
        </div>
      </div>

      <div ref={container} className="relative">
        {STAYS.map((stay, i) => (
          <StayCard
            key={stay.no}
            stay={stay}
            index={i}
            total={STAYS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}

function StayCard({
  stay,
  index,
  total,
  progress,
}: {
  stay: (typeof STAYS)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Shrink this card away as the remaining cards scroll over it.
  const targetScale = 1 - (total - index) * 0.035;
  const scale = useTransform(
    progress,
    [index / total, 1],
    [1, targetScale],
  );

  // Independent image parallax inside the pinned frame.
  const { scrollYProgress: local } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(local, [0, 1], ["-12%", "12%"]);

  return (
    <div
      ref={cardRef}
      className="sticky top-0 flex h-svh min-h-[620px] items-center justify-center px-[var(--edge)]"
    >
      <motion.article
        style={{ scale, top: `calc(-2vh + ${index * 22}px)` }}
        className="relative grid w-full max-w-6xl origin-top overflow-hidden rounded-card border border-cream/10 bg-surface will-change-transform md:grid-cols-2"
      >
        {/* Image half */}
        <div className="relative h-56 overflow-hidden sm:h-72 md:h-[520px]">
          <motion.div
            style={{ y: imageY, height: "124%", top: "-12%" }}
            className="absolute inset-x-0 will-change-transform"
          >
            <Image
              src={stay.image}
              alt={stay.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
          <span className="absolute left-6 top-6 font-display text-sm text-cream/80">
            {stay.no}
          </span>
        </div>

        {/* Copy half */}
        <div className="flex flex-col justify-between gap-8 p-7 sm:p-10 md:p-12">
          <div>
            <h3 className="font-display text-[clamp(1.6rem,3vw,2.6rem)] text-cream">
              {stay.name}
            </h3>
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-cream/60">
              {stay.blurb}
            </p>

            <ul className="mt-8 flex flex-wrap gap-2">
              {stay.specs.map((spec) => (
                <li
                  key={spec}
                  className="rounded-pill border border-cream/15 px-3.5 py-1.5 text-[0.6875rem] uppercase tracking-[0.12em] text-cream/55"
                >
                  {spec}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-end justify-between gap-6 border-t border-cream/10 pt-6">
            <div>
              <p className="eyebrow mb-1.5">From</p>
              <p className="font-display text-2xl text-cream">
                <span className="text-ember">&#8377;</span> {stay.price}
                <span className="ml-1.5 text-sm text-cream/40">/ night</span>
              </p>
            </div>
            <Button variant="ghost">Enquire</Button>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
