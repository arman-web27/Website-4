"use client";

import React, { useState } from "react";
import NextLink from "next/link";
import {
  Sparkles,
  Search,
  Clock,
  Calendar,
  ArrowUpRight,
  BookOpen,
  X,
  Share2,
  CheckCircle2,
  ChevronRight
} from "lucide-react";

export default function Blog(): React.JSX.Element {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeArticle, setActiveArticle] = useState<any>(null);

  const categories = [
    { id: "all", label: "All Insights" },
    { id: "meta", label: "Meta Ads" },
    { id: "google", label: "Google Ads" },
    { id: "cro", label: "CRO & Funnels" },
    { id: "strategy", label: "Performance Strategy" }
  ];

  const articles = [
    {
      id: "meta-creative-velocity-2026",
      category: "meta",
      categoryLabel: "Meta Ads",
      title: "Why Creative Velocity Outperforms Ad Account Tweaking in 2026",
      summary:
        "Meta's machine learning algorithms have rendered micro-audience segmentation obsolete. Here is our step-by-step framework for producing 20+ tested creative hooks every single week.",
      date: "Oct 24, 2026",
      readTime: "6 min read",
      author: "Adrian Vance",
      featured: true,
      fullContent: {
        intro:
          "For years, media buyers obsessed over interest stacking, exclusion rings, and budget hacks. Today, Meta's Advantage+ systems optimize directly against creative messaging. Your ads ARE your targeting.",
        sections: [
          {
            heading: "1. The 3-Second Hook Rule",
            body: "If your creative fails to break the thumb-scroll within the first 3 seconds, your CPM is essentially doubled. Test 5 distinct visual hooks for every single core video concept before abandoning an angle."
          },
          {
            heading: "2. The Creator-Led UGC Formula",
            body: "Polished studio commercials often trigger ad-blindness. Authentic creator UGC structured with Problem-Agitate-Demonstration-CTA continues to deliver lowest blended CPAs across consumer verticals."
          },
          {
            heading: "3. Rapid Creative Deprecation Cadence",
            body: "Even champion creatives suffer ad fatigue. Establish automated rules to detect when frequency rises and first-time impression ratios drop below 70%, cueing new creative rotations."
          }
        ],
        takeaway:
          "Media buying is now creative direction powered by data. Brands that build continuous content production pipelines will dominate paid Meta feeds."
      }
    },
    {
      id: "pmax-google-search-intent",
      category: "google",
      categoryLabel: "Google Ads",
      title: "The Clean Performance Max Architecture: Preventing Wasted Spend",
      summary:
        "Performance Max can easily cannibalize your branded search queries and display junk traffic unless properly structured with strict negative scripts and separate asset themes.",
      date: "Oct 18, 2026",
      readTime: "8 min read",
      author: "Marcus Thorne",
      featured: false,
      fullContent: {
        intro:
          "Google's Performance Max is immensely powerful, but giving it full autonomy without guardrails leads to fake high ROAS driven by existing brand searches.",
        sections: [
          {
            heading: "1. Brand Exclusion Lists",
            body: "Always enforce account-level brand exclusions on your general PMax campaigns. Capture branded demand exclusively in a tightly controlled manual search campaign to accurately gauge incremental lift."
          },
          {
            heading: "2. Theme-Specific Asset Groups",
            body: "Never lump your top products into one generic asset group. Segment by product margins and high-intent buyer personas to allow Google's auction bidding to align with actual inventory margins."
          }
        ],
        takeaway:
          "Treat PMax as an amplifier for proven search intent, not a substitute for rigorous campaign architecture."
      }
    },
    {
      id: "landing-page-cro-psychology",
      category: "cro",
      categoryLabel: "CRO & Funnels",
      title: "7 Micro-Frictions on E-Commerce Checkout Pages That Kill ROAS",
      summary:
        "You can optimize ad campaigns endlessly, but if your mobile checkout loads 1.5 seconds too slowly or forces unnecessary form fields, you are torching paid traffic.",
      date: "Oct 12, 2026",
      readTime: "5 min read",
      author: "Sophia Sterling",
      featured: false,
      fullContent: {
        intro:
          "Conversion Rate Optimization is the highest-leverage multiplier in performance marketing. Increasing your conversion rate from 1.8% to 2.9% effectively cuts customer acquisition cost by over 35%.",
        sections: [
          {
            heading: "1. The 1-Tap Digital Wallet Imperative",
            body: "Over 78% of modern mobile buyers will abandon a cart if Apple Pay, Google Pay, or Shop Pay is not immediately accessible on the first screen without manual address typing."
          },
          {
            heading: "2. Visual Proof Above the Fold",
            body: "Customer reviews must be contextual. Showcase verified buyer quotes specifically highlighting shipping speed, return reliability, and product durability directly adjacent to the primary CTA."
          }
        ],
        takeaway:
          "Before increasing your ad budget, spend two weeks eliminating checkout friction. The return on investment is immediate."
      }
    },
    {
      id: "mer-vs-roas-growth-metric",
      category: "strategy",
      categoryLabel: "Performance Strategy",
      title: "Marketing Efficiency Ratio (MER): The Only Metric That Actually Matters",
      summary:
        "Why relying solely on platform-reported in-app ROAS is blinding direct-to-consumer founders, and how blended MER unlocks true balance-sheet growth.",
      date: "Sep 29, 2026",
      readTime: "7 min read",
      author: "Adrian Vance",
      featured: false,
      fullContent: {
        intro:
          "When Meta claims 4.0x ROAS and Google claims 4.5x ROAS, yet your corporate bank account hasn't increased, attribution duplication is taking place.",
        sections: [
          {
            heading: "1. Defining True MER",
            body: "MER is Total Gross Revenue divided by Total Marketing Spend across all channels. It measures the net enterprise efficiency of your marketing engine without channel double-counting."
          },
          {
            heading: "2. Determining Your Break-Even Threshold",
            body: "Factor in COGS, merchant processing fees, shipping expenses, and operational overhead to pinpoint your exact break-even MER before setting growth budgets."
          }
        ],
        takeaway:
          "Use in-platform ROAS for tactical creative triage; use blended MER for macro financial budget decisions."
      }
    },
    {
      id: "high-ticket-lead-gen-funnel",
      category: "cro",
      categoryLabel: "CRO & Funnels",
      title: "How to Build a High-Ticket B2B Qualification Funnel With 40%+ Show Rates",
      summary:
        "Lead volume without calendar show-up rates is vanity. Learn our multi-step qualification framework that filters tire-kickers and books sales-ready meetings.",
      date: "Sep 20, 2026",
      readTime: "6 min read",
      author: "Adrian Vance",
      featured: false,
      fullContent: {
        intro:
          "Getting an email and phone number is easy. Getting a pre-qualified decision maker to show up on Zoom prepared to buy requires strategic friction.",
        sections: [
          {
            heading: "1. Introducing Intentional Friction",
            body: "Ask 3-4 qualifying questions (revenue tier, current ad spend, immediate timeline). High-value prospects appreciate qualifying filters because it demonstrates agency specialization."
          },
          {
            heading: "2. The Instant Calendar Bridge",
            body: "Direct qualified submissions immediately to an embedded calendar booking page with a personalized video briefing from the strategist they will speak with."
          }
        ],
        takeaway:
          "Optimize for Cost-Per-Show-Up, not Cost-Per-Lead."
      }
    },
    {
      id: "server-side-capi-tracking",
      category: "meta",
      categoryLabel: "Meta Ads",
      title: "The Technical Guide to Server-Side Conversions API (CAPI) Tracking",
      summary:
        "Browser ad blockers and iOS privacy settings degrade standard JavaScript pixel signals. Here is why CAPI gateway deployment is non-negotiable.",
      date: "Sep 11, 2026",
      readTime: "9 min read",
      author: "Marcus Thorne",
      featured: false,
      fullContent: {
        intro:
          "If your Meta pixel event match quality score is below 8.0, your ad delivery algorithms are operating with partial vision.",
        sections: [
          {
            heading: "1. The Server-to-Server Gateway",
            body: "Direct server-to-server payload transmission sends hashed email, phone, IP address, and click ID (fbc/fbp) directly from your backend, bypassing client-side browser blocks."
          },
          {
            heading: "2. Deduplication Safeguards",
            body: "Ensure event_id and event_name are perfectly synchronized between your browser pixel and server event to prevent duplicate purchase reporting."
          }
        ],
        takeaway:
          "Superior data feeds to ad platform algorithms give you lower CPMs and more accurate audience optimization."
      }
    }
  ];

  // Filtering
  const filteredArticles = articles.filter((art) => {
    const matchesCategory = selectedCategory === "all" || art.category === selectedCategory;
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-[#050505] text-white pt-16 sm:pt-24 pb-20 selection:bg-[#D4AF37] selection:text-black">
      {/* Blog Hero */}
      <section className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 mb-16 text-center">
        <div className="max-w-6xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121216] border border-[rgba(212,175,55,0.25)] text-xs uppercase tracking-[0.2em] font-semibold text-[#D4AF37] mb-6">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          Knowledge Hub &amp; Growth Field Manuals
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6">
          Performance Marketing{" "}
          <span className="gold-gradient-text block sm:inline">
            Field Insights.
          </span>
        </h1>

        <p className="text-base sm:text-lg text-[#A1A1AA] max-w-2xl mx-auto leading-relaxed">
          Tactical playbooks, attribution frameworks, and algorithmic breakdowns from the frontlines of digital media buying.
        </p>

        {/* Search & Filter Controls */}
        <div className="mt-12 max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-4">
          <div className="relative w-full sm:flex-1">
            <Search className="w-4 h-4 text-[#71717A] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tactics, channels, or strategies..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#0E0E12] border border-[rgba(212,175,55,0.2)] text-sm text-white placeholder-[#52525B] focus:outline-none focus:border-[#D4AF37] transition-all"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5 p-1 rounded-2xl bg-[#0E0E12] border border-[rgba(212,175,55,0.15)] w-full sm:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? "bg-[#D4AF37] text-black"
                    : "text-[#A1A1AA] hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 mb-24">
        <div className="max-w-6xl mx-auto">
        {filteredArticles.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-[#0D0D11] border border-[rgba(212,175,55,0.15)]">
            <p className="text-sm text-[#A1A1AA]">
              No articles matching your search query. Try resetting filters.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
              }}
              className="mt-4 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider btn-gold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((art) => (
              <article
                key={art.id}
                className="p-8 rounded-3xl bg-[#0D0D11] border border-[rgba(212,175,55,0.18)] hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black cursor-pointer"
                onClick={() => setActiveArticle(art)}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4 text-xs">
                    <span className="px-3 py-1 rounded-full bg-[#16161D] border border-[rgba(212,175,55,0.2)] text-[#D4AF37] font-semibold uppercase tracking-wider text-[10px]">
                      {art.categoryLabel}
                    </span>
                    <div className="flex items-center gap-1.5 text-[#71717A]">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{art.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#E5C77A] transition-colors leading-snug">
                    {art.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed mb-6">
                    {art.summary}
                  </p>
                </div>

                <div className="pt-5 border-t border-[rgba(212,175,55,0.1)] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#181822] border border-[rgba(212,175,55,0.2)] flex items-center justify-center text-[10px] text-[#D4AF37] font-bold">
                      {art.author.charAt(0)}
                    </div>
                    <span className="text-xs text-[#71717A]">{art.author}</span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#D4AF37] group-hover:text-white transition-colors">
                    <span>Read Brief</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
        </div>
      </section>

      {/* Reading Modal / Detail Drawer */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div
            className="relative w-full max-w-3xl my-8 rounded-3xl bg-[#0D0D11] border border-[rgba(212,175,55,0.3)] p-6 sm:p-10 shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-[#16161D] border border-[rgba(212,175,55,0.25)] flex items-center justify-center text-[#A1A1AA] hover:text-white hover:border-[#D4AF37] transition-all"
              aria-label="Close article"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3 text-xs mb-4">
              <span className="px-3 py-1 rounded-full bg-[#16161D] border border-[rgba(212,175,55,0.2)] text-[#D4AF37] font-bold uppercase tracking-wider text-[10px]">
                {activeArticle.categoryLabel}
              </span>
              <span className="text-[#71717A] flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {activeArticle.date}
              </span>
              <span className="text-[#71717A] flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {activeArticle.readTime}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-6 leading-tight pr-8">
              {activeArticle.title}
            </h2>

            <div className="p-4 rounded-2xl bg-[#14141C] border-l-4 border-[#D4AF37] mb-8 text-xs sm:text-sm text-[#E5C77A] leading-relaxed">
              {activeArticle.fullContent.intro}
            </div>

            {/* Sections */}
            <div className="space-y-6 mb-8">
              {activeArticle.fullContent.sections.map((sec, sIdx) => (
                <div key={sIdx}>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                    {sec.heading}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Strategic Takeaway Box */}
            <div className="p-5 rounded-2xl bg-[#121216] border border-[rgba(212,175,55,0.2)] mb-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D4AF37] mb-1">
                <Sparkles className="w-4 h-4" />
                AdyGuru Strategic Takeaway
              </div>
              <p className="text-xs sm:text-sm text-white font-medium">
                {activeArticle.fullContent.takeaway}
              </p>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[rgba(212,175,55,0.12)]">
              <div className="text-xs text-[#71717A]">
                Published by <strong className="text-white">{activeArticle.author}</strong> &bull; Senior Media Strategy Lead
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <NextLink
                  href="#contact"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider btn-gold text-center"
                >
                  Apply This Strategy
                </NextLink>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#A1A1AA] bg-[#16161D] hover:text-white transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

