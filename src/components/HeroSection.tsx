"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { ReelEntry, SITE_CONFIG } from "@/data/portfolioConfig";
import InteractiveReelPhone from "./InteractiveReelPhone";
import { PosterStarburst, SparkleIcon } from "./DecorativeElements";

function AnimatedCounter({
  target,
  suffix = "",
  duration = 1200,
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start: number | null = null;
    let rafId: number;

    const step = (timestamp: number) => {
      if (start === null) start = timestamp;
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

interface HeroSectionProps {
  reels: ReelEntry[];
  isLightboxOpen?: boolean;
  onOpenLightbox: (reel: ReelEntry) => void;
}

export default function HeroSection({
  reels,
  isLightboxOpen = false,
  onOpenLightbox,
}: HeroSectionProps) {
  const { stats } = SITE_CONFIG;

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center pt-[78px] pb-7 lg:pt-[74px] lg:pb-6 overflow-x-clip bg-coral"
    >
      {/* Signature white poster starbursts (subtle, clean corners) */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none hidden lg:block absolute bottom-10 left-8 opacity-90"
      >
        <PosterStarburst className="w-16 h-16" color="#FFFFFF" />
      </motion.div>
      <motion.div
        aria-hidden="true"
        animate={{ rotate: [360, 0] }}
        transition={{ duration: 54, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none hidden lg:block absolute top-24 right-8 opacity-90"
      >
        <PosterStarburst className="w-12 h-12" color="#FFFFFF" />
      </motion.div>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* LEFT SIDE — BOLD RETRO-EDITORIAL INTRO + 4 STATS */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Poster-style bordered label badges */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-center gap-2.5 mb-3.5"
            >
              <div className="inline-flex items-center gap-1.5 rounded-lg border-2 border-white bg-coral/40 px-3 py-1">
                <SparkleIcon className="w-3 h-3" color="#FFFFFF" />
                <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-white">
                  Hey Brands!
                </span>
              </div>

              <div className="inline-flex items-center gap-2 rounded-lg bg-sky border-2 border-ink px-3 py-1 shadow-[2px_2px_0px_#2F2B2E]">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <span className="text-[11px] font-bold tracking-[0.04em] uppercase text-ink">
                  {SITE_CONFIG.availabilityLabel}
                </span>
              </div>
            </motion.div>

            {/* Bold Romanizter-style display headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06 }}
              className="font-serif uppercase text-[clamp(3rem,6vw,5.1rem)] font-normal leading-[0.95] tracking-[0.02em] text-ink"
            >
              Hi, I&apos;m{" "}
              <span className="text-white drop-shadow-[3px_3px_0px_#2F2B2E]">
                Sara
              </span>
              .
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-2.5 text-[clamp(1.1rem,1.9vw,1.45rem)] font-bold italic leading-[1.2] text-ink tracking-[0.01em]"
            >
              Your next favourite AI &amp; Tech UGC Creator.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-2.5 text-[15px] sm:text-[16px] font-semibold leading-[1.48] text-ink max-w-xl"
            >
              I turn innovative technology into content people{" "}
              <span className="inline-block bg-white text-ink px-2 py-0.5 rounded-md border border-ink/20 italic font-bold">
                actually want to watch
              </span>
              .
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-2 text-[13.5px] sm:text-[14px] leading-[1.55] font-medium text-ink/85 max-w-[530px]"
            >
              From AI tools and innovative apps to exciting tech products, I
              create aesthetic, engaging and relatable content that makes
              technology easier to discover, understand and love.
            </motion.p>

            {/* Poster-crisp CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-5 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={() => scrollTo("#contact")}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink text-white border-2 border-ink px-6 py-2.5 text-[13.5px] font-bold tracking-[0.02em] uppercase hover:-translate-y-0.5 transition-all duration-200 shadow-[3px_3px_0px_#FFFFFF]"
              >
                <span>Let&apos;s Collaborate</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("#content")}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-sky text-ink border-2 border-ink px-6 py-2.5 text-[13.5px] font-bold tracking-[0.02em] uppercase hover:-translate-y-0.5 transition-all duration-200 shadow-[3px_3px_0px_#2F2B2E]"
              >
                <span>Explore My Content</span>
                <ArrowDownRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
            </motion.div>

            {/* Compact 4 Creator Stat Cards — right on first screen! */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.38 }}
              className="mt-6 w-full max-w-2xl"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <p className="font-serif uppercase text-[17px] tracking-[0.04em] text-ink leading-none">
                  Growing, creating &amp; experimenting
                </p>
                <span className="text-[11px] font-bold text-white/95 tracking-[0.04em]">
                  @{SITE_CONFIG.instagramUsername}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {/* 01 Followers */}
                <div className="rounded-2xl bg-white border-2 border-ink px-3.5 py-2.5 flex flex-col justify-between shadow-[3px_3px_0px_#2F2B2E] hover:-translate-y-0.5 transition-transform">
                  <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-coralDeep">
                    01 · Community
                  </span>
                  <div className="mt-1.5">
                    <div className="font-serif text-[1.75rem] xl:text-[1.95rem] leading-none text-ink">
                      <AnimatedCounter
                        target={stats.followers}
                        suffix={stats.followersSuffix}
                      />
                    </div>
                    <p className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.1em] text-ink/75">
                      {stats.followersLabel}
                    </p>
                  </div>
                </div>

                {/* 02 Organic Growth */}
                <div className="rounded-2xl bg-sky border-2 border-ink px-3.5 py-2.5 flex flex-col justify-between shadow-[3px_3px_0px_#2F2B2E] hover:-translate-y-0.5 transition-transform">
                  <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink/75">
                    02 · Momentum
                  </span>
                  <div className="mt-1.5">
                    <div className="font-serif text-[1.6rem] xl:text-[1.75rem] leading-none text-ink">
                      <AnimatedCounter
                        target={stats.growthValue}
                        duration={850}
                      />{" "}
                      <span className="uppercase">{stats.growthUnit}</span>
                    </div>
                    <p className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.1em] text-ink/80">
                      {stats.growthLabel}
                    </p>
                  </div>
                </div>

                {/* 03 Focus */}
                <div className="rounded-2xl bg-cream border-2 border-ink px-3.5 py-2.5 flex flex-col justify-between shadow-[3px_3px_0px_#2F2B2E] hover:-translate-y-0.5 transition-transform">
                  <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-skyDeep">
                    03 · Focus
                  </span>
                  <div className="mt-1.5">
                    <div className="font-serif text-[1.35rem] xl:text-[1.5rem] leading-[1.05] text-ink">
                      {stats.nicheValue}
                    </div>
                    <p className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.1em] text-ink/75">
                      {stats.nicheLabel}
                    </p>
                  </div>
                </div>

                {/* 04 Verified 30-Day Views */}
                <a
                  href="#insights"
                  className="rounded-2xl bg-ink border-2 border-ink px-3.5 py-2.5 flex flex-col justify-between shadow-[3px_3px_0px_#FFFFFF] hover:-translate-y-0.5 transition-transform"
                >
                  <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-sky">
                    04 · Reach
                  </span>
                  <div className="mt-1.5">
                    <div className="font-serif text-[1.75rem] xl:text-[1.95rem] leading-none text-white tabular-nums">
                      {stats.totalViews30d}
                    </div>
                    <p className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.1em] text-white/80">
                      {stats.totalViewsLabel}
                    </p>
                  </div>
                </a>
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE — SKY BLUE POSTER ARCH FRAMING THE 3D IPHONE */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative flex justify-center lg:justify-end"
          >
            <div className="relative pt-5 px-4 sm:px-6 pb-2 flex justify-center">
              {/* Signature Sky Blue Arch backdrop inspired by the reference poster */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[310px] sm:w-[340px] h-[440px] rounded-t-full rounded-b-[28px] bg-sky border-2 border-ink/90 shadow-[6px_6px_0px_#2F2B2E]"
              />
              <div className="relative z-10">
                <InteractiveReelPhone
                  reels={reels}
                  isLightboxOpen={isLightboxOpen}
                  onOpenLightbox={onOpenLightbox}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
