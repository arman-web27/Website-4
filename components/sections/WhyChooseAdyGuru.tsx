"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollExpand from "@/components/ui/ScrollExpand";
import { WhyCardsDeck, type WhyCardItem } from "@/components/ui/why-cards-deck";
import {
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type WhySlide = {
  num: string;
  tabLabel: string;
  title: string;
  description: string;
  traditional: string;
  adyguru: string;
  image: string;
};

const WHY_SLIDES: WhySlide[] = [
  {
    num: "01",
    tabLabel: "Revenue First",
    title: "Focus on Leads, Sales & Revenue",
    description:
      "We focus on generating quality leads, converting them into customers, and driving measurable sales and revenue through data-driven marketing strategies.",
    traditional: "Focus on clicks and impressions",
    adyguru: "Focus on leads, sales and revenue",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz48BHgG0vwbnKmrOePXw-wVyvH_i9EXzoM2GF4ghgRKK_aAMmq946PAQ&s=10",
  },
  {
    num: "02",
    tabLabel: "Creative Engine",
    title: "Performance-Led Creative Strategy",
    description:
      "Generic ad graphics burn out fast. Our creative studio produces high-converting video hooks, UGC angles, and modular assets built to lower CPA.",
    traditional: "Generic ad creatives",
    adyguru: "Performance-led creative strategy",
    image: "https://www.clicdata.com/wp-content/uploads/2025/05/performance-based-marketing-and-advertising-min.png",
  },
  {
    num: "03",
    tabLabel: "Connected Ecosystem",
    title: "One Connected Growth System",
    description:
      "Instead of managing ads in isolation, we connect Strategy, Meta & Google Ads, Web Experience, and Analytics into a single unified growth engine.",
    traditional: "Disconnected marketing tools",
    adyguru: "Connected marketing ecosystem",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm3HL0LzrvWMf_keL3EsE0CDMfTC6j9dUdJX1MlmbwLg&s=10",
  },
  {
    num: "04",
    tabLabel: "Tracking & AdyOps",
    title: "Smart Tracking and AdyOps CRM",
    description:
      "Connect every customer touchpoint with server-side tracking and AdyOps CRM, providing visibility into leads, campaigns and revenue.",
    traditional: "Manual lead management",
    adyguru: "Structured lead management with AdyOps",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzbXQYbWFYN4kwxydq8Y1eBH-qGJMq7oWvohGAVvKjTg&s=10",
  },
];

function scrollToContact(e: React.MouseEvent<HTMLAnchorElement>) {
  e.preventDefault();
  const el = document.getElementById("contact");
  if (!el) return;

  const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o: object) => void } }).__lenis;
  if (lenis) {
    lenis.scrollTo(el, {
      offset: -85,
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

const WHY_CARDS: WhyCardItem[] = WHY_SLIDES.map((slide) => ({
  num: slide.num,
  tabLabel: slide.tabLabel,
  eyebrow: `${slide.num} / 0${WHY_SLIDES.length} — ${slide.tabLabel}`,
  title: slide.title,
  description: slide.description,
  traditional: slide.traditional,
  adyguru: slide.adyguru,
  image: slide.image,
}));

export default function WhyChooseAdyGuru(): React.JSX.Element {
  const closingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !closingRef.current) return;

    const ctx = gsap.context(() => {
      const items = closingRef.current?.querySelectorAll(".why-closing-anim");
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
            trigger: closingRef.current,
            start: "top 86%",
            once: true,
          },
        }
      );
    }, closingRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      aria-labelledby="why-adyguru-heading"
      className="relative z-30 w-full bg-[#050505] text-white selection:bg-[#D4AF37] selection:text-black"
    >
      {/* Direct navbar anchor: lands past the intro title directly on the Why Choose AdyGuru content */}
      <div
        id="why-adyguru"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 h-px w-px"
        style={{ top: "calc(100vh + 85px)" }}
      />

      {/* =====================================================================
          1. SCROLL-EXPAND INTRO (Why AdyGuru -> Why Choose AdyGuru Heading)
          ===================================================================== */}
      <ScrollExpand
        useWindowScroll
        startWidth={58}
        startHeight={66}
        startRadius={28}
        endRadius={0}
        mediaZoom={0.9}
        scrollDistance={1.35}
        holdDistance={0}
        startOffset={0.58}
        smoothing={0.28}
        overlayScrim={0}
        className="-mt-[26vh] pointer-events-none bg-transparent"
        frameClassName="bg-transparent"
        rotateCenterSlot={false}
        centerSlot={
          <div className="relative -translate-y-8 sm:-translate-y-10 flex flex-col items-center justify-center text-center px-4">
            <div className="pointer-events-none absolute w-[380px] h-[220px] sm:w-[560px] sm:h-[280px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.14)_0%,transparent_70%)]" />
            <p className="relative text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-extrabold tracking-tight leading-none text-white select-none">
              Why <span className="gold-gradient-text">AdyGuru</span>
            </p>
          </div>
        }
      >
        <div className="max-w-4xl mx-auto px-4 -translate-y-10 sm:-translate-y-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121216] border border-[rgba(212,175,55,0.28)] text-xs uppercase tracking-[0.2em] font-semibold text-[#D4AF37] mb-6">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
            Why Choose AdyGuru
          </div>

          <h2
            id="why-adyguru-heading"
            className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.08] mb-5"
          >
            More Than an Agency.{" "}
            <span className="gold-gradient-text block mt-1">
              A Growth Partner.
            </span>
          </h2>

          <p className="text-sm sm:text-base lg:text-xl text-[#A1A1AA] max-w-2xl mx-auto leading-relaxed">
            Strategy, creativity, technology and performance working together to build a
            connected growth system.
          </p>
        </div>
      </ScrollExpand>

      {/* =====================================================================
          2. INTERACTIVE FANNED CARDS (Aligned to Navbar container hierarchy)
          ===================================================================== */}
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 -mt-[28vh] sm:-mt-[32vh] pb-12 sm:pb-16 relative z-10">
        <div className="max-w-6xl mx-auto">
          <WhyCardsDeck items={WHY_CARDS} />

          {/* Closing Statement & CTA */}
          <div ref={closingRef} className="text-center pt-8 sm:pt-10 mt-4 sm:mt-6">
            <p className="why-closing-anim text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#FAFAFC] leading-tight">
              We Don&apos;t Just Run Ads.
            </p>
            <p className="why-closing-anim text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight gold-gradient-text leading-tight mt-1 mb-8">
              We Build Connected Growth Systems.
            </p>

            <a
              href="#contact"
              onClick={scrollToContact}
              className="why-closing-anim inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider btn-gold shadow-[0_14px_34px_rgba(212,175,55,0.25)] group cursor-pointer"
            >
              <span>Let&apos;s Build Your Growth System</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
