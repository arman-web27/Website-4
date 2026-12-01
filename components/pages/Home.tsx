"use client";
 
import React, { useState, useEffect, useRef } from "react";
import NextLink from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Award,
  TrendingUp,
  Zap,
  Target,
  BadgeDollarSign,
  Users,
  BarChart3,
  Rocket,
} from "lucide-react";
 
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}
 
// Official Authentic Meta 3D Gradient Vector Icon
function MetaIcon({ className = "w-8 h-8" }: { className?: string }): React.JSX.Element {
  return (
    <svg className={className} viewBox="0 0 290 191" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="meta-grad-hero-1" x1="61" y1="117" x2="259" y2="127" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0064e1" offset="0" />
          <stop stopColor="#0064e1" offset="0.4" />
          <stop stopColor="#0073ee" offset="0.83" />
          <stop stopColor="#0082fb" offset="1" />
        </linearGradient>
        <linearGradient id="meta-grad-hero-2" x1="45" y1="139" x2="45" y2="66" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0082fb" offset="0" />
          <stop stopColor="#0064e0" offset="1" />
        </linearGradient>
      </defs>
      <path
        fill="#0081fb"
        d="m31.06,125.96c0,10.98 2.41,19.41 5.56,24.51 4.13,6.68 10.29,9.51 16.57,9.51 8.1,0 15.51-2.01 29.79-21.76 11.44-15.83 24.92-38.05 33.99-51.98l15.36-23.6c10.67-16.39 23.02-34.61 37.18-46.96 11.56-10.08 24.03-15.68 36.58-15.68 21.07,0 41.14,12.21 56.5,35.11 16.81,25.08 24.97,56.67 24.97,89.27 0,19.38-3.82,33.62-10.32,44.87-6.28,10.88-18.52,21.75-39.11,21.75l0-31.02c17.63,0 22.03-16.2 22.03-34.74 0-26.42-6.16-55.74-19.73-76.69-9.63-14.86-22.11-23.94-35.84-23.94-14.85,0-26.8,11.2-40.23,31.17-7.14,10.61-14.47,23.54-22.7,38.13l-9.06,16.05c-18.2,32.27-22.81,39.62-31.91,51.75-15.95,21.24-29.57,29.29-47.5,29.29-21.27,0-34.72-9.21-43.05-23.09-6.8-11.31-10.14-26.15-10.14-43.06z"
      />
      <path
        fill="url(#meta-grad-hero-1)"
        d="m24.49,37.3c14.24-21.95 34.79-37.3 58.36-37.3 13.65,0 27.22,4.04 41.39,15.61 15.5,12.65 32.02,33.48 52.63,67.81l7.39,12.32c17.84,29.72 27.99,45.01 33.93,52.22 7.64,9.26 12.99,12.02 19.94,12.02 17.63,0 22.03-16.2 22.03-34.74l27.4-.86c0,19.38-3.82,33.62-10.32,44.87-6.28,10.88-18.52,21.75-39.11,21.75-12.8,0-24.14-2.78-36.68-14.61-9.64-9.08-20.91-25.21-29.58-39.71l-25.79-43.08c-12.94-21.62-24.81-37.74-31.68-45.04-7.39-7.85-16.89-17.33-32.05-17.33-12.27,0-22.69,8.61-31.41,21.78z"
      />
      <path
        fill="url(#meta-grad-hero-2)"
        d="m82.35,31.23c-12.27,0-22.69,8.61-31.41,21.78-12.33,18.61-19.88,46.33-19.88,72.95 0,10.98 2.41,19.41 5.56,24.51l-26.48,17.44c-6.8-11.31-10.14-26.15-10.14-43.06 0-30.75 8.44-62.8 24.49-87.55 14.24-21.95 34.79-37.3 58.36-37.3z"
      />
    </svg>
  );
}
 
// Official Authentic Google Ads Multi-Color Icon
function GoogleAdsIcon({ className = "w-8 h-8" }: { className?: string }): React.JSX.Element {
  return (
    <svg className={className} viewBox="0 0 252 232" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M85.9 28.6c2.4-6.3 5.7-12.1 10.6-16.8 19.6-19.1 52-14.3 65.3 9.7 10 18.2 20.6 36 30.9 54 17.2 29.9 34.6 59.8 51.6 89.8 14.3 25.1-1.2 56.8-29.6 61.1-17.4 2.6-33.7-5.4-42.7-21-15.1-26.3-30.3-52.6-45.4-78.8-0.3-0.6-0.7-1.1-1.1-1.6-1.6-1.3-2.3-3.2-3.3-4.9-6.7-11.8-13.6-23.5-20.3-35.2-4.3-7.6-8.8-15.1-13.1-22.7-3.9-6.8-5.7-14.2-5.5-22-0.3-4 0.2-8 2-11.6z"
        fill="#4285F4"
      />
      <path
        d="M85.9 28.6c-0.9 3.6-1.7 7.2-1.9 11-0.3 8.4 1.8 16.2 6 23.5 11 18.9 22 37.9 32.9 56.9 1 1.7 1.8 3.4 2.8 5-6 10.4-12 20.7-18.1 31.1-8.4 14.5-16.8 29.1-25.3 43.6-0.4 0-0.5-0.2-0.6-0.5-0.1-0.8 0.2-1.5 0.4-2.3 4.1-15 0.7-28.3-9.6-39.7-6.3-6.9-14.3-10.8-23.5-12.1-12-1.7-22.6 1.4-32.1 8.9-1.7 1.3-2.8 3.2-4.8 4.2-0.4 0-0.6-0.2-0.7-0.5 4.8-8.3 9.5-16.6 14.3-24.9 19.8-34.4 39.6-68.8 59.5-103.1 0.2-0.4 0.5-0.7 0.7-1.1z"
        fill="#FBBC04"
      />
      <path
        d="M11.8 158c1.9-1.7 3.7-3.5 5.7-5.1 24.3-19.2 60.8-5.3 66.1 25.1 1.3 7.3 0.6 14.3-1.6 21.3-0.1 0.6-0.2 1.1-0.4 1.7-0.9 1.6-1.7 3.3-2.7 4.9-8.9 14.7-22 22-39.2 20.9-19.7-1.2-35.2-16-37.9-35.6-1.3-9.5 0.6-18.4 5.5-26.6 1-1.8 2.2-3.4 3.3-5.2 0.8-0.6 0.6-1.4 1.2-1.4z"
        fill="#34A853"
      />
    </svg>
  );
}
 
const DYNAMIC_KEYWORDS = ["Growth.", "Sales.", "Conversions.", "Results."];
 
/**
 * Aceternity-style LayoutTextFlip
 * `glowRef` = overlay that the golden ribbon lights up when it sweeps past the pill (GIF effect).
 */
function LayoutTextFlip({
  text,
  words = DYNAMIC_KEYWORDS,
  duration = 3000,
  glowRef,
}: {
  text?: string;
  words?: string[];
  duration?: number;
  glowRef?: React.Ref<HTMLSpanElement>;
}): React.JSX.Element {
  const [currentIndex, setCurrentIndex] = useState(0);
  const prefersReduced = useReducedMotion();
 
  useEffect(() => {
    if (prefersReduced || words.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, duration);
    return () => clearInterval(interval);
  }, [duration, prefersReduced, words.length]);
 
  return (
    <span className="relative inline-flex flex-wrap items-center justify-center gap-3 text-center">
      <span
        className="pointer-events-none absolute -inset-3 -z-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(229,199,122,0.26)_0%,rgba(212,175,55,0.08)_50%,transparent_75%)] blur-2xl"
        aria-hidden="true"
      />
 
      {text && (
        <motion.span
          layoutId="subtext"
          className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#FAFAFC]"
        >
          {text}
        </motion.span>
      )}
 
      <motion.span
        layout
        transition={{ layout: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } }}
        className="relative inline-flex items-center justify-center overflow-hidden rounded-2xl border border-[rgba(229,199,122,0.38)] bg-[linear-gradient(135deg,rgba(255,255,255,0.06)_0%,rgba(14,14,20,0.88)_55%,rgba(229,199,122,0.1)_100%)] px-5 sm:px-7 py-1 sm:py-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.65),0_0_28px_rgba(212,175,55,0.16),inset_0_1px_0_rgba(255,243,210,0.22)] backdrop-blur-xl"
      >
        {/* Ribbon-driven glass highlight (opacity set from the ribbon timeline) */}
        <span
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 bg-[linear-gradient(120deg,rgba(255,244,214,0.06)_0%,rgba(255,236,190,0.26)_50%,rgba(255,244,214,0.06)_100%)] shadow-[inset_0_0_28px_rgba(243,217,147,0.4)]"
        />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={currentIndex}
            initial={prefersReduced ? false : { y: -26, filter: "blur(6px)", opacity: 0 }}
            animate={prefersReduced ? { opacity: 1 } : { y: 0, filter: "blur(0px)", opacity: 1 }}
            exit={prefersReduced ? undefined : { y: 28, filter: "blur(6px)", opacity: 0 }}
            transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className="relative inline-block whitespace-nowrap will-change-[transform,opacity,filter] bg-[linear-gradient(180deg,#FFF8DC_0%,#F3D993_35%,#D4AF37_75%,#AA7C11_100%)] bg-clip-text text-transparent drop-shadow-[0_4px_20px_rgba(229,199,122,0.35)]"
          >
            {words[currentIndex]}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </span>
  );
}
 
/**
 * Light beam that travels around a card's border (gold on Meta, cyan on Google in the GIF).
 */
function BorderBeam({
  color,
  duration = 3,
  delay = 0,
}: {
  color: string;
  duration?: number;
  delay?: number;
}): React.JSX.Element {
  const mask = "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)";
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden"
      style={{
        padding: "1.5px",
        WebkitMask: mask,
        WebkitMaskComposite: "xor",
        mask,
        maskComposite: "exclude",
      }}
    >
      <span
        className="absolute left-1/2 top-1/2 aspect-square w-[260%]"
        style={{
          background: `conic-gradient(from 0deg, transparent 0deg, transparent 230deg, ${color}33 290deg, ${color} 340deg, #FFFFFF 354deg, transparent 360deg)`,
          animation: `mfaBeamSpin ${duration}s linear infinite`,
          animationDelay: `${delay}s`,
        }}
      />
    </span>
  );
}
 
// 5 Scrolling Growth Pillars
const HERO_PILLARS = [
  { label: "Qualified Leads", icon: Target },
  { label: "More Sales", icon: BadgeDollarSign },
  { label: "Customer Growth", icon: Users },
  { label: "Higher Conversions", icon: BarChart3 },
  { label: "Profitable Scaling", icon: Rocket },
] as const;
 
function HeroMarquee(): React.JSX.Element {
  const trackRef = useRef<HTMLDivElement>(null);
 
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !trackRef.current) return;
 
    const ctx = gsap.context(() => {
      gsap.fromTo(
        trackRef.current,
        { xPercent: 0 },
        { xPercent: -50, duration: 32, ease: "none", repeat: -1, force3D: true }
      );
    }, trackRef);
 
    return () => ctx.revert();
  }, []);
 
  const renderGroup = (prefix: string, ariaHidden?: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden}>
      {HERO_PILLARS.map((item, idx) => {
        const Icon = item.icon;
        return (
          <div key={`${prefix}-${idx}`} className="flex items-center gap-3.5 px-6 sm:px-8 py-2.5 shrink-0">
            <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[linear-gradient(135deg,rgba(243,217,147,0.16)_0%,rgba(212,175,55,0.06)_100%)] border border-[rgba(229,199,122,0.38)] flex items-center justify-center shadow-[0_6px_18px_rgba(0,0,0,0.45)] shrink-0">
              <Icon className="w-5 h-5 text-[#F3D993]" />
            </span>
            <span className="text-base sm:text-lg md:text-xl font-bold tracking-tight text-[#F5F5F8] whitespace-nowrap">
              {item.label}
            </span>
            <span className="ml-4 sm:ml-6 w-1.5 h-1.5 rounded-full bg-[#D4AF37]/60 shrink-0" />
          </div>
        );
      })}
    </div>
  );
 
  return (
    <div className="w-full overflow-hidden bg-transparent pb-6 border-b border-[rgba(229,199,122,0.18)] [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div ref={trackRef} className="flex w-max flex-nowrap items-center will-change-transform">
        {renderGroup("a")}
        {renderGroup("b", true)}
        {renderGroup("c", true)}
        {renderGroup("d", true)}
      </div>
    </div>
  );
}
 
// Floating Ambient Gold Particles Data
const PARTICLES = [
  { top: "14%", left: "12%", size: "4px", dur: "7s", delay: "0s" },
  { top: "24%", left: "86%", size: "5px", dur: "9s", delay: "1.2s" },
  { top: "48%", left: "8%", size: "3px", dur: "8s", delay: "2.1s" },
  { top: "58%", left: "91%", size: "4px", dur: "6.5s", delay: "0.7s" },
  { top: "36%", left: "24%", size: "3px", dur: "10s", delay: "1.8s" },
  { top: "32%", left: "76%", size: "3.5px", dur: "8.5s", delay: "0.4s" },
];
 
/* ------------------------------------------------------------------ */
/* GOLDEN RIBBON SWEEP (the main GIF animation)                        */
/* ------------------------------------------------------------------ */
// S-curve: starts low on the left, crests across "Measurable Business", tails down to the right.
const RIBBON_PATH_A =
  "M -60 220 C 80 272, 260 244, 420 162 S 700 92, 820 120 S 980 198, 1060 212";
const RIBBON_PATH_B =
  "M -60 234 C 84 288, 270 258, 432 176 S 706 108, 826 136 S 986 214, 1060 228";
 
// [dash length, stroke width, color, opacity] — stacked dashes make a tapered comet tail
const RIBBON_CORE: [number, number, string, number][] = [
  [440, 1.2, "#B8862E", 0.35],
  [280, 2, "#E5C77A", 0.6],
  [160, 3, "#F3D993", 0.9],
  [70, 4, "#FFF8E1", 1],
];
const RIBBON_STRAND: [number, number, string, number][] = [
  [360, 0.8, "#E5C77A", 0.35],
  [180, 1.4, "#F3D993", 0.7],
];
const RIBBON_GLOW: [number, number, string, number][] = [
  [320, 16, "#D4AF37", 0.45],
  [140, 26, "#F3D993", 0.55],
];
const RIBBON_PARTICLE_COUNT = 42;
 
function RibbonLayer({
  data,
  path,
  pathRef,
}: {
  data: [number, number, string, number][];
  path: string;
  pathRef?: React.Ref<SVGPathElement>;
}): React.JSX.Element {
  return (
    <>
      {pathRef && <path ref={pathRef} d={path} fill="none" stroke="none" />}
      {data.map(([len, w, c, o], i) => (
        <path
          key={i}
          data-dash={len}
          d={path}
          pathLength={1000}
          fill="none"
          stroke={c}
          strokeOpacity={o}
          strokeWidth={w}
          strokeLinecap="round"
          strokeDasharray={`${len} 4000`}
          strokeDashoffset={len + 200}
        />
      ))}
    </>
  );
}
 
export default function Home(): React.JSX.Element {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const bgClipRef = useRef<HTMLDivElement>(null);
  const bgImgRef = useRef<HTMLDivElement>(null);
  const hazeRef = useRef<HTMLDivElement>(null);
 
  const badgeRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const line3Ref = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
 
  const ribbonWrapRef = useRef<HTMLDivElement>(null);
  const ribbonPathRef = useRef<SVGPathElement>(null);
  const pillGlowRef = useRef<HTMLSpanElement>(null);
  const metaCardRef = useRef<HTMLAnchorElement>(null);
  const googleCardRef = useRef<HTMLAnchorElement>(null);
 
  // Scroll-driven 3D perspective & scale reveal on Hero Video Card
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;
 
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.fromTo(
          ".hero-video-card",
          {
            scale: 0.88,
            rotateX: 14,
            y: 60,
            opacity: 0.85,
            transformPerspective: 1400,
            transformOrigin: "center top",
          },
          {
            scale: 1,
            rotateX: 0,
            y: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".hero-video-card",
              start: "top 95%",
              end: "top 35%",
              scrub: 1.2,
            },
          }
        );
      }
    });
 
    return () => ctx.revert();
  }, []);
 
  // Intro reveal timeline synced with Preloader (CONTENT_AT = 2.35s preserved)
  useEffect(() => {
    const clipEl = bgClipRef.current;
    const bgImg = bgImgRef.current;
    const haze = hazeRef.current;
    const badgeEl = badgeRef.current;
    const line1El = line1Ref.current;
    const line2El = line2Ref.current;
    const line3El = line3Ref.current;
    const cardsEl = cardsRef.current;
    const trustEl = trustRef.current;
    const dashboardEl = dashboardRef.current;
    const navEl = document.getElementById("main-navbar-header");
 
    if (!clipEl || !bgImg) return;
 
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      if (navEl) gsap.set(navEl, { opacity: 1, yPercent: 0, clearProps: "transform" });
      return;
    }
 
    const wordSpans1 = line1El ? line1El.querySelectorAll(".hero-word-anim") : [];
    const wordSpans2 = line2El ? line2El.querySelectorAll(".hero-word-anim") : [];

    gsap.set(bgImg, { scale: 1.08, force3D: true });
    gsap.set([badgeEl, line3El, cardsEl, trustEl, dashboardEl], { opacity: 0 });
    if (wordSpans1.length > 0 || wordSpans2.length > 0) {
      gsap.set([wordSpans1, wordSpans2], {
        opacity: 0,
        yPercent: 105,
        force3D: true,
      });
    } else {
      gsap.set([line1El, line2El], { opacity: 0, y: 18, force3D: true });
    }

    if (navEl) gsap.set(navEl, { y: -32, opacity: 0, force3D: true });

    const CONTENT_AT = 2.05;

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => {
        if (navEl) gsap.set(navEl, { clearProps: "transform" });
        gsap.set([clipEl, badgeEl, line1El, line2El, line3El, cardsEl, trustEl, dashboardEl], {
          willChange: "auto",
        });
      },
    });

    tl.to(bgImg, { scale: 1, duration: 1.4, ease: "power3.out" }, CONTENT_AT - 0.1);

    if (haze) tl.to(haze, { opacity: 1, duration: 1.0 }, CONTENT_AT);

    tl.fromTo(
      badgeEl,
      { y: 18, opacity: 0, scale: 0.94 },
      { y: 0, opacity: 1, scale: 1, duration: 0.7 },
      CONTENT_AT
    );

    if (wordSpans1.length > 0) {
      tl.to(wordSpans1, { yPercent: 0, opacity: 1, duration: 0.75, stagger: 0.045 }, CONTENT_AT + 0.08);
    } else {
      tl.to(line1El, { y: 0, opacity: 1, duration: 0.7 }, CONTENT_AT + 0.08);
    }

    if (wordSpans2.length > 0) {
      tl.to(wordSpans2, { yPercent: 0, opacity: 1, duration: 0.75, stagger: 0.055 }, CONTENT_AT + 0.18);
    } else {
      tl.to(line2El, { y: 0, opacity: 1, duration: 0.7 }, CONTENT_AT + 0.18);
    }

    tl.fromTo(line3El, { y: 18, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 0.75 }, CONTENT_AT + 0.28)
      .fromTo(cardsEl, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75 }, CONTENT_AT + 0.36)
      .fromTo(trustEl, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, CONTENT_AT + 0.44)
      .fromTo(
        dashboardEl,
        { y: 32, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 0.9 },
        CONTENT_AT + 0.5
      );

    if (navEl) {
      tl.to(navEl, { y: 0, opacity: 1, duration: 1.0, ease: "power3.out" }, CONTENT_AT + 0.15);
    }
 
    const drift = gsap.to(bgImg, {
      yPercent: -1.5,
      scale: 1.04,
      duration: 12,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: CONTENT_AT + 1.2,
    });
 
    return () => {
      tl.kill();
      drift.kill();
      if (navEl) gsap.set(navEl, { clearProps: "all" });
    };
  }, []);
 
  // GIF loop: golden ribbon sweep + sparkle trail + text shine + pill / card glow (3s cycle)
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wrap = ribbonWrapRef.current;
    const path = ribbonPathRef.current;
    if (reduced || !wrap || !path) return;
 
    const dashEls = Array.from(wrap.querySelectorAll<SVGPathElement>("[data-dash]"));
    const sparks = Array.from(wrap.querySelectorAll<HTMLSpanElement>("[data-spark]"));
    const words = line2Ref.current
      ? Array.from(line2Ref.current.querySelectorAll<HTMLElement>(".hero-word-anim"))
      : [];
    const cards = [metaCardRef.current, googleCardRef.current].filter(Boolean) as HTMLElement[];
    const total = path.getTotalLength();
    const state = { p: -200 };
    let sparkIdx = 0;
    let frame = 0;
 
    const proximity = (x: number, r: DOMRect, spread: number) =>
      Math.max(0, 1 - Math.abs(x - (r.left + r.width / 2)) / (r.width * spread));
 
    const render = () => {
      const p = state.p;
      for (const el of dashEls) {
        const len = Number(el.dataset.dash);
        el.style.strokeDashoffset = String(len - p);
      }
 
      const active = p > 0 && p < 1000;
      const ctm = path.getScreenCTM();
      if (!ctm) return;
      const pt = path.getPointAtLength((Math.min(Math.max(p, 0), 1000) / 1000) * total);
      const sx = ctm.a * pt.x + ctm.c * pt.y + ctm.e;
      const sy = ctm.b * pt.x + ctm.d * pt.y + ctm.f;
 
      // Shine sweep across "Measurable Business"
      for (const w of words) {
        const r = w.getBoundingClientRect();
        const pct = active ? ((sx - r.left) / Math.max(r.width, 1)) * 100 : -80;
        w.style.setProperty("--shine", `${pct}%`);
      }
 
      // "Sales." pill lights up as the ribbon passes
      if (pillGlowRef.current) {
        const f = active ? proximity(sx, pillGlowRef.current.getBoundingClientRect(), 1.8) : 0;
        pillGlowRef.current.style.opacity = String(f);
      }
 
      // Cards brighten as the ribbon crosses above them
      for (const c of cards) {
        const f = active ? proximity(sx, c.getBoundingClientRect(), 1.4) : 0;
        c.style.setProperty("--ribbon", String(f));
      }
 
      // Sparkle trail
      frame++;
      if (active && frame % 2 === 0 && sparks.length) {
        const wr = wrap.getBoundingClientRect();
        const el = sparks[sparkIdx++ % sparks.length];
        const x = sx - wr.left + gsap.utils.random(-16, 16);
        const y = sy - wr.top + gsap.utils.random(-10, 12);
        gsap.killTweensOf(el);
        gsap.fromTo(
          el,
          { x, y, opacity: 1, scale: gsap.utils.random(0.6, 1.5) },
          {
            x: x + gsap.utils.random(-80, 15),
            y: y + gsap.utils.random(-30, 55),
            opacity: 0,
            scale: 0.2,
            duration: gsap.utils.random(0.9, 1.8),
            ease: "power2.out",
          }
        );
      }
    };
 
    // Starts right after the intro reveal; ~2.3s sweep + 0.7s rest = 3s loop like the GIF
    const loop = gsap.timeline({ repeat: -1, repeatDelay: 0.7, delay: 3.6 });
    loop.fromTo(state, { p: -200 }, { p: 1500, duration: 2.3, ease: "power1.inOut", onUpdate: render });
    render();
 
    return () => {
      loop.kill();
      gsap.killTweensOf(sparks);
    };
  }, []);
 
  const lenisJump = (id: string) => (e: React.MouseEvent) => {
    if (typeof window !== "undefined" && (window as any).__lenis) {
      e.preventDefault();
      const el = document.getElementById(id);
      if (el) (window as any).__lenis.scrollTo(el, { offset: -85, duration: 1.2 });
    }
  };
 
  return (
    <div className="relative bg-[#040406] text-white selection:bg-[#D4AF37] selection:text-black overflow-hidden">
      <style>{`
        @keyframes mfaMeteor {
          0% { transform: translate3d(0, 0, 0) rotate(215deg); opacity: 0; }
          15% { opacity: 1; }
          85% { opacity: 1; }
          100% { transform: translate3d(-650px, 650px, 0) rotate(215deg); opacity: 0; }
        }
        @keyframes mfaFloatSlow {
          0%, 100% { transform: translateY(0px) scale(1); opacity: 0.45; }
          50% { transform: translateY(-18px) scale(1.25); opacity: 0.95; }
        }
        @keyframes mfaBorderSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes mfaBeamSpin {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes mfaShimmerSweep {
          0% { transform: translateX(-120%) skewX(-20deg); }
          100% { transform: translateX(220%) skewX(-20deg); }
        }
        @keyframes mfaTwinkle {
          0%, 100% { opacity: 0.15; transform: scale(0.7); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        .mfa-shine-text {
          --shine: -80%;
          background-image:
            linear-gradient(100deg,
              transparent calc(var(--shine) - 16%),
              rgba(255, 250, 232, 0.95) var(--shine),
              transparent calc(var(--shine) + 16%)),
            linear-gradient(180deg, #F6E3A8 0%, #E5C77A 45%, #C99A3B 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
        }
        .mfa-ribbon-card {
          --ribbon: 0;
        }
        .mfa-ribbon-card::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          opacity: var(--ribbon);
          background: linear-gradient(120deg, rgba(255,244,214,0.02), rgba(255,236,190,0.12), rgba(255,244,214,0.02));
          box-shadow: inset 0 0 22px rgba(243,217,147,0.18);
        }
      `}</style>
 
      <section ref={heroRef} className="relative min-h-[94vh] flex items-center justify-center overflow-hidden">
        <div
          ref={bgClipRef}
          className="relative w-full flex flex-col items-center justify-center pt-32 sm:pt-36 md:pt-40 pb-10 sm:pb-14 md:pb-16 overflow-hidden will-change-[clip-path]"
        >
          {/* ANIMATED BACKGROUND LAYERS */}
          <div
            ref={bgImgRef}
            className="absolute inset-0 [backface-visibility:hidden] will-change-transform pointer-events-none"
          >
            <div className="absolute inset-0 bg-[#040406]" />
            <div className="absolute inset-0 bg-mesh-dark opacity-70" />
 
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(229,199,122,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(229,199,122,0.07) 1px, transparent 1px)",
                backgroundSize: "64px 64px",
                maskImage: "radial-gradient(ellipse 75% 60% at 50% 32%, #000 35%, transparent 85%)",
                WebkitMaskImage: "radial-gradient(ellipse 75% 60% at 50% 32%, #000 35%, transparent 85%)",
              }}
            />
 
            <div className="absolute top-[20%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[880px] h-[540px] bg-[radial-gradient(ellipse_at_center,_rgba(229,199,122,0.22)_0%,_rgba(212,175,55,0.07)_45%,_transparent_74%)] blur-3xl" />
 
            <div className="absolute top-[48%] -left-16 w-[440px] h-[440px] bg-[radial-gradient(ellipse_at_center,_rgba(0,129,251,0.09),_transparent_70%)] blur-3xl" />
            <div className="absolute top-[52%] -right-16 w-[480px] h-[480px] bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.13),_transparent_70%)] blur-3xl" />
 
            {/* Shooting light streaks */}
            <span
              className="absolute top-[8%] left-[72%] w-[160px] h-[1.5px] bg-gradient-to-r from-[#F3D993] via-[#D4AF37]/40 to-transparent rounded-full"
              style={{ animation: "mfaMeteor 7s linear infinite", animationDelay: "1.5s" }}
            />
            <span
              className="absolute top-[22%] left-[88%] w-[120px] h-[1px] bg-gradient-to-r from-[#FFF6D6] via-[#D4AF37]/30 to-transparent rounded-full"
              style={{ animation: "mfaMeteor 9.5s linear infinite", animationDelay: "4.2s" }}
            />
            <span
              className="absolute top-[4%] left-[42%] w-[140px] h-[1px] bg-gradient-to-r from-[#E5C77A] via-[#D4AF37]/30 to-transparent rounded-full"
              style={{ animation: "mfaMeteor 11s linear infinite", animationDelay: "2.8s" }}
            />
            <span
              className="absolute top-[40%] left-[96%] w-[180px] h-[1px] bg-gradient-to-r from-[#FFF6D6]/80 via-[#D4AF37]/25 to-transparent rounded-full"
              style={{ animation: "mfaMeteor 8.5s linear infinite", animationDelay: "0.6s" }}
            />
 
            {/* Floating gold dust */}
            {PARTICLES.map((p, i) => (
              <span
                key={i}
                className="absolute rounded-full bg-[#F3D993] shadow-[0_0_12px_#E5C77A]"
                style={{
                  top: p.top,
                  left: p.left,
                  width: p.size,
                  height: p.size,
                  animation: `mfaFloatSlow ${p.dur} ease-in-out infinite`,
                  animationDelay: p.delay,
                }}
              />
            ))}
          </div>
 
          <div
            ref={hazeRef}
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[rgba(229,199,122,0.06)] via-transparent to-[#040406] will-change-[opacity]"
          />
 
          <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 relative z-10">
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
                {/* Eyebrow Badge */}
                <div
                  ref={badgeRef}
                  className="group relative overflow-hidden inline-flex items-center gap-2.5 px-4.5 py-2 rounded-full bg-[linear-gradient(135deg,rgba(255,255,255,0.07)_0%,rgba(229,199,122,0.11)_100%)] backdrop-blur-xl border border-[rgba(229,199,122,0.42)] shadow-[0_10px_32px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,243,210,0.28)] mb-7"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F3D993] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E5C77A]" />
                  </span>
                  <Award className="w-4 h-4 text-[#E5C77A]" />
                  <span className="text-xs uppercase tracking-[0.22em] font-semibold text-[#F5DF9E]">
                    Top Performance Marketing Agency in Jaipur
                  </span>
                  <span
                    className="pointer-events-none absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    style={{ animation: "mfaShimmerSweep 4.5s ease-in-out infinite" }}
                  />
                </div>
 
                {/* Headline */}
                <h1 className="relative text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-extrabold tracking-tight text-[#FAFAFC] leading-[1.1] mb-7 drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)]">
                  {/* Line 1 */}
                  <div
                    ref={line1Ref}
                    className="overflow-hidden py-1 [perspective:900px] flex flex-wrap justify-center gap-x-3 sm:gap-x-4"
                  >
                    {["Turn", "Every", "Click", "Into"].map((word, i) => (
                      <span
                        key={i}
                        className="hero-word-anim inline-block text-[#FAFAFC] will-change-[transform,opacity,filter]"
                      >
                        {word}
                      </span>
                    ))}
                  </div>
 
                  {/* Line 2 — gold text with ribbon-synced shine */}
                  <div
                    ref={line2Ref}
                    className="overflow-hidden py-1 [perspective:900px] flex flex-wrap justify-center gap-x-3 sm:gap-x-4"
                  >
                    {["Measurable", "Business"].map((word, i) => (
                      <span
                        key={i}
                        className="hero-word-anim mfa-shine-text inline-block will-change-[transform,opacity,filter]"
                      >
                        {word}
                      </span>
                    ))}
                  </div>
 
                  {/* Line 3 */}
                  <div ref={line3Ref} className="mt-2.5 flex items-center justify-center">
                    <LayoutTextFlip words={DYNAMIC_KEYWORDS} duration={3000} glowRef={pillGlowRef} />
                  </div>
 
                  {/* ===== GOLDEN RIBBON SWEEP OVERLAY ===== */}
                  <div
                    ref={ribbonWrapRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-[6%] h-[88%] w-[130vw] max-w-[1600px] z-10 mix-blend-screen"
                  >
                    {/* Soft blurred glow */}
                    <svg
                      className="absolute inset-0 w-full h-full overflow-visible"
                      viewBox="0 0 1000 300"
                      preserveAspectRatio="none"
                      style={{ filter: "blur(10px)" }}
                    >
                      <RibbonLayer data={RIBBON_GLOW} path={RIBBON_PATH_A} />
                    </svg>
                    {/* Crisp ribbon strands */}
                    <svg
                      className="absolute inset-0 w-full h-full overflow-visible"
                      viewBox="0 0 1000 300"
                      preserveAspectRatio="none"
                      style={{ filter: "drop-shadow(0 0 6px rgba(243,217,147,0.85))" }}
                    >
                      <RibbonLayer data={RIBBON_CORE} path={RIBBON_PATH_A} pathRef={ribbonPathRef} />
                      <RibbonLayer data={RIBBON_STRAND} path={RIBBON_PATH_B} />
                    </svg>
                    {/* Sparkle trail pool */}
                    {Array.from({ length: RIBBON_PARTICLE_COUNT }).map((_, i) => (
                      <span
                        key={i}
                        data-spark
                        className="absolute left-0 top-0 -ml-[1.5px] -mt-[1.5px] w-[3px] h-[3px] rounded-full bg-[#FFE9A8] opacity-0 shadow-[0_0_8px_2px_rgba(243,217,147,0.85)]"
                      />
                    ))}
                  </div>
                </h1>
 
                {/* Meta Ads & Google Ads cards with travelling border beams */}
                <div
                  ref={cardsRef}
                  className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full max-w-md sm:max-w-[560px] mx-auto mb-12"
                >
                  <NextLink
                    ref={metaCardRef}
                    href="#meta-ads"
                    onClick={lenisJump("meta-ads")}
                    className="mfa-ribbon-card relative overflow-hidden w-full sm:flex-1 flex items-center gap-3.5 px-4 py-3 sm:px-5 sm:py-3.5 rounded-2xl bg-[linear-gradient(135deg,rgba(255,255,255,0.06)_0%,rgba(14,14,20,0.82)_55%,rgba(0,129,251,0.07)_100%)] backdrop-blur-xl border border-[rgba(229,199,122,0.22)] hover:border-[rgba(243,217,147,0.65)] shadow-[0_14px_35px_rgba(0,0,0,0.65),0_0_22px_rgba(229,199,122,0.12),inset_0_1px_0_rgba(255,255,255,0.16)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.8),0_0_28px_rgba(0,129,251,0.22)] transition-[transform,box-shadow,border-color] duration-300 group hover:-translate-y-1.5 cursor-pointer"
                  >
                    <BorderBeam color="#F3D993" duration={3} />
                    <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[#0081FB]/25 via-[#0064E0]/10 to-[#121218] border border-[rgba(0,129,251,0.4)] flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:border-[#0081FB] transition-all p-2">
                      <MetaIcon className="w-full h-full object-contain" />
                    </div>
                    <div className="relative text-left flex-1 min-w-0 pr-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm sm:text-[15px] font-bold text-[#F8F8FA] group-hover:text-[#F3D993] transition-colors truncate">
                          Meta Ads
                        </span>
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-[#0081FB]/15 text-[#60A5FA] border border-[#0081FB]/30 shrink-0">
                          Partner
                        </span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-[#C4C4CE] mt-1 font-medium truncate">
                        FB &amp; Instagram Funnels
                      </p>
                    </div>
                  </NextLink>
 
                  <NextLink
                    ref={googleCardRef}
                    href="#google-ads"
                    onClick={lenisJump("google-ads")}
                    className="mfa-ribbon-card relative overflow-hidden w-full sm:flex-1 flex items-center gap-3.5 px-4 py-3 sm:px-5 sm:py-3.5 rounded-2xl bg-[linear-gradient(135deg,rgba(255,255,255,0.06)_0%,rgba(14,14,20,0.82)_55%,rgba(251,188,4,0.07)_100%)] backdrop-blur-xl border border-[rgba(229,199,122,0.22)] hover:border-[rgba(243,217,147,0.65)] shadow-[0_14px_35px_rgba(0,0,0,0.65),0_0_22px_rgba(94,200,245,0.12),inset_0_1px_0_rgba(255,255,255,0.16)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.8),0_0_28px_rgba(212,175,55,0.22)] transition-[transform,box-shadow,border-color] duration-300 group hover:-translate-y-1.5 cursor-pointer"
                  >
                    <BorderBeam color="#6FD3FF" duration={3} delay={-0.4} />
                    <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[#4285F4]/25 via-[#FBBC04]/10 to-[#121218] border border-[rgba(66,133,244,0.4)] flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:border-[#4285F4] transition-all p-2">
                      <GoogleAdsIcon className="w-full h-full object-contain" />
                    </div>
                    <div className="relative text-left flex-1 min-w-0 pr-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm sm:text-[15px] font-bold text-[#F8F8FA] group-hover:text-[#F3D993] transition-colors truncate">
                          Google Ads
                        </span>
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-[#FBBC05]/15 text-[#FBBF24] border border-[#FBBC05]/30 shrink-0">
                          Premier
                        </span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-[#C4C4CE] mt-1 font-medium truncate">
                        Search, Shopping &amp; PMax
                      </p>
                    </div>
                  </NextLink>
                </div>
              </div>
 
              {/* Growth Pillars Marquee */}
              <div ref={trustRef} className="w-full">
                <HeroMarquee />
              </div>
 
              {/* SHOWREEL / COMMAND CENTER VIDEO CARD */}
              <div ref={dashboardRef} className="relative mt-12 sm:mt-16 w-full">
                <div
                  className="hidden lg:flex items-center gap-3.5 absolute -left-7 top-16 z-30 px-4 py-3 rounded-2xl bg-[#0B0B11]/85 backdrop-blur-2xl border border-[rgba(229,199,122,0.42)] shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_25px_rgba(212,175,55,0.18)] animate-bounce"
                  style={{ animationDuration: "5.5s" }}
                >
                  <div className="w-10 h-10 rounded-xl bg-[rgba(229,199,122,0.15)] border border-[rgba(229,199,122,0.4)] flex items-center justify-center text-[#F3D993]">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-extrabold text-white">4.8x – 7.2x</span>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        +340%
                      </span>
                    </div>
                    <p className="text-[11px] text-[#B8B8C6]">Average Client ROAS</p>
                  </div>
                </div>
 
                <div
                  className="hidden lg:flex items-center gap-3.5 absolute -right-7 bottom-14 z-30 px-4 py-3 rounded-2xl bg-[#0B0B11]/85 backdrop-blur-2xl border border-[rgba(229,199,122,0.42)] shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_25px_rgba(212,175,55,0.18)] animate-bounce"
                  style={{ animationDuration: "6.5s" }}
                >
                  <div className="w-10 h-10 rounded-xl bg-[rgba(229,199,122,0.15)] border border-[rgba(229,199,122,0.4)] flex items-center justify-center text-[#F3D993]">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold gold-gradient-text">Real-Time Scaling</div>
                    <p className="text-[11px] text-[#B8B8C6]">Full-Funnel Attribution</p>
                  </div>
                </div>
 
                <div
                  className="hero-video-card relative w-full rounded-[26px] sm:rounded-[32px] p-[1.5px] overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.95),0_0_65px_rgba(212,175,55,0.16)] group"
                  style={{ willChange: "transform, opacity" }}
                >
                  <div
                    className="pointer-events-none absolute -inset-[100%] opacity-75"
                    style={{
                      background:
                        "conic-gradient(from 0deg, transparent 0 280deg, #D4AF37 320deg, #FFF6D6 345deg, transparent 360deg)",
                      animation: "mfaBorderSpin 8s linear infinite",
                    }}
                  />
                  <div className="pointer-events-none absolute inset-0 rounded-[26px] sm:rounded-[32px] border border-[rgba(229,199,122,0.32)]" />
 
                  <div className="relative rounded-[25px] sm:rounded-[31px] bg-[#07070B] overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#F3D993] to-transparent opacity-90 z-20" />
 
                    <div className="relative z-20 flex items-center justify-between px-4 sm:px-6 py-3 bg-[linear-gradient(180deg,rgba(18,18,26,0.95)_0%,rgba(10,10,15,0.85)_100%)] border-b border-[rgba(229,199,122,0.18)] backdrop-blur-xl">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/80 border border-[#FF5F56]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/80 border border-[#FFBD2E]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/80 border border-[#27C93F]" />
                        </div>
                        <div className="h-3.5 w-[1px] bg-white/10 hidden sm:block" />
                        <div className="flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[rgba(229,199,122,0.1)] border border-[rgba(229,199,122,0.28)]">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                          <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F3D993]">
                            Growth Engine Showreel
                          </span>
                        </div>
                      </div>
                    </div>
 
                    <div className="relative w-full aspect-[16/9] sm:aspect-[16/9] md:aspect-[21/9] lg:aspect-[16/9] max-h-[580px] overflow-hidden bg-black flex items-center justify-center">
                      <video
                        ref={videoRef}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.02]"
                      >
                        <source src="/home-video.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
 
                      <div className="pointer-events-none absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-[#E5C77A]/60 rounded-tl-md" />
                      <div className="pointer-events-none absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-[#E5C77A]/60 rounded-tr-md" />
                      <div className="pointer-events-none absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-[#E5C77A]/60 rounded-bl-md" />
                      <div className="pointer-events-none absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-[#E5C77A]/60 rounded-br-md" />
 
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050508] via-[#050508]/40 to-transparent" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
 