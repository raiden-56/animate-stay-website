"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import TextReveal from "@/components/motion/TextReveal";
import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";

const BG =
  "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&q=80&w=2000";

/** Full-bleed closing call to action with a real availability strip. */
export default function Booking() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-14%", "14%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1, 1.12]);

  return (
    <section
      id="book"
      ref={ref}
      className="relative isolate flex min-h-[92svh] items-center overflow-hidden py-28"
    >
      <motion.div
        aria-hidden
        style={{ y, scale, height: "128%", top: "-14%" }}
        className="absolute inset-x-0 z-0 will-change-transform"
      >
        <Image src={BG} alt="" fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 z-0 bg-ink/78" />

      <div className="relative z-10 edge w-full">
        <Reveal className="mb-10 flex items-center gap-4">
          <span className="eyebrow text-ember">{"// 10"}</span>
          <span className="eyebrow">Availability</span>
        </Reveal>

        <h2 className="font-display d1 text-cream">
          <TextReveal text={"Come up\nthe hill"} />
        </h2>

        {/* Availability strip */}
        <Reveal delay={0.25} className="mt-16">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="grid gap-px overflow-hidden rounded-card border border-cream/15 bg-cream/12 md:grid-cols-[1fr_1fr_1fr_auto]"
          >
            <Field label="Arriving" type="date" name="from" />
            <Field label="Leaving" type="date" name="to" />
            <div className="bg-ink/85 px-6 py-5">
              <label htmlFor="guests" className="eyebrow mb-2 block">
                Guests
              </label>
              <select
                id="guests"
                name="guests"
                className="w-full bg-transparent text-[0.95rem] text-cream outline-none"
              >
                {[1, 2, 3, 4, 6, 8, 12].map((n) => (
                  <option key={n} value={n} className="bg-ink">
                    {n} {n === 1 ? "guest" : "guests"}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center bg-ink/85 px-6 py-5">
              <Button href="#book">Check</Button>
            </div>
          </form>
        </Reveal>

        <Reveal delay={0.35} className="mt-10">
          <p className="max-w-md text-[0.9375rem] leading-relaxed text-cream/55">
            Or simply write to{" "}
            <a
              href="mailto:stay@emberwood.example"
              className="text-cream underline decoration-ember decoration-2 underline-offset-4"
            >
              stay@emberwood.example
            </a>
            . Someone reads it, usually the same day.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  type,
  name,
}: {
  label: string;
  type: string;
  name: string;
}) {
  return (
    <div className="bg-ink/85 px-6 py-5">
      <label htmlFor={name} className="eyebrow mb-2 block">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className="w-full bg-transparent text-[0.95rem] text-cream outline-none [color-scheme:dark]"
      />
    </div>
  );
}
