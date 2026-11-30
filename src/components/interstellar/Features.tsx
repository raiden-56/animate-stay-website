"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FEATURES, type Feature } from "@/lib/interstellar";

const EASE = [0.22, 1, 0.36, 1] as const;

function Card({ feature, index }: { feature: Feature; index: number }) {
  return (
    <motion.a
      href="#"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, delay: (index % 2) * 0.12, ease: EASE }}
      className={`group relative isolate block h-[320px] overflow-hidden rounded-2xl bg-[#11131b] sm:h-[380px] lg:h-[420px] ${
        feature.wide ? "md:col-span-2" : ""
      }`}
    >
      <Image
        src={feature.img}
        alt={feature.alt}
        fill
        sizes={feature.wide ? "(max-width: 1200px) 100vw, 1150px" : "(max-width: 768px) 100vw, 600px"}
        style={{ objectPosition: feature.focus ?? "center" }}
        className="-z-10 object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
      />
      {/* Darken the top-left where the copy sits */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-black/75 via-black/35 to-black/10 transition-opacity duration-700 group-hover:opacity-80" />

      <div className="p-7 sm:p-8">
        <p className="text-sm text-white/70">{feature.eyebrow}</p>
        <h3 className="mt-2 max-w-[20ch] text-[clamp(1.375rem,2.4vw,1.875rem)] font-normal text-white">
          {feature.title}
        </h3>
        <span className="mt-4 inline-flex items-center gap-1.5 text-xs text-white/70 transition-colors duration-300 group-hover:text-white">
          Learn more
          <span className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5">
            &rarr;
          </span>
        </span>
      </div>
    </motion.a>
  );
}

export default function Features() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-24 sm:px-10">
      <div className="grid gap-4 md:grid-cols-2">
        {FEATURES.map((f, i) => (
          <Card key={f.title} feature={f} index={i} />
        ))}
      </div>
    </section>
  );
}
