"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Layers } from "lucide-react";
import StackingServices from "./StackingServices";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Services(): React.JSX.Element {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !headerRef.current) return;

    const ctx = gsap.context(() => {
      const items = headerRef.current?.querySelectorAll(".svc-header-anim");
      if (!items || items.length === 0) return;

      gsap.fromTo(
        items,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.16,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 84%",
            once: true,
          },
        }
      );
    }, headerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-[radial-gradient(ellipse_85%_45%_at_50%_0%,#13100A_0%,#07070A_45%,#050505_100%)] text-white pt-16 sm:pt-20 lg:pt-24 pb-10 sm:pb-14 lg:pb-16 selection:bg-[#D4AF37] selection:text-black relative overflow-x-clip">
      {/* Layered champagne-gold ambient lighting behind services */}
      <div className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[840px] h-[440px] bg-[radial-gradient(ellipse_at_center,rgba(243,217,147,0.14)_0%,rgba(212,175,55,0.05)_48%,transparent_72%)] blur-3xl" />
      <div className="pointer-events-none absolute top-28 left-1/2 -translate-x-1/2 w-[420px] h-[220px] bg-[radial-gradient(ellipse_at_center,rgba(255,240,202,0.08)_0%,transparent_70%)] blur-2xl" />

      {/* Hidden Anchor Points for Navbar Dropdown & Hero Cards */}
      <span id="meta-ads" className="absolute -top-28" />
      <span id="google-ads" className="absolute -top-28" />
      <span id="lead-generation" className="absolute -top-28" />
      <span id="web-design" className="absolute -top-28" />
      <span id="creative-strategy" className="absolute -top-28" />
      <span id="tracking-analytics" className="absolute -top-28" />

      {/* Services Section Header (Aligned with Navbar max-w-6xl container hierarchy) */}
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 relative z-10 text-center">
        <div className="max-w-6xl mx-auto">
          <div ref={headerRef} className="max-w-3xl mx-auto">
            {/* Eyebrow Badge */}
            <div className="svc-header-anim inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[linear-gradient(135deg,rgba(255,255,255,0.06)_0%,rgba(229,199,122,0.09)_100%)] backdrop-blur-md border border-[rgba(229,199,122,0.36)] text-xs uppercase tracking-[0.2em] font-semibold text-[#F3D993] mb-5 shadow-[0_8px_24px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,243,210,0.2)]">
              <Layers className="w-3.5 h-3.5 text-[#E5C77A]" />
              What We Do
            </div>

            {/* Main Heading */}
            <h2 className="svc-header-anim text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#FAFAFC] tracking-tight leading-[1.12] drop-shadow-[0_2px_18px_rgba(0,0,0,0.6)]">
              Performance Marketing. Built to Drive{" "}
              <span className="gold-gradient-text">Results.</span>
            </h2>

            {/* Subtitle */}
            <p className="svc-header-anim mt-4 text-sm sm:text-base md:text-lg text-[#C8C8D2] leading-relaxed max-w-2xl mx-auto">
              We combine strategic advertising and creative campaigns to generate quality leads, acquire customers, and drive revenue.
            </p>
          </div>
        </div>
      </div>

      {/* Stacking Cards Services Showcase (Aligned with Navbar max-w-6xl container hierarchy) */}
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 mt-10 sm:mt-14 relative z-10">
        <div className="max-w-6xl mx-auto">
          <StackingServices />
        </div>
      </div>
    </div>
  );
}
