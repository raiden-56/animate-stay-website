"use client";

import type { ReactNode } from "react";
import Magnetic from "@/components/motion/Magnetic";

type Props = {
  children: ReactNode;
  href?: string;
  variant?: "solid" | "ghost";
  className?: string;
};

/** Pill CTA with a wipe-fill on hover and a magnetic pull. */
export default function Button({
  children,
  href = "#book",
  variant = "solid",
  className,
}: Props) {
  const base =
    "group relative inline-flex items-center gap-3 overflow-hidden rounded-pill px-7 py-4 text-[0.8125rem] font-medium uppercase tracking-[0.14em]";

  const skin =
    variant === "solid"
      ? "bg-ember text-cream"
      : "border border-cream/20 text-cream";

  return (
    <Magnetic className={`inline-block ${className ?? ""}`}>
      <a href={href} className={`${base} ${skin}`}>
        <span
          aria-hidden
          className="absolute inset-0 origin-bottom scale-y-0 bg-cream transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
        />
        <span className="relative z-10 transition-colors duration-500 group-hover:text-ink">
          {children}
        </span>
        <span className="relative z-10 block h-1.5 w-1.5 rounded-full bg-current transition-transform duration-500 group-hover:translate-x-1" />
      </a>
    </Magnetic>
  );
}
