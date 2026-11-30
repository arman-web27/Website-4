"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ScrollReveal() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".reveal-text", {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".reveal-section",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={container}
      className="reveal-section py-28 w-full px-4 sm:px-8 lg:px-12 xl:px-16"
    >
      <div className="max-w-6xl mx-auto flex flex-col justify-center text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121216] border border-[rgba(212,175,55,0.25)] text-xs uppercase tracking-[0.2em] font-semibold text-[#D4AF37] mb-6 self-center">
          Growth Engine
        </div>
        <h2 className="reveal-text text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
          Scale Your Business With <span className="gold-gradient-text">Predictable ROAS</span>
        </h2>
        <p className="reveal-text text-lg sm:text-xl text-[#A1A1AA] max-w-2xl mx-auto mt-6 leading-relaxed">
          We engineer high-performance customer acquisition engines that turn clicks into measurable, compound enterprise value.
        </p>
      </div>
    </section>
  );
}
