import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import SmoothScroll from "@/components/layout/SmoothScroll";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Emberwood — A homestay in the high forest",
  description:
    "Six rooms, one long verandah and a valley that turns gold at six. Emberwood is a slow-living homestay above the cloud line.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${inter.variable} h-full`}
    >
      <body className="grain min-h-full">
        {/* Site chrome (nav, preloader) lives in each route group's layout */}
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
