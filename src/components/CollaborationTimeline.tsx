"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Clock } from "lucide-react";
import { PROCESS_STEPS, SITE_CONFIG } from "@/data/portfolioConfig";
import { SparkleIcon } from "./DecorativeElements";

export default function CollaborationTimeline() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 55%"],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      aria-labelledby="process-heading"
      className="relative py-12 sm:py-16 bg-cream overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-9"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#4A80DF] mb-3">
              <SparkleIcon className="w-3 h-3" color="#7AA9F4" />
              <span>Collaboration Process</span>
            </div>
            <h2
              id="process-heading"
              className="font-serif text-[clamp(2.2rem,4.5vw,3.45rem)] font-medium leading-[1.08] tracking-[-0.015em] text-ink"
            >
              Your idea. My creativity.{" "}
              <span className="italic font-normal text-[#E25E61]">
                Let&apos;s make it happen
              </span>
              .
            </h2>
            <p className="mt-3.5 text-[15.5px] leading-[1.7] text-mutedInk">
              A simple and smooth process from the first conversation to the
              final video.
            </p>
          </div>

          {/* Prominent turnaround badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="self-start lg:self-end inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-babyPink to-softLavender border border-blushPink/70 px-5 py-3.5 shadow-[0_14px_30px_-20px_rgba(184,99,135,0.35)]"
          >
            <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#E25E61] shadow-sm shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5C5256]">
                Delivery Window
              </p>
              <p className="font-serif italic text-[20px] font-semibold text-ink leading-tight">
                {SITE_CONFIG.turnaroundTime}
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Animated 4-step Timeline */}
        <div ref={containerRef} className="relative">
          {/* Horizontal connecting line (desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[34px] left-[6%] right-[6%] h-[2px] bg-pastelPink/80 rounded-full"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleX: lineScaleX, transformOrigin: "left" }}
            className="hidden lg:block absolute top-[34px] left-[6%] right-[6%] h-[2px] bg-gradient-to-r from-[#F47C7C] via-[#7AA9F4] to-[#F47C7C] rounded-full"
          />

          {/* Vertical connecting line (mobile/tablet) */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute left-[26px] top-6 bottom-6 w-[2px] bg-pastelPink/80 rounded-full"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: "top" }}
            className="lg:hidden absolute left-[26px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-[#F47C7C] via-[#7AA9F4] to-[#F47C7C] rounded-full"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="relative flex lg:flex-col gap-5 lg:gap-0 pl-0"
              >
                {/* Number Node */}
                <div className="relative z-10 shrink-0 w-[54px] h-[54px] lg:w-[68px] lg:h-[68px] rounded-full bg-white border-2 border-blushPink flex items-center justify-center shadow-[0_12px_28px_-14px_rgba(184,99,135,0.4)] lg:mb-7">
                  <span className="font-serif italic text-[22px] lg:text-[26px] font-semibold text-[#E25E61]">
                    {step.number}
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex-1 rounded-[22px] bg-white/90 border border-pastelPink/85 p-5 shadow-[0_12px_26px_-22px_rgba(41,36,43,0.12)] hover:border-blushPink transition-colors">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.15em] text-[#4A80DF]">
                    Step {step.number} · {step.highlight}
                  </span>
                  <h3 className="mt-1.5 font-serif text-[23px] font-medium leading-[1.2] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.68] text-mutedInk">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
