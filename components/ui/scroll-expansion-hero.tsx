"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";

export interface ScrollExpandMediaProps {
  mediaType?: "video" | "image";
  mediaSrc: string;
  posterSrc?: string;
  bgImageSrc?: string;
  title?: string;
  founderName?: string;
  date?: string;
  scrollToExpand?: string;
  textBlend?: boolean;
  overlayContent?: ReactNode;
  children?: ReactNode;
}

export default function ScrollExpandMedia({
  mediaType = "image",
  mediaSrc,
  posterSrc,
  bgImageSrc,
  title,
  founderName,
  date,
  scrollToExpand = "Scroll to Explore",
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

  // Smooth spring-damped progress for silky, unhurried transitions
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  // Keep portrait aspect ratio intact so the image never stretches or cuts off
  const mediaScale = useTransform(smoothProgress, [0, 0.5, 0.9], [0.95, 1.04, 1.1]);
  const mediaOpacity = useTransform(smoothProgress, [0, 0.36, 0.85], [1, 0.96, 0.14]);
  const mediaBlur = useTransform(smoothProgress, [0.42, 0.85], ["blur(0px)", "blur(6px)"]);

  // Split title ("Founder & CEO") slides apart and fades out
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
  const titleOpacity = useTransform(smoothProgress, [0, 0.35], [1, 0]);
  const bgOpacity = useTransform(smoothProgress, [0, 1], [1, 0.25]);
  const hintOpacity = useTransform(smoothProgress, [0, 0.2], [1, 0]);

  // Content emerges smoothly after the Founder image has been seen and begins fading
  const innerContentOpacity = useTransform(smoothProgress, [0.48, 0.88], [0, 1]);
  const innerContentScale = useTransform(smoothProgress, [0.48, 0.9], [0.92, 1]);
  const innerContentY = useTransform(smoothProgress, [0.48, 0.9], [24, 0]);

  const firstWord = title ? title.split(" ")[0] : "";
  const restOfTitle = title ? title.split(" ").slice(1).join(" ") : "";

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
              : "sticky top-20 sm:top-24 min-h-[500px] sm:min-h-[560px] w-full flex flex-col items-center justify-start pt-4 sm:pt-6 pb-8 sm:pb-10 overflow-hidden px-4"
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
              <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.12)_0%,rgba(10,10,14,0.4)_45%,transparent_75%)]" />
            )}
            <div className="absolute inset-0 bg-[#050505]/45" />
          </motion.div>

          {/* Portrait Founder Card (scales smoothly without cropping, then fades back as content emerges) */}
          <motion.div
            className="relative z-10 w-[260px] sm:w-[320px] md:w-[360px] aspect-[3/4] max-h-[70vh] rounded-3xl overflow-hidden border border-[rgba(212,175,55,0.32)] bg-[#0D0D12] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.95)] will-change-transform"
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
                alt={title || "Founder & CEO of AdyGuru"}
                fill
                sizes="(max-width: 768px) 280px, 360px"
                className="object-cover object-top"
                priority
              />
            )}

            {/* Subtle warm-obsidian edge vignette */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/85 via-transparent to-[rgba(229,199,122,0.06)]" />

            {founderName && (
              <motion.div
                className="pointer-events-none absolute bottom-4 inset-x-3 sm:inset-x-4 z-20 flex justify-center"
                style={prefersReduced ? undefined : { opacity: titleOpacity }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#09090D]/80 backdrop-blur-md border border-[rgba(229,199,122,0.42)] shadow-[0_10px_28px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,243,210,0.18)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F3D993] shrink-0" />
                  <span className="text-xs sm:text-[13px] font-bold tracking-wide text-[#FAFAFC] whitespace-nowrap">
                    {founderName}
                  </span>
                </div>
              </motion.div>
            )}

            {date && (
              <div className="absolute bottom-4 left-4 z-20">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D0D12]/85 backdrop-blur-md border border-[rgba(212,175,55,0.38)] text-[11px] font-semibold text-[#D4AF37] tracking-wider uppercase shadow-lg">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  {date}
                </div>
              </div>
            )}
          </motion.div>

          {/* Split Title Overlay ("Founder & CEO") that parts on scroll */}
          {title && (
            <div
              className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center gap-2 sm:gap-3 z-20 px-4 ${
                textBlend ? "mix-blend-difference" : "mix-blend-normal"
              }`}
            >
              <motion.h3
                className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.9)]"
                style={prefersReduced ? { opacity: 0 } : { x: leftTextX, opacity: titleOpacity }}
              >
                {firstWord}
              </motion.h3>
              {restOfTitle && (
                <motion.h3
                  className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight gold-gradient-text drop-shadow-[0_6px_24px_rgba(0,0,0,0.9)]"
                  style={prefersReduced ? { opacity: 0 } : { x: rightTextX, opacity: titleOpacity }}
                >
                  {restOfTitle}
                </motion.h3>
              )}
            </div>
          )}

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

          {/* Scroll Cue */}
          {scrollToExpand && (
            <motion.div
              className="relative z-20 mt-5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C77A]"
              style={prefersReduced ? { opacity: 0 } : { opacity: hintOpacity }}
            >
              <span>{scrollToExpand}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#D4AF37] animate-bounce" />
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
