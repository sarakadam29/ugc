"use client";

import React, { useState } from "react";
import { Check, Copy, Instagram, Mail } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/portfolioConfig";

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(SITE_CONFIG.email);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  return (
    <footer className="bg-cream border-t border-pastelPink/80">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-7 border-b border-babyPink">
          {/* Brand */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2 font-serif text-[30px] tracking-[0.14em] font-semibold text-ink leading-none"
            >
              <span>{SITE_CONFIG.brandName}</span>
              <span aria-hidden="true" className="text-[#F47C7C] text-xl">
                ♡
              </span>
            </a>
            <p className="mt-2 text-[14px] text-mutedInk">
              {SITE_CONFIG.role}
            </p>
            <p className="mt-1 text-[12px] text-mutedInk/80">
              {SITE_CONFIG.locationNote}
            </p>
          </div>

          {/* Nav Links */}
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[13.5px] font-medium text-ink/75">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="hover:text-ink transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Direct Contact */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white border border-blushPink/70 px-4 py-2 text-[13px] font-medium text-ink hover:bg-babyPink transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#E25E61]" />
              <span>Instagram</span>
            </a>

            <div className="inline-flex items-center rounded-full bg-white border border-blushPink/70 overflow-hidden">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 pl-4 pr-2.5 py-2 text-[13px] font-medium text-ink hover:bg-babyPink transition-colors"
              >
                <Mail className="w-4 h-4 text-[#4A80DF]" />
                <span>Email</span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="pr-3.5 pl-2 py-2 border-l border-babyPink text-mutedInk hover:text-ink hover:bg-babyPink/60 transition-colors"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-[#4A80DF]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Tagline */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12.5px] text-mutedInk text-center sm:text-left">
          <p>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.fullName}. All rights
            reserved.
          </p>
          <p className="font-serif italic text-[16px] text-ink/75">
            Made with creativity, curiosity &amp; a little bit of tech ♡
          </p>
        </div>
      </div>
    </footer>
  );
}
