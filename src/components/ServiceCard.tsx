"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Megaphone,
  PenTool,
  Scissors,
  Sparkles,
  Video,
} from "lucide-react";
import { ServiceItem } from "@/data/portfolioConfig";

function ServiceIcon({ name }: { name: ServiceItem["icon"] }) {
  const cls = "w-5 h-5";
  switch (name) {
    case "video":
      return <Video className={cls} strokeWidth={1.7} />;
    case "megaphone":
      return <Megaphone className={cls} strokeWidth={1.7} />;
    case "sparkles":
      return <Sparkles className={cls} strokeWidth={1.7} />;
    case "book":
      return <BookOpen className={cls} strokeWidth={1.7} />;
    case "pen":
      return <PenTool className={cls} strokeWidth={1.7} />;
    case "scissors":
    default:
      return <Scissors className={cls} strokeWidth={1.7} />;
  }
}

export default function ServiceCard({
  service,
  index,
}: {
  service: ServiceItem;
  index: number;
}) {
  const accentBg =
    service.accent === "lavender"
      ? "bg-softLavender/75 text-[#4A80DF] border-[#C3DAFC]"
      : service.accent === "cream"
      ? "bg-cream text-[#9E5F7B] border-pastelPink"
      : "bg-babyPink text-[#E25E61] border-blushPink/70";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      whileHover={{ y: -5 }}
      className="group relative rounded-[24px] bg-white/95 border border-pastelPink/90 p-5 sm:p-6 flex flex-col justify-between shadow-[0_12px_28px_-22px_rgba(41,36,43,0.14)] hover:shadow-[0_20px_38px_-22px_rgba(184,99,135,0.28)] hover:border-blushPink transition-all duration-300"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <div
            className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3 ${accentBg}`}
          >
            <ServiceIcon name={service.icon} />
          </div>
          <span className="font-serif italic text-[19px] text-ink/40 group-hover:text-[#E25E61] transition-colors">
            {service.number}
          </span>
        </div>

        <h3 className="font-serif text-[25px] font-medium leading-[1.18] text-ink">
          {service.title}
        </h3>

        <p className="mt-3 text-[14.5px] leading-[1.7] text-mutedInk">
          {service.description}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-babyPink flex items-center justify-between">
        <span className="text-[11.5px] font-medium tracking-[0.04em] text-[#5C5256]">
          {service.deliverableHint}
        </span>
        <span
          aria-hidden="true"
          className="text-[#E25E61] text-sm transition-transform duration-300 group-hover:translate-x-1"
        >
          →
        </span>
      </div>
    </motion.article>
  );
}
