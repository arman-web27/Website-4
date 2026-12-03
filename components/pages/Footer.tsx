"use client";

import React, { useRef, useState } from "react";
import { MapPin, Phone } from "lucide-react";

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

const COMPANY_LINKS: FooterLink[] = [
  { label: "About", href: "#about" },
  { label: "Why AdyGuru", href: "#why-adyguru" },
  { label: "Blog", href: "#blog" },
  { label: "FAQs", href: "#faq" },
];

const SERVICE_LINKS: FooterLink[] = [
  { label: "Meta Ads", href: "#meta-ads" },
  { label: "Google Ads", href: "#google-ads" },
  { label: "Lead Generation", href: "#lead-generation" },
  { label: "Web Design", href: "#web-design" },
];

const SOCIAL_LINKS: FooterLink[] = [
  { label: "LinkedIn", href: "https://in.linkedin.com/company/adyguru", external: true },
  { label: "Instagram", href: "https://instagram.com", external: true },
  { label: "Facebook", href: "https://www.facebook.com/AdyguruIndia", external: true },
  { label: "X", href: "https://www.facebook.com/AdyguruIndia", external: true },
];

export default function Footer() {
  const currentYear = 2026;
  const wordmarkSvgRef = useRef<SVGSVGElement | null>(null);
  const [spotlight, setSpotlight] = useState({ x: 576, y: 121 });
  const [isWordmarkHovered, setIsWordmarkHovered] = useState(false);

  const handleWordmarkMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = wordmarkSvgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = ((e.clientX - rect.left) / rect.width) * 1152;
    const y = ((e.clientY - rect.top) / rect.height) * 242;
    setSpotlight({ x, y });
  };

  const scrollToAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    if (!targetId.startsWith("#")) return;
    e.preventDefault();

    const cleanId = targetId.slice(1);
    const element = document.getElementById(cleanId);
    if (!element) return;

    const lenis = (
      window as unknown as {
        __lenis?: {
          scrollTo: (
            target: HTMLElement,
            opts?: { offset?: number; duration?: number }
          ) => void;
        };
      }
    ).__lenis;

    if (lenis) {
      lenis.scrollTo(element, { offset: -90, duration: 1.2 });
    } else {
      const y = element.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const renderColumn = (title: string, links: FooterLink[]) => (
    <div className="min-w-0">
      <h3 className="mb-3 sm:mb-4 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#E5C77A]">
        {title}
      </h3>
      <ul className="space-y-2 sm:space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              onClick={
                link.external ? undefined : (e) => scrollToAnchor(e, link.href)
              }
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="text-[13px] sm:text-sm font-medium text-[#C8C8D2] transition-colors duration-200 hover:text-[#F3D993]"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="relative z-10 w-full overflow-hidden bg-[#050505] text-white">
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="mx-auto max-w-6xl border-t border-[rgba(229,199,122,0.18)] pt-10 sm:pt-16 pb-0">
          {/* Upper Multi-Column Row */}
          <div className="grid grid-cols-1 gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-8 items-start">
            {/* Left Brand Statement, Location & Legal */}
            <div className="lg:col-span-4 space-y-3 sm:space-y-4">
              <p className="text-xl sm:text-2xl leading-[1.28] tracking-tight font-extrabold text-[#FAFAFC]">
                Scaling <span className="text-[#C8C8D2] font-semibold">the Future of</span>{" "}
                <br className="hidden sm:inline" />
                <span className="gold-gradient-text">Brand Growth</span>
              </p>

              {/* Compact Location & Direct Line */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-[13px] font-medium text-[#C8C8D2]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#E5C77A]" />
                  Jaipur, India
                </span>
                <span className="text-[rgba(229,199,122,0.35)]">•</span>
                <a
                  href="tel:+918003850652"
                  className="inline-flex items-center gap-1.5 font-mono transition-colors duration-200 hover:text-[#F3D993]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E5C77A]" />
                  +91 8003850652
                </a>
              </div>

              {/* Copyright */}
              <div className="pt-1 text-xs font-medium text-[#9494A0]">
                <span>© {currentYear} AdyGuru Private Limited.</span>
              </div>
            </div>

            {/* Center 3 Link Columns */}
            <div className="lg:col-span-5 grid grid-cols-3 gap-3 sm:gap-8">
              {renderColumn("Company", COMPANY_LINKS)}
              {renderColumn("Services", SERVICE_LINKS)}
              {renderColumn("Social", SOCIAL_LINKS)}
            </div>

            {/* Right Direct Email */}
            <div className="lg:col-span-3 lg:text-right">
              <a
                href="mailto:info@adyguru.com"
                className="group inline-block text-lg sm:text-2xl lg:text-[21px] xl:text-[24px] font-bold tracking-tight transition-colors duration-200"
              >
                <span className="text-[#FAFAFC] transition-colors duration-200 group-hover:text-[#F3D993]">
                  info
                </span>
                <span className="text-[#E5C77A] transition-colors duration-200 group-hover:text-[#F3D993]">
                  @adyguru.com
                </span>
              </a>
            </div>
          </div>

          {/* Bottom Giant Wordmark (Edge-to-edge aligned with Navbar max-w-6xl, localized cursor shine) */}
          <div className="mt-8 sm:mt-14 select-none leading-none cursor-default">
            <svg
              ref={wordmarkSvgRef}
              viewBox="0 0 1152 242"
              className="w-full h-auto block"
              preserveAspectRatio="xMidYMax meet"
              aria-hidden="true"
              onMouseEnter={() => setIsWordmarkHovered(true)}
              onMouseLeave={() => setIsWordmarkHovered(false)}
              onMouseMove={handleWordmarkMouseMove}
            >
              <defs>
                <linearGradient
                  id="adyguruFooterWordmark"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="rgba(255, 255, 255, 0.11)" />
                  <stop offset="65%" stopColor="rgba(212, 175, 55, 0.06)" />
                  <stop offset="100%" stopColor="rgba(255, 255, 255, 0.025)" />
                </linearGradient>

                <radialGradient
                  id="adyguruFooterSpotlight"
                  gradientUnits="userSpaceOnUse"
                  cx={spotlight.x}
                  cy={spotlight.y}
                  r="175"
                >
                  <stop offset="0%" stopColor="rgba(245, 225, 164, 0.55)" />
                  <stop offset="45%" stopColor="rgba(212, 175, 55, 0.22)" />
                  <stop offset="100%" stopColor="rgba(212, 175, 55, 0)" />
                </radialGradient>
              </defs>

              {/* Base subtle silhouette */}
              <text
                x="-6"
                y="230"
                textAnchor="start"
                textLength="1162"
                lengthAdjust="spacingAndGlyphs"
                fill="url(#adyguruFooterWordmark)"
                style={{
                  fontFamily:
                    "var(--font-inter), Inter, system-ui, -apple-system, sans-serif",
                  fontSize: "294px",
                  fontWeight: 600,
                  letterSpacing: "-0.045em",
                }}
              >
                AdyGuru
              </text>

              {/* Cursor-localized inside-text champagne-gold shine */}
              <text
                x="-6"
                y="230"
                textAnchor="start"
                textLength="1162"
                lengthAdjust="spacingAndGlyphs"
                fill="url(#adyguruFooterSpotlight)"
                className="pointer-events-none transition-opacity duration-300 ease-out"
                style={{
                  opacity: isWordmarkHovered ? 1 : 0,
                  fontFamily:
                    "var(--font-inter), Inter, system-ui, -apple-system, sans-serif",
                  fontSize: "294px",
                  fontWeight: 600,
                  letterSpacing: "-0.045em",
                }}
              >
                AdyGuru
              </text>
            </svg>
          </div>
        </div>
      </div>
    </footer>
  );
}
