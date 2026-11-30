"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "@/components/motion/Reveal";

const COLUMNS = [
  {
    title: "The house",
    links: ["The rooms", "Experiences", "Tariff", "Gallery", "Journal"],
  },
  {
    title: "Practical",
    links: ["Getting here", "What to pack", "Cancellations", "House rules"],
  },
  {
    title: "Elsewhere",
    links: ["Instagram", "Pinterest", "Tripadvisor", "Newsletter"],
  },
];

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  // The wordmark rises out of the bottom edge as the footer arrives.
  const y = useTransform(scrollYProgress, [0, 1], ["22%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0.2, 0.9], [0.25, 1]);

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-cream/10 bg-ink pt-24">
      <div className="edge">
        <div className="grid gap-12 pb-20 md:grid-cols-[1.3fr_2fr]">
          <Reveal>
            <div className="flex items-center gap-2.5">
              <span className="block h-2 w-2 rounded-full bg-ember" />
              <span className="font-display text-[0.95rem] text-cream">Emberwood</span>
            </div>
            <p className="mt-6 max-w-xs text-[0.9375rem] leading-relaxed text-cream/55">
              Ridge Road, above Sonapani. 2,140 metres, and the last four
              kilometres are unpaved on purpose.
            </p>
            <a
              href="mailto:stay@emberwood.example"
              className="mt-6 inline-block text-[0.9375rem] text-cream underline decoration-ember decoration-2 underline-offset-4"
            >
              stay@emberwood.example
            </a>
          </Reveal>

          <div className="grid gap-10 sm:grid-cols-3">
            {COLUMNS.map((col, i) => (
              <Reveal key={col.title} delay={i * 0.08}>
                <p className="eyebrow mb-6">{col.title}</p>
                <ul className="space-y-3.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#top"
                        className="group inline-flex items-center gap-2 text-[0.9375rem] text-cream/60 transition-colors duration-400 hover:text-cream"
                      >
                        <span className="h-px w-0 bg-ember transition-all duration-400 group-hover:w-4" />
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-cream/10 py-8 text-[0.8125rem] text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <span>&copy; {new Date().getFullYear()} Emberwood Homestay</span>
          <div className="flex gap-6">
            <a href="#top" className="hover:text-cream">Privacy</a>
            <a href="#top" className="hover:text-cream">Terms</a>
            <a href="#top" className="hover:text-cream">Credits</a>
          </div>
        </div>
      </div>

      {/* Oversized wordmark, scaled to meet both gutters at any width */}
      <motion.div
        style={{ y, opacity }}
        aria-hidden
        className="pointer-events-none select-none px-[var(--edge)] pb-2"
      >
        <svg
          viewBox="0 0 1000 160"
          className="block w-full overflow-visible"
          role="presentation"
        >
          <text
            x="0"
            y="128"
            textLength="1000"
            lengthAdjust="spacing"
            className="fill-cream/8 font-display"
            style={{ fontSize: 160, fontWeight: 500 }}
          >
            EMBERWOOD
          </text>
        </svg>
      </motion.div>
    </footer>
  );
}
