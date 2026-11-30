"use client";

import Reveal from "@/components/motion/Reveal";
import Button from "@/components/ui/Button";
import { TARIFF } from "@/lib/content";

export default function Tariff() {
  return (
    <section id="tariff" className="edge relative bg-ink py-28 md:py-40">
      <Reveal className="mb-14 flex items-center gap-4">
        <span className="eyebrow text-ember">{"// 06"}</span>
        <span className="eyebrow">Tariff</span>
        <span className="hairline flex-1" />
      </Reveal>

      <div className="mb-20 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <h2 className="font-display d2 max-w-2xl text-cream">
            Three ways to stay
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-xs text-[0.95rem] leading-relaxed text-cream/55">
            All rates include breakfast, taxes and the fire. Weekend nights carry
            a 15% seasonal difference between October and March.
          </p>
        </Reveal>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {TARIFF.map((tier, i) => (
          <Reveal key={tier.name} delay={i * 0.1}>
            <article
              className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-card border p-8 transition-colors duration-700 sm:p-10 ${
                tier.featured
                  ? "border-ember/45 bg-ember/8"
                  : "border-cream/12 bg-surface hover:border-cream/25"
              }`}
            >
              {tier.featured && (
                <span className="absolute right-6 top-6 rounded-pill bg-ember px-3 py-1 text-[0.625rem] uppercase tracking-[0.14em] text-cream">
                  Most booked
                </span>
              )}

              <div>
                <h3 className="font-display text-xl text-cream">{tier.name}</h3>
                <p className="mt-1.5 text-[0.8125rem] text-cream/45">{tier.note}</p>

                <p className="mt-10 font-display text-[clamp(2.25rem,4vw,3.25rem)] leading-none text-cream">
                  <span className="text-ember">&#8377;</span> {tier.price}
                </p>
                <p className="mt-2.5 eyebrow">{tier.unit}</p>

                <ul className="mt-10 space-y-3.5 border-t border-cream/12 pt-8">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-[0.9375rem] text-cream/65"
                    >
                      <span className="mt-2 block h-1 w-1 shrink-0 rounded-full bg-ember" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-12">
                <Button variant={tier.featured ? "solid" : "ghost"}>
                  Reserve
                </Button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
