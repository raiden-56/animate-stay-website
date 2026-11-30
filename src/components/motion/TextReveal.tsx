"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

type Props = {
  text: string;
  className?: string;
  /** Split into words instead of whole lines. */
  by?: "line" | "word";
  delay?: number;
};

/**
 * Masked reveal: each line/word sits in an overflow-hidden box and slides up
 * from below the mask. This is the headline treatment used across the site.
 */
export default function TextReveal({
  text,
  className,
  by = "line",
  delay = 0,
}: Props) {
  const parts = by === "line" ? text.split("\n") : text.split(" ");

  return (
    <span className={className}>
      {parts.map((part, i) => (
        <span
          key={`${part}-${i}`}
          className={
            by === "line"
              ? "block overflow-hidden pb-[0.12em]"
              : "inline-block overflow-hidden pb-[0.12em] align-bottom"
          }
        >
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{
              duration: 1.05,
              delay: delay + i * (by === "line" ? 0.1 : 0.045),
              ease: EASE,
            }}
          >
            {part}
            {by === "word" && "\u00A0"}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
