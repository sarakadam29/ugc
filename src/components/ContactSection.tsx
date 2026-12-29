"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Instagram, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolioConfig";
import { PosterStarburst } from "./DecorativeElements";

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-14 sm:py-20 bg-coral border-t-2 border-ink overflow-hidden scroll-mt-14"
    >
      {/* Signature white poster starbursts */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute top-10 left-[8%] hidden md:block"
      >
        <PosterStarburst className="w-16 h-16" color="#FFFFFF" />
      </motion.div>
      <motion.div
        aria-hidden="true"
        animate={{ rotate: [360, 0] }}
        transition={{ duration: 52, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute bottom-10 right-[8%] hidden md:block"
      >
        <PosterStarburst className="w-14 h-14" color="#FFFFFF" />
      </motion.div>

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
        >
          <div className="inline-flex items-center gap-2 rounded-lg bg-sky border-2 border-ink px-4 py-1 shadow-[3px_3px_0px_#2F2B2E] mb-6">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-ink">
              {SITE_CONFIG.contactAvailabilityLabel}
            </span>
          </div>

          <h2
            id="contact-heading"
            className="font-serif uppercase text-[clamp(2.5rem,5.4vw,4.3rem)] font-normal leading-[1.02] tracking-[0.02em] text-ink"
          >
            Have a product I should{" "}
            <span className="text-white drop-shadow-[3px_3px_0px_#2F2B2E]">
              know about
            </span>
            ?
          </h2>

          <p className="mt-4 text-[16.5px] sm:text-[18px] font-semibold leading-[1.55] text-ink/90 max-w-2xl mx-auto">
            Let&apos;s turn your next big idea into content people actually want
            to watch.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-ink text-white border-2 border-ink px-8 py-3.5 text-[14.5px] font-bold uppercase tracking-[0.03em] hover:-translate-y-0.5 transition-all duration-200 shadow-[4px_4px_0px_#FFFFFF]"
            >
              <Instagram className="w-4 h-4" />
              <span>Let&apos;s Talk on Instagram</span>
            </a>

            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-sky border-2 border-ink text-ink px-8 py-3.5 text-[14.5px] font-bold uppercase tracking-[0.03em] hover:-translate-y-0.5 transition-all duration-200 shadow-[4px_4px_0px_#2F2B2E]"
            >
              <span>View My Instagram</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <p className="mt-7 text-[13.5px] font-semibold text-ink/85 max-w-lg mx-auto">
            For brand collaborations, UGC projects, AI tools, apps and creative
            partnerships.
          </p>

          <div className="mt-3.5 inline-flex items-center gap-2 text-[13px] font-semibold text-ink/85">
            <Mail className="w-3.5 h-3.5 text-white" />
            <span>Prefer email?</span>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-bold underline underline-offset-4 decoration-white hover:text-white transition-colors"
            >
              {SITE_CONFIG.email}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
