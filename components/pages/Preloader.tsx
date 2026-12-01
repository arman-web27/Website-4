"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const BRAND_CHARS = "AdyGuru".split("");

export default function Preloader(): React.JSX.Element {
  const introRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const logoContainerRef = useRef<HTMLDivElement>(null);
  const ambientOrbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const intro = introRef.current;
    const progressLine = progressLineRef.current;
    const logoContainer = logoContainerRef.current;
    const ambientOrb = ambientOrbRef.current;

    if (!intro || !progressLine || !logoContainer || !ambientOrb) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      intro.style.display = "none";
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const charTracks = intro.querySelectorAll(".preloader-char-track");
    const charMasks = intro.querySelectorAll(".preloader-char-mask");
    const shutters = intro.querySelectorAll(".preloader-shutter");

    gsap.set(progressLine, { scaleX: 0, transformOrigin: "left center", force3D: true });
    gsap.set(charMasks, { yPercent: 110, opacity: 0, force3D: true });
    gsap.set(ambientOrb, { scale: 0.75, opacity: 0, force3D: true });
    gsap.set(shutters, { yPercent: 0, force3D: true });

    const tl = gsap.timeline({
      onComplete: () => {
        intro.style.display = "none";
        document.body.style.overflow = originalOverflow;
        gsap.set([intro, progressLine, logoContainer, ambientOrb, shutters], {
          willChange: "auto",
        });
      },
    });

    // 1. Smooth ambient gold stage aura
    tl.to(
      ambientOrb,
      {
        scale: 1.12,
        opacity: 1,
        duration: 1.4,
        ease: "power2.out",
      },
      0
    );

    // 2. Smooth upward reveal of characters
    tl.to(
      charMasks,
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.04,
        ease: "power3.out",
      },
      0.08
    );

    // 3. Silky 60fps GPU progress sweep (no stutter ease, no layout `left` animation)
    tl.to(
      progressLine,
      {
        scaleX: 1,
        ease: "power2.inOut",
        duration: 1.75,
      },
      0.12
    );

    // 4. Smooth 3-tier vertical drum scroll
    if (charTracks.length > 0) {
      tl.to(
        charTracks,
        {
          yPercent: -200,
          duration: 1.35,
          ease: "power3.inOut",
          stagger: {
            each: 0.045,
            from: "center",
          },
        },
        0.35
      );
    }

    // 5. Micro-scale settle
    tl.fromTo(
      logoContainer,
      { scale: 0.96 },
      {
        scale: 1,
        duration: 1.1,
        ease: "power2.out",
      },
      0.8
    );

    // 6. Collapse progress line & scroll-out characters cleanly
    tl.to(
      progressLine,
      {
        scaleX: 0,
        opacity: 0,
        transformOrigin: "right center",
        duration: 0.38,
        ease: "power2.in",
      },
      1.85
    )
      .to(
        charMasks,
        {
          yPercent: -115,
          opacity: 0,
          duration: 0.48,
          stagger: {
            each: 0.025,
            from: "start",
          },
          ease: "power2.in",
        },
        1.88
      )
      .to(
        ambientOrb,
        {
          opacity: 0,
          scale: 1.3,
          duration: 0.42,
        },
        1.88
      );

    // 7. Smooth 5-column curtain reveal & unlock scroll
    tl.call(
      () => {
        document.body.style.overflow = originalOverflow;
      },
      [],
      2.05
    ).to(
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

    return () => {
      document.body.style.overflow = originalOverflow;
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={introRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-transparent"
    >
      {/* Seamless 5-Column Vertical Shutters */}
      <div className="absolute inset-0 grid grid-cols-5 w-full h-full pointer-events-none">
        {[0, 1, 2, 3, 4].map((col) => (
          <div
            key={col}
            className="preloader-shutter relative h-full w-full bg-[#050507] -ml-[1px] first:ml-0 will-change-transform"
          >
            <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />
          </div>
        ))}
      </div>

      {/* Ambient Champagne-Gold Stage Glow */}
      <div
        ref={ambientOrbRef}
        className="absolute w-[34rem] h-[20rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.13)_0%,rgba(169,130,54,0.04)_45%,transparent_75%)] blur-2xl pointer-events-none will-change-transform"
      />

      {/* Centered "AdyGuru" Kinetic Scroll Stage */}
      <div
        ref={logoContainerRef}
        className="relative z-10 flex flex-col items-center justify-center px-6 will-change-transform"
      >
        <div className="overflow-hidden">
          <p className="text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] font-extrabold tracking-[-0.03em] leading-none flex items-center select-none">
            {BRAND_CHARS.map((char, idx) => {
              const isGold = idx >= 3;

              return (
                <span
                  key={idx}
                  className="relative inline-block h-[1.45em] overflow-hidden align-middle px-[0.015em]"
                >
                  <span className="preloader-char-mask block h-full w-full will-change-transform">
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
                            ? "bg-gradient-to-b from-[#FFF3C4] via-[#D4AF37] to-[#99731C] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(212,175,55,0.35)]"
                            : "text-[#FAFAFC] drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]"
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
        <div className="relative mt-2 w-full max-w-[240px] sm:max-w-[340px] md:max-w-[420px] h-[2px] bg-white/[0.06] rounded-full overflow-hidden">
          <div
            ref={progressLineRef}
            className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/40 via-[#F3D993] to-[#FFF5C0] rounded-full shadow-[0_0_12px_rgba(212,175,55,0.7)] will-change-transform"
          />
        </div>
      </div>
    </div>
  );
}
