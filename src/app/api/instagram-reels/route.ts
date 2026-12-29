import { NextResponse } from "next/server";
import { ReelEntry, SITE_CONFIG } from "@/data/portfolioConfig";

interface GraphMediaItem {
  id: string;
  caption?: string;
  media_type: "VIDEO" | "IMAGE" | "CAROUSEL_ALBUM";
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp?: string;
}

const MOODS: ReelEntry["visualMood"][] = [
  "plum",
  "lavender",
  "blush",
  "rose",
  "berry",
  "cream",
];

function extractTitle(caption?: string): string {
  if (!caption) return "Instagram Reel";
  const firstLine = caption.split("\n")[0].trim();
  const clean = firstLine.replace(/#\S+/g, "").trim();
  if (!clean) return "Instagram Reel";
  return clean.length > 52 ? `${clean.slice(0, 49).trim()}...` : clean;
}

/**
 * Official Meta Instagram Graph API endpoint (no scraping).
 * Set INSTAGRAM_ACCESS_TOKEN in .env.local to automatically sync live Reels
 * from @s4ra.studio (requires a Business or Creator Instagram account token).
 */
export async function GET() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;

  if (!token) {
    return NextResponse.json({
      configured: false,
      source: "placeholder",
      username: SITE_CONFIG.instagramUsername,
      reels: [],
    });
  }

  try {
    const fields =
      "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";
    const apiUrl = `https://graph.instagram.com/me/media?fields=${fields}&limit=12&access_token=${encodeURIComponent(
      token
    )}`;

    const res = await fetch(apiUrl, { next: { revalidate: 900 } });
    if (!res.ok) {
      return NextResponse.json(
        {
          configured: true,
          source: "error",
          error: `Instagram API returned status ${res.status}`,
          reels: [],
        },
        { status: 200 }
      );
    }

    const payload = (await res.json()) as { data?: GraphMediaItem[] };
    const media = (payload.data || []).filter(
      (item) => item.media_type === "VIDEO" && item.media_url
    );

    const reels: ReelEntry[] = media.map((item, idx) => {
      const title = extractTitle(item.caption);
      return {
        id: item.id,
        title,
        category: "AI Tools",
        caption: item.caption || `Watch more on @${SITE_CONFIG.instagramUsername}`,
        audioTitle: `Original Audio · @${SITE_CONFIG.instagramUsername}`,
        videoUrl: item.media_url || null,
        thumbnailUrl: item.thumbnail_url || null,
        instagramUrl: item.permalink || SITE_CONFIG.instagramUrl,
        views: null,
        likesLabel: null,
        duration: "Reel",
        hookPreview: title,
        visualMood: MOODS[idx % MOODS.length],
      };
    });

    return NextResponse.json({
      configured: true,
      source: "instagram-graph-api",
      username: SITE_CONFIG.instagramUsername,
      reels,
    });
  } catch {
    return NextResponse.json(
      {
        configured: true,
        source: "error",
        error: "Unable to reach Instagram Graph API",
        reels: [],
      },
      { status: 200 }
    );
  }
}
