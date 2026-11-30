"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Clock, 
  Mail, 
  Phone, 
  X, 
  Menu, 
  ArrowUpRight
} from "lucide-react";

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
  hoverClass = "text-[#F3D993]" 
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

    const navbarHeight = 85;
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
      { id: "faq", navId: "faq" }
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

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header id="main-navbar-header" className="fixed top-0 left-0 right-0 z-50 w-full">
        {/* =================================================================
            1. TOP BAR (Utility & Contact Strip - Smooth AnimatePresence)
            ================================================================= */}
        <AnimatePresence initial={false}>
          {!isScrolled && (
            <motion.div
              key="utility-top-bar"
              initial={{ height: 0, opacity: 0, y: -8 }}
              animate={{ height: "auto", opacity: 1, y: 0 }}
              exit={{ height: 0, opacity: 0, y: -8 }}
              transition={{
                height: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                opacity: { duration: 0.5, ease: "easeInOut" },
                y: { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
              }}
              className="w-full bg-gradient-to-r from-[#07070A] via-[#101016] to-[#07070A] border-b border-[rgba(229,199,122,0.22)] shadow-[inset_0_-1px_0_rgba(212,175,55,0.08)] overflow-hidden"
            >
              <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 py-2 sm:py-2.5">
                <div className="max-w-6xl mx-auto px-1 sm:px-2">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] sm:text-xs text-[#E4E4EC]">
                    {/* Left Info: Opening Hours & Email */}
                    <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center sm:justify-start">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#E5C77A] shrink-0" />
                        <span className="font-medium tracking-wide">
                          <span className="text-[#B8B8C4]">Opening Hour:</span>{" "}
                          <span className="text-[#F5F5F7]">Mon - Sat 9:00am &ndash; 6:00pm EST</span>
                        </span>
                      </div>
                      <div className="hidden md:flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-[#E5C77A] shrink-0" />
                        <a href="mailto:info@adyguru.com" className="font-medium text-[#F5F5F7] hover:text-[#F3D993] transition-colors">
                          info@adyguru.com
                        </a>
                      </div>
                    </div>

                    {/* Right Info: Hot Line & Social Links */}
                    <div className="flex items-center gap-4 sm:gap-6">
                      <div className="flex items-center gap-1.5 font-medium">
                        <Phone className="w-3.5 h-3.5 text-[#E5C77A] shrink-0" />
                        <span className="text-[#B8B8C4]">Hot Line:</span>
                        <a href="tel:+918003850652" className="text-[#F5F5F7] hover:text-[#F3D993] font-semibold transition-colors font-mono tracking-tight">
                          +91 8003850652
                        </a>
                      </div>

                      <div className="hidden lg:flex items-center gap-2.5 pl-3 border-l border-[rgba(229,199,122,0.28)]">
                        <span className="text-[10px] uppercase font-bold tracking-[0.15em] text-[#F5F5F7]">Follow Us On:</span>
                        <div className="flex items-center gap-2.5 text-[#E4E4EC]">
                          <a href="https://in.linkedin.com/company/adyguru" target="_blank" rel="noreferrer" className="hover:text-[#F3D993] hover:scale-110 transition-all" aria-label="LinkedIn">
                            <LinkedInIcon />
                          </a>
                          <a href="https://www.facebook.com/AdyguruIndia" target="_blank" rel="noreferrer" className="hover:text-[#F3D993] hover:scale-110 transition-all" aria-label="X (Twitter)">
                            <TwitterXIcon />
                          </a>
                          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#F3D993] hover:scale-110 transition-all" aria-label="Instagram">
                            <InstagramIcon />
                          </a>
                          <a href="https://www.facebook.com/AdyguruIndia" target="_blank" rel="noreferrer" className="hover:text-[#F3D993] hover:scale-110 transition-all" aria-label="Facebook">
                            <FacebookIcon />
                          </a>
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
            2. MAIN NAVIGATION BAR (Premium Card/Island Architecture)
            ================================================================= */}
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 pt-2 pb-2">
          <div className="max-w-6xl mx-auto">
            <div
              className={`rounded-2xl transition-all duration-300 flex items-center justify-between relative overflow-hidden ${
                isScrolled
                  ? "bg-[linear-gradient(135deg,rgba(14,13,11,0.97)_0%,rgba(7,7,10,0.98)_50%,rgba(14,12,10,0.97)_100%)] backdrop-blur-2xl border border-[rgba(229,199,122,0.45)] shadow-[0_22px_55px_rgba(0,0,0,0.92),0_0_38px_rgba(212,175,55,0.18),inset_0_1px_0_rgba(255,243,210,0.18)]"
                  : "bg-[linear-gradient(135deg,rgba(22,20,16,0.92)_0%,rgba(10,10,14,0.95)_45%,rgba(18,16,13,0.94)_100%)] backdrop-blur-2xl border border-[rgba(229,199,122,0.34)] shadow-[0_18px_45px_rgba(0,0,0,0.85),0_0_32px_rgba(212,175,55,0.12),inset_0_1px_0_rgba(255,243,210,0.16)]"
              }`}
            >
              {/* Subtle brushed-gold top hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-8 right-44 h-[1px] bg-gradient-to-r from-transparent via-[#F3D993]/55 to-transparent"
              />

              {/* Left: Brand Logo */}
              <div className="pl-4 sm:pl-6 py-[9px] sm:py-[11px] flex items-center relative z-10">
                <a
                  href="#home"
                  onClick={(e) => scrollToSection(e, "home")}
                  className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none cursor-pointer"
                  aria-label="AdyGuru Home"
                >
                  <Image
                    src="/Ady.png"
                    alt="AdyGuru"
                    width={56}
                    height={56}
                    priority
                    className="h-9 sm:h-11 w-auto object-contain transition-all duration-300 group-hover:scale-105 group-hover:brightness-110 drop-shadow-[0_2px_12px_rgba(229,199,122,0.35)]"
                  />
                  <span className="text-xl sm:text-2xl font-extrabold tracking-tight gold-gradient-text transition-all duration-300 group-hover:brightness-110">
                    AdyGuru
                  </span>
                </a>
              </div>

              {/* Center / Right Links: Single Component In-Page Smooth Navigation */}
              <nav className="hidden lg:flex items-center gap-6 xl:gap-8 pr-4 relative z-10">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={(e) => scrollToSection(e, link.id)}
                      className={`text-[15px] font-bold tracking-wide flex items-center transition-all duration-200 group cursor-pointer ${
                        isActive
                          ? "text-[#F3D993] drop-shadow-[0_0_10px_rgba(229,199,122,0.4)]"
                          : "text-[#F8F8FA] hover:text-[#F3D993]"
                      }`}
                    >
                      <RollingLabel label={link.name} isActive={isActive} />
                    </a>
                  );
                })}
              </nav>

              {/* Far Right: Full-Height Integrated CTA Block */}
              <div className="flex items-center self-stretch relative z-10">
                {/* Mobile Hamburger Button */}
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="lg:hidden relative w-10 h-10 rounded-xl bg-[#161512] border border-[rgba(229,199,122,0.35)] flex items-center justify-center text-[#F3D993] hover:text-white mr-3 transition-colors"
                  aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>

                {/* Integrated Solid CTA Block */}
                <a
                  href="#contact"
                  onClick={(e) => scrollToSection(e, "contact")}
                  className="hidden sm:flex items-center justify-center gap-2 px-7 md:px-9 h-full rounded-r-2xl bg-[linear-gradient(135deg,#FFF0CA_0%,#E5C77A_35%,#D4AF37_70%,#B38626_100%)] border-l border-[#FFF5D6]/40 text-[#070709] font-extrabold text-sm uppercase tracking-wider shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_0_26px_rgba(212,175,55,0.28)] hover:brightness-105 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_0_36px_rgba(229,199,122,0.55)] transition-all duration-300 group shrink-0 cursor-pointer"
                >
                  <span className="relative z-10 font-extrabold">
                    <RollingLabel label="Get Started" baseClass="text-[#070709]" hoverClass="text-[#050505]" />
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#070709] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* =================================================================
          4. MOBILE DRAWER NAVIGATION (In-Page Single Component)
          ================================================================= */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-40 bg-[#050507]/98 backdrop-blur-2xl flex flex-col pt-28 pb-8 px-6 sm:px-8 lg:hidden overflow-y-auto"
          >
            {/* Top decorative glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-[radial-gradient(circle,_rgba(212,175,55,0.18),_transparent_70%)] pointer-events-none" />

            <div className="flex flex-col gap-2.5 my-auto">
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
                      className={`flex items-center justify-between px-4 py-3.5 rounded-xl border text-base font-bold transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#14141C] border-[#E5C77A] text-[#F3D993] shadow-[0_0_20px_rgba(212,175,55,0.15)]"
                          : "bg-[#0E0E14]/80 border-[rgba(229,199,122,0.16)] text-[#F8F8FA] hover:text-[#F3D993] hover:border-[rgba(229,199,122,0.38)]"
                      }`}
                    >
                      <span>{link.name}</span>
                    </a>
                  </motion.div>
                );
              })}

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="pt-6"
              >
                <a
                  href="#contact"
                  onClick={(e) => scrollToSection(e, "contact")}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-center font-bold text-sm uppercase tracking-wider btn-gold shadow-lg cursor-pointer"
                >
                  <span>Get Started</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
