"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

/**
 * Infinite ticker. The base drift runs forever; scrolling adds a velocity
 * nudge so the strip reacts to the page instead of ignoring it.
 */
export default function Marquee({
  items,
  speed = 26,
  direction = 1,
  className,
}: {
  items: string[];
  speed?: number;
  direction?: 1 | -1;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const skew = useSpring(
    useTransform(scrollYProgress, [0, 0.5, 1], [-60, 0, 60]),
    { stiffness: 120, damping: 24, mass: 0.4 },
  );

  const track = [...items, ...items];

  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      <motion.div style={{ x: skew }} className="flex">
        <motion.div
          className="flex shrink-0 items-center gap-10 pr-10"
          animate={{ x: direction > 0 ? ["0%", "-50%"] : ["-50%", "0%"] }}
          transition={{ duration: speed, ease: "linear", repeat: Infinity }}
        >
          {track.map((item, i) => (
            <span key={`${item}-${i}`} className="flex shrink-0 items-center gap-10">
              <span className="whitespace-nowrap">{item}</span>
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
            </span>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
