"use client";

import React, { useState, useEffect, useRef } from "react";
import NextLink from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import {
  Award,
  CheckCircle2
} from "lucide-react";

// Register GSAP plugins safely in browser
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, CustomEase);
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
      {/* Blue Pill */}
      <path
        d="M85.9 28.6c2.4-6.3 5.7-12.1 10.6-16.8 19.6-19.1 52-14.3 65.3 9.7 10 18.2 20.6 36 30.9 54 17.2 29.9 34.6 59.8 51.6 89.8 14.3 25.1-1.2 56.8-29.6 61.1-17.4 2.6-33.7-5.4-42.7-21-15.1-26.3-30.3-52.6-45.4-78.8-0.3-0.6-0.7-1.1-1.1-1.6-1.6-1.3-2.3-3.2-3.3-4.9-6.7-11.8-13.6-23.5-20.3-35.2-4.3-7.6-8.8-15.1-13.1-22.7-3.9-6.8-5.7-14.2-5.5-22-0.3-4 0.2-8 2-11.6z"
        fill="#4285F4"
      />
      {/* Yellow Pill */}
      <path
        d="M85.9 28.6c-0.9 3.6-1.7 7.2-1.9 11-0.3 8.4 1.8 16.2 6 23.5 11 18.9 22 37.9 32.9 56.9 1 1.7 1.8 3.4 2.8 5-6 10.4-12 20.7-18.1 31.1-8.4 14.5-16.8 29.1-25.3 43.6-0.4 0-0.5-0.2-0.6-0.5-0.1-0.8 0.2-1.5 0.4-2.3 4.1-15 0.7-28.3-9.6-39.7-6.3-6.9-14.3-10.8-23.5-12.1-12-1.7-22.6 1.4-32.1 8.9-1.7 1.3-2.8 3.2-4.8 4.2-0.4 0-0.6-0.2-0.7-0.5 4.8-8.3 9.5-16.6 14.3-24.9 19.8-34.4 39.6-68.8 59.5-103.1 0.2-0.4 0.5-0.7 0.7-1.1z"
        fill="#FBBC04"
      />
      {/* Green Circle */}
      <path
        d="M11.8 158c1.9-1.7 3.7-3.5 5.7-5.1 24.3-19.2 60.8-5.3 66.1 25.1 1.3 7.3 0.6 14.3-1.6 21.3-0.1 0.6-0.2 1.1-0.4 1.7-0.9 1.6-1.7 3.3-2.7 4.9-8.9 14.7-22 22-39.2 20.9-19.7-1.2-35.2-16-37.9-35.6-1.3-9.5 0.6-18.4 5.5-26.6 1-1.8 2.2-3.4 3.3-5.2 0.8-0.6 0.6-1.4 1.2-1.4z"
        fill="#34A853"
      />
    </svg>
  );
}

export default function Hero() {
  const heroRef = useRef(null);

  // GSAP scroll trigger animations with context cleanup
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Cinematic 3D perspective & scale reveal on Hero Video Card as user scrolls down
      if (heroRef.current) {
        gsap.fromTo(
          ".hero-video-card",
          {
            scale: 0.88,
            rotateX: 12,
            y: 50,
            opacity: 0.88,
            transformPerspective: 1200,
            transformOrigin: "center top"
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
              scrub: 1.2
            }
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative bg-[#050505] text-white selection:bg-[#D4AF37] selection:text-black">
      {/* 1. HERO SECTION */}
      <HeroHookSection heroRef={heroRef} />
    </div>
  );
}

interface SectionRefProps {
  heroRef?: React.RefObject<any>;
}

/* =========================================================================
   TYPEWRITER KEYWORD ROTATOR (Growth. -> Sales. -> Conversions. -> Results.)
   ========================================================================= */
const TYPEWRITER_WORDS = ["Growth.", "Sales.", "Conversions.", "Results."] as const;

function TypewriterKeyword(): React.JSX.Element {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      const reducedTimer = setTimeout(() => {
        setIsReducedMotion(true);
        setDisplayText("Growth.");
      }, 0);
      return () => clearTimeout(reducedTimer);
    }

    const currentWord = TYPEWRITER_WORDS[wordIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting) {
      // Typing phase: 100ms per character
      if (displayText.length < currentWord.length) {
        timer = setTimeout(() => {
          setDisplayText(currentWord.slice(0, displayText.length + 1));
        }, 100);
      } else {
        // Hold completed word for 900ms
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 900);
      }
    } else {
      // Deleting phase: 55ms per character
      if (displayText.length > 0) {
        timer = setTimeout(() => {
          setDisplayText(currentWord.slice(0, displayText.length - 1));
        }, 55);
      } else {
        // Short pause before typing next word: 350ms
        timer = setTimeout(() => {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % TYPEWRITER_WORDS.length);
        }, 350);
      }
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, wordIndex, isReducedMotion]);

  if (isReducedMotion) {
    return <span className="gold-gradient-text">Growth.</span>;
  }

  return (
    <span className="inline-flex items-baseline align-baseline text-center">
      <span className="gold-gradient-text">{displayText || "\u200B"}</span>
      <span
        className="inline-block w-[2px] sm:w-[2.5px] h-[0.82em] bg-[#E5C77A] ml-1 align-baseline shadow-[0_0_8px_rgba(229,199,122,0.8)] animate-cursor-blink"
        aria-hidden="true"
      />
    </span>
  );
}

/* =========================================================================
   SECTION 1: HERO / HOOK WITH AWWWARDS CINEMATIC INTRO REVEAL
   ========================================================================= */
function HeroHookSection({ heroRef }: { heroRef: React.RefObject<any> }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Intro preloader refs
  const introRef = useRef<HTMLDivElement>(null);
  const preloaderBgRef = useRef<HTMLDivElement>(null);
  const bgClipRef = useRef<HTMLDivElement>(null);
  const bgImgRef = useRef<HTMLDivElement>(null);
  const hazeRef = useRef<HTMLDivElement>(null);

  // Content reveal refs
  const badgeRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const intro = introRef.current;
    const preloaderBg = preloaderBgRef.current;
    const clipEl = bgClipRef.current;
    const bgImg = bgImgRef.current;
    const haze = hazeRef.current;
    const badgeEl = badgeRef.current;
    const line1El = line1Ref.current;
    const line2El = line2Ref.current;
    const copyEl = copyRef.current;
    const cardsEl = cardsRef.current;
    const trustEl = trustRef.current;
    const dashboardEl = dashboardRef.current;
    const navEl = document.getElementById("main-navbar-header");

    if (!intro || !preloaderBg || !clipEl || !bgImg) return;

    // Stutter progress ease from preloader design
    CustomEase.create(
      "stutterEase",
      "M0,0 C0,0 0.052,0.1 0.152,0.1 0.242,0.1 0.299,0.349 0.399,0.349 0.586,0.349 0.569,0.596 0.67,0.624 0.842,0.671 0.95,0.95 1,1"
    );

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      if (intro) intro.style.display = "none";
      if (navEl) gsap.set(navEl, { opacity: 1, yPercent: 0, clearProps: "transform" });
      return;
    }

    const charEls = intro.querySelectorAll(".preloader-char");

    // Initialize elements synchronously to avoid visual flashing
    gsap.set(preloaderBg, { scaleX: 0.15, transformOrigin: "left center" });
    gsap.set(bgImg, { scale: 1.15 });
    gsap.set([badgeEl, line1El, line2El, copyEl, cardsEl, trustEl, dashboardEl], { opacity: 0 });
    gsap.set([line1El, line2El], { yPercent: 110 });
    if (navEl) {
      gsap.set(navEl, { y: -45, opacity: 0 });
    }

    const CONTENT_AT = 2.35;

    const tl = gsap.timeline({
      defaults: { ease: "expo.out" },
      onComplete: () => {
        if (intro) {
          intro.style.display = "none";
        }
        if (navEl) {
          gsap.set(navEl, { clearProps: "transform" });
        }
        gsap.set(
          [clipEl, intro, preloaderBg, badgeEl, line1El, line2El, copyEl, cardsEl, trustEl, dashboardEl],
          { willChange: "auto" }
        );
      }
    });

    // 0. Preloader: Stutter progress bar sweep + rolling "AdyGuru" character animation
    tl.to(
      preloaderBg,
      {
        scaleX: 1,
        ease: "stutterEase",
        duration: 2.35
      },
      0
    );

    if (charEls.length > 0) {
      tl.to(
        charEls,
        {
          yPercent: -100,
          ease: "power2.inOut",
          stagger: {
            each: 0.025,
            from: "random"
          },
          duration: 0.48,
          repeat: 1,
          repeatDelay: 0.55
        },
        0.12
      );
    }

    // Fade out preloader and zoom-settle hero background
    tl.to(
      intro,
      {
        opacity: 0,
        duration: 0.8,
        ease: "power2.inOut"
      },
      2.25
    )
      .set(intro, { display: "none" }, 3.05)
      .to(
        bgImg,
        {
          scale: 1,
          duration: 1.6,
          ease: "power3.out"
        },
        2.25
      );

    if (haze) {
      tl.to(haze, { opacity: 1, duration: 1.2 }, CONTENT_AT + 0.1);
    }

    // 1. Content reveals sequentially in reading order
    tl.fromTo(badgeEl, { y: 20, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.8 }, CONTENT_AT)
      .to(line1El, { yPercent: 0, opacity: 1, duration: 1.0, ease: "power3.out" }, CONTENT_AT + 0.08)
      .to(line2El, { yPercent: 0, opacity: 1, duration: 1.0, ease: "power3.out" }, CONTENT_AT + 0.18)
      .fromTo(copyEl, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85 }, CONTENT_AT + 0.28)
      .fromTo(cardsEl, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85 }, CONTENT_AT + 0.42)
      .fromTo(trustEl, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, CONTENT_AT + 0.52)
      .fromTo(dashboardEl, { y: 35, opacity: 0 }, { y: 0, opacity: 1, duration: 1.0, ease: "power2.out" }, CONTENT_AT + 0.62);

    // 2. Floating Navbar header glides smoothly into place
    if (navEl) {
      tl.to(navEl, { y: 0, opacity: 1, duration: 1.4, ease: "power2.out" }, CONTENT_AT + 0.35);
    }

    // 3. Slow ambient drift once everything settles
    const drift = gsap.to(bgImg, {
      yPercent: -1.2,
      scale: 1.03,
      duration: 12,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: CONTENT_AT + 1.2
    });

    return () => {
      tl.kill();
      drift.kill();
      if (navEl) gsap.set(navEl, { clearProps: "all" });
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden"
    >
      {/* 0. PRELOADER: Obsidian & Champagne-Gold progress sweep + rolling "AdyGuru" chars */}
      <div
        ref={introRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 bg-[#050507] overflow-hidden"
      >
        {/* Ambient champagne-gold stage glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_50%,rgba(212,175,55,0.09)_0%,rgba(169,130,54,0.03)_48%,transparent_75%)] pointer-events-none" />

        {/* Expanding obsidian-gold progress sweep with balanced leading edge */}
        <div
          ref={preloaderBgRef}
          className="absolute inset-0 bg-[linear-gradient(90deg,rgba(169,130,54,0.06)_0%,rgba(212,175,55,0.11)_65%,rgba(212,175,55,0.18)_100%)] border-r border-[#D4AF37]/60 shadow-[0_0_24px_rgba(212,175,55,0.22)] origin-left will-change-transform"
          style={{ transform: "scaleX(0.15)" }}
        />

        {/* Centered AdyGuru rolling character logo in balanced brand colors */}
        <div className="relative z-10 flex items-center justify-center w-full h-full px-6">
          <p className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight leading-[1.35] flex items-center select-none drop-shadow-[0_4px_30px_rgba(0,0,0,0.75)]">
            {"AdyGuru".split("").map((char, idx) => {
              const isGold = idx >= 3;
              return (
                <span
                  key={idx}
                  className={`relative inline-block h-[1.35em] leading-[1.35em] overflow-hidden align-middle ${
                    isGold
                      ? "text-[#D4AF37] drop-shadow-[0_0_22px_rgba(212,175,55,0.35)]"
                      : "text-[#FAFAFC]"
                  }`}
                >
                  <span className="preloader-char block h-[1.35em] will-change-transform">
                    <span className="block h-[1.35em] leading-[1.35em]">{char}</span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-full block h-[1.35em] leading-[1.35em]"
                    >
                      {char}
                    </span>
                  </span>
                </span>
              );
            })}
          </p>
        </div>
      </div>

      {/* 1. CLIPPED HERO CANVAS: Revealed through expanding aperture */}
      <div
        ref={bgClipRef}
        className="relative w-full flex flex-col items-center justify-center pt-32 sm:pt-36 md:pt-40 pb-8 sm:pb-10 md:pb-12 overflow-hidden will-change-[clip-path]"
      >
        {/* Background Lighting & Grid that scales within aperture */}
        <div
          ref={bgImgRef}
          className="absolute inset-0 [backface-visibility:hidden] will-change-transform pointer-events-none"
        >
          <div className="absolute inset-0 bg-[#050507]" />
          <div className="absolute inset-0 bg-mesh-dark opacity-65" />
          <div className="absolute top-[22%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[520px] bg-[radial-gradient(ellipse_at_center,_rgba(229,199,122,0.18)_0%,_rgba(212,175,55,0.06)_45%,_transparent_72%)] blur-3xl" />
          <div className="absolute top-[55%] left-8 w-[360px] h-[360px] bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.03),_transparent_70%)] blur-3xl" />
          <div className="absolute top-2/3 right-10 w-[420px] h-[420px] bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.1),_transparent_70%)] blur-2xl" />
        </div>

        {/* Soft Golden Haze */}
        <div
          ref={hazeRef}
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[rgba(229,199,122,0.05)] via-transparent to-[#050505] will-change-[opacity]"
        />

        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            {/* Eyebrow badge */}
            <div
              ref={badgeRef}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[linear-gradient(135deg,rgba(255,255,255,0.06)_0%,rgba(229,199,122,0.08)_100%)] backdrop-blur-md border border-[rgba(229,199,122,0.38)] shadow-[0_8px_28px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,243,210,0.2)] mb-6"
            >
              <Award className="w-4 h-4 text-[#E5C77A]" />
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#F3D993]">
                Top Performance Marketing Agency in Jaipur
              </span>
            </div>

            {/* Main Headline with Curtain Line Masks */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#FAFAFC] leading-[1.1] mb-6 drop-shadow-[0_2px_18px_rgba(0,0,0,0.65)]">
              <div className="overflow-hidden mfa-hero-intro-line">
                <span ref={line1Ref} className="block text-[#FAFAFC]">
                  Turn Every Click Into
                </span>
              </div>
              <div className="overflow-hidden mfa-hero-intro-line">
                <span ref={line2Ref} className="gold-gradient-text block">
                  <span className="block">Measurable Business</span>
                  <span className="block">
                    <TypewriterKeyword />
                  </span>
                </span>
              </div>
            </h1>

            {/* Supporting Text */}
            <p
              ref={copyRef}
              className="text-base sm:text-lg md:text-xl text-[#C8C8D2] max-w-2xl mx-auto leading-relaxed mb-10"
            >
              We help ambitious brands scale faster through data-driven performance
              marketing, high-converting campaigns, and strategic advertising.
            </p>

            {/* Meta Ads & Google Ads Partner Showcase */}
            <div
              ref={cardsRef}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-md sm:max-w-[540px] mx-auto mb-16"
            >
              {/* Meta Ads Card */}
              <NextLink
                href="#meta-ads"
                onClick={(e) => {
                  if (typeof window !== "undefined" && (window as any).__lenis) {
                    e.preventDefault();
                    const el = document.getElementById("meta-ads");
                    if (el) (window as any).__lenis.scrollTo(el, { offset: -85, duration: 1.2 });
                  }
                }}
                className="w-full sm:flex-1 flex items-center gap-3 pl-3.5 pr-4 py-2.5 sm:pl-4 sm:pr-4 sm:py-3 rounded-2xl bg-[linear-gradient(135deg,rgba(255,255,255,0.05)_0%,rgba(14,14,20,0.75)_55%,rgba(229,199,122,0.05)_100%)] backdrop-blur-xl border border-[rgba(229,199,122,0.26)] hover:border-[rgba(243,217,147,0.55)] shadow-[0_14px_35px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.14)] hover:shadow-[0_18px_42px_rgba(0,0,0,0.75),0_0_24px_rgba(212,175,55,0.18),inset_0_1px_0_rgba(255,243,210,0.24)] transition-all duration-300 group hover:-translate-y-1 cursor-pointer"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[#0081FB]/20 via-[#0064E0]/10 to-[#121218] border border-[rgba(0,129,251,0.35)] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-[#0081FB] transition-all p-2">
                  <MetaIcon className="w-full h-full object-contain" />
                </div>
                <div className="text-left flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm sm:text-[15px] font-bold text-[#F8F8FA] group-hover:text-[#F3D993] transition-colors truncate">
                      Meta Ads
                    </span>
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-[#0081FB]/15 text-[#60A5FA] border border-[#0081FB]/30">
                      Partner
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-[#C4C4CE] mt-0.5 font-medium truncate">
                    FB &amp; Instagram Funnels
                  </p>
                </div>
              </NextLink>

              {/* Google Ads Card */}
              <NextLink
                href="#google-ads"
                onClick={(e) => {
                  if (typeof window !== "undefined" && (window as any).__lenis) {
                    e.preventDefault();
                    const el = document.getElementById("google-ads");
                    if (el) (window as any).__lenis.scrollTo(el, { offset: -85, duration: 1.2 });
                  }
                }}
                className="w-full sm:flex-1 flex items-center gap-3 pl-3.5 pr-4 py-2.5 sm:pl-4 sm:pr-4 sm:py-3 rounded-2xl bg-[linear-gradient(135deg,rgba(255,255,255,0.05)_0%,rgba(14,14,20,0.75)_55%,rgba(229,199,122,0.05)_100%)] backdrop-blur-xl border border-[rgba(229,199,122,0.26)] hover:border-[rgba(243,217,147,0.55)] shadow-[0_14px_35px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.14)] hover:shadow-[0_18px_42px_rgba(0,0,0,0.75),0_0_24px_rgba(212,175,55,0.18),inset_0_1px_0_rgba(255,243,210,0.24)] transition-all duration-300 group hover:-translate-y-1 cursor-pointer"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[#4285F4]/20 via-[#FBBC04]/10 to-[#121218] border border-[rgba(66,133,244,0.35)] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-[#4285F4] transition-all p-2">
                  <GoogleAdsIcon className="w-full h-full object-contain" />
                </div>
                <div className="text-left flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm sm:text-[15px] font-bold text-[#F8F8FA] group-hover:text-[#F3D993] transition-colors truncate">
                      Google Ads
                    </span>
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-[#FBBC05]/15 text-[#FBBF24] border border-[#FBBC05]/30">
                      Premier
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-[#C4C4CE] mt-0.5 font-medium truncate">
                    Search, Shopping &amp; PMax
                  </p>
                </div>
              </NextLink>
            </div>

            {/* Trust points bar */}
            <div
              ref={trustRef}
              className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-[#D4D4DE] pb-8 border-b border-[rgba(229,199,122,0.18)] w-full"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#E5C77A]" />
                <span className="text-[#D4D4DE]">Transparent Revenue Attribution</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#E5C77A]" />
                <span className="text-[#D4D4DE]">Meta &amp; Google Certified Strategy</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#E5C77A]" />
                <span className="text-[#D4D4DE]">Zero Long-Term Lock-In</span>
              </div>
            </div>
          </div>

          {/* =========================================================================
              CINEMATIC VIDEO SHOWCASE CARD (Scroll-Driven Perspective Reveal)
              ========================================================================= */}
          <div
            ref={dashboardRef}
            className="hero-video-card mt-12 sm:mt-16 w-full rounded-3xl overflow-hidden border border-[rgba(229,199,122,0.38)] bg-[#08080C] shadow-[0_35px_100px_rgba(0,0,0,0.95),0_0_50px_rgba(212,175,55,0.14)] relative group"
            style={{ willChange: "transform, opacity" }}
          >
            {/* Top ambient gold highlight line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#F3D993] to-transparent opacity-85 z-20" />

            {/* Ambient backlight glow behind the video */}
            <div className="pointer-events-none absolute -inset-4 bg-[radial-gradient(ellipse_at_center,rgba(229,199,122,0.22),transparent_70%)] blur-2xl -z-10" />

            {/* Video Player Wrapper */}
            <div className="relative w-full aspect-[16/9] sm:aspect-[16/9] md:aspect-[21/9] lg:aspect-[16/9] max-h-[580px] overflow-hidden bg-black flex items-center justify-center">
              <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.01]"
              >
                <source src="/home-video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
}
