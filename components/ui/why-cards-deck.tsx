"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Minus, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface WhyCardItem {
  num: string;
  tabLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  traditional: string;
  adyguru: string;
  image: string;
}

type SpringConfig = {
  type: "spring";
  bounce?: number;
  duration?: number;
  stiffness?: number;
  damping?: number;
  mass?: number;
};

export interface WhyCardsDeckProps {
  items: WhyCardItem[];
  spring?: SpringConfig;
  cardSpacing?: number;
}

const defaultSpring: SpringConfig = {
  type: "spring",
  stiffness: 120,
  damping: 24,
  mass: 1.1,
};

const CARD_CONFIGS = [
  {
    y: -14,
    rotate: -10,
    zIndex: 2,
    surface:
      "bg-gradient-to-b from-[#17140E] via-[#0E0E12] to-[#08080A] border-[rgba(212,175,55,0.34)]",
    glow: "from-[#D4AF37]/25 via-[#D4AF37]/5 to-transparent",
  },
  {
    y: 18,
    rotate: 5,
    zIndex: 3,
    surface:
      "bg-gradient-to-b from-[#1A1814] via-[#111116] to-[#09090C] border-[rgba(229,199,122,0.36)]",
    glow: "from-[#E5C77A]/22 via-[#D4AF37]/5 to-transparent",
  },
  {
    y: -26,
    rotate: -4,
    zIndex: 4,
    surface:
      "bg-gradient-to-b from-[#14141A] via-[#0E0E13] to-[#07070A] border-[rgba(212,175,55,0.32)]",
    glow: "from-[#D4AF37]/20 via-[#A98236]/5 to-transparent",
  },
  {
    y: 14,
    rotate: 9,
    zIndex: 5,
    surface:
      "bg-gradient-to-b from-[#18140C] via-[#101014] to-[#08080A] border-[rgba(212,175,55,0.38)]",
    glow: "from-[#F3D993]/24 via-[#D4AF37]/5 to-transparent",
  },
];

export function WhyCardsDeck({
  items,
  spring = defaultSpring,
  cardSpacing = 215,
}: WhyCardsDeckProps): React.JSX.Element {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [layout, setLayout] = useState({
    spacing: cardSpacing,
    containerW: 1152,
    isMobile: false,
    isTablet: false,
  });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setActiveIndex(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateLayout = () => {
      const w = window.innerWidth;
      const containerW = el.clientWidth || w;

      if (w >= 1024) {
        const cardW = 330;
        const tiltPad = 88;
        const computedSpacing = Math.max(150, (containerW - cardW - tiltPad) / 3);
        setLayout({
          spacing: computedSpacing,
          containerW,
          isMobile: false,
          isTablet: false,
        });
      } else if (w >= 640) {
        const cardW = 290;
        const tiltPad = 72;
        const computedSpacing = Math.max(84, (containerW - cardW - tiltPad) / 3);
        setLayout({
          spacing: computedSpacing,
          containerW,
          isMobile: false,
          isTablet: true,
        });
      } else {
        const cardW = 248;
        const tiltPad = 56;
        const computedSpacing = Math.max(24, (containerW - cardW - tiltPad) / 3);
        setLayout({
          spacing: computedSpacing,
          containerW,
          isMobile: true,
          isTablet: false,
        });
      }
    };

    updateLayout();
    const ro = new ResizeObserver(updateLayout);
    ro.observe(el);
    window.addEventListener("resize", updateLayout);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateLayout);
    };
  }, [cardSpacing]);

  const middle = (items.length - 1) / 2;
  const hasActive = activeIndex !== null;

  return (
    <div className="relative w-full">
      {/* Quick-select pill bar */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-4 sm:mb-6">
        {items.map((item, idx) => {
          const isSelected = activeIndex === idx;
          return (
            <button
              key={item.num}
              type="button"
              onClick={() => setActiveIndex(isSelected ? null : idx)}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 border cursor-pointer flex items-center gap-1.5",
                isSelected
                  ? "bg-[rgba(212,175,55,0.18)] border-[#D4AF37] text-[#E5C77A] shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                  : "bg-[#0E0E13] border-white/10 text-[#A1A1AA] hover:text-white hover:border-[rgba(212,175,55,0.35)]"
              )}
            >
              <span className="font-mono text-[#D4AF37]">{item.num}</span>
              <span>{item.tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Fanned Cards Stage */}
      <motion.div
        ref={containerRef}
        onClick={() => setActiveIndex(null)}
        animate={{
          height: hasActive
            ? layout.isMobile
              ? 510
              : layout.isTablet
                ? 560
                : 600
            : layout.isMobile
              ? 450
              : layout.isTablet
                ? 510
                : 560,
        }}
        transition={spring}
        className="relative mx-auto flex w-full items-center justify-center overflow-visible [--height:340px] [--width:248px] sm:[--height:390px] sm:[--width:290px] lg:[--height:420px] lg:[--width:330px]"
      >
        {/* Ambient center spotlight when a card is active */}
        <div
          className={cn(
            "pointer-events-none absolute inset-0 transition-opacity duration-500 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.12)_0%,transparent_65%)]",
            hasActive ? "opacity-100" : "opacity-40"
          )}
        />

        {items.map((item, index) => {
          const cfg = CARD_CONFIGS[index % CARD_CONFIGS.length];
          const isCurrent = activeIndex === index;
          const isHidden = hasActive && !isCurrent;
          const isHovered = hoveredIndex === index && !isHidden;

          // Position in resting fanned deck
          const restingX = (index - middle) * layout.spacing;

          const cardWidth = isCurrent
            ? layout.isMobile
              ? layout.containerW
              : Math.min(layout.containerW, 680)
            : "var(--width)";

          const cardHeight = isCurrent ? "auto" : "var(--height)";

          return (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="contents"
            >
              <motion.div
                onClick={(e) => {
                  e.stopPropagation();
                  if (!isHidden) setActiveIndex(isCurrent ? null : index);
                }}
                role="button"
                tabIndex={isHidden ? -1 : 0}
                aria-hidden={isHidden}
                aria-expanded={isCurrent}
                onKeyDown={(e) => {
                  if (isHidden) return;
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.stopPropagation();
                    setActiveIndex(isCurrent ? null : index);
                  }
                }}
                initial={{ x: 0, scale: 0.9 }}
                animate={{
                  y: isCurrent ? 0 : isHidden ? 80 : cfg.y,
                  x: isCurrent ? 0 : restingX,
                  rotate: isCurrent ? 0 : cfg.rotate,
                  scale: isCurrent ? 1 : isHidden ? 0.85 : 1,
                  opacity: isHidden ? 0 : 1,
                }}
                onHoverStart={() => {
                  if (!isHidden) setHoveredIndex(index);
                }}
                onHoverEnd={() => {
                  setHoveredIndex((prev) => (prev === index ? null : prev));
                }}
                onFocus={() => {
                  if (!isHidden) setHoveredIndex(index);
                }}
                onBlur={() => {
                  setHoveredIndex((prev) => (prev === index ? null : prev));
                }}
                whileHover={
                  isHidden
                    ? undefined
                    : {
                        y: isCurrent ? 0 : cfg.y - 12,
                        scale: isCurrent ? 1 : 1.05,
                      }
                }
                transition={spring}
                style={{
                  width: cardWidth,
                  height: cardHeight,
                  zIndex: isCurrent ? 50 : isHovered ? 40 : cfg.zIndex,
                  pointerEvents: isHidden ? "none" : "auto",
                }}
                className={cn(
                  "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-3 sm:p-4 text-left shadow-2xl shadow-black/80 backdrop-blur-xl transition-colors select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]",
                  cfg.surface,
                  isHovered &&
                    !isCurrent &&
                    "border-[#E5C77A]/70 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.92),0_0_28px_rgba(212,175,55,0.22)]",
                  isCurrent &&
                    "border-[#D4AF37]/65 shadow-[0_25px_70px_-15px_rgba(212,175,55,0.28)]"
                )}
              >
                {/* Top Gloss / Glow */}
                <div
                  className={cn(
                    "pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b opacity-80",
                    cfg.glow
                  )}
                />

                {/* Media Header (clean image with no text or icons overlay) */}
                <div
                  className={cn(
                    "relative w-full overflow-hidden rounded-xl border border-white/10 shrink-0 transition-all duration-300",
                    isCurrent ? "h-48 sm:h-60 lg:h-64" : "h-28 sm:h-32 lg:h-36"
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/40 via-transparent to-transparent" />
                </div>

                {/* Card Body */}
                <div className="relative z-10 mt-3 flex flex-1 flex-col justify-between">
                  <div className="relative">
                    {isCurrent && (
                      <button
                        type="button"
                        aria-label="Close card"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveIndex(null);
                        }}
                        className="absolute -top-1 right-0 flex h-6 w-6 items-center justify-center rounded-full bg-white/10 border border-white/20 text-white/80 hover:text-white hover:border-[#D4AF37] transition-colors cursor-pointer shrink-0"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <h3
                      className={cn(
                        "w-full text-left [text-align-last:center] font-extrabold tracking-tight text-white text-lg sm:text-xl lg:text-[22px] leading-snug",
                        isCurrent && "pr-7"
                      )}
                    >
                      {item.title}
                    </h3>

                    <p
                      className={cn(
                        "mt-2.5 text-[13px] sm:text-sm lg:text-[15px] text-[#C2C2CC] leading-relaxed",
                        !isCurrent && "line-clamp-4"
                      )}
                    >
                      {item.description}
                    </p>

                    <AnimatePresence initial={false}>
                      {isCurrent && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#0A0A0E] border border-white/[0.08] text-[11px] sm:text-xs text-[#8E8E98]">
                              <Minus className="w-3.5 h-3.5 text-[#71717A] shrink-0" />
                              <span>{item.traditional}</span>
                            </div>
                            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[rgba(212,175,55,0.1)] border border-[rgba(212,175,55,0.38)] text-[11px] sm:text-xs font-semibold text-white">
                              <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                              <span>{item.adyguru}</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {!isCurrent && (
                    <div className="mt-3 pt-2.5 border-t border-white/[0.07] flex items-center justify-between text-[11px] text-[#8E8E98]">
                      <span className="truncate pr-2">{item.adyguru}</span>
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[#D4AF37]">
                        Explore →
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

export default WhyCardsDeck;
