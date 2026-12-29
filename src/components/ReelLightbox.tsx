"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { ReelEntry, SITE_CONFIG } from "@/data/portfolioConfig";
import {
  AvatarMonogram,
  SparkleIcon,
  getReelMoodStyles,
} from "./DecorativeElements";
import { getInstagramEmbedUrl } from "@/lib/instagram";

interface ReelLightboxProps {
  reel: ReelEntry | null;
  reels: ReelEntry[];
  onClose: () => void;
  onSelectReel: (reel: ReelEntry) => void;
}

export default function ReelLightbox({
  reel,
  reels,
  onClose,
  onSelectReel,
}: ReelLightboxProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);

  const currentIndex = reel ? reels.findIndex((r) => r.id === reel.id) : -1;

  useEffect(() => {
    if (!reel) return;
    setIsPlaying(true);
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && currentIndex < reels.length - 1) {
        onSelectReel(reels[currentIndex + 1]);
      }
      if (e.key === "ArrowLeft" && currentIndex > 0) {
        onSelectReel(reels[currentIndex - 1]);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [reel, currentIndex, reels, onClose, onSelectReel]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !reel?.videoUrl) return;
    vid.muted = isMuted;
    if (isPlaying) {
      vid.play().catch(() => setIsPlaying(false));
    } else {
      vid.pause();
    }
  }, [reel, isPlaying, isMuted]);

  return (
    <AnimatePresence>
      {reel && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview reel: ${reel.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] bg-[#1D1620]/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video preview"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Prev / Next arrows on desktop */}
          {currentIndex > 0 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectReel(reels[currentIndex - 1]);
              }}
              aria-label="Previous reel"
              className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          {currentIndex < reels.length - 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectReel(reels[currentIndex + 1]);
              }}
              aria-label="Next reel"
              className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          {/* Main Lightbox Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[32px] bg-cream shadow-2xl grid grid-cols-1 md:grid-cols-12"
          >
            {/* Left: Vertical 9:16 Video / Placeholder */}
            <div className="md:col-span-6 bg-[#1C1520] relative aspect-[9/14] md:aspect-auto md:min-h-[540px] flex items-center justify-center overflow-hidden">
              {reel.videoUrl ? (
                <>
                  <video
                    ref={videoRef}
                    src={reel.videoUrl}
                    poster={reel.thumbnailUrl || undefined}
                    playsInline
                    loop
                    controls
                    muted={isMuted}
                    className="w-full h-full object-cover max-h-[75vh] md:max-h-[86vh]"
                  />
                  <button
                    type="button"
                    onClick={() => setIsMuted((prev) => !prev)}
                    aria-label={isMuted ? "Unmute" : "Mute"}
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/45 text-white border border-white/20 flex items-center justify-center"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                </>
              ) : getInstagramEmbedUrl(reel.embedUrl || reel.instagramUrl) ? (
                <iframe
                  src={getInstagramEmbedUrl(reel.embedUrl || reel.instagramUrl)!}
                  title={reel.title}
                  className="w-full h-full min-h-[520px] border-0 bg-white"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                />
              ) : (
                <LightboxPlaceholder
                  reel={reel}
                  isPlaying={isPlaying}
                  onTogglePlay={() => setIsPlaying((prev) => !prev)}
                />
              )}
            </div>

            {/* Right: Editorial Details */}
            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="flex items-center gap-2.5">
                    <AvatarMonogram
                      size="md"
                      imageUrl={SITE_CONFIG.profileImageUrl}
                      alt={SITE_CONFIG.fullName}
                    />
                    <div>
                      <p className="text-[14px] font-semibold text-ink leading-tight">
                        {SITE_CONFIG.fullName}
                      </p>
                      <p className="text-[12px] text-mutedInk">
                        @{SITE_CONFIG.instagramUsername}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-babyPink border border-blushPink/60 px-3 py-1 text-[11px] font-medium text-[#5C5256]">
                    {String(currentIndex + 1).padStart(2, "0")} /{" "}
                    {String(reels.length).padStart(2, "0")}
                  </span>
                </div>

                <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E25E61] mb-2">
                  {reel.category}
                </span>

                <h3 className="font-serif text-[28px] sm:text-[32px] font-medium leading-[1.12] text-ink">
                  {reel.title}
                </h3>

                <p className="mt-4 text-[15px] leading-[1.7] text-mutedInk">
                  {reel.caption}
                </p>

                <div className="mt-6 rounded-2xl bg-babyPink/60 border border-blushPink/50 p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E25E61] mb-1">
                    Opening Hook
                  </p>
                  <p className="font-serif italic text-[18px] text-ink leading-snug">
                    &ldquo;{reel.hookPreview}&rdquo;
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 text-[12px]">
                  <span className="rounded-full bg-softLavender/70 px-3 py-1 text-ink/85">
                    Duration: {reel.duration}
                  </span>
                  {reel.views && (
                    <span className="rounded-full bg-pastelPink/80 px-3 py-1 text-ink/85">
                      {reel.views}
                    </span>
                  )}
                  {!reel.videoUrl &&
                    !getInstagramEmbedUrl(reel.embedUrl || reel.instagramUrl) && (
                      <span className="rounded-full bg-white border border-dashed border-blushPink px-3 py-1 text-mutedInk">
                        Placeholder · Add reel video
                      </span>
                    )}
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-pastelPink flex flex-col sm:flex-row gap-3">
                <a
                  href={reel.instagramUrl || SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-ink text-cream px-5 py-3 text-[13.5px] font-medium hover:bg-[#3F3443] transition-colors"
                >
                  <span>Watch on Instagram</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center justify-center rounded-full bg-white border border-blushPink text-ink px-5 py-3 text-[13.5px] font-medium hover:bg-babyPink transition-colors"
                >
                  Request Similar Style
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function LightboxPlaceholder({
  reel,
  isPlaying,
  onTogglePlay,
}: {
  reel: ReelEntry;
  isPlaying: boolean;
  onTogglePlay: () => void;
}) {
  const mood = getReelMoodStyles(reel.visualMood);

  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br ${mood.bg} flex flex-col items-center justify-center p-8 text-center text-white`}
    >
      <motion.div
        animate={isPlaying ? { scale: [1, 1.15, 1] } : { scale: 1 }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute top-12 right-8 w-44 h-44 rounded-full blur-3xl ${mood.orbA}`}
      />
      <div className="relative z-10 flex flex-col items-center">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-3 py-1 text-[10.5px] uppercase tracking-[0.14em] mb-5">
          <SparkleIcon className="w-3 h-3" color="#FFE8E8" />
          <span>Video Placeholder</span>
        </div>

        <p className="font-serif italic text-[28px] leading-[1.18] max-w-xs">
          {reel.hookPreview}
        </p>

        <button
          type="button"
          onClick={onTogglePlay}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 px-5 py-2.5 text-[13px] font-medium transition-colors"
        >
          {isPlaying ? (
            <>
              <Pause className="w-4 h-4 fill-white" />
              <span>Pause preview motion</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-white" />
              <span>Resume preview motion</span>
            </>
          )}
        </button>

        <p className="mt-5 text-[12px] text-white/70 max-w-xs">
          Add your real vertical video at{" "}
          <code className="bg-black/25 px-1.5 py-0.5 rounded">
            /public/videos/{reel.id}.mp4
          </code>{" "}
          and set <code className="bg-black/25 px-1.5 py-0.5 rounded">videoUrl</code>.
        </p>
      </div>
    </div>
  );
}
