"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { stagger, staggerChild } from "@/components/motion/Reveal";
import { PARTNERS } from "@/lib/interstellar";

function Stars({ rating }: { rating: number }) {
  const id = useId();
  return (
    <div className="flex gap-1" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => {
        // 1 = full, 0.5 = half, 0 = empty
        const fill = Math.max(0, Math.min(1, rating - i));
        return (
          <svg key={i} viewBox="0 0 20 20" className="h-3.5 w-3.5">
            <defs>
              <linearGradient id={`${id}-${i}`}>
                <stop offset={`${fill * 100}%`} stopColor="#fff" />
                <stop offset={`${fill * 100}%`} stopColor="rgba(255,255,255,0.25)" />
              </linearGradient>
            </defs>
            <path
              fill={`url(#${id}-${i})`}
              d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8L10 1.5z"
            />
          </svg>
        );
      })}
    </div>
  );
}

export default function Partners() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-16 pt-4 sm:px-10 md:pb-20">
      <motion.ul
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-10% 0px" }}
        className="grid grid-cols-2 gap-y-12 md:grid-cols-4"
      >
        {PARTNERS.map((p) => (
          <motion.li
            key={p.name}
            variants={staggerChild}
            className="flex flex-col items-center gap-3 text-center"
          >
            <span className={`text-white ${p.mark}`}>{p.name}</span>
            <Stars rating={p.rating} />
            <span className="text-xs text-white/45">{p.date}</span>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
