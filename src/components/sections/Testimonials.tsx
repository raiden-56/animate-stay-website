"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/motion/Reveal";
import { TESTIMONIALS } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const active = TESTIMONIALS[index];

  const go = (step: number) => {
    setDir(step);
    setIndex((i) => (i + step + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section className="edge relative bg-surface py-28 md:py-40">
      <Reveal className="mb-14 flex items-center gap-4">
        <span className="eyebrow text-ember">{"// 07"}</span>
        <span className="eyebrow">Guests</span>
        <span className="hairline flex-1" />
      </Reveal>

      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        {/* Portrait stack */}
        <Reveal className="order-2 lg:order-1">
          <div className="relative aspect-[4/5] max-w-sm overflow-hidden rounded-card">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={active.name}
                initial={{ opacity: 0, scale: 1.12 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.8, ease: EASE }}
                className="absolute inset-0"
              >
                <Image
                  src={active.image}
                  alt={active.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 384px"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
          </div>
        </Reveal>

        {/* Quote */}
        <div className="order-1 flex flex-col justify-between lg:order-2">
          <div className="relative min-h-[16rem] md:min-h-[20rem]">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={active.name}
                initial={{ opacity: 0, y: dir * 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: dir * -28 }}
                transition={{ duration: 0.65, ease: EASE }}
              >
                <p className="font-display text-[clamp(1.5rem,3.4vw,2.75rem)] leading-[1.15] text-cream">
                  &ldquo;{active.quote}&rdquo;
                </p>
                <footer className="mt-10 flex items-center gap-4">
                  <span className="block h-px w-10 bg-ember" />
                  <span className="text-[0.9375rem] text-cream">{active.name}</span>
                  <span className="eyebrow">{active.role}</span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-12 flex items-center justify-between border-t border-cream/12 pt-8">
            <span className="font-display text-sm text-cream/50 tabular-nums">
              {String(index + 1).padStart(2, "0")}
              <span className="text-cream/25"> / {String(TESTIMONIALS.length).padStart(2, "0")}</span>
            </span>

            <div className="flex gap-3">
              {[-1, 1].map((step) => (
                <button
                  key={step}
                  onClick={() => go(step)}
                  aria-label={step === -1 ? "Previous guest" : "Next guest"}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/15 text-cream/60 transition-colors duration-400 hover:border-ember hover:bg-ember hover:text-cream"
                >
                  {step === -1 ? "←" : "→"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
