"use client";

import ScrollWords from "@/components/motion/ScrollWords";
import Reveal from "@/components/motion/Reveal";
import Counter from "@/components/motion/Counter";
import { ParallaxImage } from "@/components/motion/Parallax";
import { STATS } from "@/lib/content";

const SIDE_IMG =
  "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80&w=1200";

export default function Intro() {
  return (
    <section id="house" className="edge relative py-28 md:py-40">
      <Reveal className="mb-16 flex items-center gap-4">
        <span className="eyebrow text-ember">{"// 01"}</span>
        <span className="eyebrow">The house</span>
        <span className="hairline flex-1" />
      </Reveal>

      {/* Manifesto: each word lights up as the block crosses the viewport */}
      <ScrollWords
        text="Emberwood is not a hotel pretending to be a home. It is a home that learned, over nine winters, how to keep six strangers warm, fed and left alone in exactly the right proportion."
        className="font-display d2 max-w-5xl leading-[1.12] text-cream"
      />

      <div className="mt-24 grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <Reveal>
          <ParallaxImage
            src={SIDE_IMG}
            alt="The house among the trees, early morning"
            speed={12}
            className="aspect-[4/5] rounded-card sm:aspect-[5/4] lg:aspect-[4/5]"
          />
        </Reveal>

        <div className="flex flex-col justify-center">
          <Reveal delay={0.1}>
            <p className="eyebrow mb-6">Who keeps it</p>
            <p className="max-w-md text-[1.0625rem] leading-relaxed text-cream/70">
              Built in 1948 as a forest officer&rsquo;s bungalow, bought in 2016
              with a leaking roof and one working fireplace. We rebuilt it slowly,
              in the same stone, and opened with four rooms.
            </p>
            <p className="mt-5 max-w-md text-[1.0625rem] leading-relaxed text-cream/70">
              There are six now. There will not be a seventh. The verandah seats
              everyone at once, which is the number we are actually designed for.
            </p>
          </Reveal>

          {/* Counters */}
          <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10">
            {STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={0.15 + i * 0.08}>
                <div className="border-t border-cream/12 pt-5">
                  <p className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-none text-cream tabular-nums">
                    <Counter
                      to={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                    />
                  </p>
                  <p className="mt-3 text-[0.8125rem] leading-snug text-cream/50">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
