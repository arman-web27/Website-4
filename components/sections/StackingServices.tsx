"use client";

import React, { useEffect, useRef } from "react";
import NextLink from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  TrendingUp,
  Target,
  Search,
  Activity,
  Film,
  Layers,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export type StackService = {
  id: string;
  title: string;
  category: string;
  badge: string;
  metric: string;
  metricLabel: string;
  description: string;
  tags: string[];
  image: string;
  href?: string;
  iconKey: "meta" | "google" | "lead" | "web" | "creative" | "tracking";
};

const SERVICES_DATA: StackService[] = [
  {
    id: "meta-ads",
    title: "Meta Ads",
    category: "Paid Social",
    badge: "Full-Funnel Campaigns",
    metric: "4.8x ROAS",
    metricLabel: "Average Blended Return",
    description:
      "High-converting Facebook & Instagram campaigns that reach the right audience, generate quality leads, and drive sales through smart targeting and creative optimization.",
    tags: ["Facebook Ads", "Instagram Ads", "Audience Targeting", "Retargeting Campaigns"],
    image: "/services/meta-ads.jpg",
    href: "#contact",
    iconKey: "meta",
  },
  {
    id: "google-ads",
    title: "Google Ads",
    category: "Search & Display",
    badge: "High-Intent Capture",
    metric: "3.4x Conv Rate",
    metricLabel: "Intent Capture Benchmark",
    description:
      "Capture high-intent buyers at the exact moment of decision. We run Search, Shopping, Performance Max, and YouTube campaigns with precision bidding strategies to drive profitable conversions.",
    tags: ["Google Search Ads", "Performance Max", "YouTube Ads", "Display & Remarketing Ads"],
    image: "/services/google-ads.png",
    href: "#contact",
    iconKey: "google",
  },
  {
    id: "lead-generation",
    title: "Lead Generation",
    category: "Growth Engine",
    badge: "Qualified Pipeline",
    metric: "+320% Leads",
    metricLabel: "Average Lead Volume Uplift",
    description:
      "End-to-end lead generation systems designed to fill your pipeline with qualified prospects. From landing page funnels and form optimization to CRM integration and automated nurture sequences.",
    tags: ["Landing Page Funnels", "Lead Capture & Forms", "CRM Integration", "Automated Lead Nurturing"],
    image: "/services/lead-generation.png",
    href: "#contact",
    iconKey: "lead",
  },
  {
    id: "web-design",
    title: "Web Design & Development",
    category: "Digital Presence",
    badge: "Conversion-First Design",
    metric: "98+ Speed Score",
    metricLabel: "PageSpeed Performance",
    description:
      "Stunning, conversion-optimized websites built with modern frameworks. We design and develop fast, responsive, and SEO-friendly websites that turn visitors into customers.",
    tags: ["Software Development", "UI/UX Design", "Full-Stack Development", "App Development", "Speed Optimization"],
    image: "/services/web-design.jpg",
    href: "#contact",
    iconKey: "web",
  },
  {
    id: "creative-strategy",
    title: "Creative Strategy & Ad Production",
    category: "Creative Studio",
    badge: "Performance Creatives",
    metric: "25+ Creatives/Mo",
    metricLabel: "Active Creative Iterations",
    description:
      "Data-driven creative strategy paired with high-velocity ad production. We produce scroll-stopping video ads, UGC content, static creatives, and motion graphics designed to lower CPA and boost engagement.",
    tags: ["Ad Creative Design", "UGC Content", "Video Ad Editing", "Creative Strategy & Research"],
    image: "/services/creative-strategy.jpg",
    href: "#contact",
    iconKey: "creative",
  },
  {
    id: "tracking-analytics",
    title: "Tracking & Marketing Analytics",
    category: "Data & Insights",
    badge: "Full Attribution",
    metric: "99.4% Accuracy",
    metricLabel: "Event Match Quality",
    description:
      "Bulletproof tracking infrastructure and actionable analytics dashboards. We set up server-side tracking, Meta CAPI, Google Analytics, and custom attribution models so every conversion is accounted for.",
    tags: ["Server-Side Tracking", "Meta CAPI", "Google Analytics", "Conversion Attribution"],
    image: "/services/tracking-analytics.jpg",
    href: "#contact",
    iconKey: "tracking",
  },
];

function ServiceIcon({ iconKey }: { iconKey: StackService["iconKey"] }): React.JSX.Element {
  const cls = "w-5 h-5 text-[#D4AF37]";
  switch (iconKey) {
    case "meta":
      return <Target className={cls} />;
    case "google":
      return <Search className={cls} />;
    case "lead":
      return <TrendingUp className={cls} />;
    case "web":
      return <Layers className={cls} />;
    case "creative":
      return <Film className={cls} />;
    case "tracking":
      return <Activity className={cls} />;
  }
}

function getCardSurfaceClass(index: number): string {
  const variant = index % 3;
  if (variant === 1) {
    return "bg-gradient-to-br from-[#14120C] via-[#0F0E0A] to-[#09090C] border-[rgba(212,175,55,0.3)]";
  }
  if (variant === 2) {
    return "bg-gradient-to-br from-[#13131A] via-[#0D0D12] to-[#08080B] border-[rgba(212,175,55,0.22)]";
  }
  return "bg-gradient-to-br from-[#0D0D12] via-[#0A0A0E] to-[#070709] border-[rgba(212,175,55,0.25)]";
}

export default function StackingServices({
  services = SERVICES_DATA,
}: {
  services?: StackService[];
}): React.JSX.Element {
  const listRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const innerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    // Staggered text reveal for each service card (runs on all viewports)
    const textCtx = gsap.context(() => {
      const cards = cardRefs.current.filter((el): el is HTMLElement => el !== null);
      cards.forEach((card) => {
        const headingEls = card.querySelectorAll(".svc-anim-heading");
        const descEl = card.querySelector(".svc-anim-desc");
        const tagEls = card.querySelectorAll(".svc-anim-tag");
        const ctaEl = card.querySelector(".svc-anim-cta");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 82%",
            once: true,
          },
        });

        tl.fromTo(
          headingEls,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, ease: "power3.out", clearProps: "transform,opacity" }
        );

        if (descEl) {
          tl.fromTo(
            descEl,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: "power3.out", clearProps: "transform,opacity" },
            "-=0.3"
          );
        }

        if (tagEls.length > 0) {
          tl.fromTo(
            tagEls,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.38, stagger: 0.05, ease: "power2.out", clearProps: "transform,opacity" },
            "-=0.25"
          );
        }

        if (ctaEl) {
          tl.fromTo(
            ctaEl,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.42, ease: "power2.out", clearProps: "transform,opacity" },
            "-=0.2"
          );
        }
      });
    }, listRef);

    mm.add("(min-width: 768px)", () => {
      const cards = cardRefs.current.filter((el): el is HTMLElement => el !== null);
      if (cards.length < 2) return;

      const last = cards[cards.length - 1];
      const baseTop = 96; // Clears the floating navbar cleanly
      const stepOffset = 18; // Visible stacked deck offset per card
      const endTop = baseTop + (cards.length - 1) * stepOffset;

      const cleanups: Array<() => void> = [];

      cards.forEach((card, i) => {
        const top = baseTop + i * stepOffset;

        const pin = ScrollTrigger.create({
          trigger: card,
          start: `top ${top}`,
          endTrigger: last,
          end: `top ${endTop}`,
          pin: true,
          pinSpacing: false,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        });
        cleanups.push(() => pin.kill());

        if (card === last) return;

        const inner = innerRefs.current[i] || card.firstElementChild;
        if (!inner) return;

        const targetScale = 1 - (cards.length - 1 - i) * 0.032;

        // fromTo ensures brightness starts at 1 instead of 0
        const tw = gsap.fromTo(
          inner,
          { scale: 1, filter: "brightness(1)" },
          {
            scale: targetScale,
            filter: "brightness(0.76)",
            ease: "none",
            scrollTrigger: {
              trigger: cards[i + 1],
              start: "top bottom",
              end: `top ${top}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );

        cleanups.push(() => {
          if (tw.scrollTrigger) tw.scrollTrigger.kill();
          tw.kill();
          gsap.set(inner, { clearProps: "transform,filter" });
        });
      });

      const refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);

      return () => {
        window.clearTimeout(refreshTimer);
        cleanups.forEach((fn) => fn());
      };
    });

    return () => {
      textCtx.revert();
      mm.revert();
    };
  }, [services.length]);

  return (
    <div ref={listRef} className="flex flex-col gap-6 sm:gap-8 w-full">
      {services.map((service, i) => {
        return (
          <article
            key={service.id}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="w-full"
          >
            <div
              ref={(el) => {
                innerRefs.current[i] = el;
              }}
              className={`origin-top grid grid-cols-1 md:grid-cols-[1fr_1.06fr] gap-6 sm:gap-8 lg:gap-11 items-center p-6 sm:p-8 lg:p-10 rounded-2xl border shadow-[0_32px_70px_-24px_rgba(0,0,0,0.9)] backdrop-blur-sm will-change-transform ${getCardSurfaceClass(
                i
              )}`}
            >
              {/* Left Column: Copy, Tags & CTA */}
              <div className="flex flex-col items-start gap-3.5 sm:gap-4 text-left">
                {/* Icon + Category Label */}
                <div className="svc-anim-heading flex items-center gap-3.5">
                  <span className="inline-grid place-items-center w-11 h-11 rounded-xl bg-[rgba(212,175,55,0.12)] border border-[rgba(212,175,55,0.28)] shrink-0">
                    <ServiceIcon iconKey={service.iconKey} />
                  </span>
                  <div className="flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase">
                    <span className="text-[#E5C77A]">{service.category}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="svc-anim-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#FAFAFC] tracking-tight leading-[1.12] mt-1">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="svc-anim-desc text-sm sm:text-[15.5px] text-[#C8C8D2] leading-relaxed max-w-xl">
                  {service.description}
                </p>

                {/* Deliverable Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="svc-anim-tag inline-flex items-center gap-1.5 rounded-lg border border-[rgba(229,199,122,0.22)] bg-[#141419] px-2.5 py-1 text-[11px] font-medium tracking-wider text-[#E4E4EC] uppercase"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#E5C77A]" />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA Button */}
                {service.href && (
                  <div className="svc-anim-cta pt-2">
                    <NextLink
                      href={service.href}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider btn-gold shadow-lg group transition-all active:scale-95"
                    >
                      <span>Schedule Strategy</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </NextLink>
                  </div>
                )}
              </div>

              {/* Right Column: Visual Media + Metric Overlay */}
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-[rgba(212,175,55,0.2)] bg-[#07070A] group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-full object-cover brightness-90 contrast-105 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
