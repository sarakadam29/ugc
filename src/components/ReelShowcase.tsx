"use client";

import React, { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Maximize2, Play } from "lucide-react";
import {
  ReelCategory,
  ReelEntry,
  SITE_CONFIG,
} from "@/data/portfolioConfig";
import { SparkleIcon, getReelMoodStyles } from "./DecorativeElements";
import { getInstagramEmbedUrl } from "@/lib/instagram";

interface ReelShowcaseProps {
  reels: ReelEntry[];
  onOpenLightbox: (reel: ReelEntry) => void;
}

export default function ReelShowcase({
  reels,
  onOpenLightbox,
}: ReelShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ReelCategory
  >("All");

  const availableCategories = useMemo(() => {
    const present = Array.from(new Set(reels.map((r) => r.category)));
    return ["All" as const, ...present];
  }, [reels]);

  const filteredReels = useMemo(() => {
    if (selectedCategory === "All") return reels;
    return reels.filter((reel) => reel.category === selectedCategory);
  }, [reels, selectedCategory]);

  return (
    <section
      id="content"
      aria-labelledby="content-heading"
      className="relative py-12 sm:py-16 bg-gradient-to-b from-cream via-babyPink/35 to-cream scroll-mt-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 sm:mb-8"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#E25E61] mb-3">
              <SparkleIcon className="w-3 h-3" color="#F47C7C" />
              <span>My Content</span>
            </div>
            <h2
              id="content-heading"
              className="font-serif text-[clamp(2.3rem,4.6vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.015em] text-ink"
            >
              A little glimpse into my{" "}
              <span className="italic font-normal text-[#E25E61]">
                creative world
              </span>
              .
            </h2>
            <p className="mt-3.5 text-[15.5px] leading-[1.7] text-mutedInk">
              From discovering AI tools to experimenting with the future of
              technology.
            </p>
          </div>

          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start lg:self-end inline-flex items-center gap-2 rounded-full bg-white border border-blushPink px-5 py-2.5 text-[13.5px] font-medium text-ink hover:bg-babyPink transition-all shadow-sm"
          >
            <span>Explore More on Instagram</span>
            <ArrowUpRight className="w-4 h-4 text-[#E25E61]" />
          </a>
        </motion.div>

        {/* Category Filter Tabs (only shows active categories with reels) */}
        <div
          role="tablist"
          aria-label="Filter reels by category"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 mb-6"
        >
          {availableCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`relative shrink-0 rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                  active ? "text-cream" : "text-ink/75 hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeCategoryPill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-ink shadow-sm"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Vertical 9:16 Video Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredReels.map((reel, idx) => (
              <ShowcaseCard
                key={reel.id}
                reel={reel}
                index={idx}
                onOpen={() => onOpenLightbox(reel)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-8 text-center"
        >
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-ink text-cream px-7 py-3.5 text-[14.5px] font-medium hover:bg-[#3F3443] hover:-translate-y-0.5 transition-all duration-300 shadow-[0_14px_30px_-14px_rgba(41,36,43,0.45)]"
          >
            <span>Explore More on Instagram ↗</span>
          </a>
          <p className="mt-3 text-[12px] text-mutedInk">
            Showing {reels.length} featured Instagram Reels from{" "}
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 decoration-blushPink hover:text-ink"
            >
              @{SITE_CONFIG.instagramUsername}
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function ShowcaseCard({
  reel,
  index,
  onOpen,
}: {
  reel: ReelEntry;
  index: number;
  onOpen: () => void;
}) {
  const hoverVideoRef = useRef<HTMLVideoElement | null>(null);
  const mood = getReelMoodStyles(reel.visualMood);
  const officialEmbedUrl = !reel.videoUrl
    ? getInstagramEmbedUrl(reel.embedUrl || reel.instagramUrl)
    : null;

  const handleMouseEnter = () => {
    const vid = hoverVideoRef.current;
    if (vid && reel.videoUrl) {
      vid.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    const vid = hoverVideoRef.current;
    if (vid && reel.videoUrl) {
      vid.pause();
      vid.currentTime = 0;
    }
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.24) }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group flex flex-col"
    >
      {/* Thumbnail / Live Instagram Embed / Vertical Preview */}
      {officialEmbedUrl ? (
        <div className="relative w-full h-[390px] sm:h-[410px] rounded-[24px] overflow-hidden bg-[#141016] border border-pastelPink shadow-[0_14px_30px_-18px_rgba(41,36,43,0.28)] transition-all duration-300 group-hover:-translate-y-1">
          <iframe
            src={officialEmbedUrl}
            title={reel.title}
            scrolling="no"
            loading="lazy"
            className="border-0 bg-[#141016] absolute left-1/2"
            style={{
              width: "328px",
              height: "600px",
              top: "-52px",
              transform: "translateX(-50%) scale(0.92)",
              transformOrigin: "top center",
            }}
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#141016] via-[#141016]/85 to-transparent z-10"
          />
          <button
            type="button"
            onClick={onOpen}
            aria-label={`Expand preview for ${reel.title}`}
            className="absolute top-2.5 right-2.5 z-20 inline-flex items-center gap-1 rounded-full bg-[#141016]/75 backdrop-blur-md border border-white/20 px-2.5 py-1 text-[10.5px] font-medium text-white shadow-sm hover:bg-[#141016] transition-colors"
          >
            <Maximize2 className="w-3 h-3 text-[#7AA9F4]" />
            <span>Expand</span>
          </button>
          <span className="pointer-events-none absolute left-3 bottom-2.5 z-20 text-[11px] font-medium text-white/90">
            @{SITE_CONFIG.instagramUsername}
          </span>
        </div>
      ) : (
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Play reel: ${reel.title}`}
          className="relative w-full aspect-[9/14] rounded-[26px] overflow-hidden bg-[#241C27] text-left shadow-[0_18px_38px_-22px_rgba(41,36,43,0.3)] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_26px_48px_-22px_rgba(184,99,135,0.38)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F47C7C]"
        >
          {reel.videoUrl ? (
            <video
              ref={hoverVideoRef}
              src={reel.videoUrl}
              poster={reel.thumbnailUrl || undefined}
              muted
              loop
              playsInline
              preload="none"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : reel.thumbnailUrl ? (
            <img
              src={reel.thumbnailUrl}
              alt={reel.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div
              className={`relative w-full h-full bg-gradient-to-br ${mood.bg} p-5 flex flex-col justify-between transition-transform duration-700 group-hover:scale-[1.03]`}
            >
              <div
                className={`absolute -top-8 -right-8 w-36 h-36 rounded-full blur-2xl ${mood.orbA}`}
              />
              <div
                className={`absolute bottom-4 -left-8 w-40 h-40 rounded-full blur-2xl ${mood.orbB}`}
              />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-white">
                  {reel.category}
                </span>
                <span className="rounded-full bg-black/25 backdrop-blur-sm px-2 py-0.5 text-[10px] font-medium text-white/90">
                  {reel.duration}
                </span>
              </div>

              <div className="relative z-10 mt-auto mb-10">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#FFE8E8]/75 mb-1.5">
                  Featured Reel
                </p>
                <p className="font-serif italic text-[21px] leading-[1.18] text-white">
                  {reel.hookPreview}
                </p>
              </div>
            </div>
          )}

          {/* Darkening gradient on hover + play button */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15 opacity-80 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Center Play Circle */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="w-[52px] h-[52px] rounded-full bg-white/[0.22] backdrop-blur-md border border-white/40 flex items-center justify-center text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:bg-white/30">
              <Play className="w-5 h-5 fill-white ml-0.5" />
            </div>
          </div>

          {/* Bottom bar with views (only if provided) */}
          <div className="pointer-events-none absolute inset-x-4 bottom-3.5 flex items-center justify-between text-[11px] text-white/90">
            <span>{reel.views ? reel.views : "Preview Reel"}</span>
            {reel.videoUrl && (
              <span className="rounded-full bg-black/30 px-2 py-0.5 text-[10px]">
                {reel.duration}
              </span>
            )}
          </div>
        </button>
      )}

      {/* Card Meta Below Video */}
      <div className="pt-3.5 px-1 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#E25E61]">
            {reel.category}
          </p>
          <button
            type="button"
            onClick={onOpen}
            className="mt-0.5 text-left font-serif text-[20px] font-medium leading-[1.2] text-ink hover:text-[#E25E61] transition-colors line-clamp-2"
          >
            {reel.title}
          </button>
        </div>

        <a
          href={reel.instagramUrl || SITE_CONFIG.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${reel.title} on Instagram`}
          className="mt-1 shrink-0 w-8 h-8 rounded-full bg-white border border-blushPink/70 flex items-center justify-center text-ink/70 hover:text-ink hover:bg-babyPink transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </motion.article>
  );
}
