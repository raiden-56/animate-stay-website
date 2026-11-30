"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/motion/Reveal";
import { FAQS } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="edge relative bg-ink py-28 md:py-40">
      <Reveal className="mb-14 flex items-center gap-4">
        <span className="eyebrow text-ember">{"// 08"}</span>
        <span className="eyebrow">Before you come</span>
        <span className="hairline flex-1" />
      </Reveal>

      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <h2 className="font-display d2 text-cream lg:sticky lg:top-32">
            Questions,
            <br />
            answered plainly
          </h2>
        </Reveal>

        <div className="border-t border-cream/12">
          {FAQS.map((faq, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={faq.q} delay={i * 0.04} y={16}>
                <div className="border-b border-cream/12">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-6 py-7 text-left"
                  >
                    <span
                      className={`font-display text-[1.0625rem] transition-colors duration-400 sm:text-[1.25rem] ${
                        isOpen ? "text-ember" : "text-cream group-hover:text-cream/70"
                      }`}
                    >
                      {faq.q}
                    </span>

                    {/* Plus that rotates into a minus */}
                    <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cream/15">
                      <span className="absolute h-px w-3.5 bg-cream/70" />
                      <motion.span
                        animate={{ rotate: isOpen ? 0 : 90, opacity: isOpen ? 0 : 1 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="absolute h-px w-3.5 bg-cream/70"
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.55, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-xl pb-8 text-[0.9375rem] leading-relaxed text-cream/55">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
