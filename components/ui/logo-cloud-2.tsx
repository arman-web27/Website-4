"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

export type LogoItem = {
  name: string;
  logoUrl?: string;
  logoOnly?: boolean;
  alt?: string;
  mark?: React.ReactNode;
};

type LogoCloudProps = React.ComponentProps<"div"> & {
  logos: LogoItem[];
};

export function LogoCloud({ logos, className, ...props }: LogoCloudProps) {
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

type LogoCardProps = React.ComponentProps<"div"> & {
  logo: LogoItem;
};

function LogoCard({ logo, className, children, ...props }: LogoCardProps) {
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
