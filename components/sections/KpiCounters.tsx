"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  ShieldCheck, 
  Sparkles,
  ArrowUpRight
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const KPIS = [
  {
    target: 45,
    decimals: 0,
    prefix: "$",
    suffix: "M+",
    label: "Ad Spend Deployed",
    subtext: "Managed profitably across Meta, Google & YouTube with strict contribution margin targets.",
    icon: DollarSign
  },
  {
    target: 4.8,
    decimals: 1,
    prefix: "",
    suffix: "x",
    label: "Average Account ROAS",
    subtext: "Audited multi-touch blended return on ad capital across mature e-commerce & high-ticket funnels.",
    icon: TrendingUp
  },
  {
    target: 2.4,
    decimals: 1,
    prefix: "",
    suffix: "M+",
    label: "Conversions & Leads",
    subtext: "First-party purchases and qualified sales leads verified through server-side CAPI tracking.",
    icon: Users
  },
  {
    target: 98.4,
    decimals: 1,
    prefix: "",
    suffix: "%",
    label: "30-Day Retention Rate",
    subtext: "Partnerships renewed monthly on merit with zero long-term restrictive contract locks.",
    icon: ShieldCheck
  }
];

export default function KpiCounters(): React.JSX.Element {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const counters = containerRef.current?.querySelectorAll(".kpi-num");
      if (!counters) return;

      counters.forEach((el) => {
        const targetVal = parseFloat(el.getAttribute("data-target") || "0");
        const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
        const prefix = el.getAttribute("data-prefix") || "";
        const suffix = el.getAttribute("data-suffix") || "";

        const counterObj = { val: 0 };

        gsap.to(counterObj, {
          val: targetVal,
          duration: 2.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none"
          },
          onUpdate: () => {
            if (el) {
              const displayVal = decimals > 0 
                ? counterObj.val.toFixed(decimals) 
                : Math.floor(counterObj.val).toLocaleString();
              el.textContent = `${prefix}${displayVal}${suffix}`;
            }
          }
        });
      });

      // Subtle card stagger fade in
      gsap.from(".kpi-card", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="py-20 sm:py-24 bg-[#09090C] border-y border-[rgba(212,175,55,0.18)] relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-[radial-gradient(ellipse,_rgba(212,175,55,0.08),_transparent_70%)] pointer-events-none" />

      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#121216] border border-[rgba(212,175,55,0.25)] text-xs uppercase tracking-[0.2em] font-semibold text-[#D4AF37] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            Audited Performance Benchmarks
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Numbers Engineered by{" "}
            <span className="gold-gradient-text">Precision Media Buying.</span>
          </h2>
          <p className="text-sm text-[#A1A1AA] mt-3">
            Every dollar deployed is tracked against direct business revenue, customer lifetime value, and contribution margin.
          </p>
        </div>

        {/* Counter Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {KPIS.map((kpi, idx) => {
            const Icon = kpi.icon;
            return (
              <div
                key={idx}
                className="kpi-card p-6 sm:p-8 rounded-3xl bg-[#111116] border border-[rgba(212,175,55,0.2)] hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 shadow-xl hover:shadow-black/70"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#171720] border border-[rgba(212,175,55,0.25)] flex items-center justify-center text-[#D4AF37] group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#71717A]">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Animated Counter Display */}
                  <div
                    className="kpi-num text-4xl sm:text-5xl font-black text-white tracking-tight mb-2 gold-gradient-text"
                    data-target={kpi.target}
                    data-decimals={kpi.decimals}
                    data-prefix={kpi.prefix}
                    data-suffix={kpi.suffix}
                  >
                    {kpi.prefix}{kpi.target}{kpi.suffix}
                  </div>

                  <h3 className="text-base font-bold text-white mb-2 group-hover:text-[#E5C77A] transition-colors">
                    {kpi.label}
                  </h3>
                  <p className="text-xs text-[#8E8E93] leading-relaxed">
                    {kpi.subtext}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[rgba(212,175,55,0.08)] flex items-center justify-between text-xs text-[#D4AF37]">
                  <span className="font-semibold text-[11px] uppercase tracking-wider">Verified Metric</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </div>
            );
          })}
        </div>
        </div>
      </div>
    </section>
  );
}
