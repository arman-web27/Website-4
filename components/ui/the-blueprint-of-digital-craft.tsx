"use client";

import React from "react";
import NextLink from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function BlueprintBadge({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative inline-flex items-center gap-2 px-4 py-1.5 rounded-md bg-gradient-to-r from-[#E5C77A] via-[#D4AF37] to-[#B89028] text-[#050505] font-extrabold text-xs sm:text-sm uppercase tracking-[0.14em] shadow-[0_10px_30px_-8px_rgba(212,175,55,0.45)] select-none",
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#050505]" />
      <span>{text}</span>
    </span>
  );
}

export function LayeredDifferentiatorCard({
  index,
  title,
  desc,
  tag,
  icon,
  className,
}: {
  index: string;
  title: string;
  desc: string;
  tag: string;
  icon: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group cursor-pointer rounded-2xl border border-[rgba(212,175,55,0.28)] bg-gradient-to-br from-[#13120D] via-[#0C0C10] to-[#070709] p-5 sm:p-6 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.95)] transition-all duration-300 ease-out hover:rotate-0 hover:-translate-y-2 hover:scale-[1.03] hover:z-50 hover:border-[#D4AF37] hover:shadow-[0_24px_60px_-15px_rgba(212,175,55,0.22)]",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3 mb-3">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#D4AF37]">
          <span>{index}</span>
          <span className="w-3 h-px bg-[#D4AF37]/50" />
          <span>{tag}</span>
        </span>
        <span className="inline-grid place-items-center w-8 h-8 rounded-lg bg-[rgba(212,175,55,0.12)] border border-[rgba(212,175,55,0.28)] text-[#D4AF37] group-hover:scale-110 transition-transform">
          {icon}
        </span>
      </div>

      <h3 className="text-base sm:text-lg font-extrabold text-white tracking-tight mb-1.5 group-hover:text-[#E5C77A] transition-colors">
        {title}
      </h3>
      <p className="text-xs sm:text-[13px] text-[#A1A1AA] leading-relaxed">{desc}</p>
    </div>
  );
}

export function BlueprintPillButton({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-block p-1.5 rounded-full border border-dashed border-[rgba(212,175,55,0.45)]",
        className
      )}
    >
      <NextLink
        href={href}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider btn-gold shadow-xl -rotate-1 hover:rotate-0 transition-all duration-300 group"
      >
        <span>{label}</span>
        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </NextLink>
    </div>
  );
}
