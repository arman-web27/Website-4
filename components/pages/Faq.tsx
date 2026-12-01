"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, MessageSquareText } from "lucide-react";

const FAQS = [
  {
    q: "What is your minimum monthly ad spend requirement?",
    a: "We typically partner with brands investing a minimum of $5,000 to $10,000 monthly across Meta and Google to ensure statistically significant testing velocity and maximum return on our management fees.",
  },
  {
    q: "How fast can you audit our current accounts and launch?",
    a: "Our initial deep-dive diagnostic audit takes 3 to 5 business days. Once onboarded and strategy is approved, new campaign architectures typically go live within 7 business days.",
  },
  {
    q: "Do you require long-term restrictive contracts?",
    a: "No. We believe in earning our seat at your table every 30 days. We operate on a standard 90-day initial alignment period followed by flexible month-to-month performance partnerships.",
  },
  {
    q: "Who owns the ad accounts and creative assets?",
    a: "You retain 100% ownership of all ad accounts, custom audiences, tracking pixels, and video/static creative assets generated during our partnership.",
  },
];

export default function Faq(): React.JSX.Element {
  const prefersReduced = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="relative z-10 w-full bg-[#050505] text-white px-4 sm:px-8 lg:px-12 xl:px-16 pt-8 sm:pt-10 pb-14 sm:pb-16 scroll-mt-28 selection:bg-[#D4AF37] selection:text-black overflow-x-clip"
    >
      {/* Ambient champagne-gold glow behind FAQ */}
      <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-[780px] h-[360px] bg-[radial-gradient(ellipse_at_center,rgba(243,217,147,0.11)_0%,rgba(212,175,55,0.04)_50%,transparent_74%)] blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <motion.span
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(229,199,122,0.38)] bg-[linear-gradient(135deg,rgba(255,255,255,0.06)_0%,rgba(229,199,122,0.1)_100%)] backdrop-blur-md px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F3D993] shadow-[0_8px_24px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,243,210,0.2)]"
          >
            <MessageSquareText className="h-3.5 w-3.5 text-[#E5C77A]" />
            Clear Answers
          </motion.span>

          <motion.h2
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#FAFAFC] leading-[1.12] drop-shadow-[0_2px_18px_rgba(0,0,0,0.65)]"
          >
            Pre-Engagement{" "}
            <span className="gold-gradient-text">Questions.</span>
          </motion.h2>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-sm sm:text-base md:text-lg text-[#C8C8D2] leading-relaxed"
          >
            Everything you need to know about our onboarding, ad spend requirements, and partnership model.
          </motion.p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, i) => {
            const isOpen = openFaq === i;
            return (
              <motion.div
                key={i}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`rounded-2xl bg-[linear-gradient(135deg,rgba(255,255,255,0.045)_0%,rgba(13,13,18,0.88)_60%,rgba(229,199,122,0.04)_100%)] backdrop-blur-xl border overflow-hidden transition-all duration-300 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,243,210,0.1)] ${
                  isOpen
                    ? "border-[rgba(243,217,147,0.48)] shadow-[0_20px_50px_-16px_rgba(0,0,0,0.9),0_0_24px_rgba(212,175,55,0.12),inset_0_1px_0_rgba(255,243,210,0.16)]"
                    : "border-[rgba(229,199,122,0.24)] hover:border-[rgba(229,199,122,0.42)]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between text-sm sm:text-base font-semibold text-[#FAFAFC] hover:text-[#F3D993] transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#E5C77A] transition-transform duration-200 shrink-0 ml-4 ${
                      isOpen ? "rotate-180 text-[#F3D993]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-xs sm:text-sm text-[#C8C8D2] leading-relaxed border-t border-[rgba(229,199,122,0.16)] pt-4">
                    {faq.a}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom Horizon Glow */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 opacity-30 w-[60%] h-8"
          style={{
            background:
              "radial-gradient(ellipse 80% 100% at 50% 100%, rgba(212,175,55,0.45) 0%, rgba(212,175,55,0.15) 35%, transparent 70%)",
          }}
        />
        <div className="h-px bg-[rgba(212,175,55,0.15)] w-full" />
      </div>
    </section>
  );
}
