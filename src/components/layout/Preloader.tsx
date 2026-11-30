"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const EASE = [0.76, 0, 0.24, 1] as const;

/** Noir-style intro: a counter to 100, then the curtain lifts. */
export default function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const start = performance.now();
    const total = 1900;

    let frame = requestAnimationFrame(function tick(now) {
      const p = Math.min((now - start) / total, 1);
      // ease-out so the last digits slow down
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) frame = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 260);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col justify-between bg-ink edge py-10"
          exit={{ y: "-100%" }}
          transition={{ duration: 1.05, ease: EASE }}
        >
          <div className="flex items-center justify-between text-cream">
            <span className="font-display text-sm tracking-tight">Emberwood</span>
            <span className="eyebrow">Est. 2016 — 2,140 m</span>
          </div>

          <div className="flex items-end justify-between">
            <p className="eyebrow max-w-xs leading-relaxed">
              Preparing the verandah, lighting the fire
            </p>
            <span className="font-display d2 leading-none text-cream tabular-nums">
              {count}
              <span className="text-ember">%</span>
            </span>
          </div>

          <div className="mt-8 h-px w-full bg-cream/10">
            <motion.div
              className="h-full bg-ember"
              style={{ width: `${count}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
