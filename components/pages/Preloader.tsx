"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const BRAND_CHARS = "AdyGuru".split("");

export default function Preloader(): React.JSX.Element {
  const introRef = useRef<HTMLDivElement>(null);
  const shutterGroupRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const logoContainerRef = useRef<HTMLDivElement>(null);
  const ambientOrbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const intro = introRef.current;
    const shutterGroup = shutterGroupRef.current;
    const progressLine = progressLineRef.current;
    const logoContainer = logoContainerRef.current;
    const ambientOrb = ambientOrbRef.current;

    if (!intro || !shutterGroup || !progressLine || !logoContainer || !ambientOrb) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      intro.style.display = "none";
      return;
    }

    const isMobile = window.matchMedia("(max-width: 639px)").matches;
    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const restoreOverflow = () => {
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalHtmlOverflow;
    };

    const ctx = gsap.context(() => {
      const charTracks = intro.querySelectorAll(".preloader-char-track");
      const charMasks = intro.querySelectorAll(".preloader-char-mask");
      const shutters = intro.querySelectorAll(".preloader-shutter");

      gsap.set(progressLine, { scaleX: 0, transformOrigin: "left center", force3D: true });
      gsap.set(charMasks, { yPercent: 28, opacity: 0.25, force3D: true });
      gsap.set(ambientOrb, { scale: 0.92, opacity: 0.45, force3D: true });
      gsap.set(shutterGroup, { yPercent: 0, force3D: true });
      gsap.set(shutters, { yPercent: 0, force3D: true });

      const tl = gsap.timeline({
        onComplete: () => {
          intro.style.display = "none";
          restoreOverflow();
          gsap.set([intro, shutterGroup, progressLine, logoContainer, ambientOrb, shutters], {
            willChange: "auto",
          });
        },
      });

      // 1. Smooth ambient gold stage aura (immediate presence from frame 0)
      tl.to(
        ambientOrb,
        {
          scale: 1.12,
          opacity: 1,
          duration: 1.25,
          ease: "power2.out",
        },
        0
      );

      // 2. Immediate upward settle of characters (no blank delay)
      tl.to(
        charMasks,
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.025,
          ease: "power3.out",
        },
        0
      );

      // 3. Silky 60fps GPU progress sweep (steady motion, no stall)
      tl.to(
        progressLine,
        {
          scaleX: 1,
          ease: "power1.inOut",
          duration: 1.78,
        },
        0.04
      );

      // 4. Smooth 3-tier vertical drum scroll (continuous flow into exit)
      if (charTracks.length > 0) {
        tl.to(
          charTracks,
          {
            yPercent: -200,
            duration: 1.55,
            ease: "power2.inOut",
            stagger: {
              each: 0.035,
              from: "center",
            },
          },
          0.12
        );
      }

      // 5. Micro-scale settle
      tl.fromTo(
        logoContainer,
        { scale: 0.97 },
        {
          scale: 1,
          duration: 1.2,
          ease: "power2.out",
        },
        0.5
      );

      // 6. Collapse progress line & scroll-out characters cleanly
      tl.to(
        progressLine,
        {
          scaleX: 0,
          opacity: 0,
          transformOrigin: "right center",
          duration: 0.35,
          ease: "power2.in",
        },
        1.82
      )
        .to(
          charMasks,
          {
            yPercent: -115,
            opacity: 0,
            duration: 0.45,
            stagger: {
              each: 0.022,
              from: "start",
            },
            ease: "power2.in",
          },
          1.84
        )
        .to(
          ambientOrb,
          {
            opacity: 0,
            scale: 1.25,
            duration: 0.4,
          },
          1.84
        );

      // 7. Curtain reveal & unlock scroll (synced with Home CONTENT_AT = 2.05)
      // Mobile: single seamless full-screen upward slide; Desktop: 5-column staggered shutter reveal
      tl.call(
        () => {
          restoreOverflow();
        },
        [],
        2.05
      );

      if (isMobile) {
        tl.to(
          shutterGroup,
          {
            yPercent: -102,
            duration: 0.72,
            ease: "power3.inOut",
          },
          2.05
        );
      } else {
        tl.to(
          shutters,
          {
            yPercent: -102,
            duration: 0.78,
            stagger: {
              each: 0.05,
              from: "edges",
            },
            ease: "power3.inOut",
          },
          2.05
        );
      }
    }, introRef);

    return () => {
      restoreOverflow();
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={introRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-transparent"
    >
      {/* Seamless 5-Column Vertical Shutters (slides as one sheet on mobile) */}
      <div
        ref={shutterGroupRef}
        className="absolute inset-0 grid grid-cols-5 w-full h-full pointer-events-none will-change-transform"
      >
        {[0, 1, 2, 3, 4].map((col) => (
          <div
            key={col}
            className="preloader-shutter relative h-full w-[calc(100%+1px)] bg-[#050507] will-change-transform"
          >
            <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />
          </div>
        ))}
      </div>

      {/* Ambient Champagne-Gold Stage Glow */}
      <div
        ref={ambientOrbRef}
        className="absolute w-[20rem] h-[12rem] sm:w-[34rem] sm:h-[20rem] rounded-full opacity-45 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.13)_0%,rgba(169,130,54,0.04)_45%,transparent_75%)] pointer-events-none will-change-transform"
      />

      {/* Centered "AdyGuru" Kinetic Scroll Stage */}
      <div
        ref={logoContainerRef}
        className="relative z-10 flex flex-col items-center justify-center w-full max-w-full px-4 sm:px-6 will-change-transform"
      >
        <div className="overflow-hidden max-w-full">
          <p className="text-[clamp(2.5rem,12.5vw,3rem)] sm:text-7xl md:text-8xl lg:text-[6.5rem] font-extrabold tracking-[-0.03em] leading-none flex items-center justify-center select-none">
            {BRAND_CHARS.map((char, idx) => {
              const isGold = idx >= 3;

              return (
                <span
                  key={idx}
                  className="relative inline-block h-[1.45em] overflow-hidden align-middle px-[0.015em]"
                >
                  <span className="preloader-char-mask block h-full w-full">
                    <span className="preloader-char-track block h-full w-full will-change-transform">
                      {/* STAGE 1: Wireframe Ghost Outline */}
                      <span
                        aria-hidden="true"
                        className="flex items-center justify-center h-full w-full text-transparent select-none"
                        style={{
                          WebkitTextStroke: isGold
                            ? "1.5px rgba(212, 175, 55, 0.38)"
                            : "1.5px rgba(250, 250, 252, 0.28)",
                        }}
                      >
                        {char}
                      </span>

                      {/* STAGE 2: Metallic Shimmer */}
                      <span
                        aria-hidden="true"
                        className={`flex items-center justify-center h-full w-full opacity-55 select-none ${
                          isGold ? "text-[#F3E5AB]" : "text-[#A1A1AA]"
                        }`}
                      >
                        {char}
                      </span>

                      {/* STAGE 3: Final Locked Luxury Brand Typography */}
                      <span
                        className={`flex items-center justify-center h-full w-full select-none ${
                          isGold
                            ? "bg-gradient-to-b from-[#FFF3C4] via-[#D4AF37] to-[#99731C] bg-clip-text text-transparent"
                            : "text-[#FAFAFC]"
                        }`}
                      >
                        {char}
                      </span>
                    </span>
                  </span>
                </span>
              );
            })}
          </p>
        </div>

        {/* Precision Champagne-Gold Laser Progress Filament */}
        <div className="relative mt-2.5 sm:mt-2 w-full max-w-[220px] sm:max-w-[340px] md:max-w-[420px] h-[2px] bg-white/[0.06] rounded-full overflow-hidden">
          <div
            ref={progressLineRef}
            className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-[#D4AF37]/40 via-[#F3D993] to-[#FFF5C0] rounded-full shadow-[0_0_12px_rgba(212,175,55,0.7)] will-change-transform"
          />
        </div>
      </div>
    </div>
  );
}
