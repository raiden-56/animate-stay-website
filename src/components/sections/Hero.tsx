"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import TextReveal from "@/components/motion/TextReveal";
import Button from "@/components/ui/Button";
import { HERO_IMG } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // The photograph sinks and darkens while the copy lifts away faster.
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const veil = useTransform(scrollYProgress, [0, 1], [0.45, 0.9]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-55%"]);
  const copyFade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate flex h-[100svh] min-h-[640px] flex-col justify-end overflow-hidden"
    >
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src={HERO_IMG}
          alt="Mist moving through the forest below the house at first light"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <motion.div
        style={{ opacity: veil }}
        className="absolute inset-0 z-0 bg-ink"
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-ink via-ink/25 to-ink/70" />

      <motion.div style={{ y: copyY, opacity: copyFade }} className="relative z-10 edge pb-14">
        {/* Eyebrow row: the Noir-style credibility strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3, duration: 0.9, ease: EASE }}
          className="mb-10 flex flex-wrap items-center gap-x-8 gap-y-3"
        >
          <span className="eyebrow text-cream/70">A homestay in the high forest</span>
          <span className="hidden h-3 w-px bg-cream/20 sm:block" />
          <span className="eyebrow text-cream/70">4.9 / 5.0 &middot; 480+ guests</span>
          <span className="hidden h-3 w-px bg-cream/20 sm:block" />
          <LocalClock />
        </motion.div>

        <h1 className="font-display d1 text-cream">
          <TextReveal text={"Stay where the\nvalley goes gold"} delay={2.35} />
        </h1>

        <div className="mt-12 flex flex-col gap-10 border-t border-cream/10 pt-8 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.95, duration: 0.9, ease: EASE }}
            className="max-w-sm text-[0.95rem] leading-relaxed text-cream/60"
          >
            Six rooms, one long verandah and a kitchen that decides the menu the
            morning it cooks it. Two thousand metres up, above the cloud line.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.1, duration: 0.9, ease: EASE }}
          >
            <Button>Check the dates</Button>
          </motion.div>
        </div>
      </motion.div>

      <ScrollCue />
    </section>
  );
}

/** Live time at the house, the way both reference sites anchor their hero. */
function LocalClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Kolkata",
        }).format(new Date()),
      );
    tick();
    const id = setInterval(tick, 1000 * 20);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="eyebrow text-cream/70 tabular-nums">
      {time ? `${time} at the house` : " "}
    </span>
  );
}

function ScrollCue() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 3.4, duration: 1 }}
      className="pointer-events-none absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex"
    >
      <span className="eyebrow [writing-mode:vertical-rl]">Scroll</span>
      <span className="relative block h-12 w-px overflow-hidden bg-cream/15">
        <motion.span
          className="absolute inset-x-0 top-0 block h-4 bg-ember"
          animate={{ y: [-16, 48] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </span>
    </motion.div>
  );
}
