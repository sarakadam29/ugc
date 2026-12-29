"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  CheckCircle2,
  Eye,
  HeartHandshake,
  X,
  ZoomIn,
} from "lucide-react";
import {
  CONTENT_TYPE_BREAKDOWN,
  INSIGHT_METRICS,
  INSIGHT_SCREENSHOTS,
  InsightScreenshot,
  REEL_HIGHLIGHTS,
  SITE_CONFIG,
} from "@/data/portfolioConfig";
import { SparkleIcon } from "./DecorativeElements";

export default function InsightsGallery() {
  const [activeShot, setActiveShot] = useState<InsightScreenshot | null>(null);

  useEffect(() => {
    if (!activeShot) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveShot(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeShot]);

  const metricIcon = (id: string) => {
    if (id === "reach") return <BarChart3 className="w-5 h-5 text-[#E25E61]" />;
    if (id === "views") return <Eye className="w-5 h-5 text-[#4A80DF]" />;
    return <HeartHandshake className="w-5 h-5 text-[#E25E61]" />;
  };

  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
      className="relative py-12 sm:py-16 bg-cream scroll-mt-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-8"
        >
          <div className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#4A80DF] mb-2.5">
            <SparkleIcon className="w-3 h-3" color="#7AA9F4" />
            <span>Instagram Insights</span>
          </div>
          <h2
            id="insights-heading"
            className="font-serif text-[clamp(2.2rem,4.4vw,3.3rem)] font-normal leading-[1.08] tracking-[-0.01em] text-ink"
          >
            Pretty content.{" "}
            <span className="italic text-[#E25E61]">Real insights</span>.
          </h2>
          <p className="mt-2.5 text-[15px] leading-[1.65] text-mutedInk">
            Here&apos;s a real look behind the numbers from{" "}
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink underline underline-offset-4 decoration-blushPink"
            >
              @{SITE_CONFIG.instagramUsername}
            </a>
            . Click any screenshot to inspect full size.
          </p>
        </motion.div>

        {/* Dashboard Container */}
        <div className="rounded-[28px] bg-gradient-to-br from-white via-babyPink/35 to-softLavender/45 border border-pastelPink p-5 sm:p-7 shadow-soft">
          {/* Top dashboard bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-blushPink/40">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blushPink" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#C3DAFC]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F1E2E8]" />
              </div>
              <span className="ml-2 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-mutedInk">
                @{SITE_CONFIG.instagramUsername} · Performance Dashboard
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-blushPink/60 px-3 py-1 text-[11px] font-medium text-[#5C5256]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#E25E61]" />
              <span>Verified IG Screenshots</span>
            </span>
          </div>

          {/* 3 Primary Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
            {INSIGHT_METRICS.map((metric, idx) => (
              <motion.div
                key={metric.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="rounded-[22px] bg-white/95 border border-blushPink/45 p-5 flex flex-col justify-between shadow-[0_10px_26px_-20px_rgba(41,36,43,0.16)]"
              >
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <div className="w-9 h-9 rounded-xl bg-babyPink/85 flex items-center justify-center">
                    {metricIcon(metric.id)}
                  </div>
                  <span className="rounded-full bg-softLavender/70 px-2.5 py-0.5 text-[10.5px] font-medium text-ink/75">
                    {metric.period}
                  </span>
                </div>

                <div>
                  <p className="text-[12.5px] font-semibold text-ink/80">
                    {metric.label}
                  </p>
                  <p className="mt-1 font-serif text-[2.5rem] leading-none text-ink tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-[12px] text-mutedInk leading-snug">
                    {metric.subtitle}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Compact Content Breakdown + Top Reel Stats Strip */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-6">
            {/* Views by Content Type */}
            <div className="lg:col-span-5 rounded-[20px] bg-white/90 border border-blushPink/40 p-4 sm:p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A80DF] mb-3">
                Views by Content Type (30 Days)
              </p>
              <div className="space-y-3">
                {CONTENT_TYPE_BREAKDOWN.map((row) => (
                  <div key={row.label}>
                    <div className="flex items-center justify-between text-[12.5px] mb-1">
                      <span className="font-medium text-ink">{row.label}</span>
                      <span className="font-semibold text-ink tabular-nums">
                        {row.value}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-babyPink/70 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${row.share}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-[#F47C7C] to-[#7AA9F4]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Individual Reel Highlights */}
            <div className="lg:col-span-7 rounded-[20px] bg-white/90 border border-blushPink/40 p-4 sm:p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E25E61] mb-3">
                Reel Performance Breakdown
              </p>
              <div className="space-y-2.5">
                {REEL_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl bg-babyPink/45 border border-blushPink/35 px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                  >
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-ink truncate">
                        {item.title}
                      </p>
                      <p className="text-[11.5px] text-mutedInk">
                        {item.stats}
                      </p>
                    </div>
                    <span className="shrink-0 font-serif text-[18px] text-[#D44B50] tabular-nums">
                      {item.views}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4 Real Instagram Insights Screenshots Gallery */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
              <h3 className="font-serif text-[22px] font-normal text-ink">
                Original{" "}
                <span className="italic text-[#E25E61]">Screenshots</span>
              </h3>
              <p className="text-[12px] text-mutedInk">
                Click any screenshot to zoom in
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
              {INSIGHT_SCREENSHOTS.map((shot, idx) => (
                <motion.button
                  key={shot.id}
                  type="button"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  onClick={() => setActiveShot(shot)}
                  className="group text-left rounded-[20px] bg-white border border-blushPink/55 overflow-hidden shadow-sm hover:shadow-soft hover:-translate-y-1 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F47C7C]"
                >
                  <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#121212]">
                    {shot.imageUrl && (
                      <img
                        src={shot.imageUrl}
                        alt={shot.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    )}
                    <div className="pointer-events-none absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 border border-blushPink/50 flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 shadow-sm">
                      <ZoomIn className="w-3.5 h-3.5 text-[#E25E61]" />
                    </div>
                  </div>

                  <div className="p-3">
                    <p className="text-[12.5px] font-semibold text-ink truncate">
                      {shot.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-mutedInk line-clamp-2 leading-snug">
                      {shot.caption}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Screenshot Full-Size Zoom Lightbox */}
      <AnimatePresence>
        {activeShot && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Insight screenshot: ${activeShot.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveShot(null)}
            className="fixed inset-0 z-[100] bg-[#1D1620]/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <button
              type="button"
              onClick={() => setActiveShot(null)}
              aria-label="Close screenshot preview"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-md w-full rounded-[24px] bg-cream overflow-hidden shadow-2xl"
            >
              {activeShot.imageUrl && (
                <img
                  src={activeShot.imageUrl}
                  alt={activeShot.title}
                  className="w-full max-h-[76vh] object-contain bg-[#121212]"
                />
              )}

              <div className="px-5 py-3.5 bg-white border-t border-pastelPink flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-serif text-[18px] text-ink truncate">
                    {activeShot.title}
                  </p>
                  <p className="text-[11.5px] text-mutedInk truncate">
                    {activeShot.caption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveShot(null)}
                  className="shrink-0 rounded-full bg-ink text-cream px-4 py-1.5 text-[12px] font-medium"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
