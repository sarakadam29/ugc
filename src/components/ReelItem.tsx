"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Bookmark,
  ExternalLink,
  Heart,
  Maximize2,
  MessageCircle,
  Music2,
  Play,
  Send,
  Volume2,
  VolumeX,
} from "lucide-react";
import { ReelEntry, SITE_CONFIG } from "@/data/portfolioConfig";
import {
  AvatarMonogram,
  SparkleIcon,
  getReelMoodStyles,
} from "./DecorativeElements";
import { getInstagramEmbedUrl } from "@/lib/instagram";

interface ReelItemProps {
  reel: ReelEntry;
  index: number;
  total: number;
  isActive: boolean;
  isMuted: boolean;
  autoScrollActive: boolean;
  onAdvance: () => void;
  onToggleMute: () => void;
  onOpenLightbox: (reel: ReelEntry) => void;
  registerNode: (index: number, node: HTMLDivElement | null) => void;
}

export default function ReelItem({
  reel,
  index,
  isActive,
  isMuted,
  autoScrollActive,
  onAdvance,
  onToggleMute,
  onOpenLightbox,
  registerNode,
}: ReelItemProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [expandedCaption, setExpandedCaption] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  const mood = getReelMoodStyles(reel.visualMood);
  const hasVideo = Boolean(reel.videoUrl);
  const officialEmbedUrl = !hasVideo
    ? getInstagramEmbedUrl(reel.embedUrl || reel.instagramUrl)
    : null;

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !hasVideo) return;

    vid.muted = isMuted;

    if (isActive && isPlaying) {
      const playPromise = vid.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => setIsPlaying(false));
      }
    } else {
      vid.pause();
      if (!isActive) {
        vid.currentTime = 0;
      }
    }
  }, [isActive, isMuted, isPlaying, hasVideo]);

  useEffect(() => {
    if (isActive) {
      setIsPlaying(true);
    } else {
      setExpandedCaption(false);
    }
  }, [isActive]);

  const handleSurfaceClick = () => {
    setIsPlaying((prev) => !prev);
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = reel.instagramUrl || SITE_CONFIG.instagramUrl;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
      }
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 1800);
    } catch {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div
      ref={(el) => registerNode(index, el)}
      data-index={index}
      className="reel-snap-item relative w-full h-full shrink-0 overflow-hidden bg-[#141016] select-none"
    >
      {/* Full-screen Video OR Cropped Official Instagram Reel Embed OR Placeholder */}
      {hasVideo ? (
        <div
          role="button"
          tabIndex={0}
          aria-label={`${isPlaying ? "Pause" : "Play"} reel: ${reel.title}`}
          onClick={handleSurfaceClick}
          onKeyDown={(e) => {
            if (e.key === " " || e.key === "Enter") {
              e.preventDefault();
              handleSurfaceClick();
            }
          }}
          className="absolute inset-0 cursor-pointer"
        >
          <video
            ref={videoRef}
            src={reel.videoUrl!}
            poster={reel.thumbnailUrl || undefined}
            playsInline
            loop={!autoScrollActive}
            muted={isMuted}
            preload={index <= 1 ? "metadata" : "none"}
            onEnded={() => {
              if (autoScrollActive) onAdvance();
            }}
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
          />
          {!isPlaying && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-black/45 backdrop-blur-md border border-white/25 flex items-center justify-center text-white">
                <Play className="w-5 h-5 fill-white ml-0.5" />
              </div>
            </div>
          )}
        </div>
      ) : officialEmbedUrl ? (
        /* Crop Instagram's white top header & bottom chrome so ONLY the pure video fills the screen */
        <div className="relative w-full h-full bg-[#141016] pt-[58px] pb-[44px] flex flex-col">
          {/* Cropped Video Window */}
          <div className="relative flex-1 w-full overflow-hidden bg-[#141016]">
            <iframe
              src={officialEmbedUrl}
              title={reel.title}
              scrolling="no"
              className="border-0 bg-[#141016] absolute left-1/2"
              style={{
                width: "328px",
                height: "600px",
                top: "-54px",
                transform: "translateX(-50%) scale(0.845)",
                transformOrigin: "top center",
              }}
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              loading={index <= 1 ? "eager" : "lazy"}
            />

            {/* Soft dark bottom mask covering any white IG footer line inside the cropped viewport */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[78px] bg-gradient-to-t from-[#141016] via-[#141016]/95 to-transparent z-10"
            />

            {/* Sleek dark-mode Reels overlay caption strip sitting cleanly at bottom */}
            <div className="absolute inset-x-3 bottom-2.5 z-20 flex items-center justify-between gap-2 text-white">
              <div className="flex items-center gap-2 min-w-0">
                <div className="scale-[0.82] origin-left shrink-0">
                  <AvatarMonogram
                    size="sm"
                    imageUrl={SITE_CONFIG.profileImageUrl}
                    alt={SITE_CONFIG.fullName}
                  />
                </div>
                <div className="min-w-0 -ml-1">
                  <p className="text-[11.5px] font-semibold leading-tight truncate">
                    @{SITE_CONFIG.instagramUsername}
                  </p>
                  <p className="text-[10px] text-[#FFE8E8]/75 truncate">
                    {reel.category}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(reel)}
                  aria-label={`Expand ${reel.title}`}
                  className="inline-flex items-center gap-1 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 px-2.5 py-1 text-[10px] font-medium text-white transition-colors"
                >
                  <Maximize2 className="w-2.5 h-2.5" />
                  <span>Full</span>
                </button>
                <a
                  href={reel.instagramUrl || SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Watch on Instagram"
                  className="inline-flex items-center gap-1 rounded-full bg-[#F47C7C]/85 hover:bg-[#F47C7C] px-2.5 py-1 text-[10px] font-medium text-white transition-colors"
                >
                  <span>IG</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div
          role="button"
          tabIndex={0}
          aria-label={`${isPlaying ? "Pause" : "Play"} reel: ${reel.title}`}
          onClick={handleSurfaceClick}
          className={`relative w-full h-full bg-gradient-to-br ${mood.bg} overflow-hidden cursor-pointer`}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center px-5 pb-20 pt-16 text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-2.5 py-0.5 text-[9.5px] font-medium uppercase tracking-[0.14em] text-white/95 mb-3">
              <SparkleIcon className="w-2.5 h-2.5" color="#FFE8E8" />
              <span>{reel.category}</span>
            </div>
            <h3 className="font-serif italic text-[21px] leading-[1.18] text-white">
              {reel.hookPreview}
            </h3>
          </div>
        </div>
      )}

      {/* Right-side Instagram-style action rail (local videos only so IG embeds stay crisp) */}
      {!officialEmbedUrl && (
        <>
          <div className="absolute right-2.5 bottom-14 z-20 flex flex-col items-center gap-3 text-white">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsLiked((prev) => !prev);
              }}
              aria-label={isLiked ? "Unlike reel" : "Like reel"}
              className="flex flex-col items-center gap-0.5"
            >
              <motion.div whileTap={{ scale: 0.78 }}>
                <Heart
                  className={`w-[21px] h-[21px] drop-shadow ${
                    isLiked ? "fill-[#F4A6C1] text-[#F4A6C1]" : "text-white"
                  }`}
                  strokeWidth={1.85}
                />
              </motion.div>
              <span className="text-[9px] font-medium text-white/90">
                {reel.likesLabel || (isLiked ? "Liked" : "Like")}
              </span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenLightbox(reel);
              }}
              aria-label="Open reel preview"
              className="flex flex-col items-center gap-0.5"
            >
              <MessageCircle className="w-[20px] h-[20px]" strokeWidth={1.85} />
              <span className="text-[9px] font-medium text-white/90">View</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              aria-label="Copy reel link"
              className="flex flex-col items-center gap-0.5"
            >
              <Send className="w-[19px] h-[19px] -rotate-12" strokeWidth={1.85} />
              <span className="text-[9px] font-medium text-white/90">
                {shareCopied ? "Copied" : "Share"}
              </span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsSaved((prev) => !prev);
              }}
              aria-label={isSaved ? "Remove bookmark" : "Save reel"}
              className="flex flex-col items-center gap-0.5"
            >
              <Bookmark
                className={`w-[19px] h-[19px] ${
                  isSaved ? "fill-white text-white" : "text-white"
                }`}
                strokeWidth={1.85}
              />
              <span className="text-[9px] font-medium text-white/90">
                {isSaved ? "Saved" : "Save"}
              </span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleMute();
              }}
              aria-label={isMuted ? "Unmute video" : "Mute video"}
              className="w-7 h-7 rounded-full bg-black/40 border border-white/25 flex items-center justify-center text-white"
            >
              {isMuted ? (
                <VolumeX className="w-3.5 h-3.5" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          <div className="absolute left-3 right-12 bottom-[56px] z-20 text-white">
            <div className="flex items-center gap-2 mb-1">
              <AvatarMonogram
                size="sm"
                imageUrl={SITE_CONFIG.profileImageUrl}
                alt={SITE_CONFIG.fullName}
              />
              <span className="text-[11px] font-semibold">
                @{SITE_CONFIG.instagramUsername}
              </span>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setExpandedCaption((prev) => !prev);
              }}
              className="text-left block w-full"
            >
              <p
                className={`text-[10.5px] text-white/85 leading-[1.35] ${
                  expandedCaption ? "" : "line-clamp-2"
                }`}
              >
                {reel.caption}
              </p>
            </button>
            <div className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-black/35 px-2 py-0.5 text-[9px] text-white/90">
              <Music2 className="w-2.5 h-2.5 text-[#FFE8E8]" />
              <span className="truncate max-w-[140px]">{reel.audioTitle}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
