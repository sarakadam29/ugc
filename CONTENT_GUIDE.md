# Sara — Portfolio Content Editing Guide

Your Instagram account **`@s4ra.studio`** (`https://www.instagram.com/s4ra.studio/?hl=en`) is already connected throughout the site (navbar, iPhone Reels header, follow pills, showcase buttons, lightbox links, contact CTAs, and footer).

Everything editable lives in **`src/data/portfolioConfig.ts`**.

## Showing Your Real `@s4ra.studio` Reels on the Home Screen

Instagram blocks automated scraping, so this site supports **3 clean, official ways** to display your real Reels inside the auto-scrolling 3D iPhone and gallery:

### Option A — Best visual quality: Local `.mp4` files (Recommended)
1. Save your vertical `.mp4` videos in `public/videos/` (e.g. `public/videos/reel-01.mp4`).
2. (Optional) Save covers in `public/thumbnails/` (e.g. `public/thumbnails/reel-01.jpg`).
3. Update `videoUrl`, `thumbnailUrl`, and `instagramUrl` for each entry in `REELS` inside `src/data/portfolioConfig.ts`.
   - Full custom Instagram-style overlay, instant muted autoplay, mute/unmute, and smooth auto-scroll to the next reel when each video ends!

### Option B — Fastest: Paste public Reel links (Official Instagram Embed)
1. Copy the link of any public Reel from `@s4ra.studio` (e.g. `https://www.instagram.com/reel/CxYz123AbC/`).
2. Paste it into that reel's `instagramUrl` (or `embedUrl`) in `src/data/portfolioConfig.ts` and leave `videoUrl: null`.
3. The iPhone and lightbox automatically load **Instagram’s official embed player** for that Reel!

### Option C — Automatic live sync: Official Instagram Graph API
This project includes a ready-to-use server route at `src/app/api/instagram-reels/route.ts`.
1. Switch `@s4ra.studio` to a **Creator or Business** account in Instagram.
2. Generate an access token via Meta Developers (`developers.facebook.com`).
3. Copy `.env.example` to `.env.local` and set:
   ```env
   INSTAGRAM_ACCESS_TOKEN=your_token_here
   ```
4. Restart the app — your latest `@s4ra.studio` Reels automatically load into the home screen iPhone and gallery (cached for 15 minutes).

## Auto-Scrolling Behaviour
The interactive iPhone automatically scrolls through your reels (`01 → 02 → ... → 08 → 01`):
- Real `.mp4` reels advance automatically when the video ends.
- Placeholders advance every **6.5 seconds** (official embeds every **12 seconds**).
- Automatically pauses on hover, touch swipe, tap-to-pause, or when the Lightbox is open.
- Includes an **Auto-scroll ON / OFF** toggle right beneath the phone.

## Adding Real Insights Screenshots & Stats
- Drop 2–3 real Instagram Insights screenshots inside `public/insights/` and update `INSIGHT_SCREENSHOTS` in `src/data/portfolioConfig.ts`.
- Update `INSIGHT_METRICS` values with real numbers when ready.
- Update `SITE_CONFIG.stats.publishedReels` from `null` to your actual reel count anytime.
