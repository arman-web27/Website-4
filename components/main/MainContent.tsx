"use client";

import React, { useEffect } from "react";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import WhyChooseAdyGuru from "@/components/sections/WhyChooseAdyGuru";
import Contact from "@/components/sections/Contact";

/**
 * MainContent
 * 
 * Unified Single Component hosting all pages associated with Navbar links:
 * 1. Home   -> <Hero /> (#home) + <KpiCounters /> + <HorizontalCaseStudies />
 * 2. Service -> <Services /> (#services)
 * 3. Pages   -> <About /> (#about) + <ScrollReveal />
 * 4. Blog    -> <Blog /> (#blog)
 * 5. Contact -> <Contact /> (#contact)
 * 
 * Clicking any navbar link scrolls seamlessly within this single component
 * using Lenis smooth scrolling without opening separate pages.
 */
export default function MainContent(): React.JSX.Element {
  // Always reset scroll to top on page reload/mount so user starts from the very beginning
  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }

      // Clear any anchor hash on reload so browser doesn't jump to middle sections
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname);
      }

      window.scrollTo(0, 0);

      // Reset Lenis scroll to top immediately
      if ((window as any).__lenis) {
        (window as any).__lenis.scrollTo(0, { immediate: true });
      }
    }
  }, []);

  return (
    <div className="flex flex-col w-full relative selection:bg-[#D4AF37] selection:text-black">
      {/* ==========================================
          1. HOME PAGE SECTION (Navbar: "Home +")
          ========================================== */}
      <section id="home" className="scroll-mt-28 relative">
        <Hero />
      </section>

      {/* Decorative Section Separator */}
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 bg-[#050505]">
        <div className="max-w-6xl mx-auto h-px bg-gradient-to-r from-transparent via-[rgba(229,199,122,0.22)] to-transparent" />
      </div>

      {/* ==========================================
          2. SERVICES PAGE SECTION (Navbar: "Service +")
          ========================================== */}
      <section id="services" className="scroll-mt-28 relative">
        <Services />
      </section>

      {/* Decorative Section Separator */}
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 bg-[#050505]">
        <div className="max-w-6xl mx-auto h-px bg-gradient-to-r from-transparent via-[rgba(229,199,122,0.22)] to-transparent" />
      </div>

      {/* ==========================================
          3. PAGES / ABOUT SECTION (Navbar: "Pages +")
          ========================================== */}
      <section id="about" className="scroll-mt-28 relative">
        <About />
      </section>

      {/* Clean Page-End Separator between About Us and Logo -> Why AdyGuru */}
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="max-w-6xl mx-auto h-px bg-gradient-to-r from-transparent via-[rgba(212,175,55,0.28)] to-transparent" />
      </div>

      {/* ==========================================
          3B. LOGO TRANSITION -> WHY ADYGURU SHOWCASE
          ========================================== */}
      <WhyChooseAdyGuru />

      {/* Decorative Section Separator */}
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 bg-[#050505]">
        <div className="max-w-6xl mx-auto h-px bg-gradient-to-r from-transparent via-[rgba(229,199,122,0.22)] to-transparent" />
      </div>

      {/* ==========================================
          4. CONTACT US SECTION (Navbar: "Contact Us")
          ========================================== */}
      <section id="contact" className="scroll-mt-28 relative">
        <Contact />
      </section>
    </div>
  );
}
