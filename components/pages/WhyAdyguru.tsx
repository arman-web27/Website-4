"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Minus, ShieldCheck, X } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function cn(...inputs: Array<string | undefined | null | false>): string {
  return inputs.filter(Boolean).join(" ");
}

const clamp = (v: number, a: number, b: number): number => (v < a ? a : v > b ? b : v);

const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = clamp((x - edge0) / (edge1 - edge0 || 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
};

/* =========================================================================
   SCROLL EXPAND (Why AdyGuru -> Why Choose AdyGuru Scroll Transition)
   ========================================================================= */
type ConfigKey =
  | "startWidth"
  | "startHeight"
  | "startRadius"
  | "endRadius"
  | "mediaZoom"
  | "scrollDistance"
  | "holdDistance"
  | "smoothing"
  | "overlayScrim"
  | "startOffset"
  | "useWindowScroll"
  | "enabled";

interface ScrollExpandProps {
  src?: string;
  mediaType?: "image" | "video";
  poster?: string;
  alt?: string;
  title?: string;
  scrollHint?: string;
  startWidth?: number;
  startHeight?: number;
  startRadius?: number;
  endRadius?: number;
  mediaZoom?: number;
  scrollDistance?: number;
  holdDistance?: number;
  smoothing?: number;
  overlayScrim?: number;
  startOffset?: number;
  useWindowScroll?: boolean;
  enabled?: boolean;
  centerSlot?: ReactNode;
  rotateCenterSlot?: boolean;
  children?: ReactNode;
  className?: string;
  frameClassName?: string;
  style?: CSSProperties;
  [key: string]: unknown;
}

const ScrollExpand: React.FC<ScrollExpandProps> = ({
  src = "",
  mediaType = "image",
  poster = "",
  alt = "",
  title = "",
  scrollHint = "",
  startWidth = 42,
  startHeight = 58,
  startRadius = 24,
  endRadius = 0,
  mediaZoom = 1.35,
  scrollDistance = 1.2,
  holdDistance = 0.35,
  smoothing = 0.1,
  overlayScrim = 0.45,
  startOffset = 0,
  useWindowScroll = false,
  enabled = true,
  centerSlot,
  rotateCenterSlot = false,
  children,
  className = "",
  frameClassName = "",
  style,
  ...rest
}: ScrollExpandProps) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const mediaRef = useRef<HTMLImageElement & HTMLVideoElement>(null);
  const centerSlotRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const scrimRef = useRef<HTMLDivElement | null>(null);
  const hintRef = useRef<HTMLDivElement | null>(null);

  const propsRef = useRef<Required<Pick<ScrollExpandProps, ConfigKey>> & { rotateCenterSlot: boolean }>({
    startWidth,
    startHeight,
    startRadius,
    endRadius,
    mediaZoom,
    scrollDistance,
    holdDistance,
    smoothing,
    overlayScrim,
    startOffset,
    useWindowScroll,
    enabled,
    rotateCenterSlot,
  });

  useEffect(() => {
    propsRef.current = {
      startWidth,
      startHeight,
      startRadius,
      endRadius,
      mediaZoom,
      scrollDistance,
      holdDistance,
      smoothing,
      overlayScrim,
      startOffset,
      useWindowScroll,
      enabled,
      rotateCenterSlot,
    };
  }, [
    startWidth,
    startHeight,
    startRadius,
    endRadius,
    mediaZoom,
    scrollDistance,
    holdDistance,
    smoothing,
    overlayScrim,
    startOffset,
    useWindowScroll,
    enabled,
    rotateCenterSlot,
  ]);

  const applyProgress = useCallback((p: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const c = propsRef.current;

    const e = smoothstep(0, 1, p);

    const w = c.startWidth + (100 - c.startWidth) * e;
    const h = c.startHeight + (100 - c.startHeight) * e;
    const ix = Math.max(0, (100 - w) / 2);
    const iy = Math.max(0, (100 - h) / 2);
    const r = c.startRadius + (c.endRadius - c.startRadius) * e;
    frame.style.clipPath = `inset(${iy}% ${ix}% ${iy}% ${ix}% round ${r}px)`;

    if (mediaRef.current) {
      mediaRef.current.style.transform = `scale(${c.mediaZoom + (1 - c.mediaZoom) * e})`;
    }

    if (centerSlotRef.current) {
      const slotScale = c.mediaZoom + (1 - c.mediaZoom) * e;
      const deg = c.rotateCenterSlot ? smoothstep(0, 0.72, p) * 360 : 0;
      const liftY = c.rotateCenterSlot ? 0 : -18 * smoothstep(0.42, 0.76, p);
      const slotOut = smoothstep(0.55, 0.74, p);
      centerSlotRef.current.style.opacity = `${1 - slotOut}`;
      centerSlotRef.current.style.transform = `translate3d(0, ${liftY}px, 0) scale(${slotScale}) rotate(${deg}deg)`;
    }

    if (scrimRef.current) scrimRef.current.style.opacity = `${c.overlayScrim * e}`;

    if (titleRef.current) {
      const out = smoothstep(0.4, 0.88, p);
      titleRef.current.style.opacity = `${1 - out}`;
      titleRef.current.style.transform = `translate3d(0, ${-28 * out}px, 0) scale(${1 + 0.06 * out})`;
    }

    if (hintRef.current) {
      const gone = smoothstep(0, 0.12, p);
      hintRef.current.style.opacity = `${1 - gone}`;
      hintRef.current.style.transform = `translate3d(0, ${8 * gone}px, 0)`;
    }

    if (overlayRef.current) {
      const inn = smoothstep(0.72, 0.96, p);
      overlayRef.current.style.opacity = `${inn}`;
      overlayRef.current.style.transform = `translate3d(0, ${24 * (1 - inn)}px, 0)`;
    }
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!root || !track || !stage) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let current = 0;
    let target = 0;
    let stageH = 0;
    let running = false;

    const measure = () => {
      const c = propsRef.current;
      stageH = c.useWindowScroll ? window.innerHeight : root.clientHeight;
      if (stageH <= 0) return;
      stage.style.height = `${stageH}px`;
      track.style.height = `${stageH * (1 + Math.max(0, c.scrollDistance) + Math.max(0, c.holdDistance))}px`;

      const w = root.clientWidth || stageH;
      stage.style.setProperty("--se-title-size", `${clamp(w * 0.075, 20, 84)}px`);
    };

    const readProgress = () => {
      const c = propsRef.current;
      if (!c.enabled || reduceMotion) return 1;
      const span = stageH * Math.max(0.01, c.scrollDistance);
      if (c.useWindowScroll) {
        const entryOffset = stageH * clamp(c.startOffset, 0, 0.95);
        const top = track.getBoundingClientRect().top;
        return clamp((entryOffset - top) / span, 0, 1);
      }
      return clamp(root.scrollTop / span, 0, 1);
    };

    const tick = () => {
      const c = propsRef.current;
      const k = c.smoothing <= 0 ? 1 : 1 - Math.exp(-1 / (60 * c.smoothing));
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.0004) {
        current = target;
        running = false;
      }
      applyProgress(current);
      raf = running ? requestAnimationFrame(tick) : 0;
    };

    const kick = () => {
      if (running) return;
      running = true;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      target = readProgress();
      if (propsRef.current.smoothing <= 0 || reduceMotion) {
        current = target;
        applyProgress(current);
        return;
      }
      kick();
    };

    const onResize = () => {
      measure();
      target = readProgress();
      current = target;
      applyProgress(current);
    };

    measure();
    target = readProgress();
    current = target;
    applyProgress(current);

    const scroller = useWindowScroll ? window : root;
    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    const ro = new ResizeObserver(onResize);
    ro.observe(root);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
    };
  }, [applyProgress, useWindowScroll]);

  const media = src ? (
    mediaType === "video" ? (
      <video
        ref={mediaRef}
        className="absolute inset-0 w-full h-full object-cover origin-center select-none [will-change:transform]"
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
      />
    ) : (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        ref={mediaRef}
        className="absolute inset-0 w-full h-full object-cover origin-center select-none [will-change:transform]"
        src={src}
        alt={alt}
        draggable={false}
      />
    )
  ) : null;

  return (
    <div
      ref={rootRef}
      className={`relative w-full h-full ${useWindowScroll ? "" : "overflow-y-auto overflow-x-hidden overscroll-contain [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"} ${className}`.trim()}
      style={style}
      {...rest}
    >
      <div ref={trackRef} className="relative w-full">
        <div ref={stageRef} className="sticky top-0 w-full overflow-hidden [--se-title-size:4rem]">
          <div
            ref={frameRef}
            className={`absolute inset-0 [clip-path:inset(21%_29%_21%_29%_round_24px)] [will-change:clip-path] ${frameClassName}`.trim()}
          >
            {media}
            <div
              ref={scrimRef}
              className="absolute inset-0 opacity-0 pointer-events-none bg-[#050505]"
            />
            {children ? (
              <div
                ref={overlayRef}
                className="pointer-events-auto absolute inset-0 flex flex-col items-center justify-center text-center p-[6%] opacity-0 [will-change:opacity,transform]"
              >
                {children}
              </div>
            ) : null}
            {centerSlot ? (
              <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
                <div
                  ref={centerSlotRef}
                  className="flex items-center justify-center will-change-transform"
                >
                  {centerSlot}
                </div>
              </div>
            ) : null}
          </div>
          {title ? (
            <div
              ref={titleRef}
              className="absolute inset-0 flex items-center justify-center m-0 px-[6%] text-center font-bold leading-none tracking-[-0.03em] text-white [font-size:var(--se-title-size)] [text-shadow:0_2px_24px_rgba(0,0,0,0.45)] pointer-events-none [will-change:opacity,transform]"
            >
              {title}
            </div>
          ) : null}
          {scrollHint ? (
            <div
              ref={hintRef}
              className="absolute inset-x-0 bottom-5 text-center text-[0.8125rem] tracking-[0.02em] text-white/55 pointer-events-none [will-change:opacity,transform]"
            >
              {scrollHint}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   WHY CARDS DECK (Interactive Fanned Cards)
   ========================================================================= */
interface WhyCardItem {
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

function WhyCardsDeck({
  items,
  spring = defaultSpring,
  cardSpacing = 215,
}: {
  items: WhyCardItem[];
  spring?: SpringConfig;
  cardSpacing?: number;
}): React.JSX.Element {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [layout, setLayout] = useState({
    spacing: cardSpacing,
    containerW: 1152,
    isMobile: false,
    isTablet: false,
  });
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileCardRefs = useRef<Array<HTMLDivElement | null>>([]);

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
              onClick={() => {
                const next = isSelected ? null : idx;
                setActiveIndex(next);
                if (layout.isMobile && next !== null) {
                  mobileCardRefs.current[idx]?.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                  });
                }
              }}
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

      {/* Mobile: Separate Full-Width Cards with Smooth Scroll Reveal */}
      {layout.isMobile ? (
        <div className="flex flex-col gap-4 w-full">
          {items.map((item, index) => {
            const cfg = CARD_CONFIGS[index % CARD_CONFIGS.length];
            const isSelected = activeIndex === index;
            return (
              <motion.div
                key={item.num}
                ref={(el) => {
                  mobileCardRefs.current[index] = el;
                }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "relative flex flex-col overflow-hidden rounded-2xl border p-4 text-left shadow-xl shadow-black/75 backdrop-blur-xl transition-colors",
                  cfg.surface,
                  isSelected && "border-[#D4AF37]/75 shadow-[0_20px_50px_-15px_rgba(212,175,55,0.28)]"
                )}
              >
                <div
                  className={cn(
                    "pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b opacity-80",
                    cfg.glow
                  )}
                />

                <div className="relative w-full h-44 overflow-hidden rounded-xl border border-white/10 shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/45 via-transparent to-transparent" />
                </div>

                <div className="relative z-10 mt-3.5 flex flex-col">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#D4AF37] mb-1">
                    {item.num} &middot; {item.tabLabel}
                  </span>

                  <h3 className="font-extrabold tracking-tight text-white text-lg leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-[13px] text-[#C2C2CC] leading-relaxed">
                    {item.description}
                  </p>

                  <div className="mt-3.5 grid grid-cols-1 gap-2">
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#0A0A0E] border border-white/[0.08] text-[11px] text-[#8E8E98]">
                      <Minus className="w-3.5 h-3.5 text-[#71717A] shrink-0" />
                      <span>{item.traditional}</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[rgba(212,175,55,0.1)] border border-[rgba(212,175,55,0.38)] text-[11px] font-semibold text-white">
                      <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                      <span>{item.adyguru}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        /* Tablet & Desktop: Interactive Fanned Cards Stage */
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
                <div
                  className={cn(
                    "pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b opacity-80",
                    cfg.glow
                  )}
                />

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
      )}
    </div>
  );
}

/* =========================================================================
   WHY ADYGURU PAGE SECTION
   ========================================================================= */
type WhySlide = {
  num: string;
  tabLabel: string;
  title: string;
  description: string;
  traditional: string;
  adyguru: string;
  image: string;
};

const WHY_SLIDES: WhySlide[] = [
  {
    num: "01",
    tabLabel: "Revenue First",
    title: "Focus on Leads, Sales & Revenue",
    description:
      "We focus on generating quality leads, converting them into customers, and driving measurable sales and revenue through data-driven marketing strategies.",
    traditional: "Focus on clicks and impressions",
    adyguru: "Focus on leads, sales and revenue",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz48BHgG0vwbnKmrOePXw-wVyvH_i9EXzoM2GF4ghgRKK_aAMmq946PAQ&s=10",
  },
  {
    num: "02",
    tabLabel: "Creative Engine",
    title: "Performance-Led Creative Strategy",
    description:
      "Generic ad graphics burn out fast. Our creative studio produces high-converting video hooks, UGC angles, and modular assets built to lower CPA.",
    traditional: "Generic ad creatives",
    adyguru: "Performance-led creative strategy",
    image: "https://www.clicdata.com/wp-content/uploads/2025/05/performance-based-marketing-and-advertising-min.png",
  },
  {
    num: "03",
    tabLabel: "Connected Ecosystem",
    title: "One Connected Growth System",
    description:
      "Instead of managing ads in isolation, we connect Strategy, Meta & Google Ads, Web Experience, and Analytics into a single unified growth engine.",
    traditional: "Disconnected marketing tools",
    adyguru: "Connected marketing ecosystem",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm3HL0LzrvWMf_keL3EsE0CDMfTC6j9dUdJX1MlmbwLg&s=10",
  },
  {
    num: "04",
    tabLabel: "Tracking & AdyOps",
    title: "Smart Tracking and AdyOps CRM",
    description:
      "Connect every customer touchpoint with server-side tracking and AdyOps CRM, providing visibility into leads, campaigns and revenue.",
    traditional: "Manual lead management",
    adyguru: "Structured lead management with AdyOps",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzbXQYbWFYN4kwxydq8Y1eBH-qGJMq7oWvohGAVvKjTg&s=10",
  },
];

function scrollToContact(e: React.MouseEvent<HTMLAnchorElement>) {
  e.preventDefault();
  const el = document.getElementById("contact");
  if (!el) return;

  const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o: object) => void } }).__lenis;
  if (lenis) {
    lenis.scrollTo(el, {
      offset: -85,
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

const WHY_CARDS: WhyCardItem[] = WHY_SLIDES.map((slide) => ({
  num: slide.num,
  tabLabel: slide.tabLabel,
  eyebrow: `${slide.num} / 0${WHY_SLIDES.length} — ${slide.tabLabel}`,
  title: slide.title,
  description: slide.description,
  traditional: slide.traditional,
  adyguru: slide.adyguru,
  image: slide.image,
}));

export default function WhyAdyguru(): React.JSX.Element {
  const closingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !closingRef.current) return;

    const ctx = gsap.context(() => {
      const items = closingRef.current?.querySelectorAll(".why-closing-anim");
      if (!items || items.length === 0) return;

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
            trigger: closingRef.current,
            start: "top 86%",
            once: true,
          },
        }
      );
    }, closingRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      aria-labelledby="why-adyguru-heading"
      className="relative z-30 w-full bg-[#050505] text-white selection:bg-[#D4AF37] selection:text-black"
    >
      <div
        id="why-adyguru"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 h-px w-px"
        style={{ top: "calc(100vh + 85px)" }}
      />

      <ScrollExpand
        useWindowScroll
        startWidth={58}
        startHeight={66}
        startRadius={28}
        endRadius={0}
        mediaZoom={0.9}
        scrollDistance={1.35}
        holdDistance={0}
        startOffset={0.58}
        smoothing={0.08}
        overlayScrim={0}
        className="-mt-[26vh] pointer-events-none bg-transparent"
        frameClassName="bg-transparent"
        rotateCenterSlot={false}
        centerSlot={
          <div className="relative -translate-y-8 sm:-translate-y-10 flex flex-col items-center justify-center text-center px-4">
            <div className="pointer-events-none absolute w-[380px] h-[220px] sm:w-[560px] sm:h-[280px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.14)_0%,transparent_70%)]" />
            <p className="relative text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-extrabold tracking-tight leading-none text-white select-none">
              Why <span className="gold-gradient-text">AdyGuru</span>
            </p>
          </div>
        }
      >
        <div className="max-w-4xl mx-auto px-4 -translate-y-10 sm:-translate-y-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121216] border border-[rgba(212,175,55,0.28)] text-xs uppercase tracking-[0.2em] font-semibold text-[#D4AF37] mb-6">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
            Why Choose AdyGuru
          </div>

          <h2
            id="why-adyguru-heading"
            className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.08] mb-5"
          >
            More Than an Agency.{" "}
            <span className="gold-gradient-text block mt-1">
              A Growth Partner.
            </span>
          </h2>

          <p className="text-sm sm:text-base lg:text-xl text-[#A1A1AA] max-w-2xl mx-auto leading-relaxed">
            Strategy, creativity, technology and performance working together to build a
            connected growth system.
          </p>
        </div>
      </ScrollExpand>

      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 -mt-[34vh] sm:-mt-[32vh] pb-8 sm:pb-12 relative z-10">
        <div className="max-w-6xl mx-auto">
          <WhyCardsDeck items={WHY_CARDS} />

          <div ref={closingRef} className="text-center pt-8 sm:pt-10 mt-4 sm:mt-6">
            <p className="why-closing-anim text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#FAFAFC] leading-tight">
              We Don&apos;t Just Run Ads.
            </p>
            <p className="why-closing-anim text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight gold-gradient-text leading-tight mt-1 mb-8">
              We Build Connected Growth Systems.
            </p>

            <a
              href="#contact"
              onClick={scrollToContact}
              className="why-closing-anim inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider btn-gold shadow-[0_14px_34px_rgba(212,175,55,0.25)] group cursor-pointer"
            >
              <span>Let&apos;s Build Your Growth System</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
