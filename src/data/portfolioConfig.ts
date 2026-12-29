export type ReelCategory =
  | "AI Tools"
  | "Tech Tutorials"
  | "App Demonstrations"
  | "Website Experiments"
  | "Creative Technology"
  | "AI Automation";

export interface ReelEntry {
  /** Unique identifier used for keys and lightbox selection */
  id: string;
  /** Short, catchy reel title displayed in the gallery and lightbox */
  title: string;
  /** Category filter tag */
  category: ReelCategory;
  /** Short Instagram-style caption shown inside the iPhone overlay */
  caption: string;
  /** Optional audio track label for the Reels bottom marquee */
  audioTitle: string;
  /**
   * Local video file path inside /public, e.g. "/videos/reel-01.mp4".
   * Leave as null to display the clearly labelled editorial placeholder.
   */
  videoUrl: string | null;
  /**
   * Optional poster / thumbnail image inside /public, e.g. "/thumbnails/reel-01.jpg".
   * Leave as null to show the bespoke placeholder cover.
   */
  thumbnailUrl: string | null;
  /** Direct link to the original Instagram Reel (falls back to profile URL when empty) */
  instagramUrl: string;
  /**
   * Optional public Instagram Reel shortcode or URL (e.g. "https://www.instagram.com/reel/CxYz123/")
   * to render Instagram's official embed iframe when videoUrl is null.
   */
  embedUrl?: string | null;
  /**
   * Optional verified view count (e.g. "2.4K views" or "1,280").
   * Strictly leave null until real numbers are available — never invented.
   */
  views: string | null;
  /**
   * Optional verified like count label (e.g. "124").
   * Leave null until real numbers are available.
   */
  likesLabel: string | null;
  /** Optional duration badge shown on gallery cards */
  duration: string;
  /** Short hook line shown inside the placeholder preview & editorial card */
  hookPreview: string;
  /** Visual palette hint for placeholder reels (pastel editorial moods) */
  visualMood: "blush" | "lavender" | "plum" | "cream" | "rose" | "berry";
}

export interface InsightMetric {
  id: string;
  label: string;
  subtitle: string;
  /** Real verified metric (e.g. "12.4K"). Leave null until provided. */
  value: string | null;
  /** Date range label once real data is entered (e.g. "Last 30 days") */
  period: string;
  placeholderNote: string;
}

export interface InsightScreenshot {
  id: string;
  title: string;
  caption: string;
  /**
   * Local screenshot path inside /public, e.g. "/insights/reach-overview.png".
   * Leave null to show a clearly labelled upload placeholder.
   */
  imageUrl: string | null;
  /** Suggested filename Sara can drop into /public/insights/ */
  suggestedFile: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverableHint: string;
  icon: "video" | "megaphone" | "sparkles" | "book" | "pen" | "scissors";
  accent: "pink" | "lavender" | "cream";
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  highlight?: string;
}

export const SITE_CONFIG = {
  brandName: "SARA",
  fullName: "Sara",
  role: "AI & Tech UGC Creator",
  instagramUsername: "s4ra.studio",
  instagramUrl: "https://www.instagram.com/s4ra.studio/?hl=en",
  email: "hello@sara-ugc.com",
  /**
   * Drop your square profile photo at /public/sara-avatar.jpg and update this path.
   * Leave null to render the clean editorial "S" monogram badge.
   */
  profileImageUrl: null as string | null,
  locationNote: "Available worldwide · Remote UGC",
  availabilityLabel: "Available for Brand Collaborations ♡",
  contactAvailabilityLabel: "Open to creative collaborations ♡",
  turnaroundTime: "Typical turnaround: 4–5 days.",
  copyrightYear: 2026,
  /**
   * Creator statistics — strictly grounded in Sara's real current stats.
   * Do NOT invent reach, views, engagement, or partnerships.
   */
  stats: {
    followers: 493,
    followersSuffix: "+",
    followersLabel: "FOLLOWERS",
    growthValue: 2,
    growthUnit: "WEEKS",
    growthLabel: "OF ORGANIC GROWTH",
    nicheValue: "AI & TECH",
    nicheLabel: "CREATOR",
    /**
     * Editable field for your number of published reels.
     * Set to a number (e.g. 12) whenever you'd like it displayed live.
     */
    publishedReels: null as number | null,
    publishedReelsLabel: "PUBLISHED REELS",
    /** Verified 30-day total views from Instagram Professional Dashboard (29 Nov – 28 Dec) */
    totalViews30d: "80.4K",
    totalViewsLabel: "VIEWS (30 DAYS)",
  },
} as const;

export const REEL_CATEGORIES: Array<"All" | ReelCategory> = [
  "All",
  "AI Tools",
  "Tech Tutorials",
  "App Demonstrations",
  "Website Experiments",
  "Creative Technology",
  "AI Automation",
];

/**
 * Editable reel showcase array — connected directly to Sara's 4 real @s4ra.studio Reels.
 * Each Reel uses Instagram's official embed player (or swap in local .mp4 files via videoUrl).
 * Edit titles, captions, categories, or optional verified views anytime.
 */
export const REELS: ReelEntry[] = [
  {
    id: "reel-01",
    title: "Reel 01 · @s4ra.studio",
    category: "AI Tools",
    caption: "Watch this reel directly from @s4ra.studio on Instagram ✨",
    audioTitle: "Original Audio · @s4ra.studio",
    videoUrl: null,
    thumbnailUrl: null,
    instagramUrl: "https://www.instagram.com/reel/DhSiEcjigG0/?hl=en",
    embedUrl: "https://www.instagram.com/reel/DhSiEcjigG0/",
    views: null,
    likesLabel: null,
    duration: "Reel",
    hookPreview: "Featured Reel 01 from @s4ra.studio",
    visualMood: "plum",
  },
  {
    id: "reel-02",
    title: "Reel 02 · @s4ra.studio",
    category: "Tech Tutorials",
    caption: "Watch this reel directly from @s4ra.studio on Instagram ✨",
    audioTitle: "Original Audio · @s4ra.studio",
    videoUrl: null,
    thumbnailUrl: null,
    instagramUrl: "https://www.instagram.com/reel/DhcZAtRiS2M/?hl=en",
    embedUrl: "https://www.instagram.com/reel/DhcZAtRiS2M/",
    views: null,
    likesLabel: null,
    duration: "Reel",
    hookPreview: "Featured Reel 02 from @s4ra.studio",
    visualMood: "lavender",
  },
  {
    id: "reel-03",
    title: "Reel 03 · @s4ra.studio",
    category: "App Demonstrations",
    caption: "Watch this reel directly from @s4ra.studio on Instagram ✨",
    audioTitle: "Original Audio · @s4ra.studio",
    videoUrl: null,
    thumbnailUrl: null,
    instagramUrl: "https://www.instagram.com/reel/DhfbzQAiESd/?hl=en",
    embedUrl: "https://www.instagram.com/reel/DhfbzQAiESd/",
    views: null,
    likesLabel: null,
    duration: "Reel",
    hookPreview: "Featured Reel 03 from @s4ra.studio",
    visualMood: "blush",
  },
  {
    id: "reel-04",
    title: "Reel 04 · @s4ra.studio",
    category: "Creative Technology",
    caption: "Watch this reel directly from @s4ra.studio on Instagram ✨",
    audioTitle: "Original Audio · @s4ra.studio",
    videoUrl: null,
    thumbnailUrl: null,
    instagramUrl: "https://www.instagram.com/reel/DhiGA1qCJxt/?hl=en",
    embedUrl: "https://www.instagram.com/reel/DhiGA1qCJxt/",
    views: null,
    likesLabel: null,
    duration: "Reel",
    hookPreview: "Featured Reel 04 from @s4ra.studio",
    visualMood: "rose",
  },
];

/**
 * Verified Instagram Insights metrics pulled directly from @s4ra.studio screenshots.
 */
export const INSIGHT_METRICS: InsightMetric[] = [
  {
    id: "views",
    label: "Total views (30 days)",
    subtitle: "79.4K Reels · 691 Stories · 258 Posts (29 Nov – 28 Dec)",
    value: "80,422",
    period: "Last 30 days",
    placeholderNote: "",
  },
  {
    id: "reach",
    label: "Unique viewers",
    subtitle: "Accounts reached across all content in 30 days",
    value: "56,754",
    period: "Last 30 days",
    placeholderNote: "",
  },
  {
    id: "engagement",
    label: "Top reel views",
    subtitle: "28,997 viewers · 219 follows · 61.1% lower skip rate",
    value: "38,007",
    period: "Peak Reel",
    placeholderNote: "",
  },
];

export const CONTENT_TYPE_BREAKDOWN = [
  { label: "Reels", value: "79.4K", share: 98.7 },
  { label: "Stories", value: "691", share: 1.5 },
  { label: "Posts", value: "258", share: 0.8 },
] as const;

export const REEL_HIGHLIGHTS = [
  {
    title: "Top Performing Reel",
    views: "38,007 views",
    stats: "28,997 viewers · 219 follows · 4s avg watch · 61.1% lower skip rate",
  },
  {
    title: "Floor Plan to 3D Walkthrough (Claude)",
    views: "20,275 views",
    stats: "15,579 viewers · 686 saves · 539 shares · 493 comments · 224 follows",
  },
  {
    title: "AI Agent Engineer in 2027",
    views: "6,124 views",
    stats: "5,083 viewers · 211 saves · 55 shares · 53 likes · 26 comments",
  },
] as const;

/**
 * Verified Instagram Insights screenshots from @s4ra.studio.
 */
export const INSIGHT_SCREENSHOTS: InsightScreenshot[] = [
  {
    id: "insight-dashboard",
    title: "30-Day Account Dashboard",
    caption: "80,422 total views · 56,754 unique viewers · 79.4K from Reels.",
    imageUrl: "/insights/account-dashboard-30d.jpg",
    suggestedFile: "/insights/account-dashboard-30d.jpg",
  },
  {
    id: "insight-38k",
    title: "Top Reel · 38,007 Views",
    caption: "28,997 viewers · 219 follows · 61.1% lower skip rate (23 Dec – 30 Dec).",
    imageUrl: "/insights/top-reel-38k.jpg",
    suggestedFile: "/insights/top-reel-38k.jpg",
  },
  {
    id: "insight-20k",
    title: "3D Walkthrough · 20,275 Views",
    caption: "686 saves · 539 shares · 493 comments · 299 likes · 224 follows · 8s avg watch.",
    imageUrl: "/insights/claude-3d-reel-20k.jpg",
    suggestedFile: "/insights/claude-3d-reel-20k.jpg",
  },
  {
    id: "insight-6k",
    title: "AI Agent Engineer · 6,124 Views",
    caption: "5,083 viewers · 211 saves · 55 shares · 53 likes · 26 comments.",
    imageUrl: "/insights/ai-agent-reel-6k.jpg",
    suggestedFile: "/insights/ai-agent-reel-6k.jpg",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "UGC Video Creation",
    description:
      "Authentic, relatable and engaging short-form videos that showcase your product naturally.",
    deliverableHint: "Vertical 9:16 · Native feel",
    icon: "video",
    accent: "pink",
  },
  {
    number: "02",
    title: "Paid Ad Creatives",
    description:
      "Scroll-stopping video advertisements designed to capture attention and communicate your product's value.",
    deliverableHint: "Hook-led · Conversion ready",
    icon: "megaphone",
    accent: "lavender",
  },
  {
    number: "03",
    title: "AI & App Demonstrations",
    description:
      "Creative demonstrations of AI tools, applications, software and innovative technologies.",
    deliverableHint: "Screen + face · Clear UX story",
    icon: "sparkles",
    accent: "cream",
  },
  {
    number: "04",
    title: "Product Tutorials",
    description:
      "Easy-to-follow product walkthroughs that help audiences understand how your product works.",
    deliverableHint: "Step-by-step · Jargon-free",
    icon: "book",
    accent: "lavender",
  },
  {
    number: "05",
    title: "Hooks & Script Variations",
    description:
      "Multiple creative hooks, storytelling angles and scripts to help brands experiment with different content styles.",
    deliverableHint: "A/B testing · Angle packs",
    icon: "pen",
    accent: "pink",
  },
  {
    number: "06",
    title: "Video Editing",
    description:
      "Professional editing with engaging transitions, captions, sound design and visual storytelling.",
    deliverableHint: "Captioned · Sound-designed",
    icon: "scissors",
    accent: "cream",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Brief & Concept",
    description:
      "You share your product, campaign goals and requirements. I'll develop the creative direction, hooks and script.",
    highlight: "Creative alignment",
  },
  {
    number: "02",
    title: "Filming",
    description:
      "I bring the concept to life through engaging visuals, product demonstrations and creative storytelling.",
    highlight: "Aesthetic production",
  },
  {
    number: "03",
    title: "Editing & Delivery",
    description:
      "I edit the footage, add captions, transitions, sound design and polish everything for delivery.",
    highlight: "Ready for review",
  },
  {
    number: "04",
    title: "Revisions & Final Delivery",
    description:
      "We review the content, make agreed revisions and deliver the final video.",
    highlight: "Final polished files",
  },
];

export const WHY_WORK_WITH_ME = [
  {
    title: "AI & technology-focused content",
    detail: "Naturally immersed in new tools, apps, prompts, and product launches.",
  },
  {
    title: "Creative storytelling",
    detail: "Turning features into memorable moments with a clear beginning, hook, and payoff.",
  },
  {
    title: "Relatable product demonstrations",
    detail: "Showing how software feels in real hands — not stiff corporate slideshows.",
  },
  {
    title: "Aesthetic visual presentation",
    detail: "Editorial framing, clean lighting, and thoughtful pacing that elevates your brand.",
  },
  {
    title: "Audience-friendly explanations",
    detail: "Translating complex technology into simple, curiosity-sparking language.",
  },
  {
    title: "Brand-focused content creation",
    detail: "Built around your voice, campaign goals, and the viewers you want to reach.",
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "My Content", href: "#content" },
  { label: "Services", href: "#services" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
] as const;
