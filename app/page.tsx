import type { Metadata } from "next";
import Preloader from "@/components/pages/Preloader";
import Home from "@/components/pages/Home";
import Services from "@/components/pages/Services";
import About from "@/components/pages/About";
import WhyAdyguru from "@/components/pages/WhyAdyguru";
import ContactUs from "@/components/pages/ContactUs";
import Faq from "@/components/pages/Faq";

export const metadata: Metadata = {
  title: "AdyGuru - Performance Marketing Agency",
  description:
    "We help ambitious brands scale faster through data-driven performance marketing, high-converting Meta and Google campaigns, and strategic advertising.",
};

export default function HomePage() {
  return (
    <div className="flex flex-col w-full relative selection:bg-[#D4AF37] selection:text-black">
      <Preloader />

      <section id="home" className="scroll-mt-28 relative">
        <Home />
      </section>

      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 bg-[#050505]">
        <div className="max-w-6xl mx-auto h-px bg-gradient-to-r from-transparent via-[rgba(229,199,122,0.22)] to-transparent" />
      </div>

      <section id="services" className="scroll-mt-28 relative">
        <Services />
      </section>

      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 bg-[#050505]">
        <div className="max-w-6xl mx-auto h-px bg-gradient-to-r from-transparent via-[rgba(229,199,122,0.22)] to-transparent" />
      </div>

      <section id="about" className="scroll-mt-28 relative">
        <About />
      </section>

      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="max-w-6xl mx-auto h-px bg-gradient-to-r from-transparent via-[rgba(212,175,55,0.28)] to-transparent" />
      </div>

      <WhyAdyguru />

      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 bg-[#050505]">
        <div className="max-w-6xl mx-auto h-px bg-gradient-to-r from-transparent via-[rgba(229,199,122,0.22)] to-transparent" />
      </div>

      <section id="contact" className="scroll-mt-28 relative">
        <ContactUs />
      </section>

      <Faq />
    </div>
  );
}
