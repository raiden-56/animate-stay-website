import Hero from "@/components/sections/Hero";
import Ticker from "@/components/sections/Ticker";
import Intro from "@/components/sections/Intro";
import Stays from "@/components/sections/Stays";
import Experiences from "@/components/sections/Experiences";
import Gallery from "@/components/sections/Gallery";
import Process from "@/components/sections/Process";
import Tariff from "@/components/sections/Tariff";
import Testimonials from "@/components/sections/Testimonials";
import Faq from "@/components/sections/Faq";
import Journal from "@/components/sections/Journal";
import Booking from "@/components/sections/Booking";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Ticker />
      <Intro />
      <Stays />
      <Experiences />
      <Gallery />
      <Process />
      <Tariff />
      <Testimonials />
      <Faq />
      <Journal />
      <Booking />
      <Footer />
    </main>
  );
}
