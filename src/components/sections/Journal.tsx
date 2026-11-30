"use client";

import Reveal from "@/components/motion/Reveal";
import { ParallaxImage } from "@/components/motion/Parallax";
import { JOURNAL } from "@/lib/content";

export default function Journal() {
  return (
    <section id="journal" className="edge relative bg-surface py-28 md:py-40">
      <Reveal className="mb-14 flex items-center gap-4">
        <span className="eyebrow text-ember">{"// 09"}</span>
        <span className="eyebrow">From the house</span>
        <span className="hairline flex-1" />
      </Reveal>

      <Reveal className="mb-20">
        <h2 className="font-display d2 max-w-2xl text-cream">
          Notes we write anyway
        </h2>
      </Reveal>

      <div className="grid gap-8 md:grid-cols-3">
        {JOURNAL.map((post, i) => (
          <Reveal key={post.title} delay={i * 0.1}>
            <a href="#journal" className="group block">
              <div className="overflow-hidden rounded-card">
                <div className="transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]">
                  <ParallaxImage
                    src={post.image}
                    alt={post.title}
                    speed={10}
                    className="aspect-[4/3]"
                  />
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <span className="eyebrow text-ember">{post.cat}</span>
                <span className="h-px w-5 bg-cream/20" />
                <span className="eyebrow">{post.date}</span>
              </div>

              <h3 className="mt-4 font-display text-[1.25rem] leading-snug text-cream transition-colors duration-500 group-hover:text-ember">
                {post.title}
              </h3>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
