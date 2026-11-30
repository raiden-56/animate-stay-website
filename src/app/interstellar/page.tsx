import type { Metadata } from "next";
import Hero from "@/components/interstellar/Hero";
import Partners from "@/components/interstellar/Partners";
import Features from "@/components/interstellar/Features";

export const metadata: Metadata = {
  title: "IPTS — Interstellar travel",
  description:
    "Choose your destination, from planets to moons to asteroids, and experience the thrill of interstellar travel with IPTS.",
};

export default function InterstellarPage() {
  return (
    <main>
      <Hero />
      <Partners />
      <Features />
      <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-white/10 px-6 py-8 text-xs text-white/40 sm:flex-row sm:px-10">
        <span className="font-medium tracking-[0.2em] text-white/70">IPTS</span>
        <span>&copy; 2702 Interplanetary Passenger Transport Services</span>
      </footer>
    </main>
  );
}
