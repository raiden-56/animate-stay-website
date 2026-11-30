"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import TextReveal from "@/components/motion/TextReveal";
import Starfield from "@/components/interstellar/Starfield";
import { PLANET_IMG } from "@/lib/interstellar";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // The planet sinks slowly and turns a touch; the moons drift at their own pace.
  const planetY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const planetRotate = useTransform(scrollYProgress, [0, 1], [0, 8]);
  const moonY = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const bigMoonY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  const copyFade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative isolate flex h-[100svh] max-h-[960px] min-h-[640px] items-center overflow-hidden bg-[#07080d]"
    >
      <Starfield />

      {/* Planet: sized by its diameter (D). Lighten blends the photo's black sky into
          the page; it must sit on this element, which is its own compositing group. */}
      <motion.div
        style={{ y: planetY, rotate: planetRotate }}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.2, ease: EASE }}
        className="absolute -right-[38vw] -top-[14vw] z-0 aspect-square mix-blend-lighten w-[min(110vw,820px)] sm:-right-[16vw] sm:w-[min(72vw,1000px)] lg:-right-[6vw] lg:-top-[10vw] lg:w-[min(62vw,1000px)]"
      >
        {/* Atmospheric haze */}
        <div className="absolute -inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(232,96,60,0.28)_0%,rgba(190,60,70,0.12)_40%,transparent_68%)] blur-2xl" />

        <div className="absolute inset-0">
          {/* Photo is ~2.1D wide x 1.2D tall; flipped so the light falls from the right */}
          <div className="absolute -scale-x-100" style={{ width: "209.8%", height: "120%", left: "-86.2%", top: "-9.6%" }}>
            <Image
              src={PLANET_IMG}
              alt=""
              fill
              priority
              sizes="(max-width: 640px) 230vw, 130vw"
              className="object-cover"
            />
          </div>
          {/* Terminator: night side falls toward the lower left */}
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_72%_22%,transparent_38%,rgba(4,5,10,0.55)_62%,rgba(4,5,10,0.96)_80%)]" />
        </div>
      </motion.div>

      {/* Small moon to the planet's left */}
      <motion.div
        style={{ y: moonY }}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6, duration: 1.6, ease: EASE }}
        className="absolute right-[44vw] top-[22%] z-0 hidden sm:block lg:right-[44vw]"
      >
        <motion.span
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="block h-5 w-5 rounded-full bg-[radial-gradient(circle_at_70%_30%,#d9c3ae,#6b5446_55%,#120e0d_90%)] lg:h-7 lg:w-7"
        />
      </motion.div>

      {/* Dark moon below the planet, caught by a rim of light */}
      <motion.div
        style={{ y: bigMoonY }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 1.8, ease: EASE }}
        className="absolute bottom-[14%] right-[4vw] z-0 lg:bottom-[12%] lg:right-[6vw]"
      >
        <motion.span
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="block h-20 w-20 rounded-full bg-[radial-gradient(circle_at_72%_24%,#4a4f60,#14161f_55%,#05060a_85%)] shadow-[inset_-2px_2px_6px_rgba(255,190,160,0.18)] sm:h-28 sm:w-28 lg:h-36 lg:w-36"
        />
      </motion.div>

      {/* Fade into the page below */}
      <div className="absolute inset-x-0 bottom-0 z-0 h-1/3 bg-gradient-to-t from-[#07080d] to-transparent" />

      <motion.div
        style={{ y: copyY, opacity: copyFade }}
        className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10"
      >
        <h1 className="max-w-[12ch] text-[clamp(2.5rem,6vw,4.75rem)] font-normal text-white">
          <TextReveal text={"Where dreams of\ninterstellar travel\nbecome reality"} delay={0.3} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.9, ease: EASE }}
          className="mt-7 max-w-sm text-sm leading-relaxed text-white/70"
        >
          Choose your destination, from planets to moons to asteroids, and
          experience the thrill of interstellar travel with IPTS.
        </motion.p>

        <motion.a
          href="#book"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.9, ease: EASE }}
          className="group relative mt-9 inline-flex items-center overflow-hidden rounded-full bg-white px-7 py-3.5 text-sm font-medium text-[#07080d]"
        >
          <span
            aria-hidden
            className="absolute inset-0 origin-left scale-x-0 bg-[#e8603c] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
          />
          <span className="relative transition-colors duration-500 group-hover:text-white">
            Book Your Trip
          </span>
        </motion.a>
      </motion.div>
    </section>
  );
}
