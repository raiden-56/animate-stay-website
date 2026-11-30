import { Outfit } from "next/font/google";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

/** Own palette and type, so this page doesn't inherit Emberwood's warm noir. */
export default function InterstellarLayout({ children }: LayoutProps<"/interstellar">) {
  return (
    <div
      className={`${outfit.variable} ${outfit.className} min-h-[100svh] bg-[#07080d] text-white [&_:is(h1,h2,h3)]:[font-family:inherit] [&_:is(h1,h2,h3)]:leading-[1.12] [&_:is(h1,h2,h3)]:tracking-[-0.02em]`}
    >
      {children}
    </div>
  );
}
