"use client";

import React, { useEffect, useRef, useState, type CSSProperties } from "react";
import NextLink from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  TrendingUp,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export type CubeService = {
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
};

const DEFAULT_SERVICES: CubeService[] = [
  {
    id: "meta-ads",
    title: "Meta Performance Ads",
    category: "Paid Social Scale",
    badge: "Full-Funnel Testing",
    metric: "4.8x ROAS",
    metricLabel: "Average Blended Return",
    description: "High-velocity Facebook & Instagram ad campaigns driven by UGC creative hooks, dynamic catalog ads, and Advantage+ shopping scaling frameworks.",
    tags: ["Meta CAPI Tracking", "Advantage+ Shopping", "UGC Creative Hooks", "Dynamic Catalog Ads"],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1600&q=80&auto=format&fit=crop",
    href: "#contact",
  },
  {
    id: "google-ads",
    title: "Google High-Intent Search & PMax",
    category: "Commercial Intent",
    badge: "Precision Bidding",
    metric: "3.4x Conv Rate",
    metricLabel: "Intent Capture Benchmark",
    description: "Capture in-market commercial buyers at the exact point of decision with negative keyword scrubbing, Performance Max optimization, and Smart Bidding.",
    tags: ["Google PMax", "Search Intent Scrubbing", "Negative Keyword Rules", "Offline Conversion Sync"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&q=80&auto=format&fit=crop",
    href: "#contact",
  },
  {
    id: "conversion-optimization",
    title: "Full-Funnel CRO Architecture",
    category: "Post-Click Science",
    badge: "Frictionless Journeys",
    metric: "+42% Checkout",
    metricLabel: "Average Conversion Uplift",
    description: "Eliminate drop-off points with mobile-first landing page optimization, continuous multivariate testing, and frictionless post-click user experiences.",
    tags: ["Mobile Funnel Design", "Multivariate Testing", "Speed Engineering", "Heatmap Diagnostics"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=80&auto=format&fit=crop",
    href: "#contact",
  },
  {
    id: "tracking-attribution",
    title: "Server-Side CAPI & Attribution",
    category: "Data Infrastructure",
    badge: "Zero Signal Loss",
    metric: "99.4% Match",
    metricLabel: "Meta Event Match Quality",
    description: "Restore signal lost to ad blockers and iOS privacy restrictions with Server-Side GTM and Meta Conversions API for uncompromised algorithmic attribution.",
    tags: ["Server-Side GTM", "Meta CAPI Protocol", "First-Party Attribution", "Cookieless Tracking"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1600&q=80&auto=format&fit=crop",
    href: "#contact",
  },
  {
    id: "creative-engine",
    title: "Direct Response Creative Engine",
    category: "High-Velocity Media",
    badge: "Content Performance",
    metric: "25+ Hooks/Mo",
    metricLabel: "Active Creative Iterations",
    description: "Systematic creative production pipeline delivering scroll-stopping video hooks, high-converting creator UGC, and modular static ad angles designed to lower CPA.",
    tags: ["Direct Response UGC", "Hook Velocity Testing", "Modular Static Creatives", "Fatigue Defense"],
    image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1600&q=80&auto=format&fit=crop",
    href: "#contact",
  },
  {
    id: "omnichannel-scale",
    title: "Omnichannel Media Scaling",
    category: "Enterprise Media",
    badge: "Capital Deployment",
    metric: "$45M+ Deployed",
    metricLabel: "Profitable Managed Spend",
    description: "Cross-channel budget orchestration across Meta, Google, YouTube, and retargeting channels with strict contribution margin and CAC defense rules.",
    tags: ["Cross-Channel Orchestration", "Blended CAC Defense", "LTV Multipliers", "Predictable Scaling"],
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1600&q=80&auto=format&fit=crop",
    href: "#contact",
  },
];

// 4 faces of a CSS 3D prism / cube around X axis: front, top, back, bottom
const BASE = [0, -90, -180, 90];
const wrap = (i: number, n: number) => ((i % n) + n) % n;
const frontFace = (step: number) => (4 - wrap(step, 4)) % 4;
const pad = (i: number) => String(i + 1).padStart(2, "0");

const OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
const enter = (active: boolean, delay: number, duration = 0.85): CSSProperties => ({
  transition: active
    ? `transform ${duration}s ${OUT} ${delay}s, opacity ${duration * 0.6}s ease ${delay}s, filter ${duration}s ${OUT} ${delay}s`
    : "transform 0s 0.25s, opacity 0.25s ease, filter 0s 0.25s",
});

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*+";
function Scramble({ text, active, className = "" }: { text: string; active: boolean; className?: string }) {
  const [out, setOut] = useState(text);

  useEffect(() => {
    if (!active || (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      return;
    }
    let frame = 0;
    let raf = 0;
    const run = () => {
      frame++;
      setOut(
        [...text]
          .map((c, i) => (c === " " || frame > 8 + i * 2 ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
          .join("")
      );
      if (frame < 10 + text.length * 2) {
        raf = requestAnimationFrame(run);
      }
    };
    raf = requestAnimationFrame(run);
    return () => cancelAnimationFrame(raf);
  }, [active, text]);

  return (
    <span className={`whitespace-nowrap font-mono ${className}`} aria-label={text}>
      {active ? out : text}
    </span>
  );
}

export interface CubeServiceSliderProps {
  services?: CubeService[];
  accent?: string;
  className?: string;
  pinnedSectionRef?: React.RefObject<HTMLDivElement | null>;
}

export default function CubeServiceSlider({
  services = DEFAULT_SERVICES,
  accent = "#D4AF37",
  className = "",
  pinnedSectionRef,
}: CubeServiceSliderProps): React.JSX.Element {
  const n = services.length;
  const containerRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const cubeRef = useRef<HTMLDivElement>(null);
  const faceRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const currentCardRef = useRef<number>(0);

  useEffect(() => {
    const container = containerRef.current;
    const root = rootRef.current;
    const scene = sceneRef.current;
    const cube = cubeRef.current;
    const faces = faceRefs.current;
    if (!container || !root || !scene || !cube) return;

    let half = scene.offsetHeight / 2;

    const measure = () => {
      half = scene.offsetHeight / 2;
      faces.forEach((f, i) => {
        if (f) {
          f.style.transform = `rotateX(${BASE[i]}deg) translateZ(${half}px)`;
        }
      });
      scene.style.perspective = `${half * 4.5}px`;
    };

    measure();

    const ro = new ResizeObserver(() => {
      measure();
      ScrollTrigger.refresh();
    });
    ro.observe(scene);

    const pinTarget = pinnedSectionRef?.current || container;

    // GSAP ScrollTrigger: Pin the card in the center of the viewport,
    // rotate through all 6 cards, and then allow page scroll to continue to the next section
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: pinTarget,
        start: "top top",
        end: () => `+=${Math.max(window.innerHeight * 2.8, 2200)}`,
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        snap: {
          snapTo: 1 / (n - 1),
          duration: { min: 0.2, max: 0.4 },
          delay: 0.08,
          ease: "power2.out",
        },
        onUpdate: (self) => {
          const curDeg = self.progress * (n - 1) * 90;
          if (cube) {
            cube.style.transform = `translateZ(${-half}px) rotateX(${curDeg}deg)`;
          }
          const cardIdx = Math.max(0, Math.min(n - 1, Math.round(curDeg / 90)));
          if (cardIdx !== currentCardRef.current) {
            currentCardRef.current = cardIdx;
            setActiveCardIndex(cardIdx);
          }
        },
      });
    }, pinTarget);

    // Mouse drag support to smoothly scroll the window
    let dragY: number | null = null;
    let moved = 0;

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      dragY = e.clientY;
      moved = 0;
    };

    const onMove = (e: PointerEvent) => {
      if (dragY === null) return;
      const dy = e.clientY - dragY;
      dragY = e.clientY;
      moved += Math.abs(dy);
      if (moved > 4 && root) {
        root.setPointerCapture(e.pointerId);
      }
      window.scrollBy({ top: -dy * 1.8, behavior: "auto" });
    };

    const onUp = () => {
      dragY = null;
    };

    const onClick = (e: MouseEvent) => {
      if (moved > 6) e.preventDefault();
    };

    root.addEventListener("pointerdown", onDown);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerup", onUp);
    root.addEventListener("pointercancel", onUp);
    root.addEventListener("click", onClick, true);

    return () => {
      ro.disconnect();
      ctx.revert();
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onUp);
      root.removeEventListener("click", onClick, true);
    };
  }, [n, pinnedSectionRef]);

  // Current virtual step: -activeCardIndex
  const step = -activeCardIndex;

  // 4 faces mapping to the clamped services
  const owner: number[] = [];
  for (let off = -1; off <= 2; off++) {
    const projIdx = activeCardIndex + off;
    // Clamp to valid 0..(n-1) range so it strictly represents the 6 cards
    const clampedIdx = Math.max(0, Math.min(n - 1, projIdx));
    owner[frontFace(step + off)] = clampedIdx;
  }
  const activeFace = frontFace(step);

  return (
    <div
      ref={containerRef}
      className={`w-full flex flex-col items-center select-none ${className}`}
    >
      {/* ------------------------------------------------------------- */}
      {/* 3D CUBE CARD SCENE                                            */}
      {/* ------------------------------------------------------------- */}
      <div
        ref={rootRef}
        tabIndex={0}
        aria-roledescription="carousel"
        aria-label="Services 3D Cube Showcase"
        className="relative w-full h-[470px] sm:h-[500px] lg:h-[520px] cursor-grab touch-none overflow-hidden outline-none rounded-2xl border border-[rgba(212,175,55,0.25)] bg-gradient-to-b from-[#0C0C10] via-[#09090C] to-[#050507] shadow-[0_20px_60px_rgba(0,0,0,0.85)] active:cursor-grabbing focus-visible:ring-1 focus-visible:ring-[#D4AF37]/50"
        style={{ "--accent": accent } as CSSProperties}
      >
        {/* Soft Ambient Radial Background Glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.12),transparent_70%)]" />

        <div
          ref={sceneRef}
          className="relative w-full h-full overflow-hidden rounded-[inherit]"
        >
          <div
            ref={cubeRef}
            className="absolute inset-0 [transform-style:preserve-3d] will-change-transform"
          >
            {owner.map((p, f) => (
              <div
                key={f}
                ref={(el) => {
                  faceRefs.current[f] = el;
                }}
                className="absolute inset-0 overflow-hidden [backface-visibility:hidden] rounded-[inherit]"
                aria-hidden={f !== activeFace}
              >
                <FaceCard
                  service={services[p]}
                  index={p}
                  flip={p % 2 === 1}
                  active={f === activeFace}
                />
              </div>
            ))}
          </div>

          {/* Internal Vignette Depth Shadow */}
          <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_80px_rgba(0,0,0,0.7)]" />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  FaceCard: Individual Face of the 3D Cube Card                     */
/* ------------------------------------------------------------------ */
function FaceCard({
  service,
  index,
  flip,
  active,
}: {
  service: CubeService;
  index: number;
  flip: boolean;
  active: boolean;
}) {
  const words = service.title.split(" ");
  let letter = 0;

  return (
    <div className={`flex h-full w-full flex-col ${flip ? "md:flex-row-reverse" : "md:flex-row"}`}>
      {/* ==========================================
          MEDIA / IMAGE PANEL (50% on Desktop)
          ========================================== */}
      <div className="relative h-[42%] md:h-full md:w-[50%] shrink-0 overflow-hidden bg-[#0A0A0E]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={service.image}
          alt={service.title}
          draggable={false}
          className="absolute inset-0 size-full object-cover transition-transform duration-1000 ease-out"
          style={{
            transform: active ? "scale(1.02)" : "scale(1.15)",
            filter: "brightness(0.85) contrast(1.08)",
          }}
        />

        {/* Ambient Dark Scrim & Subtle Gold Tint Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C10] via-transparent to-[rgba(0,0,0,0.4)] md:bg-gradient-to-r md:from-transparent md:to-[#0C0C10]/90" />

        {/* Corner Metric Badge */}
        <div
          className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-10 px-4 py-2.5 rounded-2xl bg-[#0D0D12]/90 backdrop-blur-md border border-[rgba(212,175,55,0.3)] shadow-xl flex items-center gap-3"
          style={{ ...enter(active, 0.35, 0.7) }}
        >
          <div className="w-8 h-8 rounded-xl bg-[#1A1A22] border border-[rgba(212,175,55,0.3)] flex items-center justify-center text-[#D4AF37]">
            <TrendingUp className="w-4 h-4 text-[#D4AF37]" />
          </div>
          <div>
            <div className="text-sm sm:text-base font-extrabold text-white font-mono leading-none">
              {service.metric}
            </div>
            <div className="text-[10px] text-[#A1A1AA] uppercase tracking-wider mt-0.5">
              {service.metricLabel}
            </div>
          </div>
        </div>

        {/* Top Floating Badge */}
        <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0D0D12]/80 backdrop-blur-md border border-[rgba(212,175,55,0.25)] text-[11px] font-semibold text-[#E5C77A] tracking-wider uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-ping" />
            {service.badge}
          </div>
        </div>
      </div>

      {/* ==========================================
          CONTENT PANEL (50% on Desktop)
          ========================================== */}
      <div className="relative flex min-h-0 flex-1 flex-col justify-between overflow-hidden p-5 sm:p-7 lg:p-8 bg-[#0B0B0E]/95">
        {/* Soft Background Image Reflection Blur */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={service.image}
          alt=""
          draggable={false}
          className="pointer-events-none absolute inset-0 size-full scale-150 object-cover opacity-15 blur-3xl saturate-150"
        />
        <div className="pointer-events-none absolute inset-0 bg-[#0B0B0E]/80" />

        {/* 1. Header Meta Bar */}
        <div className="relative flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase">
          <span className="text-[#D4AF37] font-mono font-bold">{pad(index)}</span>
          <span className="h-px w-6 bg-[rgba(212,175,55,0.3)]" />
          <Scramble text={service.category} active={active} className="text-[#E5C77A]" />
        </div>

        {/* 2. Main Title & Description */}
        <div className="relative my-auto py-1.5">
          <h3 className="text-xl sm:text-2xl lg:text-[28px] font-extrabold tracking-tight text-white leading-tight">
            {words.map((w, wi) => (
              <span key={wi} className="inline-block whitespace-nowrap">
                {[...w].map((ch, ci) => (
                  <span key={ci} className="inline-block overflow-hidden pb-[0.06em] align-bottom">
                    <span
                      className="inline-block"
                      style={{
                        transform: active ? "none" : "translateY(110%)",
                        ...enter(active, 0.12 + letter++ * 0.02, 0.95),
                      }}
                    >
                      {ch}
                    </span>
                  </span>
                ))}
                {wi < words.length - 1 && " "}
              </span>
            ))}
          </h3>

          <p className="mt-2.5 sm:mt-3 text-xs sm:text-[13px] lg:text-sm leading-relaxed text-[#A1A1AA] max-w-xl">
            {service.description.split(" ").map((w, i) => (
              <span
                key={i}
                className="inline-block whitespace-pre"
                style={{
                  transform: active ? "none" : "translateY(0.4em)",
                  opacity: active ? 1 : 0,
                  filter: active ? "none" : "blur(6px)",
                  ...enter(active, 0.35 + i * 0.015, 0.8),
                }}
              >
                {w}{" "}
              </span>
            ))}
          </p>
        </div>

        {/* 3. Deliverable Tags & CTA Button */}
        <div className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-3.5 pt-2.5 border-t border-[rgba(212,175,55,0.12)]">
          {/* Feature Pills */}
          <div className="flex flex-wrap gap-1.5 max-w-md">
            {service.tags.map((t, i) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[rgba(212,175,55,0.18)] bg-[#121217] px-2.5 py-1 text-[11px] font-medium tracking-wider text-[#D1D1D6] uppercase transition-all duration-300 hover:border-[#D4AF37] hover:text-[#E5C77A]"
                style={{
                  transform: active ? "none" : "translateY(8px)",
                  opacity: active ? 1 : 0,
                  ...enter(active, 0.5 + i * 0.05, 0.65),
                }}
              >
                <span className="w-1 h-1 rounded-full bg-[#D4AF37]" />
                {t}
              </span>
            ))}
          </div>

          {/* Schedule Strategy CTA Button */}
          {service.href && (
            <NextLink
              href={service.href}
              className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider btn-gold shadow-lg group shrink-0 transition-all active:scale-95"
              style={{
                opacity: active ? 1 : 0,
                transform: active ? "none" : "translateY(8px)",
                ...enter(active, 0.65, 0.65),
              }}
              tabIndex={active ? 0 : -1}
            >
              <span>Schedule Strategy</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </NextLink>
          )}
        </div>
      </div>
    </div>
  );
}
