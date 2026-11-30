"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Mail,
  Calendar,
  Send,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  MessageSquareText,
} from "lucide-react";

// Change this string to pick any specific Jaipur address or landmark
const JAIPUR_MAP_QUERY = "Jaipur, Rajasthan, India";

export default function Contact(): React.JSX.Element {
  const prefersReduced = useReducedMotion();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    spend: "10k-25k",
    service: "meta-ads",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionStatus, setSubmissionStatus] = useState<"success" | "error" | null>(null);
  const [submitErrorMessage, setSubmitErrorMessage] = useState<string>("");
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    company: string;
    service: string;
    spend: string;
    refId: string;
  } | null>(null);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = "Full name is required";
    if (!formData.email.trim()) {
      errs.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = "Please enter a valid email address";
    }
    if (!formData.company.trim()) errs.company = "Company or website is required";
    if (!formData.message.trim()) {
      errs.message = "Please share a brief note about your growth targets";
    }
    return errs;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setIsSubmitting(true);
    setErrors({});
    setSubmissionStatus(null);
    setSubmitErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = (await response.json()) as { ok?: boolean; refId?: string; error?: string };

      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      setSubmissionStatus("success");
      setSubmittedData({
        name: formData.name,
        email: formData.email,
        company: formData.company,
        service: formData.service,
        spend: formData.spend,
        refId: data.refId || `ADY-${Math.floor(100000 + Math.random() * 900000)}`,
      });
    } catch (err) {
      setSubmissionStatus("error");
      setSubmitErrorMessage(
        err instanceof Error
          ? err.message
          : "Unable to send message right now. Please email info@adyguru.com directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      spend: "10k-25k",
      service: "meta-ads",
      message: "",
    });
    setSubmissionStatus(null);
  };

  const faqs = [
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

  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(JAIPUR_MAP_QUERY)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="relative bg-[radial-gradient(ellipse_85%_38%_at_50%_14%,#13100A_0%,#07070A_44%,#050505_100%)] text-white pt-12 sm:pt-16 pb-14 sm:pb-16 selection:bg-[#D4AF37] selection:text-black overflow-x-clip">
      {/* Seamless top blend from #050505 */}
      <div className="pointer-events-none absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[#050505] to-transparent z-0" />
      {/* Ambient Radial Gold & Obsidian Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -left-32 top-10 h-[65vh] w-[55vh] rounded-full blur-3xl opacity-30"
          style={{
            background:
              "radial-gradient(closest-side, rgba(243,217,147,0.22), rgba(0,0,0,0))",
          }}
        />
        <div
          className="absolute -right-32 top-40 h-[55vh] w-[50vh] rounded-full blur-3xl opacity-25"
          style={{
            background:
              "radial-gradient(closest-side, rgba(229,199,122,0.18), rgba(0,0,0,0))",
          }}
        />
      </div>

      {/* Main Content Container (Aligned with Navbar max-w-6xl hierarchy) */}
      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="max-w-6xl mx-auto">
          {/* ── Centered Header (Staggered Reveal) ── */}
          <div className="text-center">
            <motion.span
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(229,199,122,0.38)] bg-[linear-gradient(135deg,rgba(255,255,255,0.06)_0%,rgba(229,199,122,0.1)_100%)] backdrop-blur-md px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F3D993] shadow-[0_8px_24px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,243,210,0.2)]"
            >
              <Mail className="h-3.5 w-3.5 text-[#E5C77A]" />
              Direct Access
            </motion.span>

            <motion.h2
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#FAFAFC] leading-[1.12] drop-shadow-[0_2px_18px_rgba(0,0,0,0.65)]"
            >
              Let&apos;s Build Your{" "}
              <span className="gold-gradient-text">
                Growth Roadmap.
              </span>
            </motion.h2>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-sm sm:text-base md:text-lg text-[#C8C8D2] max-w-2xl mx-auto leading-relaxed"
            >
              Request a complimentary performance audit. Our senior growth strategists will
              analyze your ad accounts and reveal actionable scaling opportunities.
            </motion.p>
          </div>

          {/* ── 2-Column Glassmorphic Grid: Form + Info Cards & Jaipur Map ── */}
          <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Contact Form */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
              className="lg:col-span-7 h-full relative rounded-2xl border border-[rgba(229,199,122,0.28)] bg-[linear-gradient(135deg,rgba(255,255,255,0.045)_0%,rgba(13,13,18,0.88)_55%,rgba(229,199,122,0.04)_100%)] p-6 sm:p-8 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,243,210,0.14)] backdrop-blur-xl"
            >
              {submissionStatus === "success" ? (
                <div className="py-10 text-center flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-[#16161D] border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] mb-6">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                    Request Received
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                    Thank You, {submittedData?.name}!
                  </h3>
                  <p className="text-sm text-[#A1A1AA] max-w-md mx-auto mb-6 leading-relaxed">
                    Your growth audit request has been registered under Reference ID:{" "}
                    <span className="font-mono text-white font-bold">
                      {submittedData?.refId}
                    </span>
                    . Our media strategy team will review your details within 24 business hours.
                  </p>

                  <div className="p-4 rounded-xl bg-[#14141A] border border-[rgba(212,175,55,0.15)] text-xs text-[#71717A] max-w-md w-full text-left mb-8 space-y-1">
                    <div>
                      <strong className="text-[#A1A1AA]">Company:</strong>{" "}
                      {submittedData?.company}
                    </div>
                    <div>
                      <strong className="text-[#A1A1AA]">Email:</strong>{" "}
                      {submittedData?.email}
                    </div>
                    <div>
                      <strong className="text-[#A1A1AA]">Selected Channel:</strong>{" "}
                      {submittedData?.service}
                    </div>
                    <div>
                      <strong className="text-[#A1A1AA]">Target Budget:</strong> $
                      {submittedData?.spend}/mo
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider btn-gold"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <h3 className="text-xl font-bold text-white mb-1">Send a Message</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-medium text-[#D4D4D8] mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className={`w-full rounded-lg border bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-[#71717A] focus:outline-none focus:ring-1 transition-colors ${
                          errors.name
                            ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/30"
                            : "border-[rgba(212,175,55,0.2)] focus:border-[#D4AF37] focus:ring-[#D4AF37]/30"
                        }`}
                      />
                      {errors.name && (
                        <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-medium text-[#D4D4D8] mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className={`w-full rounded-lg border bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-[#71717A] focus:outline-none focus:ring-1 transition-colors ${
                          errors.email
                            ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/30"
                            : "border-[rgba(212,175,55,0.2)] focus:border-[#D4AF37] focus:ring-[#D4AF37]/30"
                        }`}
                      />
                      {errors.email && (
                        <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-medium text-[#D4D4D8] mb-2">
                        Phone (Optional)
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-lg border border-[rgba(212,175,55,0.2)] bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-[#71717A] focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/30 transition-colors"
                      />
                    </div>

                    {/* Company */}
                    <div>
                      <label className="block text-xs font-medium text-[#D4D4D8] mb-2">
                        Company / Website *
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="brand.com"
                        className={`w-full rounded-lg border bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-[#71717A] focus:outline-none focus:ring-1 transition-colors ${
                          errors.company
                            ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/30"
                            : "border-[rgba(212,175,55,0.2)] focus:border-[#D4AF37] focus:ring-[#D4AF37]/30"
                        }`}
                      />
                      {errors.company && (
                        <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.company}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Service */}
                    <div>
                      <label className="block text-xs font-medium text-[#D4D4D8] mb-2">
                        Primary Service
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-[rgba(212,175,55,0.2)] bg-[#101015] px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/30"
                      >
                        <option value="meta-ads">Meta Ads (FB &amp; IG)</option>
                        <option value="google-ads">Google Ads</option>
                        <option value="lead-generation">Lead Generation</option>
                        <option value="web-design">Web Design &amp; Development</option>
                        <option value="creative-strategy">Creative Strategy &amp; Ad Production</option>
                        <option value="tracking-analytics">Tracking &amp; Marketing Analytics</option>
                      </select>
                    </div>

                    {/* Budget */}
                    <div>
                      <label className="block text-xs font-medium text-[#D4D4D8] mb-2">
                        Monthly Ad Budget
                      </label>
                      <select
                        name="spend"
                        value={formData.spend}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-[rgba(212,175,55,0.2)] bg-[#101015] px-4 py-3 text-sm text-white focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/30"
                      >
                        <option value="5k-10k">$5k - $10k / mo</option>
                        <option value="10k-25k">$10k - $25k / mo</option>
                        <option value="25k-50k">$25k - $50k / mo</option>
                        <option value="50k+">$50k+ / mo</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-medium text-[#D4D4D8] mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your growth targets and current ad channels..."
                      className={`w-full rounded-lg border bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-[#71717A] focus:outline-none focus:ring-1 transition-colors resize-none ${
                        errors.message
                          ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/30"
                          : "border-[rgba(212,175,55,0.2)] focus:border-[#D4AF37] focus:ring-[#D4AF37]/30"
                      }`}
                    />
                    {errors.message && (
                      <p className="text-xs text-rose-400 mt-1.5 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
                      </p>
                    )}
                  </div>

                  {submissionStatus === "error" && (
                    <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-200 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <span>
                        {submitErrorMessage}{" "}
                        <a href="mailto:info@adyguru.com" className="underline text-[#F3D993] hover:text-white">
                          info@adyguru.com
                        </a>
                      </span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-xs font-bold uppercase tracking-wider btn-gold shadow-xl disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Sending Request...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Right Column: Info Cards + Fitted Jaipur Location Map */}
            <div className="lg:col-span-5 flex flex-col gap-5 h-full">
              {/* Card 1: Email */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.14, ease: "easeOut" }}
                className="shrink-0 relative rounded-2xl border border-[rgba(229,199,122,0.26)] bg-[linear-gradient(135deg,rgba(255,255,255,0.045)_0%,rgba(13,13,18,0.88)_60%,rgba(229,199,122,0.04)_100%)] p-5 sm:p-6 shadow-[0_18px_45px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,243,210,0.12)] backdrop-blur-xl hover:border-[rgba(243,217,147,0.5)] transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-[linear-gradient(135deg,rgba(243,217,147,0.16)_0%,rgba(212,175,55,0.06)_100%)] border border-[rgba(229,199,122,0.35)] p-3 flex items-center justify-center shadow-lg shrink-0">
                    <Mail className="h-5 w-5 text-[#F3D993]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[#FAFAFC]">Email</h3>
                    <a
                      href="mailto:info@adyguru.com"
                      className="text-sm text-[#C8C8D2] hover:text-[#F3D993] transition-colors truncate block"
                    >
                      info@adyguru.com
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Card 2: Schedule a Call / Direct Line */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.22, ease: "easeOut" }}
                className="shrink-0 relative rounded-2xl border border-[rgba(229,199,122,0.26)] bg-[linear-gradient(135deg,rgba(255,255,255,0.045)_0%,rgba(13,13,18,0.88)_60%,rgba(229,199,122,0.04)_100%)] p-5 sm:p-6 shadow-[0_18px_45px_-16px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,243,210,0.12)] backdrop-blur-xl hover:border-[rgba(243,217,147,0.5)] transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-xl bg-[linear-gradient(135deg,rgba(243,217,147,0.16)_0%,rgba(212,175,55,0.06)_100%)] border border-[rgba(229,199,122,0.35)] p-3 flex items-center justify-center shadow-lg shrink-0">
                    <Calendar className="h-5 w-5 text-[#F3D993]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[#FAFAFC]">Schedule a Call</h3>
                    <a
                      href="tel:+918003850652"
                      className="text-sm font-mono text-[#C8C8D2] hover:text-[#F3D993] transition-colors truncate block"
                    >
                      +91 8003850652
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Card 3: Jaipur Location Map (stretches to match left form height) */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.3, ease: "easeOut" }}
                className="relative flex-1 min-h-[280px] rounded-2xl overflow-hidden border border-[rgba(229,199,122,0.28)] bg-[#09090D] shadow-[0_22px_55px_-16px_rgba(0,0,0,0.9)]"
              >
                <iframe
                  title="AdyGuru Jaipur Location Map"
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full border-0 grayscale-[25%] invert-[92%] contrast-[104%] hue-rotate-[180deg]"
                />
                <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-[rgba(229,199,122,0.22)]" />
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Frequently Asked Questions ── */}
      <section
        id="faq"
        className="relative z-10 w-full px-4 sm:px-8 lg:px-12 xl:px-16 mt-16 sm:mt-20 scroll-mt-28"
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
            {faqs.map((faq, i) => {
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
      </section>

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
    </div>
  );
}
