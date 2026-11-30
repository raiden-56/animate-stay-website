"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Button from "@/components/ui/Button";

const LINKS = [
  { label: "Stays", href: "#stays" },
  { label: "Experiences", href: "#experiences" },
  { label: "Gallery", href: "#gallery" },
  { label: "Tariff", href: "#tariff" },
  { label: "Journal", href: "#journal" },
];

const EASE = [0.76, 0, 0.24, 1] as const;

export default function Nav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    // Hide going down, reveal the moment the user scrolls back up.
    setHidden(y > prev && y > 320 && !open);
  });

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-[120]"
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div
          className={`edge flex items-center justify-between py-5 transition-colors duration-500 ${
            solid
              ? "border-b border-cream/10 bg-ink/70 backdrop-blur-xl"
              : "border-b border-transparent"
          }`}
        >
          <a href="#top" className="group flex items-center gap-2.5">
            <span className="block h-2 w-2 rounded-full bg-ember transition-transform duration-500 group-hover:scale-150" />
            <span className="font-display text-[0.95rem] tracking-tight text-cream">
              Emberwood
            </span>
          </a>

          <nav className="hidden items-center gap-9 lg:flex">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative overflow-hidden py-1 text-[0.8125rem] uppercase tracking-[0.12em] text-cream/65"
              >
                <span className="block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
                  {link.label}
                </span>
                <span className="absolute inset-0 block translate-y-full text-cream transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
                  {link.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {/* Wrapper, not a class on Button: Magnetic sets its own display */}
            <div className="hidden sm:block">
              <Button>Book a stay</Button>
            </div>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
              className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-cream/15 lg:hidden"
            >
              <span
                className={`block h-px w-4 bg-cream transition-transform duration-300 ${
                  open ? "translate-y-[3px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-4 bg-cream transition-transform duration-300 ${
                  open ? "-translate-y-[3px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[110] flex flex-col justify-center bg-surface edge lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <nav className="flex flex-col gap-2">
              {LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-display d3 text-cream"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.6, ease: EASE }}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <div className="mt-12">
              <Button>Book a stay</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
