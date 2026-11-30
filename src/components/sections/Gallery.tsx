"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { GALLERY } from "@/lib/content";

/**
 * Pinned horizontal rail: the section holds the viewport while the strip of
 * photographs travels sideways, each one drifting at its own rate.
 */
export default function Gallery() {
  const container = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.4,
  });
  const x = useTransform(smooth, [0, 1], ["2%", "-72%"]);
  const railProgress = useTransform(smooth, [0, 1], ["0%", "100%"]);

  return (
    <section id="gallery" ref={container} className="relative h-[340vh] bg-ink">
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        <div className="edge mb-8 flex items-end justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="eyebrow text-ember">{"// 04"}</span>
            <span className="eyebrow">The valley, over one year</span>
          </div>
          <span className="eyebrow hidden md:block">Scroll sideways &#8594;</span>
        </div>

        <motion.div style={{ x }} className="flex gap-5 pl-[var(--edge)] will-change-transform">
          {GALLERY.map((src, i) => (
            <figure
              key={src}
              className={`relative shrink-0 overflow-hidden rounded-card ${
                i % 3 === 1
                  ? "h-[50svh] w-[62vw] md:w-[36vw]"
                  : "h-[40svh] w-[70vw] md:w-[26vw]"
              }`}
            >
              <Image
                src={src}
                alt={`The forest around Emberwood, frame ${i + 1}`}
                fill
                sizes="(max-width: 768px) 72vw, 38vw"
                className="object-cover"
              />
              <figcaption className="absolute bottom-4 left-4 eyebrow text-cream/80">
                {String(i + 1).padStart(2, "0")} / {String(GALLERY.length).padStart(2, "0")}
              </figcaption>
            </figure>
          ))}
        </motion.div>

        {/* Progress rail */}
        <div className="edge mt-8">
          <div className="h-px w-full bg-cream/12">
            <motion.div style={{ width: railProgress }} className="h-px bg-ember" />
          </div>
        </div>
      </div>
    </section>
  );
}
