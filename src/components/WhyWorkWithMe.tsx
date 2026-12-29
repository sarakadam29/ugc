"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Layers, Sparkles, Wand2 } from "lucide-react";
import { WHY_WORK_WITH_ME } from "@/data/portfolioConfig";
import { EditorialHeartIcon, SparkleIcon } from "./DecorativeElements";

export default function WhyWorkWithMe() {
  return (
    <section
      aria-labelledby="why-heading"
      className="relative py-12 sm:py-16 bg-gradient-to-b from-cream via-babyPink/40 to-cream overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT: Editorial Story & Highlights */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65 }}
            >
              <div className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#E25E61] mb-3">
                <SparkleIcon className="w-3 h-3" color="#F47C7C" />
                <span>Why Work With Me</span>
              </div>
              <h2
                id="why-heading"
                className="font-serif text-[clamp(2.35rem,4.6vw,3.6rem)] font-medium leading-[1.06] tracking-[-0.015em] text-ink"
              >
                Technology deserves better{" "}
                <span className="italic font-normal text-[#E25E61]">
                  storytelling
                </span>
                .
              </h2>
              <p className="mt-4 text-[16px] leading-[1.72] text-mutedInk max-w-xl">
                I love exploring new technologies and finding creative ways to
                make them exciting, understandable and relatable.
              </p>
            </motion.div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {WHY_WORK_WITH_ME.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="rounded-2xl bg-white/85 border border-pastelPink/80 p-5 hover:border-blushPink transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 shrink-0 w-6 h-6 rounded-full bg-babyPink border border-blushPink/60 flex items-center justify-center text-[#E25E61]">
                      <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </span>
                    <div>
                      <h3 className="text-[14.5px] font-semibold text-ink leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-[1.58] text-mutedInk">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT: Editorial Moodboard / Creative Direction Visual (No fake testimonials!) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative max-w-lg mx-auto">
              {/* Soft background glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[44px] bg-gradient-to-br from-pastelPink/60 via-softLavender/60 to-babyPink/50 blur-2xl"
              />

              {/* Main editorial magazine sheet */}
              <div className="relative rounded-[36px] bg-white border border-blushPink/55 p-7 sm:p-9 shadow-blush overflow-hidden">
                <div className="flex items-center justify-between pb-5 mb-6 border-b border-babyPink">
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#E25E61]">
                      Creative Approach
                    </p>
                    <p className="font-serif italic text-[26px] text-ink leading-tight mt-0.5">
                      Soft aesthetic. Sharp tech clarity.
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-babyPink flex items-center justify-center text-[#E25E61]">
                    <EditorialHeartIcon className="w-5 h-5" />
                  </div>
                </div>

                {/* Editorial Content Formula */}
                <div className="space-y-4">
                  <div className="rounded-2xl bg-babyPink/65 border border-blushPink/50 p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#E25E61] shadow-sm shrink-0">
                      <Wand2 className="w-5 h-5" strokeWidth={1.7} />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C5256]">
                        First 3 Seconds
                      </p>
                      <p className="text-[14px] font-medium text-ink">
                        Curiosity-first hook grounded in a real everyday moment
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-softLavender/65 border border-[#C3DAFC] p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#4A80DF] shadow-sm shrink-0">
                      <Layers className="w-5 h-5" strokeWidth={1.7} />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A80DF]">
                        Middle Story
                      </p>
                      <p className="text-[14px] font-medium text-ink">
                        Clean screen walkthrough + relatable, jargon-free voiceover
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-cream border border-pastelPink p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#E25E61] shadow-sm shrink-0">
                      <Sparkles className="w-5 h-5" strokeWidth={1.7} />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C5256]">
                        Visual Finish
                      </p>
                      <p className="text-[14px] font-medium text-ink">
                        Tasteful captions, sound polish &amp; editorial colour harmony
                      </p>
                    </div>
                  </div>
                </div>

                {/* Editorial Palette Strip */}
                <div className="mt-7 pt-5 border-t border-babyPink flex items-center justify-between gap-4">
                  <span className="text-[11.5px] font-medium text-mutedInk">
                    Signature visual mood
                  </span>
                  <div className="flex items-center -space-x-2">
                    <span className="w-7 h-7 rounded-full bg-[#F47C7C] ring-2 ring-white" />
                    <span className="w-7 h-7 rounded-full bg-[#7AA9F4] ring-2 ring-white" />
                    <span className="w-7 h-7 rounded-full bg-[#FFE8E8] ring-2 ring-white" />
                    <span className="w-7 h-7 rounded-full bg-[#FFF8F2] ring-2 ring-ink/15" />
                    <span className="w-7 h-7 rounded-full bg-[#2F2B2E] ring-2 ring-white" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
