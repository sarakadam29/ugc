"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { SITE_CONFIG } from "@/data/portfolioConfig";
import { SparkleIcon } from "./DecorativeElements";

function AnimatedCounter({
  target,
  suffix = "",
  duration = 1400,
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start: number | null = null;
    let rafId: number;

    const step = (timestamp: number) => {
      if (start === null) start = timestamp;
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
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

export default function CreatorStats() {
  const { stats } = SITE_CONFIG;

  return (
    <section
      aria-labelledby="stats-heading"
      className="relative py-20 sm:py-24 bg-cream"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#E25E61] mb-3">
            <SparkleIcon className="w-3 h-3" color="#F47C7C" />
            <span>The Journey So Far</span>
          </div>
          <h2
            id="stats-heading"
            className="font-serif text-[clamp(2.2rem,4.5vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.015em] text-ink"
          >
            Growing, creating &amp;{" "}
            <span className="italic font-normal text-[#E25E61]">
              experimenting
            </span>
            .
          </h2>
          <p className="mt-3.5 text-[15.5px] leading-[1.7] text-mutedInk">
            Building a community around creativity, technology and everything
            AI.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: 493+ Followers */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="group relative rounded-[28px] bg-babyPink/80 border border-blushPink/55 p-7 sm:p-8 flex flex-col justify-between min-h-[196px] hover:-translate-y-1 transition-all duration-300 shadow-[0_14px_34px_-22px_rgba(184,99,135,0.3)]"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E25E61]">
              01 · Community
            </span>
            <div className="mt-5">
              <div className="font-serif text-[3.1rem] sm:text-[3.4rem] leading-none font-semibold text-ink">
                <AnimatedCounter
                  target={stats.followers}
                  suffix={stats.followersSuffix}
                />
              </div>
              <p className="mt-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink/75">
                {stats.followersLabel}
              </p>
            </div>
          </motion.div>

          {/* Card 2: 2 Weeks of Organic Growth */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="group relative rounded-[28px] bg-softLavender/80 border border-[#C3DAFC] p-7 sm:p-8 flex flex-col justify-between min-h-[196px] hover:-translate-y-1 transition-all duration-300 shadow-[0_14px_34px_-22px_rgba(128,108,180,0.28)]"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A80DF]">
              02 · Momentum
            </span>
            <div className="mt-5">
              <div className="font-serif text-[3.1rem] sm:text-[3.4rem] leading-none font-semibold text-ink">
                <AnimatedCounter target={stats.growthValue} duration={900} />{" "}
                <span className="italic font-normal text-[2.2rem]">
                  {stats.growthUnit.toLowerCase()}
                </span>
              </div>
              <p className="mt-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink/75">
                {stats.growthLabel}
              </p>
            </div>
          </motion.div>

          {/* Card 3: AI & Tech Creator */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.19 }}
            className="group relative rounded-[28px] bg-white border border-pastelPink p-7 sm:p-8 flex flex-col justify-between min-h-[196px] hover:-translate-y-1 transition-all duration-300 shadow-soft"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E25E61]">
              03 · Focus
            </span>
            <div className="mt-5">
              <div className="font-serif italic text-[2.45rem] sm:text-[2.65rem] leading-[1.02] font-semibold text-ink">
                {stats.nicheValue}
              </div>
              <p className="mt-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink/75">
                {stats.nicheLabel}
              </p>
            </div>
          </motion.div>

          {/* Card 4: Editable Published Reels Slot */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.26 }}
            className="group relative rounded-[28px] bg-gradient-to-br from-pastelPink/65 to-softLavender/55 border border-dashed border-[#D3A7BC] p-7 sm:p-8 flex flex-col justify-between min-h-[196px] hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C5256]">
                04 · Archive
              </span>
              {stats.publishedReels === null && (
                <span className="rounded-full bg-white/75 px-2.5 py-0.5 text-[10px] font-medium text-[#5C5256]">
                  Editable
                </span>
              )}
            </div>
            <div className="mt-5">
              {stats.publishedReels !== null ? (
                <div className="font-serif text-[3.1rem] sm:text-[3.4rem] leading-none font-semibold text-ink">
                  <AnimatedCounter target={stats.publishedReels} />
                </div>
              ) : (
                <div className="font-serif italic text-[2.3rem] leading-none text-ink/60">
                  Update #
                </div>
              )}
              <p className="mt-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink/75">
                {stats.publishedReelsLabel}
              </p>
              {stats.publishedReels === null && (
                <p className="mt-1 text-[11px] text-mutedInk">
                  Set `publishedReels` in config
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
