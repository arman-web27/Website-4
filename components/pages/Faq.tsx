"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronDown, MessageSquareText } from "lucide-react";

const FAQS = [
  {
    id: "01",
    q: "What is your minimum monthly ad spend requirement?",
    a: "We typically partner with brands investing a minimum of $5,000 to $10,000 monthly across Meta and Google to ensure statistically significant testing velocity and maximum return on our management fees.",
  },
  {
    id: "02",
    q: "How fast can you audit our current accounts and launch?",
    a: "Our initial deep-dive diagnostic audit takes 3 to 5 business days. Once onboarded and strategy is approved, new campaign architectures typically go live within 7 business days.",
  },
  {
    id: "03",
    q: "Do you require long-term restrictive contracts?",
    a: "No. We believe in earning our seat at your table every 30 days. We operate on a standard 90-day initial alignment period followed by flexible month-to-month performance partnerships.",
  },
  {
    id: "04",
    q: "Who owns the ad accounts and creative assets?",
    a: "You retain 100% ownership of all ad accounts, custom audiences, tracking pixels, and video/static creative assets generated during our partnership.",
  },
];

export default function Faq(): React.JSX.Element {
  const prefersReduced = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Subtle mouse-tracking spotlight update per card
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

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
            Everything you need to know about our onboarding, ad spend
            requirements, and partnership model.
          </motion.p>
        </div>

        {/* FAQ Cards Stack */}
        <div className="space-y-4">
          {FAQS.map((faq, i) => {
            const isOpen = openFaq === i;

            return (
              <motion.div
                key={faq.id}
                onMouseMove={handleMouseMove}
                initial={
                  prefersReduced
                    ? false
                    : { opacity: 0, y: 20, scale: 0.99 }
                }
                whileInView={
                  prefersReduced
                    ? undefined
                    : { opacity: 1, y: 0, scale: 1 }
                }
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative rounded-2xl backdrop-blur-xl border overflow-hidden transition-colors duration-300 ${
                  isOpen
                    ? "bg-[linear-gradient(135deg,rgba(255,255,255,0.045)_0%,rgba(13,13,18,0.92)_60%,rgba(229,199,122,0.045)_100%)] border-[rgba(243,217,147,0.42)] shadow-[0_20px_50px_-16px_rgba(0,0,0,0.9),0_0_20px_rgba(212,175,55,0.07),inset_0_1px_0_rgba(255,243,210,0.12)]"
                    : "bg-[linear-gradient(135deg,rgba(255,255,255,0.035)_0%,rgba(13,13,18,0.88)_60%,rgba(229,199,122,0.025)_100%)] border-[rgba(229,199,122,0.2)] hover:border-[rgba(229,199,122,0.34)] shadow-[0_16px_40px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,243,210,0.08)]"
                }`}
              >
                {/* Balanced, soft cursor-tracking spotlight */}
                <div
                  className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      "radial-gradient(420px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(243, 217, 147, 0.035), transparent 50%)",
                  }}
                />

                {/* Left vertical soft accent bar when active */}
                <motion.div
                  initial={false}
                  animate={{
                    scaleY: isOpen ? 1 : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute left-0 top-3.5 bottom-3.5 w-[2px] rounded-r-full bg-gradient-to-b from-[#F3D993]/80 via-[#D4AF37]/60 to-transparent origin-top"
                />

                {/* Accordion Trigger Button */}
                <button
                  type="button"
                  id={`faq-trigger-${faq.id}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  className="relative z-10 w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 text-sm sm:text-base font-semibold text-[#FAFAFC] group-hover:text-[#F3D993]/90 transition-colors duration-300 cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    {/* Numbering Badge */}
                    <span
                      className={`shrink-0 flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg font-mono text-xs sm:text-sm font-bold tracking-wider border transition-colors duration-300 ${
                        isOpen
                          ? "bg-[rgba(243,217,147,0.12)] border-[rgba(243,217,147,0.45)] text-[#F3D993]"
                          : "bg-white/[0.025] border-white/10 text-[#8E8E9E] group-hover:border-[rgba(229,199,122,0.3)] group-hover:text-[#E5C77A]"
                      }`}
                    >
                      {faq.id}
                    </span>

                    {/* Question Text */}
                    <span
                      className={`transition-colors duration-300 ${
                        isOpen ? "text-[#F3D993]" : ""
                      }`}
                    >
                      {faq.q}
                    </span>
                  </div>

                  {/* Chevron Orb */}
                  <motion.div
                    animate={
                      prefersReduced
                        ? undefined
                        : {
                            rotate: isOpen ? 180 : 0,
                          }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 22,
                    }}
                    className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-full border transition-colors duration-300 ${
                      isOpen
                        ? "border-[rgba(243,217,147,0.45)] bg-[rgba(243,217,147,0.1)] text-[#F3D993]"
                        : "border-[rgba(229,199,122,0.18)] bg-white/[0.02] text-[#E5C77A] group-hover:border-[rgba(229,199,122,0.32)]"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </button>

                {/* Smooth Animated Answer Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${faq.id}`}
                      initial={
                        prefersReduced
                          ? { opacity: 1, height: "auto" }
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: "auto" }}
                      exit={
                        prefersReduced
                          ? { opacity: 0, height: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={{
                        height: {
                          duration: 0.38,
                          ease: [0.22, 1, 0.36, 1],
                        },
                        opacity: {
                          duration: 0.25,
                          ease: "easeOut",
                        },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                        {/* Subtle animated divider line */}
                        <motion.div
                          initial={
                            prefersReduced ? false : { scaleX: 0, opacity: 0 }
                          }
                          animate={{ scaleX: 1, opacity: 1 }}
                          transition={{
                            duration: 0.4,
                            delay: 0.04,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="h-px w-full bg-gradient-to-r from-[rgba(229,199,122,0.22)] via-[rgba(229,199,122,0.1)] to-transparent mb-4 origin-left"
                        />

                        <motion.p
                          initial={
                            prefersReduced
                              ? false
                              : { opacity: 0, y: 8, filter: "blur(3px)" }
                          }
                          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                          exit={
                            prefersReduced
                              ? undefined
                              : { opacity: 0, y: -4, filter: "blur(2px)" }
                          }
                          transition={{
                            duration: 0.35,
                            delay: 0.06,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="text-sm sm:text-sm text-[#C8C8D2] leading-relaxed sm:pl-[3.25rem]"
                        >
                          {faq.a}
                        </motion.p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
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