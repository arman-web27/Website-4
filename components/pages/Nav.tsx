"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import {
  Clock,
  Mail,
  Phone,
  X,
  Menu,
  ArrowUpRight,
} from "lucide-react";

function cn(...inputs: Array<string | undefined | null | false>): string {
  return inputs.filter(Boolean).join(" ");
}

function GradientLayer({
  springX,
  springY,
  gradientColor,
  opacity,
  multiplier,
}: {
  springX: ReturnType<typeof useSpring>;
  springY: ReturnType<typeof useSpring>;
  gradientColor: string;
  opacity: number;
  multiplier: number;
}) {
  const x = useTransform(springX, (val) => val * multiplier);
  const y = useTransform(springY, (val) => val * multiplier);
  const background = useMotionTemplate`radial-gradient(circle at ${x}px ${y}px, ${gradientColor} 0%, transparent 65%)`;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        opacity,
        background,
      }}
    />
  );
}

function NoiseBackground({
  children,
  className,
  containerClassName,
  gradientColors = [
    "rgb(255, 100, 150)",
    "rgb(100, 150, 255)",
    "rgb(255, 200, 100)",
  ],
  noiseIntensity = 0.2,
  speed = 0.1,
  backdropBlur = false,
  animating = true,
}: {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
  gradientColors?: string[];
  noiseIntensity?: number;
  speed?: number;
  backdropBlur?: boolean;
  animating?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 100, damping: 30 });
  const springY = useSpring(y, { stiffness: 100, damping: 30 });

  const topGradientX = useTransform(springX, (val) => val * 0.1 - 50);

  const velocityRef = useRef({ x: 0, y: 0 });
  const lastDirectionChangeRef = useRef(0);

  useEffect(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    x.set(rect.width / 2);
    y.set(rect.height / 2);
  }, [x, y]);

  useAnimationFrame((time) => {
    if (!animating || prefersReduced || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const maxX = rect.width;
    const maxY = rect.height;

    if (time - lastDirectionChangeRef.current > 2000) {
      lastDirectionChangeRef.current = time;
      const angle = Math.random() * Math.PI * 2;
      velocityRef.current = {
        x: Math.cos(angle) * speed * 16,
        y: Math.sin(angle) * speed * 16,
      };
    }

    const currentX = x.get();
    const currentY = y.get();

    let nextX = currentX + velocityRef.current.x;
    let nextY = currentY + velocityRef.current.y;

    if (nextX <= 0 || nextX >= maxX) {
      velocityRef.current.x *= -1;
      nextX = Math.max(0, Math.min(maxX, nextX));
    }
    if (nextY <= 0 || nextY >= maxY) {
      velocityRef.current.y *= -1;
      nextY = Math.max(0, Math.min(maxY, nextY));
    }

    x.set(nextX);
    y.set(nextY);
  });

  const colors =
    gradientColors.length >= 3
      ? gradientColors
      : [
          gradientColors[0] ?? "rgb(255, 100, 150)",
          gradientColors[1] ?? "rgb(100, 150, 255)",
          gradientColors[2] ?? "rgb(255, 200, 100)",
        ];

  return (
    <div
      ref={containerRef}
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-[#14120D] border border-[rgba(229,199,122,0.32)] p-1.5 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.8),0_0_18px_rgba(212,175,55,0.14)]",
        backdropBlur &&
          "after:absolute after:inset-0 after:h-full after:w-full after:backdrop-blur-lg after:content-['']",
        containerClassName
      )}
    >
      {/* Moving radial gradient blobs */}
      <GradientLayer
        springX={springX}
        springY={springY}
        gradientColor={colors[0]}
        opacity={0.65}
        multiplier={1}
      />
      <GradientLayer
        springX={springX}
        springY={springY}
        gradientColor={colors[1]}
        opacity={0.55}
        multiplier={0.7}
      />
      <GradientLayer
        springX={springX}
        springY={springY}
        gradientColor={colors[2]}
        opacity={0.5}
        multiplier={1.2}
      />

      {/* Top Accent Gradient */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 rounded-t-2xl opacity-60 blur-sm"
        style={{
          background: `linear-gradient(to right, ${colors[0]}, ${colors[1]}, ${colors[2]})`,
          x: prefersReduced ? 0 : topGradientX,
        }}
      />

      {/* Subtle SVG Noise Pattern Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ opacity: noiseIntensity }}
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <filter id="ady-noise-bg-filter">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#ady-noise-bg-filter)" />
        </svg>
      </div>

      {/* Inner Content */}
      <div className={cn("relative z-10", className)}>{children}</div>
    </div>
  );
}

interface SocialIconProps {
  className?: string;
}

// Social SVG Icons
function FacebookIcon({ className = "w-3.5 h-3.5" }: SocialIconProps): React.JSX.Element {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
    </svg>
  );
}

function TwitterXIcon({ className = "w-3.5 h-3.5" }: SocialIconProps): React.JSX.Element {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon({ className = "w-3.5 h-3.5" }: SocialIconProps): React.JSX.Element {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
    </svg>
  );
}

function LinkedInIcon({ className = "w-3.5 h-3.5" }: SocialIconProps): React.JSX.Element {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

// Rolling label — current label masks upward, a duplicate rolls in on hover
export function RollingLabel({
  label,
  isActive = false,
  baseClass = "text-[#F8F8FA] group-hover:text-[#F3D993]",
  hoverClass = "text-[#F3D993]",
}: {
  label: string;
  isActive?: boolean;
  baseClass?: string;
  hoverClass?: string;
}): React.JSX.Element {
  return (
    <span className="relative inline-block h-[1.3em] overflow-hidden leading-[1.3em] align-middle">
      <span className={`block will-change-transform transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full ${isActive ? "text-[#F3D993] font-extrabold" : baseClass}`}>
        {label}
      </span>
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-full block will-change-transform transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full ${hoverClass}`}
      >
        {label}
      </span>
    </span>
  );
}

const NAV_LINKS = [
  { name: "Home", id: "home" },
  { name: "Services", id: "services" },
  { name: "About", id: "about" },
  { name: "Why AdyGuru", id: "why-adyguru" },
  { name: "Contact Us", id: "contact" },
  { name: "Faq", id: "faq" },
] as const;

const SOCIAL_LINKS = [
  { href: "https://in.linkedin.com/company/adyguru", label: "LinkedIn", Icon: LinkedInIcon },
  { href: "https://www.facebook.com/AdyguruIndia", label: "X (Twitter)", Icon: TwitterXIcon },
  { href: "https://instagram.com", label: "Instagram", Icon: InstagramIcon },
  { href: "https://www.facebook.com/AdyguruIndia", label: "Facebook", Icon: FacebookIcon },
] as const;

export default function Navbar(): React.JSX.Element {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const isClickScrollingRef = useRef<boolean>(false);
  const clickTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Smooth scroll helper within the single component (prioritizes Lenis)
  const scrollToSection = (e: React.MouseEvent<HTMLElement> | null, targetId: string) => {
    if (e && e.preventDefault) e.preventDefault();

    // Unlock body scroll immediately if mobile menu was open so scroll isn't blocked
    if (mobileMenuOpen) {
      document.body.style.overflow = "unset";
      setMobileMenuOpen(false);
    }

    // 1. Instantly activate the clicked link color
    setActiveSection(targetId);

    const element = document.getElementById(targetId);
    if (!element) return;

    const navbarHeight =
      typeof window !== "undefined" && window.innerWidth < 640 ? 74 : 85;
    const targetY =
      targetId === "home"
        ? 0
        : Math.max(0, element.getBoundingClientRect().top + window.scrollY - navbarHeight);
    const distance = Math.abs(targetY - window.scrollY);
    const scrollDuration = Math.min(3.6, Math.max(1.6, distance / 2400));
    const easeInOutQuart = (t: number) =>
      t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;

    // 2. Temporarily pause scroll spy so passing sections don't steal the active color
    isClickScrollingRef.current = true;
    if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    clickTimeoutRef.current = setTimeout(() => {
      isClickScrollingRef.current = false;
    }, Math.round(scrollDuration * 1000) + 350);

    const updateUrlHash = () => {
      if (typeof window === "undefined") return;
      const nextUrl = targetId === "home" ? window.location.pathname : `#${targetId}`;
      window.history.replaceState(null, "", nextUrl);
    };

    const lenis = typeof window !== "undefined" ? (window as any).__lenis : null;
    if (lenis) {
      lenis.start?.();
      const target = targetId === "home" ? 0 : element;
      lenis.scrollTo(target, {
        offset: targetId === "home" ? 0 : -navbarHeight,
        duration: scrollDuration,
        easing: easeInOutQuart,
        onComplete: () => {
          isClickScrollingRef.current = false;
          if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
          updateUrlHash();
        },
      });
    } else {
      const startY = window.scrollY;
      const delta = targetY - startY;
      const durationMs = scrollDuration * 1000;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        window.scrollTo(0, startY + delta * easeInOutQuart(progress));
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          isClickScrollingRef.current = false;
          updateUrlHash();
        }
      };
      requestAnimationFrame(step);
    }
  };

  // Scroll listener: handle top bar compression with hysteresis & precise viewport-based active section detection
  useEffect(() => {
    const sectionTargets: { id: string; navId: string }[] = [
      { id: "home", navId: "home" },
      { id: "services", navId: "services" },
      { id: "about", navId: "about" },
      { id: "why-adyguru", navId: "why-adyguru" },
      { id: "blog", navId: "why-adyguru" },
      { id: "contact", navId: "contact" },
      { id: "faq", navId: "faq" },
    ];

    const handleScroll = () => {
      const scrollY = window.scrollY;

      // Hysteresis threshold to prevent jitter when scrolling near the top
      if (scrollY > 75) {
        setIsScrolled(true);
      } else if (scrollY < 25) {
        setIsScrolled(false);
      }

      // If user recently clicked a nav link, wait for smooth scroll to finish
      if (isClickScrollingRef.current) return;

      // 1. Top of page is always home
      if (scrollY < 120) {
        setActiveSection("home");
        return;
      }

      // 2. Bottom of page activates the lowest section (faq)
      const docHeight = document.documentElement.scrollHeight;
      const windowHeight = window.innerHeight;
      if (scrollY + windowHeight >= docHeight - 80) {
        setActiveSection("faq");
        return;
      }

      // 3. Viewport-based detection: trigger line is 180px below viewport top (under the navbar)
      const triggerY = 180;
      let currentActive = "home";
      let closestTop = -Infinity;

      for (const sec of sectionTargets) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // The section top has reached or passed the trigger line
          if (rect.top <= triggerY && rect.top > closestTop) {
            closestTop = rect.top;
            currentActive = sec.navId;
          }
        }
      }

      setActiveSection(currentActive);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Also bind to Lenis scroll event if available
    const lenisInstance = (window as any).__lenis;
    if (lenisInstance) {
      lenisInstance.on("scroll", handleScroll);
    }

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (lenisInstance) {
        lenisInstance.off("scroll", handleScroll);
      }
      if (clickTimeoutRef.current) {
        clearTimeout(clickTimeoutRef.current);
      }
    };
  }, []);

  // Lock body & Lenis scroll when mobile menu is open, close on Escape or desktop resize
  useEffect(() => {
    const lenis = typeof window !== "undefined" ? (window as any).__lenis : null;

    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      lenis?.stop?.();
    } else {
      document.body.style.overflow = "unset";
      lenis?.start?.();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = "unset";
      lenis?.start?.();
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header id="main-navbar-header" className="fixed top-0 left-0 right-0 z-50 w-full">
        {/* =================================================================
            1. TOP BAR (Executive Utility & Contact Strip)
            ================================================================= */}
        <AnimatePresence initial={false}>
          {!isScrolled && (
            <motion.div
              key="utility-top-bar"
              initial={{ height: 0, opacity: 0, y: -8 }}
              animate={{ height: "auto", opacity: 1, y: 0 }}
              exit={{ height: 0, opacity: 0, y: -8 }}
              transition={{
                height: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                opacity: { duration: 0.45, ease: "easeInOut" },
                y: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
              }}
              className="w-full bg-[#050507]/95 backdrop-blur-xl border-b border-[#E5C77A]/15 relative overflow-hidden"
            >
              {/* Subtle ambient gold center glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#E5C77A]/40 to-transparent"
              />

              <div className="w-full px-3 sm:px-8 lg:px-12 xl:px-16 py-1.5 sm:py-2">
                <div className="max-w-6xl mx-auto px-0.5 sm:px-1">
                  <div className="flex items-center justify-center sm:justify-between gap-2 text-[11px] sm:text-xs text-[#E4E4EC]">
                    {/* Left Info: Opening Hours & Email (Mobile shows only time) */}
                    <div className="flex items-center gap-3 sm:gap-5 justify-center sm:justify-start min-w-0">
                      <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                        <span className="relative flex h-2 w-2 shrink-0">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E5C77A] opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E5C77A]" />
                        </span>
                        <Clock className="w-3.5 h-3.5 text-[#E5C77A] shrink-0" />
                        <span className="font-medium tracking-wide truncate">
                          <span className="text-[#9E9EAE]">Opening Hour:</span>{" "}
                          <span className="text-[#F5F5F7]">Mon - Sat 9:00am &ndash; 6:00pm EST</span>
                        </span>
                      </div>

                      <span className="hidden md:inline-block h-3 w-[1px] bg-[#E5C77A]/20" />

                      <div className="hidden md:flex items-center gap-1.5 group">
                        <Mail className="w-3.5 h-3.5 text-[#E5C77A] shrink-0 transition-transform duration-300 group-hover:scale-110" />
                        <a
                          href="mailto:info@adyguru.com"
                          className="font-medium text-[#F5F5F7] hover:text-[#F3D993] transition-colors"
                        >
                          info@adyguru.com
                        </a>
                      </div>
                    </div>

                    {/* Right Info: Hot Line & Social Links (Desktop/Tablet only) */}
                    <div className="hidden sm:flex items-center gap-4 sm:gap-5 shrink-0">
                      <div className="flex items-center gap-1.5 font-medium">
                        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#E5C77A]/10 border border-[#E5C77A]/30">
                          <Phone className="w-2.5 h-2.5 text-[#E5C77A] shrink-0" />
                        </span>
                        <span className="text-[#9E9EAE]">Hot Line:</span>
                        <a
                          href="tel:+918003850652"
                          className="text-[#F5F5F7] hover:text-[#F3D993] font-semibold transition-colors font-mono tracking-tight"
                        >
                          +91 8003850652
                        </a>
                      </div>

                      <div className="hidden lg:flex items-center gap-2.5 pl-4 border-l border-[#E5C77A]/20">
                        <span className="text-[10px] uppercase font-bold tracking-[0.18em] text-[#B8B8C4]">
                          Follow Us On:
                        </span>
                        <div className="flex items-center gap-1.5 text-[#E4E4EC]">
                          {SOCIAL_LINKS.map(({ href, label, Icon }) => (
                            <a
                              key={label}
                              href={href}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={label}
                              className="w-6 h-6 rounded-full bg-[#121218] border border-[#E5C77A]/20 flex items-center justify-center text-[#E4E4EC] hover:text-[#070709] hover:bg-[#E5C77A] hover:border-[#FFF2C8] hover:scale-110 transition-all duration-200"
                            >
                              <Icon className="w-3 h-3" />
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* =================================================================
            2. MAIN NAVIGATION BAR (Floating Luxury Obsidian & Gold Capsule)
            ================================================================= */}
        <div className="w-full px-3 sm:px-8 lg:px-12 xl:px-16 pt-2 sm:pt-2.5 pb-1.5 sm:pb-2">
          <div className="max-w-6xl mx-auto">
            <div
              className={`relative rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-500 flex items-center justify-between ${
                isScrolled
                  ? "bg-[#08080C]/90 backdrop-blur-2xl border border-[#E5C77A]/40 shadow-[0_24px_60px_rgba(0,0,0,0.92),0_0_35px_rgba(212,175,55,0.16),inset_0_1px_0_rgba(255,244,214,0.22)]"
                  : "bg-[#0C0C12]/85 backdrop-blur-2xl border border-[#E5C77A]/25 shadow-[0_18px_45px_rgba(0,0,0,0.8),0_0_28px_rgba(212,175,55,0.1),inset_0_1px_0_rgba(255,244,214,0.15)]"
              }`}
            >
              {/* Top specular gold reflection line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-8 sm:left-12 right-8 sm:right-12 h-[1px] bg-gradient-to-r from-transparent via-[#FFF0C2]/60 to-transparent"
              />
              {/* Bottom ambient gold rim light */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-14 sm:left-24 right-14 sm:right-24 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/35 to-transparent"
              />

              {/* LEFT: Brand Logo */}
              <div className="pl-1 sm:pl-2 flex items-center relative z-10">
                <a
                  href="#home"
                  onClick={(e) => scrollToSection(e, "home")}
                  className="flex items-center gap-2 sm:gap-3 group focus:outline-none cursor-pointer"
                  aria-label="AdyGuru Home"
                >
                  <div className="relative flex items-center justify-center">
                    <span className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[#D4AF37]/25 to-transparent blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <Image
                      src="/Ady.png"
                      alt="AdyGuru"
                      width={56}
                      height={56}
                      priority
                      className="relative h-8 sm:h-11 w-auto object-contain transition-all duration-300 group-hover:scale-105 group-hover:brightness-110 drop-shadow-[0_2px_12px_rgba(229,199,122,0.35)]"
                    />
                  </div>
                  <span className="text-lg sm:text-2xl font-extrabold tracking-tight gold-gradient-text transition-all duration-300 group-hover:brightness-110">
                    AdyGuru
                  </span>
                </a>
              </div>

              {/* CENTER: Recessed Obsidian Pill Navigation Track */}
              <nav
                aria-label="Primary Navigation"
                className="hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-[#050508]/90 border border-[#E5C77A]/20 shadow-[inset_0_2px_8px_rgba(0,0,0,0.85)] relative z-10"
              >
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={(e) => scrollToSection(e, link.id)}
                      className={`relative px-4 xl:px-5 py-2 rounded-full text-[13.5px] font-bold tracking-wide flex items-center justify-center transition-colors duration-300 group cursor-pointer ${
                        isActive
                          ? "text-[#F3D993]"
                          : "text-[#E4E4EC] hover:text-[#F3D993]"
                      }`}
                    >
                      {/* Animated Sliding Gold-Trimmed Active Pill */}
                      {isActive && (
                        <motion.span
                          layoutId="navbar-active-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-gradient-to-b from-[#231F16] via-[#15130E] to-[#0D0C09] border border-[#E5C77A]/45 shadow-[0_2px_15px_rgba(212,175,55,0.22),inset_0_1px_0_rgba(255,244,214,0.25)]"
                        >
                          {/* Glowing laser dot bar at bottom of active pill */}
                          <span className="absolute -bottom-[1px] left-1/2 -translate-x-1/2 w-6 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#FFF0C2] to-transparent shadow-[0_0_8px_#F3D993]" />
                        </motion.span>
                      )}

                      <span className="relative z-10">
                        <RollingLabel label={link.name} isActive={isActive} />
                      </span>
                    </a>
                  );
                })}
              </nav>

              {/* RIGHT: Aceternity NoiseBackground "Get Started" Button & Mobile Toggle */}
              <div className="flex items-center gap-2 sm:gap-2.5 relative z-10">
                <NoiseBackground
                  containerClassName="hidden sm:block w-fit p-[3px] rounded-full"
                  gradientColors={[
                    "rgb(243, 217, 147)",
                    "rgb(212, 175, 55)",
                    "rgb(255, 246, 214)",
                  ]}
                >
                  <a
                    href="#contact"
                    onClick={(e) => scrollToSection(e, "contact")}
                    className="inline-flex h-full w-full items-center justify-center cursor-pointer rounded-full bg-gradient-to-r from-[#0A0A0D] via-[#100F0C] to-[#17140D] px-6 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#FAFAFC] shadow-[0px_1px_0px_0px_rgba(255,243,210,0.22)_inset,0px_2px_6px_0px_rgba(0,0,0,0.85)] transition-all duration-150 active:scale-[0.98] group select-none"
                  >
                    <RollingLabel
                      label="Get Started"
                      baseClass="text-[#FAFAFC]"
                      hoverClass="text-[#F3D993]"
                    />
                  </a>
                </NoiseBackground>

                {/* Mobile Hamburger Button */}
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mobile-nav-drawer"
                  className="lg:hidden relative w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#121110] border border-[#E5C77A]/40 flex items-center justify-center text-[#F3D993] hover:text-white hover:border-[#F3D993] active:scale-95 shadow-[0_0_15px_rgba(212,175,55,0.18)] transition-all touch-manipulation"
                  aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* =================================================================
          3. MOBILE DRAWER NAVIGATION (In-Page Single Component)
          ================================================================= */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#050507]/98 backdrop-blur-2xl flex flex-col pt-28 sm:pt-32 pb-8 px-4 sm:px-8 lg:hidden overflow-y-auto overscroll-contain"
          >
            {/* Ambient Gold Spotlight */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-[radial-gradient(circle,_rgba(212,175,55,0.22),_transparent_70%)] pointer-events-none" />

            <div className="flex flex-col gap-2 sm:gap-2.5 my-auto max-w-md w-full mx-auto py-2">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => scrollToSection(e, link.id)}
                      className={`flex items-center justify-between px-4 sm:px-5 py-3 sm:py-3.5 rounded-2xl border text-[15px] sm:text-base font-bold transition-all active:scale-[0.99] cursor-pointer group ${
                        isActive
                          ? "bg-gradient-to-r from-[#1D1911] to-[#121117] border-[#E5C77A] text-[#F3D993] shadow-[0_0_24px_rgba(212,175,55,0.2)]"
                          : "bg-[#0C0C12]/90 border-[#E5C77A]/15 text-[#F8F8FA] hover:text-[#F3D993] hover:border-[#E5C77A]/40"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`text-xs font-mono tracking-widest ${
                            isActive ? "text-[#E5C77A]" : "text-[#7A7A8C]"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span>{link.name}</span>
                      </div>
                      <ArrowUpRight
                        className={`w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isActive ? "text-[#F3D993]" : "text-[#7A7A8C]"
                        }`}
                      />
                    </a>
                  </motion.div>
                );
              })}

              {/* Mobile Premium "Get Started" CTA */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="pt-3 sm:pt-5"
              >
                <NoiseBackground
                  containerClassName="w-full p-[3px] rounded-full"
                  gradientColors={[
                    "rgb(243, 217, 147)",
                    "rgb(212, 175, 55)",
                    "rgb(255, 246, 214)",
                  ]}
                >
                  <a
                    href="#contact"
                    onClick={(e) => scrollToSection(e, "contact")}
                    className="w-full flex items-center justify-center px-6 py-3 rounded-full cursor-pointer bg-gradient-to-r from-[#0A0A0D] via-[#100F0C] to-[#17140D] text-[#FAFAFC] shadow-[0px_1px_0px_0px_rgba(255,243,210,0.22)_inset,0px_2px_6px_0px_rgba(0,0,0,0.85)] transition-all duration-150 active:scale-[0.98]"
                  >
                    <span className="text-sm font-bold uppercase tracking-[0.14em] text-[#FAFAFC]">
                      Get Started
                    </span>
                  </a>
                </NoiseBackground>
              </motion.div>

              {/* Mobile Contact & Social Info Strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.38 }}
                className="mt-4 sm:mt-6 pt-4 sm:pt-5 border-t border-[#E5C77A]/15 flex flex-col gap-3 text-xs text-[#B8B8C4]"
              >
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                  <span className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#E5C77A] shrink-0" />
                    <a href="tel:+918003850652" className="text-[#F5F5F7] font-mono">
                      +91 8003850652
                    </a>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#E5C77A] shrink-0" />
                    <a href="mailto:info@adyguru.com" className="text-[#F5F5F7]">
                      info@adyguru.com
                    </a>
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="text-[11px] uppercase tracking-[0.15em] text-[#8E8E9E] font-semibold">
                    Follow Us
                  </span>
                  <div className="flex items-center gap-2">
                    {SOCIAL_LINKS.map(({ href, label, Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={label}
                        className="w-8 h-8 rounded-full bg-[#121218] border border-[#E5C77A]/25 flex items-center justify-center text-[#E4E4EC] hover:text-[#070709] hover:bg-[#E5C77A] hover:border-[#FFF2C8] active:scale-95 transition-all duration-200"
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}