"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "@/components/motion/Reveal";
import { PROCESS } from "@/lib/content";

/** Four steps, drawn together by a line that fills as the section scrolls. */
export default function Process() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.7", "end 0.8"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" ref={ref} className="edge relative bg-surface py-28 md:py-40">
      <Reveal className="mb-14 flex items-center gap-4">
        <span className="eyebrow text-ember">{"// 05"}</span>
        <span className="eyebrow">Booking</span>
        <span className="hairline flex-1" />
      </Reveal>

      <Reveal className="mb-20 max-w-3xl">
        <h2 className="font-display d2 text-cream">
          Four steps, none of them a form
        </h2>
      </Reveal>

      <div className="relative">
        {/* The filling spine */}
        <div className="absolute left-0 top-0 hidden h-px w-full bg-cream/12 md:block">
          <motion.div
            style={{ scaleX: lineScale }}
            className="h-full origin-left bg-ember"
          />
        </div>

        <ol className="grid gap-x-8 gap-y-12 md:grid-cols-4">
          {PROCESS.map((step, i) => (
            <Reveal key={step.no} delay={i * 0.1}>
              <li className="border-t border-cream/12 pt-8 md:border-t-0 md:pt-10">
                <div className="mb-6 flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ember/40 text-[0.6875rem] text-ember">
                    {step.no}
                  </span>
                  <span className="hairline flex-1" />
                </div>
                <h3 className="font-display text-[1.375rem] text-cream">
                  {step.title}
                </h3>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-cream/55">
                  {step.copy}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
