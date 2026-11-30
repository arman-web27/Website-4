"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  TrendingUp, 
  ArrowUpRight, 
  Sparkles, 
  Target, 
  BarChart3, 
  ShieldCheck, 
  CheckCircle2,
  Layers
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const CASE_STUDIES = [
  {
    client: "Nexus Fintech",
    vertical: "Banking & Wealth Tech",
    badge: "5.2x Blended ROAS",
    headline: "Scaling High-Ticket Acquisition via Meta CAPI & Google Search Intent",
    metrics: [
      { label: "Pipeline Value", value: "$4.8M" },
      { label: "Lower CPA", value: "-48%" },
      { label: "Monthly Leads", value: "3,200+" }
    ],
    strategy: "Implemented server-side offline conversion syncing with CRM, separating top-of-funnel UGC angles from high-intent commercial keyword capture.",
    color: "from-[#D4AF37]/20 via-[#181820] to-[#0E0E12]"
  },
  {
    client: "Lumina Commerce",
    vertical: "Omnichannel Lifestyle",
    badge: "6.4x Meta ROAS",
    headline: "Creative Velocity Engine: 25+ Tested Hooks Weekly",
    metrics: [
      { label: "Monthly Revenue", value: "$1.25M" },
      { label: "Target ROAS Lift", value: "+180%" },
      { label: "Net Margin", value: "32.4%" }
    ],
    strategy: "Eliminated narrow interest targeting in favor of broad Advantage+ Shopping with modular video creative variations that broke hook fatigue.",
    color: "from-[#E5C77A]/15 via-[#16161D] to-[#0E0E12]"
  },
  {
    client: "Apex Growth Labs",
    vertical: "B2B SaaS & Tech",
    badge: "4.5x Pipeline ROI",
    headline: "Account-Based Retargeting & High-Intent Conversion Funnels",
    metrics: [
      { label: "Sales Demos", value: "1,450+" },
      { label: "Cost Per SQL", value: "$62" },
      { label: "Close Rate", value: "28%" }
    ],
    strategy: "Full-funnel integration between Google YouTube In-Feed ads, LinkedIn remarketing, and personalized landing page qualification flows.",
    color: "from-[#B38626]/20 via-[#14141A] to-[#0E0E12]"
  },
  {
    client: "Elysian Goods",
    vertical: "Luxury DTC Goods",
    badge: "5.8x Google Ads ROAS",
    headline: "Performance Max Restructuring & Feed Optimization",
    metrics: [
      { label: "Q4 Gross Sales", value: "$2.9M" },
      { label: "AOV Expansion", value: "+38%" },
      { label: "Conversion Rate", value: "4.6%" }
    ],
    strategy: "Segmented Performance Max assets by margin tier, isolating zombie SKUs and pouring capital exclusively into hero products.",
    color: "from-[#D4AF37]/25 via-[#181822] to-[#0E0E12]"
  },
  {
    client: "Veloce DTC",
    vertical: "Athletic Gear",
    badge: "7.1x Scale Multiple",
    headline: "Rapid International Expansion Across 8 Global Markets",
    metrics: [
      { label: "Global Revenue", value: "$3.4M" },
      { label: "First-Order Profit", value: "+65%" },
      { label: "Retention Rate", value: "44%" }
    ],
    strategy: "Multi-currency CAPI setups combined with localized creator UGC hooks and dynamic product catalog advertising.",
    color: "from-[#F3E5AB]/15 via-[#15151C] to-[#0E0E12]"
  }
];

export default function HorizontalCaseStudies(): React.JSX.Element {
  const sectionRef = useRef<HTMLElement | null>(null);
  const triggerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    // Only enable pinning & horizontal scroll on desktop/tablets (min-width: 768px)
    const isDesktop = window.innerWidth >= 768;
    if (!isDesktop) return;

    const ctx = gsap.context(() => {
      const pinWrap = triggerRef.current;
      if (!pinWrap || !sectionRef.current) return;

      const totalScrollWidth = pinWrap.scrollWidth - window.innerWidth + 80;

      gsap.to(pinWrap, {
        x: -totalScrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${totalScrollWidth * 1.2}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#060608] py-20 md:py-24 border-y border-[rgba(212,175,55,0.15)]"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[radial-gradient(circle,_rgba(212,175,55,0.08),_transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[radial-gradient(circle,_rgba(212,175,55,0.05),_transparent_70%)] pointer-events-none" />

      {/* Section Header */}
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 mb-12 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#121216] border border-[rgba(212,175,55,0.25)] text-xs uppercase tracking-[0.2em] font-semibold text-[#D4AF37] mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              Horizontal Case Study Gallery
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Real Revenue Multiples.{" "}
              <span className="gold-gradient-text">Zero Vanity Metrics.</span>
            </h2>
          </div>
          <p className="text-sm text-[#A1A1AA] max-w-md">
            Scroll vertically to inspect how our full-funnel media architecture transforms ad accounts across competitive verticals.
          </p>
        </div>
      </div>

      {/* Horizontal Cards Container (Pinned on Desktop, Swipeable on Mobile) */}
      <div className="w-full overflow-x-auto md:overflow-hidden pl-4 sm:pl-6 lg:pl-8 hide-scrollbar">
        <div
          ref={triggerRef}
          className="flex items-stretch gap-6 w-max pr-8 pb-4"
        >
          {CASE_STUDIES.map((study, idx) => (
            <div
              key={study.client}
              className={`w-[85vw] sm:w-[480px] lg:w-[520px] rounded-3xl bg-gradient-to-br ${study.color} border border-[rgba(212,175,55,0.22)] p-7 sm:p-9 flex flex-col justify-between shrink-0 shadow-2xl relative overflow-hidden group hover:border-[#D4AF37]/70 transition-all duration-300`}
            >
              {/* Top Accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* Header row */}
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4AF37] block">
                      Case Study 0{idx + 1} &bull; {study.vertical}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mt-1 group-hover:text-[#E5C77A] transition-colors">
                      {study.client}
                    </h3>
                  </div>

                  <span className="px-3 py-1.5 rounded-full bg-[#0D0D12] border border-[rgba(212,175,55,0.3)] text-xs font-bold text-[#E5C77A] shadow-md shrink-0">
                    {study.badge}
                  </span>
                </div>

                <p className="text-sm text-[#D1D1D6] font-medium leading-snug mb-6">
                  {study.headline}
                </p>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-[#09090D]/80 border border-[rgba(212,175,55,0.12)] mb-6">
                  {study.metrics.map((metric) => (
                    <div key={metric.label}>
                      <span className="text-[10px] text-[#71717A] uppercase tracking-wider block font-medium">
                        {metric.label}
                      </span>
                      <span className="text-base sm:text-lg font-extrabold text-white mt-0.5 block gold-gradient-text">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Strategy breakdown */}
                <div className="text-xs text-[#A1A1AA] leading-relaxed">
                  <strong className="text-white">Growth Engine: </strong>
                  {study.strategy}
                </div>
              </div>

              {/* Bottom Footer */}
              <div className="mt-8 pt-4 border-t border-[rgba(212,175,55,0.1)] flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-[#D4AF37]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Audited Performance Data</span>
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-white group-hover:text-[#E5C77A] transition-colors cursor-pointer"
                >
                  <span>Replicate Framework</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
