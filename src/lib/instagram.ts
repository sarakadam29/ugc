/**
 * Derives Instagram's official public embed URL from a Reel/Post URL or shortcode.
 * Returns null for profile URLs (e.g. https://www.instagram.com/s4ra.studio/?hl=en).
 */
export function getInstagramEmbedUrl(
  urlOrCode?: string | null
): string | null {
  if (!urlOrCode) return null;
  const trimmed = urlOrCode.trim();
  if (!trimmed) return null;

  // Bare shortcode like "C8abc123XYZ"
  if (/^[A-Za-z0-9_-]{8,16}$/.test(trimmed)) {
    return `https://www.instagram.com/reel/${trimmed}/embed/`;
  }

  const match = trimmed.match(
    /instagram\.com\/(?:[^/]+\/)?(?:reel|reels|p)\/([A-Za-z0-9_-]+)/i
  );
  if (match && match[1]) {
    return `https://www.instagram.com/reel/${match[1]}/embed/`;
  }

  return null;
}
