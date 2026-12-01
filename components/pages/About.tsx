"use client";

import React, { ReactNode, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  TrendingUp,
  Building2,
  BarChart2,
  Calendar,
  Rocket,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function cn(...inputs: Array<string | undefined | null | false>): string {
  return inputs.filter(Boolean).join(" ");
}

/* =========================================================================
   SCROLL EXPAND MEDIA (Founder & CEO -> About AdyGuru Scroll Reveal)
   ========================================================================= */
interface ScrollExpandMediaProps {
  mediaType?: "video" | "image";
  mediaSrc: string;
  posterSrc?: string;
  bgImageSrc?: string;
  title?: string;
  founderName?: string;
  date?: string;
  textBlend?: boolean;
  overlayContent?: ReactNode;
  children?: ReactNode;
}

function ScrollExpandMedia({
  mediaType = "image",
  mediaSrc,
  posterSrc,
  bgImageSrc,
  title,
  founderName,
  date,
  textBlend = false,
  overlayContent,
  children,
}: ScrollExpandMediaProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [isMobileState, setIsMobileState] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobileState(window.innerWidth < 768);
    };
    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);
    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  const mediaScale = useTransform(smoothProgress, [0, 0.5, 0.9], [0.97, 1.05, 1.12]);
  const mediaOpacity = useTransform(smoothProgress, [0, 0.36, 0.85], [1, 0.96, 0.14]);
  const mediaBlur = useTransform(smoothProgress, [0.42, 0.85], ["blur(0px)", "blur(6px)"]);

  const leftTextX = useTransform(
    smoothProgress,
    [0, 0.45],
    ["0vw", isMobileState ? "-18vw" : "-15vw"]
  );
  const rightTextX = useTransform(
    smoothProgress,
    [0, 0.45],
    ["0vw", isMobileState ? "18vw" : "15vw"]
  );
  const nameY = useTransform(smoothProgress, [0, 0.35], [0, 16]);
  const titleOpacity = useTransform(smoothProgress, [0, 0.35], [1, 0]);
  const bgOpacity = useTransform(smoothProgress, [0, 1], [1, 0.25]);

  const innerContentOpacity = useTransform(smoothProgress, [0.48, 0.88], [0, 1]);
  const innerContentScale = useTransform(smoothProgress, [0.48, 0.9], [0.92, 1]);
  const innerContentY = useTransform(smoothProgress, [0.48, 0.9], [24, 0]);

  const firstWord = title ? title.split(" ")[0] : "";
  const restOfTitle = title ? title.split(" ").slice(1).join(" ") : "";

  const nameTokens = founderName ? founderName.trim().split(/\s+/) : [];
  const firstTwoNames = nameTokens.slice(0, 2).join(" ");
  const lastName = nameTokens.slice(2).join(" ");

  return (
    <div className="w-full relative">
      {/* Sticky Scroll-Portal Stage */}
      <div
        ref={trackRef}
        className={prefersReduced ? "relative py-6" : "relative h-[160vh] md:h-[180vh]"}
      >
        <div
          className={
            prefersReduced
              ? "relative flex flex-col items-center justify-start w-full gap-6 px-4"
              : "sticky top-16 sm:top-20 min-h-[540px] sm:min-h-[620px] w-full flex flex-col items-center justify-center pt-4 sm:pt-6 pb-8 sm:pb-10 overflow-hidden px-4"
          }
        >
          {/* Ambient Background Layer */}
          <motion.div
            className="pointer-events-none absolute inset-0 z-0"
            style={prefersReduced ? { opacity: 0.4 } : { opacity: bgOpacity }}
          >
            {bgImageSrc ? (
              <Image
                src={bgImageSrc}
                alt="Background"
                fill
                className="object-cover object-center"
                priority
              />
            ) : (
              <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.15)_0%,rgba(10,10,14,0.45)_48%,transparent_76%)]" />
            )}
            <div className="absolute inset-0 bg-[#050505]/45" />
          </motion.div>

          {/* Center Portrait + Split Title Stage */}
          <div className="relative flex flex-col items-center justify-center">
            {/* Portrait Wrapper */}
            <div className="relative flex items-center justify-center">
              {/* Enlarged Portrait Founder Card */}
              <motion.div
                className="relative z-10 group"
                style={
                  prefersReduced
                    ? { opacity: 0.25 }
                    : {
                        scale: mediaScale,
                        opacity: mediaOpacity,
                        filter: mediaBlur,
                      }
                }
              >
                {/* Soft Luxury Gold Aura Behind Card */}
                <div className="pointer-events-none absolute -inset-3 sm:-inset-5 rounded-[2.25rem] bg-[radial-gradient(circle_at_50%_35%,rgba(243,217,147,0.22)_0%,rgba(212,175,55,0.08)_45%,transparent_75%)] blur-2xl opacity-90" />

                {/* Decorative Outer Frame Ring */}
                <div className="pointer-events-none absolute -inset-1.5 sm:-inset-2 rounded-[2rem] border border-[rgba(229,199,122,0.22)]" />

                {/* Main Portrait Container */}
                <div className="relative w-[300px] sm:w-[360px] md:w-[400px] lg:w-[440px] aspect-[3/4] max-h-[70vh] rounded-[1.75rem] overflow-hidden border border-[rgba(229,199,122,0.42)] bg-[#0D0D12] shadow-[0_36px_95px_-20px_rgba(0,0,0,0.96),0_0_40px_rgba(212,175,55,0.12)] will-change-transform">
                  {mediaType === "video" ? (
                    <video
                      src={mediaSrc}
                      poster={posterSrc}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Image
                      src={mediaSrc}
                      alt={founderName || title || "Founder & CEO of AdyGuru"}
                      fill
                      sizes="(max-width: 640px) 300px, (max-width: 1024px) 400px, 440px"
                      className="object-cover object-top"
                      priority
                    />
                  )}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/75 via-[#050507]/15 to-[rgba(229,199,122,0.05)]" />
                  <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/15" />

                  {date && (
                    <div className="absolute bottom-4 left-4 z-20">
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D0D12]/85 backdrop-blur-md border border-[rgba(212,175,55,0.38)] text-[11px] font-semibold text-[#D4AF37] tracking-wider uppercase shadow-lg">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                        {date}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Split Title Overlay ("Founder & CEO") that parts left/right on scroll */}
              {title && (
                <div
                  className={cn(
                    "pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center gap-1.5 sm:gap-2.5 z-20 px-4 select-none",
                    textBlend ? "mix-blend-difference" : "mix-blend-normal"
                  )}
                >
                  <motion.h3
                    className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white drop-shadow-[0_8px_28px_rgba(0,0,0,0.92)]"
                    style={
                      prefersReduced
                        ? { opacity: 0 }
                        : { x: leftTextX, opacity: titleOpacity }
                    }
                  >
                    {firstWord}
                  </motion.h3>
                  {restOfTitle && (
                    <motion.h3
                      className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight gold-gradient-text drop-shadow-[0_8px_28px_rgba(0,0,0,0.92)]"
                      style={
                        prefersReduced
                          ? { opacity: 0 }
                          : { x: rightTextX, opacity: titleOpacity }
                      }
                    >
                      {restOfTitle}
                    </motion.h3>
                  )}
                </div>
              )}
            </div>

            {/* Founder Name in Background Below Image (Clean Modern Editorial Alignment) */}
            {founderName && (
              <motion.div
                className="pointer-events-none relative z-10 mt-6 sm:mt-7 flex items-center justify-center gap-3 sm:gap-5 select-none"
                style={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: titleOpacity, y: nameY }
                }
              >
                <span className="w-10 sm:w-16 md:w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/75 to-[#F3D993]" />
                <p className="text-base sm:text-xl md:text-2xl font-extrabold uppercase tracking-[0.22em] text-[#FAFAFC] whitespace-nowrap drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
                  {firstTwoNames}{" "}
                  {lastName && (
                    <span className="gold-gradient-text font-black">{lastName}</span>
                  )}
                </p>
                <span className="w-10 sm:w-16 md:w-24 h-[1px] bg-gradient-to-l from-transparent via-[#D4AF37]/75 to-[#F3D993]" />
              </motion.div>
            )}
          </div>

          {/* Emerging Content (Rises from inside the fading Founder image) */}
          {overlayContent && (
            <motion.div
              className={
                prefersReduced
                  ? "relative z-30 flex flex-col items-center justify-center text-center max-w-4xl mx-auto px-4"
                  : "absolute inset-0 z-30 flex flex-col items-center justify-center text-center max-w-4xl mx-auto px-4 sm:px-8 pointer-events-none"
              }
              style={
                prefersReduced
                  ? undefined
                  : {
                      opacity: innerContentOpacity,
                      scale: innerContentScale,
                      y: innerContentY,
                    }
              }
            >
              <div className="pointer-events-auto">{overlayContent}</div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Revealed Content Below Expansion */}
      {children && (
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="w-full -mt-14 sm:-mt-24 relative z-30"
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}

/* =========================================================================
   LOGO CLOUD (Dual-Row Scrolling Client Marquee)
   ========================================================================= */
type LogoItem = {
  name: string;
  logoUrl?: string;
  logoOnly?: boolean;
  alt?: string;
  mark?: React.ReactNode;
};

type LogoCloudProps = React.ComponentProps<"div"> & {
  logos: LogoItem[];
};

function LogoCard({
  logo,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { logo: LogoItem }) {
  const hasUrl = Boolean(logo.logoUrl && logo.logoUrl.trim().length > 0);

  return (
    <div
      className={cn(
        "group flex w-[200px] sm:w-[230px] md:w-[260px] shrink-0 items-center justify-center bg-transparent px-4 py-3 sm:py-4",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-center gap-3 text-white/65 group-hover:text-white transition-colors duration-300 select-none max-w-full">
        {hasUrl ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            alt={logo.alt || logo.name}
            src={logo.logoUrl}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="pointer-events-none h-9 sm:h-11 w-auto max-w-[90px] sm:max-w-[100px] rounded-md object-contain select-none grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 shrink-0"
          />
        ) : (
          logo.mark
        )}
        <span className="text-sm sm:text-base font-bold tracking-tight whitespace-nowrap truncate">
          {logo.name}
        </span>
      </div>
      {children}
    </div>
  );
}

function LogoCloud({ logos, className, ...props }: LogoCloudProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      if (row1Ref.current) {
        gsap.fromTo(
          row1Ref.current,
          { xPercent: -50 },
          {
            xPercent: 0,
            duration: 24,
            ease: "none",
            repeat: -1,
            force3D: true,
          }
        );
      }

      if (row2Ref.current) {
        gsap.fromTo(
          row2Ref.current,
          { xPercent: 0 },
          {
            xPercent: -50,
            duration: 26,
            ease: "none",
            repeat: -1,
            force3D: true,
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [logos.length]);

  const row1Group = logos;
  const row2Group = [...logos].reverse();

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full space-y-6 sm:space-y-8 bg-transparent [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        className
      )}
      {...props}
    >
      {/* Row 1: Scrolls Left -> Right */}
      <div className="w-full overflow-hidden">
        <div ref={row1Ref} className="flex w-max flex-nowrap items-center will-change-transform">
          <div className="flex shrink-0 items-center">
            {row1Group.map((logo, idx) => (
              <LogoCard key={`r1a-${logo.name}-${idx}`} logo={logo} />
            ))}
          </div>
          <div className="flex shrink-0 items-center" aria-hidden="true">
            {row1Group.map((logo, idx) => (
              <LogoCard key={`r1b-${logo.name}-${idx}`} logo={logo} />
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Scrolls Right -> Left */}
      <div className="w-full overflow-hidden">
        <div ref={row2Ref} className="flex w-max flex-nowrap items-center will-change-transform">
          <div className="flex shrink-0 items-center">
            {row2Group.map((logo, idx) => (
              <LogoCard key={`r2a-${logo.name}-${idx}`} logo={logo} />
            ))}
          </div>
          <div className="flex shrink-0 items-center" aria-hidden="true">
            {row2Group.map((logo, idx) => (
              <LogoCard key={`r2b-${logo.name}-${idx}`} logo={logo} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   ABOUT PAGE SECTION
   ========================================================================= */
const YEAR_FOUNDED = 2018;
const CURRENT_YEAR = 2026;
const YEARS_EXPERIENCE = CURRENT_YEAR - YEAR_FOUNDED;

const CLIENT_LOGOS: LogoItem[] = [
  {
    name: "Zeya Clothing",
    logoUrl: "https://zeyaclothing.com/cdn/shop/files/logo_final-removebg-preview_1348a54e-8422-4841-902b-e87860d34384.png?v=1738099535&width=300",
  },
  {
    name: "SS Herbal",
    logoUrl: "https://ssherbalindia.com/_next/image?url=%2Flogo.avif&w=96&q=75",
  },
  {
    name: "Magicpin",
    logoUrl: "https://static.magicpin.com/samara/static/images/logo-v1.svg",
  },
  {
    name: "Jaipuri",
    logoUrl: "https://jaipuriclothing.com/cdn/shop/files/ChatGPT_Image_Sep_10_2026_01_55_38_AM.png?v=1788985586&width=180",
  },
  {
    name: "Varijaipur",
    logoUrl: "https://varijaipur.com/cdn/shop/files/UNBOX.png?v=1782828577&width=500",
  },
  {
    name: "Surkhi Jaipur",
    logoUrl: "https://surkhijaipur.com/cdn/shop/files/Surkhi_jaipur_logo_option_1.png?height=124&v=1787414183",
  },
];

export default function About(): React.JSX.Element {
  const rootRef = useRef<HTMLDivElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);

  const stats = [
    { value: `${YEARS_EXPERIENCE}+`, label: "Years of Experience", icon: Calendar },
    { value: "200+", label: "Brands Scaled", icon: Rocket },
    { value: "₹50Cr+", label: "Ad Spend Managed", icon: TrendingUp },
    { value: "4.8x", label: "Avg. ROAS Delivered", icon: BarChart2 },
  ];

  const milestones = [
    {
      year: "2018",
      title: "The Beginning",
      text: "AdyGuru began with a simple goal — helping local businesses get more from their ad spend through Meta Ads and measurable results.",
      image: "/journey/journey-2018.jpg",
    },
    {
      year: "2020",
      title: "Building Momentum",
      text: "Expanded to 50+ active brands across e-commerce, education, and real estate, strengthening our presence across diverse industries.",
      image: "/journey/journey-2020.jpg",
    },
    {
      year: "2022",
      title: "Scaling New Heights",
      text: "Managed ₹25 Crore+ in advertising spend, helping brands scale through performance-focused campaigns.",
      image: "/journey/journey-2022.jpg",
    },
    {
      year: "2024",
      title: "Expanding Our Capabilities",
      text: "Established capabilities across web design, web development, creative production, and marketing analytics.",
      image: "/journey/journey-2024.jpg",
    },
    {
      year: "2026",
      title: "A Stronger AdyGuru",
      text: "Partnered with 200+ brands across industries, helping businesses grow through strategic advertising and performance-driven digital solutions.",
      image: "/journey/journey-2026.jpg",
    },
  ];

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".about-stagger-block").forEach((block) => {
        const items = block.querySelectorAll(".about-stagger-item");
        if (items.length === 0) return;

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
              trigger: block,
              start: "top 84%",
              once: true,
            },
          }
        );
      });

      gsap.from(".founder-stat", {
        y: 20,
        scale: 0.95,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".founder-stats-grid",
          start: "top 86%",
          once: true,
        },
      });

      if (timelineLineRef.current) {
        gsap.fromTo(
          timelineLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".journey-timeline",
              start: "top 75%",
              end: "bottom 70%",
              scrub: 0.6,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>(".journey-row").forEach((row) => {
        const mediaEl = row.querySelector(".journey-media");
        const headingEls = row.querySelectorAll(".journey-anim-heading");
        const descEl = row.querySelector(".journey-anim-desc");
        const barEl = row.querySelector(".journey-anim-bar");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 82%",
            once: true,
          },
        });

        if (mediaEl) {
          tl.fromTo(
            mediaEl,
            { y: 26, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.85, ease: "power2.out", clearProps: "transform,opacity" },
            0
          );
        }

        if (headingEls.length > 0) {
          tl.fromTo(
            headingEls,
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.85, stagger: 0.14, ease: "power2.out", clearProps: "transform,opacity" },
            0.08
          );
        }

        if (descEl) {
          tl.fromTo(
            descEl,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: "power2.out", clearProps: "transform,opacity" },
            "-=0.25"
          );
        }

        if (barEl) {
          tl.fromTo(
            barEl,
            { scaleX: 0, opacity: 0, transformOrigin: "left center" },
            { scaleX: 1, opacity: 1, duration: 0.55, ease: "power2.out", clearProps: "transform,opacity" },
            "-=0.2"
          );
        }
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="bg-[radial-gradient(ellipse_85%_36%_at_50%_16%,#13100A_0%,#07070A_42%,#050505_100%)] text-white pt-4 sm:pt-6 pb-0 selection:bg-[#D4AF37] selection:text-black relative overflow-x-clip"
    >
      {/* Seamless top blend from Services (#050505) + layered champagne-gold ambient glow */}
      <div className="pointer-events-none absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[#050505] to-transparent z-0" />
      <div className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[860px] h-[440px] bg-[radial-gradient(ellipse_at_center,rgba(243,217,147,0.13)_0%,rgba(212,175,55,0.05)_48%,transparent_72%)] blur-3xl" />
      <div className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[420px] h-[220px] bg-[radial-gradient(ellipse_at_center,rgba(255,240,202,0.07)_0%,transparent_70%)] blur-2xl" />

      {/* 1. Founder & CEO Image First -> 2. Fades back on scroll as About AdyGuru emerges from inside */}
      <ScrollExpandMedia
        mediaType="image"
        mediaSrc="/Founder.jpeg"
        title="Founder & CEO"
        founderName="Sultan Singh Prajapat"
        overlayContent={
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[linear-gradient(135deg,rgba(255,255,255,0.08)_0%,rgba(229,199,122,0.12)_100%)] backdrop-blur-md border border-[rgba(229,199,122,0.42)] text-xs uppercase tracking-[0.2em] font-semibold text-[#F3D993] mb-5 shadow-[0_8px_24px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,243,210,0.2)]">
              <Building2 className="w-3.5 h-3.5 text-[#E5C77A]" />
              About AdyGuru
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#FAFAFC] leading-[1.12] mb-4 drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
              Scaling Brands Since{" "}
              <span className="gold-gradient-text">{YEAR_FOUNDED}.</span>
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-[#E4E4EC] max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_16px_rgba(0,0,0,0.95)]">
              AdyGuru is built on one belief — every rupee spent on ads should drive measurable
              revenue. With {YEARS_EXPERIENCE}+ years of experience, we&apos;ve helped 200+
              brands across India grow through performance marketing.
            </p>
          </div>
        }
      >
        <div>
          {/* Story & Stats */}
          <section className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 mb-14 sm:mb-20 relative z-10">
            <div className="max-w-6xl mx-auto">
              <div className="p-6 sm:p-8 rounded-3xl bg-[linear-gradient(135deg,rgba(255,255,255,0.04)_0%,rgba(14,14,20,0.88)_48%,rgba(229,199,122,0.05)_100%)] backdrop-blur-xl border border-[rgba(229,199,122,0.28)] shadow-[0_32px_70px_-24px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,243,210,0.12)]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                  <div className="lg:col-span-7 about-stagger-block">
                    <span className="about-stagger-item text-xs font-bold uppercase tracking-[0.2em] text-[#E5C77A] block mb-2">
                      The Story Behind AdyGuru
                    </span>
                    <h2 className="about-stagger-item text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#FAFAFC] leading-tight mb-4">
                      Built by a Marketer Who{" "}
                      <span className="gold-gradient-text">Understands Growth.</span>
                    </h2>
                    <div className="space-y-3.5 text-sm sm:text-[15px] text-[#C8C8D2] leading-relaxed">
                      <p className="about-stagger-item">
                        Founded in {YEAR_FOUNDED}, AdyGuru was built to replace guesswork with
                        data-driven growth. What started as a solo operation running Meta Ads for
                        local businesses has scaled into a full-service performance marketing
                        agency trusted by 200+ brands across e-commerce, education, real estate &amp;
                        SaaS.
                      </p>
                      <p className="about-stagger-item">
                        Our approach is simple — every campaign, creative, and strategy is
                        engineered for one goal: profitable, predictable revenue growth.
                      </p>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="lg:col-span-5 founder-stats-grid grid grid-cols-2 gap-3 sm:gap-4">
                    {stats.map((stat, i) => {
                      const Icon = stat.icon;
                      return (
                        <div
                          key={i}
                          className="founder-stat p-4 sm:p-5 rounded-2xl bg-[linear-gradient(135deg,rgba(255,255,255,0.04)_0%,rgba(16,16,22,0.85)_100%)] border border-[rgba(229,199,122,0.22)] hover:border-[rgba(243,217,147,0.5)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.6),0_0_20px_rgba(212,175,55,0.12)] hover:-translate-y-0.5 transition-all duration-300"
                        >
                          <div className="flex items-center gap-2 mb-1.5">
                            <Icon className="w-4 h-4 text-[#E5C77A]" />
                            <span className="text-2xl sm:text-3xl font-extrabold text-[#FAFAFC] font-mono">
                              {stat.value}
                            </span>
                          </div>
                          <span className="text-[11px] sm:text-xs text-[#B4B4C0] uppercase tracking-wider font-medium">
                            {stat.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Journey Timeline */}
          <section className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 mb-10 sm:mb-14 relative z-10">
            <div className="max-w-6xl mx-auto">
              <div className="about-stagger-block text-center max-w-2xl mx-auto mb-14 sm:mb-20">
                <div className="about-stagger-item inline-flex items-center justify-center gap-3 mb-3">
                  <span className="w-8 sm:w-12 h-px bg-gradient-to-r from-transparent to-[#E5C77A]/70" />
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#E5C77A]">
                    Our Journey
                  </span>
                  <span className="w-8 sm:w-12 h-px bg-gradient-to-l from-transparent to-[#E5C77A]/70" />
                </div>

                <h2 className="about-stagger-item text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#FAFAFC] tracking-tight leading-[1.15]">
                  {YEARS_EXPERIENCE} Years of{" "}
                  <span className="gold-gradient-text">Relentless Growth</span>
                </h2>

                <p className="about-stagger-item mt-3.5 text-sm sm:text-base text-[#C8C8D2] leading-relaxed">
                  From a single desk to a performance marketing agency trusted by 200+ brands —
                  here&apos;s the journey of AdyGuru.
                </p>
              </div>

              <div className="journey-timeline relative">
                <div className="absolute left-3 md:left-1/2 top-2 bottom-2 w-px bg-[rgba(229,199,122,0.16)] md:-translate-x-px" />
                <div
                  ref={timelineLineRef}
                  className="origin-top absolute left-3 md:left-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-[#F3D993] via-[#D4AF37] to-[#D4AF37]/40 md:-translate-x-px"
                />

                <div className="space-y-12 sm:space-y-16 md:space-y-20">
                  {milestones.map((m, i) => {
                    const imageLeft = i % 2 === 0;
                    return (
                      <div
                        key={m.year}
                        className="journey-row relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-center pl-10 md:pl-0"
                      >
                        <div className="absolute left-3 md:left-1/2 top-6 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-10 flex items-center justify-center w-5 h-5 rounded-full bg-[#09090D] border border-[rgba(229,199,122,0.75)] shadow-[0_0_16px_rgba(229,199,122,0.5)]">
                          <span className="w-2 h-2 rounded-full bg-[#F3D993]" />
                        </div>

                        <div className={`journey-media ${imageLeft ? "md:order-1" : "md:order-2"}`}>
                          <div className="group relative aspect-[16/10] rounded-2xl overflow-hidden border border-[rgba(229,199,122,0.3)] bg-[#0B0B10] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.92),0_0_25px_rgba(212,175,55,0.08)] hover:border-[rgba(243,217,147,0.6)] transition-colors duration-300">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={m.image}
                              alt={`${m.year} - ${m.title}`}
                              loading="lazy"
                              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                          </div>
                        </div>

                        <div
                          className={`flex flex-col items-start ${
                            imageLeft ? "md:order-2 md:pl-2" : "md:order-1 md:pr-2"
                          }`}
                        >
                          <span className="journey-anim-heading inline-flex items-center px-3.5 py-1 rounded-full border border-[rgba(229,199,122,0.45)] bg-[linear-gradient(135deg,rgba(255,255,255,0.05)_0%,rgba(229,199,122,0.1)_100%)] text-sm font-bold font-mono text-[#F3D993] mb-3.5 shadow-sm">
                            {m.year}
                          </span>

                          <h3 className="journey-anim-heading text-xl sm:text-2xl font-extrabold text-[#FAFAFC] tracking-tight mb-2.5">
                            {m.title}
                          </h3>

                          <p className="journey-anim-desc text-sm sm:text-[15px] text-[#C8C8D2] leading-relaxed max-w-md mb-4">
                            {m.text}
                          </p>

                          <span className="journey-anim-bar w-9 h-0.5 rounded-full bg-gradient-to-r from-[#F3D993] to-[#D4AF37]" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* OUR CLIENTS */}
          <section className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 mb-0 pb-2 relative z-10">
            <div className="max-w-6xl mx-auto about-stagger-block">
              <h2 className="about-stagger-item text-center text-2xl sm:text-3xl font-extrabold uppercase tracking-[0.16em] text-[#FAFAFC] mb-7 sm:mb-9">
                OUR <span className="gold-gradient-text">CLIENTS</span>
              </h2>

              <LogoCloud logos={CLIENT_LOGOS} />
            </div>
          </section>
        </div>
      </ScrollExpandMedia>
    </div>
  );
}