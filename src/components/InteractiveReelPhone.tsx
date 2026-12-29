"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Camera,
  ChevronDown,
  ChevronUp,
  Clapperboard,
  Home,
  Pause,
  Play,
  PlusSquare,
  Search,
  Volume2,
  VolumeX,
} from "lucide-react";
import { ReelEntry, SITE_CONFIG } from "@/data/portfolioConfig";
import ReelItem from "./ReelItem";
import { AvatarMonogram } from "./DecorativeElements";

const AUTO_SCROLL_MS = 4800;

interface InteractiveReelPhoneProps {
  reels: ReelEntry[];
  isLightboxOpen?: boolean;
  onOpenLightbox: (reel: ReelEntry) => void;
}

export default function InteractiveReelPhone({
  reels,
  isLightboxOpen = false,
  onOpenLightbox,
}: InteractiveReelPhoneProps) {
  const feedRef = useRef<HTMLDivElement | null>(null);
  const itemNodesRef = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [autoScrollEnabled, setAutoScrollEnabled] = useState(true);
  const [isTouchingFeed, setIsTouchingFeed] = useState(false);
  const [autoProgress, setAutoProgress] = useState(0);
  const activeIndexRef = useRef(0);
  const wheelLockRef = useRef(false);
  const progressStartRef = useRef<number>(Date.now());

  const autoScrollActive =
    autoScrollEnabled && !isTouchingFeed && !isLightboxOpen && reels.length > 1;

  useEffect(() => {
    activeIndexRef.current = activeIndex;
    progressStartRef.current = Date.now();
    setAutoProgress(0);
  }, [activeIndex]);

  // Subtle 3D tilt driven by pointer movement on desktop (does NOT pause auto-scroll!)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 22 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 3]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -3]);

  const registerNode = useCallback((index: number, node: HTMLDivElement | null) => {
    itemNodesRef.current[index] = node;
  }, []);

  // Active reel detection via IntersectionObserver
  useEffect(() => {
    const rootEl = feedRef.current;
    if (!rootEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      {
        root: rootEl,
        threshold: [0.55, 0.8],
      }
    );

    itemNodesRef.current.forEach((node) => {
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, [reels.length]);

  const scrollToReel = useCallback(
    (nextIndex: number) => {
      const total = reels.length;
      if (total === 0) return;
      const bounded = ((nextIndex % total) + total) % total;
      const rootEl = feedRef.current;
      if (!rootEl) return;
      rootEl.scrollTo({
        top: bounded * rootEl.clientHeight,
        behavior: "smooth",
      });
      setActiveIndex(bounded);
      progressStartRef.current = Date.now();
      setAutoProgress(0);
    },
    [reels.length]
  );

  // Guaranteed auto-scroll timer (works reliably even with Instagram iframe embeds!)
  useEffect(() => {
    if (!autoScrollActive) return;

    progressStartRef.current = Date.now();
    const tick = window.setInterval(() => {
      const elapsed = Date.now() - progressStartRef.current;
      const pct = Math.min((elapsed / AUTO_SCROLL_MS) * 100, 100);
      setAutoProgress(pct);

      if (elapsed >= AUTO_SCROLL_MS) {
        progressStartRef.current = Date.now();
        setAutoProgress(0);
        scrollToReel(activeIndexRef.current + 1);
      }
    }, 80);

    return () => window.clearInterval(tick);
  }, [autoScrollActive, scrollToReel]);

  // Prevent wheel scrolling inside the phone from scrolling the entire webpage
  useEffect(() => {
    const el = feedRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 6) return;
      e.preventDefault();
      e.stopPropagation();

      if (wheelLockRef.current) return;
      wheelLockRef.current = true;

      if (e.deltaY > 0) {
        scrollToReel(activeIndexRef.current + 1);
      } else {
        scrollToReel(activeIndexRef.current - 1);
      }

      window.setTimeout(() => {
        wheelLockRef.current = false;
      }, 420);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [scrollToReel]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      className="relative flex flex-col items-center justify-center perspective-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ambient soft pastel aura behind the phone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle_at_center,rgba(244,200,216,0.48)_0%,rgba(233,226,248,0.38)_46%,transparent_72%)] blur-2xl"
      />

      {/* Clean phone row with external side stepper buttons (zero bezel overlap!) */}
      <div className="relative flex items-center gap-3">
        <div className="animate-float-slow">
          <motion.div
            style={{
              rotateY,
              rotateX,
              transformStyle: "preserve-3d",
            }}
            className="relative"
          >
            {/* Hardware side buttons */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -left-[3px] top-[90px] w-[3px] h-[22px] rounded-l-sm bg-gradient-to-b from-[#665564] to-[#2B222A]"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -left-[3px] top-[126px] w-[3px] h-[40px] rounded-l-sm bg-gradient-to-b from-[#665564] to-[#2B222A]"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -left-[3px] top-[176px] w-[3px] h-[40px] rounded-l-sm bg-gradient-to-b from-[#665564] to-[#2B222A]"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -right-[3px] top-[146px] w-[3px] h-[58px] rounded-r-sm bg-gradient-to-b from-[#665564] to-[#2B222A]"
            />

            {/* Outer iPhone Chassis — sleek full-screen reel frame */}
            <div className="iphone-frame relative w-[280px] h-[494px] sm:w-[292px] sm:h-[504px] rounded-[42px] p-[8px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[42px] border border-white/15"
              />

              {/* Screen Glass */}
              <div className="relative w-full h-full rounded-[34px] overflow-hidden bg-[#141016]">
                {/* Dynamic Island */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[8px] left-1/2 -translate-x-1/2 z-40 w-[76px] h-[20px] rounded-full bg-[#09070A] flex items-center justify-end pr-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
                >
                  <span className="w-2 h-2 rounded-full bg-[#1E1A2A] ring-1 ring-white/10" />
                </div>

                {/* High-contrast dark frosted Top Reels Bar (always crisp & readable!) */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-[58px] z-30 bg-[#120D14]/95 backdrop-blur-md border-b border-white/10 flex items-end justify-between px-4 pb-2 text-white">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="text-[14px] font-semibold tracking-tight leading-none">
                      Reels
                    </span>
                    <span className="text-[10.5px] text-[#FFE8E8]/80 font-normal truncate">
                      @{SITE_CONFIG.instagramUsername}
                    </span>
                  </div>
                  <div className="pointer-events-auto flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setIsMuted((prev) => !prev)}
                      aria-label={isMuted ? "Unmute reels" : "Mute reels"}
                      className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/25 transition-colors"
                    >
                      {isMuted ? (
                        <VolumeX className="w-3.5 h-3.5" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <a
                      href={SITE_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open Sara's Instagram"
                      className="hover:opacity-80 transition-opacity"
                    >
                      <Camera className="w-[16px] h-[16px]" strokeWidth={1.9} />
                    </a>
                  </div>
                </div>

                {/* Vertical Scroll-Snap Reels Container */}
                <div
                  ref={feedRef}
                  role="region"
                  aria-label="Interactive Instagram Reels Feed"
                  tabIndex={0}
                  onTouchStart={() => setIsTouchingFeed(true)}
                  onTouchEnd={() => {
                    window.setTimeout(() => setIsTouchingFeed(false), 1800);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      scrollToReel(activeIndex + 1);
                    } else if (e.key === "ArrowUp") {
                      e.preventDefault();
                      scrollToReel(activeIndex - 1);
                    }
                  }}
                  className="reel-snap-feed no-scrollbar w-full h-full overflow-y-scroll flex flex-col focus:outline-none"
                >
                  {reels.map((reel, idx) => (
                    <ReelItem
                      key={reel.id}
                      reel={reel}
                      index={idx}
                      total={reels.length}
                      isActive={idx === activeIndex}
                      isMuted={isMuted}
                      autoScrollActive={autoScrollActive}
                      onAdvance={() => scrollToReel(activeIndexRef.current + 1)}
                      onToggleMute={() => setIsMuted((prev) => !prev)}
                      onOpenLightbox={onOpenLightbox}
                      registerNode={registerNode}
                    />
                  ))}
                </div>

                {/* Smooth Auto-scroll Progress Bar */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-[44px] h-[2.5px] bg-white/15 z-30"
                >
                  <div
                    className="h-full bg-gradient-to-r from-[#FFE8E8] via-[#7AA9F4] to-[#F47C7C] transition-[width] duration-100 ease-linear"
                    style={{ width: `${autoProgress}%` }}
                  />
                </div>

                {/* Dark Instagram-style Bottom Navigation Bar */}
                <div className="absolute inset-x-0 bottom-0 h-[44px] z-30 bg-[#120D14] border-t border-white/10 flex items-center justify-around px-3 text-white/75">
                  <a
                    href="#home"
                    aria-label="Home"
                    className="p-1 hover:text-white transition-colors"
                  >
                    <Home className="w-[17px] h-[17px]" strokeWidth={1.75} />
                  </a>
                  <a
                    href="#content"
                    aria-label="Browse content gallery"
                    className="p-1 hover:text-white transition-colors"
                  >
                    <Search className="w-[17px] h-[17px]" strokeWidth={1.75} />
                  </a>
                  <a
                    href="#contact"
                    aria-label="Collaborate with Sara"
                    className="p-1 hover:text-white transition-colors"
                  >
                    <PlusSquare className="w-[17px] h-[17px]" strokeWidth={1.75} />
                  </a>
                  <button
                    type="button"
                    onClick={() => scrollToReel(activeIndex + 1)}
                    aria-label="Next reel"
                    className="p-1 text-white relative"
                  >
                    <Clapperboard className="w-[17px] h-[17px]" strokeWidth={2.1} />
                    <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#7AA9F4]" />
                  </button>
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Sara's Instagram profile"
                    className="p-0.5"
                  >
                    <div className="scale-[0.72] origin-center">
                      <AvatarMonogram
                        size="sm"
                        imageUrl={SITE_CONFIG.profileImageUrl}
                        alt={SITE_CONFIG.fullName}
                      />
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean side stepper buttons placed cleanly outside the phone bezel */}
        <div className="hidden md:flex flex-col gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollToReel(activeIndex - 1)}
            aria-label="Previous reel"
            className="w-8 h-8 rounded-full bg-white border-2 border-ink flex items-center justify-center text-ink shadow-[2px_2px_0px_#2F2B2E] hover:bg-skySoft transition-colors"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollToReel(activeIndex + 1)}
            aria-label="Next reel"
            className="w-8 h-8 rounded-full bg-white border-2 border-ink flex items-center justify-center text-ink shadow-[2px_2px_0px_#2F2B2E] hover:bg-skySoft transition-colors"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Clean control bar directly beneath the phone (counter + auto-scroll + dots) */}
      <div className="mt-3 flex flex-col items-center gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-white border-2 border-ink px-2.5 py-0.5 text-[11px] font-bold text-ink tabular-nums shadow-[2px_2px_0px_#2F2B2E]">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(reels.length).padStart(2, "0")}
          </span>

          <button
            type="button"
            onClick={() => setAutoScrollEnabled((prev) => !prev)}
            aria-label={
              autoScrollEnabled
                ? "Pause automatic reel scrolling"
                : "Resume automatic reel scrolling"
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-white border-2 border-ink px-3 py-0.5 text-[11px] font-bold text-ink hover:bg-skySoft transition-colors shadow-[2px_2px_0px_#2F2B2E]"
          >
            {autoScrollEnabled ? (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-[#F47C7C] animate-pulse" />
                <span>Auto-scroll</span>
                <Pause className="w-2.5 h-2.5 text-[#5C5256]" />
              </>
            ) : (
              <>
                <Play className="w-2.5 h-2.5 text-[#5C5256] fill-[#5C5256]" />
                <span>Paused</span>
              </>
            )}
          </button>
        </div>

        {/* Dot progress pills */}
        <div aria-label="Reel selector" className="flex items-center gap-1.5">
          {reels.map((r, idx) => (
            <button
              key={r.id}
              type="button"
              onClick={() => scrollToReel(idx)}
              aria-label={`Jump to reel ${idx + 1}: ${r.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? "w-6 bg-white border border-ink/40"
                  : "w-1.5 bg-ink/40 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
