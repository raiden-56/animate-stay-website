"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import Reveal from "@/components/motion/Reveal";
import { EXPERIENCES } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Numbered list where hovering a row floats that row's photograph next to the
 * cursor. The signature interaction from the Noir reference.
 */
export default function Experiences() {
  const [active, setActive] = useState<number | null>(null);
  const zone = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 180, damping: 22, mass: 0.5 });
  const y = useSpring(my, { stiffness: 180, damping: 22, mass: 0.5 });

  return (
    <section id="experiences" className="edge relative bg-surface py-28 md:py-40">
      <Reveal className="mb-14 flex items-center gap-4">
        <span className="eyebrow text-ember">{"// 03"}</span>
        <span className="eyebrow">What the days are made of</span>
        <span className="hairline flex-1" />
      </Reveal>

      <Reveal className="mb-20">
        <h2 className="font-display d2 max-w-3xl text-cream">
          Nothing here is compulsory
        </h2>
      </Reveal>

      <div
        ref={zone}
        className="relative"
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || !zone.current) return;
          const rect = zone.current.getBoundingClientRect();
          mx.set(e.clientX - rect.left);
          my.set(e.clientY - rect.top);
        }}
        onPointerLeave={() => setActive(null)}
      >
        {/* Cursor-following preview */}
        <motion.div
          style={{ x, y }}
          className="pointer-events-none absolute left-0 top-0 z-30 hidden lg:block"
        >
          <AnimatePresence>
            {active !== null && (
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.86, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: -2 }}
                exit={{ opacity: 0, scale: 0.86, rotate: 3 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="-translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-card"
              >
                <Image
                  src={EXPERIENCES[active].image}
                  alt=""
                  width={340}
                  height={260}
                  sizes="340px"
                  className="h-[260px] w-[340px] object-cover"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <ul className="border-t border-cream/12">
          {EXPERIENCES.map((exp, i) => (
            <Reveal key={exp.no} delay={i * 0.05} y={20}>
              <li
                onPointerEnter={() => setActive(i)}
                className="group relative border-b border-cream/12"
              >
                {/* Ember wipe that fills the row from the bottom on hover */}
                <span
                  aria-hidden
                  className="absolute inset-0 origin-bottom scale-y-0 bg-ember/8 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
                />

                <div className="relative flex flex-col gap-4 py-8 md:flex-row md:items-center md:gap-10 md:py-10">
                  <span className="eyebrow w-10 shrink-0 text-ember">{exp.no}</span>

                  <h3 className="font-display text-[clamp(1.5rem,3.4vw,2.75rem)] text-cream transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:w-[38%] md:group-hover:translate-x-4">
                    {exp.title}
                  </h3>

                  <p className="max-w-md text-[0.9375rem] leading-relaxed text-cream/55 md:flex-1">
                    {exp.copy}
                  </p>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-pill border border-cream/15 px-3 py-1 text-[0.625rem] uppercase tracking-[0.14em] text-cream/45"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cream/15 text-cream/50 transition-colors duration-500 group-hover:border-ember group-hover:bg-ember group-hover:text-cream md:flex">
                    &#8599;
                  </span>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
