"use client";

import React from "react";

export function SparkleIcon({
  className = "w-4 h-4",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 1L14.2 8.2L21.5 5.5L16.5 11L23 13.5L16 14.8L18.5 22L12 16.5L5.5 22L8 14.8L1 13.5L7.5 11L2.5 5.5L9.8 8.2L12 1Z"
        fill={color}
      />
    </svg>
  );
}

export function PosterStarburst({
  className = "w-14 h-14",
  color = "#FFFFFF",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M50 2L59.5 28L85 15L72 40.5L98 50L72 59.5L85 85L59.5 72L50 98L40.5 72L15 85L28 59.5L2 50L28 40.5L15 15L40.5 28L50 2Z"
        fill={color}
      />
    </svg>
  );
}

export function TinyStarIcon({
  className = "w-3 h-3",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M10 1L11.6 8.4L19 10L11.6 11.6L10 19L8.4 11.6L1 10L8.4 8.4L10 1Z"
        stroke={color}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function EditorialHeartIcon({
  className = "w-4 h-4",
  filled = false,
}: {
  className?: string;
  filled?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 20.5C12 20.5 4 15.2 4 9.2C4 6.4 6.2 4.3 8.8 4.3C10.3 4.3 11.5 5 12 6.1C12.5 5 13.7 4.3 15.2 4.3C17.8 4.3 20 6.4 20 9.2C20 15.2 12 20.5 12 20.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AvatarMonogram({
  size = "md",
  imageUrl,
  alt = "Sara profile photo",
}: {
  size?: "sm" | "md" | "lg";
  imageUrl?: string | null;
  alt?: string;
}) {
  const dimensions =
    size === "sm"
      ? "w-8 h-8 text-sm"
      : size === "lg"
      ? "w-14 h-14 text-2xl"
      : "w-10 h-10 text-base";

  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        className={`${dimensions} rounded-full object-cover ring-2 ring-white/80 shrink-0`}
      />
    );
  }

  return (
    <div
      aria-label={alt}
      className={`${dimensions} rounded-full bg-gradient-to-br from-[#F47C7C] via-[#DFECFF] to-[#7AA9F4] flex items-center justify-center font-serif italic font-semibold text-[#29242B] ring-2 ring-white/85 shrink-0 select-none`}
    >
      S
    </div>
  );
}

export function getReelMoodStyles(
  mood: "blush" | "lavender" | "plum" | "cream" | "rose" | "berry"
) {
  switch (mood) {
    case "plum":
      return {
        bg: "from-[#2E2233] via-[#4A3248] to-[#5C5256]",
        orbA: "bg-[#7AA9F4]/35",
        orbB: "bg-[#DFECFF]/30",
        pill: "bg-white/15 text-white border-white/25",
        isLight: false,
      };
    case "lavender":
      return {
        bg: "from-[#2F2A42] via-[#534678] to-[#A495CE]",
        orbA: "bg-[#FFE8E8]/35",
        orbB: "bg-[#DFECFF]/35",
        pill: "bg-white/15 text-white border-white/25",
        isLight: false,
      };
    case "blush":
      return {
        bg: "from-[#3B2630] via-[#7A4A60] to-[#D99BB3]",
        orbA: "bg-[#FFF9F5]/30",
        orbB: "bg-[#F47C7C]/35",
        pill: "bg-white/15 text-white border-white/25",
        isLight: false,
      };
    case "rose":
      return {
        bg: "from-[#35232E] via-[#6D415A] to-[#C98DA9]",
        orbA: "bg-[#DFECFF]/30",
        orbB: "bg-[#FFE8E8]/30",
        pill: "bg-white/15 text-white border-white/25",
        isLight: false,
      };
    case "berry":
      return {
        bg: "from-[#261E2C] via-[#4E355B] to-[#986C9F]",
        orbA: "bg-[#7AA9F4]/30",
        orbB: "bg-[#FFF9F5]/25",
        pill: "bg-white/15 text-white border-white/25",
        isLight: false,
      };
    case "cream":
    default:
      return {
        bg: "from-[#3D3138] via-[#755C69] to-[#D2B0BD]",
        orbA: "bg-[#FFF9F5]/35",
        orbB: "bg-[#DFECFF]/30",
        pill: "bg-white/15 text-white border-white/25",
        isLight: false,
      };
  }
}
