"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { cn } from "@/lib/utils";

export interface StickyScrollItem {
  title: string;
  description: string;
  eyebrow?: string;
  details?: React.ReactNode;
  content?: React.ReactNode;
}

export interface StickyScrollProps {
  content: StickyScrollItem[];
  contentClassName?: string;
  className?: string;
}

export function StickyScroll({
  content,
  contentClassName,
  className,
}: StickyScrollProps): React.JSX.Element {
  const [activeCard, setActiveCard] = useState(0);
  const [direction, setDirection] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastStepTimeRef = useRef(0);
  const prevProgressRef = useRef(0);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!content.length) return;
    const clamped = Math.min(0.9999, Math.max(0, latest));
    const targetIndex = Math.min(
      content.length - 1,
      Math.floor(clamped * content.length)
    );
    const progressDelta = Math.abs(clamped - prevProgressRef.current);
    prevProgressRef.current = clamped;

    if (targetIndex === activeCard) return;

    // Allow instant sync on large programmatic jumps (e.g. navbar anchor links)
    if (progressDelta > 0.35) {
      setDirection(targetIndex > activeCard ? 1 : -1);
      setActiveCard(targetIndex);
      lastStepTimeRef.current = performance.now();
      return;
    }

    // Normal scrolling: advance strictly 1 card per scroll gesture
    const now = performance.now();
    if (now - lastStepTimeRef.current < 260) return;

    const step = targetIndex > activeCard ? 1 : -1;
    lastStepTimeRef.current = now;
    setDirection(step);
    setActiveCard((prev) =>
      Math.min(content.length - 1, Math.max(0, prev + step))
    );
  });

  const activeItem = content[activeCard];
  const slideEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      {/* ===================================================================
          DESKTOP (1024px+): Pinned Left Copy + Right Image Opposite Each Other
          =================================================================== */}
      <div
        className="hidden lg:block relative w-full"
        style={{ height: `${Math.max(2, content.length) * 85}vh` }}
      >
        <div className="sticky top-0 h-[88svh] w-full flex items-center pt-20">
          <div className="w-full grid grid-cols-12 gap-12 items-center">
            {/* Left Column: Active Pillar Copy */}
            <div className="col-span-6">
              <AnimatePresence mode="wait" custom={direction}>
                {activeItem ? (
                  <motion.article
                    key={`text-${activeCard}`}
                    custom={direction}
                    initial={prefersReduced ? false : { opacity: 0, y: direction * 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: direction * -18 }}
                    transition={{ duration: 0.38, ease: slideEase }}
                    className="pl-6 border-l-2 border-[#D4AF37]"
                  >
                    {activeItem.eyebrow ? (
                      <span className="block text-xs sm:text-sm font-mono font-bold uppercase tracking-[0.22em] text-[#D4AF37] mb-3.5">
                        {activeItem.eyebrow}
                      </span>
                    ) : null}

                    <h3 className="text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-white leading-[1.1] mb-5">
                      {activeItem.title}
                    </h3>

                    <p className="text-base xl:text-lg text-[#A1A1AA] leading-relaxed">
                      {activeItem.description}
                    </p>

                    {activeItem.details ? (
                      <div className="mt-7">{activeItem.details}</div>
                    ) : null}
                  </motion.article>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Right Column: Active Pillar Image Directly Opposite */}
            <div className="col-span-6">
              <div
                className={cn(
                  "relative h-[420px] xl:h-[480px] w-full rounded-2xl overflow-hidden border border-[rgba(212,175,55,0.25)] bg-[#0A0A0E] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.95)]",
                  contentClassName
                )}
              >
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={`media-${activeCard}`}
                    custom={direction}
                    initial={prefersReduced ? false : { opacity: 0, y: direction * 16, scale: 1.03 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: direction * -12, scale: 0.98 }}
                    transition={{ duration: 0.42, ease: slideEase }}
                    className="w-full h-full"
                  >
                    {activeItem?.content ?? null}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================
          MOBILE & TABLET (< 1024px): Clean Vertical Stack
          =================================================================== */}
      <div className="lg:hidden space-y-10 py-4">
        {content.map((item, index) => (
          <article
            key={`mobile-${item.title}-${index}`}
            className="pl-4 sm:pl-5 border-l-2 border-[#D4AF37]/70"
          >
            {item.content ? (
              <div className="mb-5 rounded-2xl overflow-hidden border border-[rgba(212,175,55,0.22)] bg-[#0A0A0E] aspect-[16/10]">
                {item.content}
              </div>
            ) : null}

            {item.eyebrow ? (
              <span className="block text-xs font-mono font-bold uppercase tracking-[0.22em] text-[#D4AF37] mb-2.5">
                {item.eyebrow}
              </span>
            ) : null}

            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-[1.14] mb-3">
              {item.title}
            </h3>

            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              {item.description}
            </p>

            {item.details ? <div className="mt-5">{item.details}</div> : null}
          </article>
        ))}
      </div>
    </div>
  );
}
