"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/portfolioConfig";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      setMobileOpen(false);
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/95 backdrop-blur-xl border-b border-blushPink/45 shadow-[0_6px_24px_-18px_rgba(41,36,43,0.18)]"
          : "bg-cream/85 backdrop-blur-md border-b border-blushPink/20"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 h-[60px] flex items-center justify-between"
      >
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="group flex items-center gap-1.5 text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-coral rounded-full px-1"
        >
          <span className="font-serif text-[25px] tracking-[0.06em] uppercase leading-none">
            {SITE_CONFIG.brandName}
          </span>
          <span
            aria-hidden="true"
            className="text-coral text-base transition-transform duration-300 group-hover:scale-125"
          >
            ♡
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-7">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-[13px] font-bold uppercase tracking-[0.04em] text-ink/80 hover:text-ink transition-colors duration-200 relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-coral after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="inline-flex items-center justify-center rounded-full bg-ink text-white border-2 border-ink px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.04em] hover:bg-coral hover:text-ink transition-all duration-200 shadow-[2px_2px_0px_#7AA9F4]"
          >
            Let&apos;s Collaborate
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden items-center gap-2.5">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="inline-flex items-center justify-center rounded-full bg-ink text-cream px-3.5 py-2 text-[12px] font-medium"
          >
            Collaborate
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/80 border border-blushPink/60 text-ink shadow-sm"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile slide-down drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="lg:hidden bg-cream/95 backdrop-blur-xl border-b border-blushPink/50 shadow-soft"
          >
            <div className="px-6 py-6 flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="py-3 text-[16px] font-medium text-ink/85 hover:text-ink border-b border-blushPink/30 last:border-b-0 flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="text-[#F47C7C] text-sm">→</span>
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                className="mt-4 inline-flex items-center justify-center rounded-full bg-ink text-cream px-5 py-3 text-[14px] font-medium"
              >
                Let&apos;s Collaborate ♡
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
