"use client";

import React from "react";
import { motion } from "framer-motion";
import { SERVICES } from "@/data/portfolioConfig";
import ServiceCard from "./ServiceCard";
import { SparkleIcon } from "./DecorativeElements";

export default function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative py-12 sm:py-16 bg-gradient-to-b from-cream via-softLavender/35 to-cream scroll-mt-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-8"
        >
          <div className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#E25E61] mb-3">
            <SparkleIcon className="w-3 h-3" color="#F47C7C" />
            <span>My Services</span>
          </div>
          <h2
            id="services-heading"
            className="font-serif text-[clamp(2.3rem,4.6vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.015em] text-ink"
          >
            What I can create for your{" "}
            <span className="italic font-normal text-[#E25E61]">brand</span>.
          </h2>
          <p className="mt-3.5 text-[15.5px] leading-[1.7] text-mutedInk">
            Creative content designed to make your product stand out.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map((service, idx) => (
            <ServiceCard key={service.number} service={service} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
