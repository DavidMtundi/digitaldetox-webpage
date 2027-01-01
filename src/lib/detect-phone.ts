export type PhonePlatform = "ios" | "android";

/**
 * Which phone store suits this visitor, or null for computers, TVs and
 * anything unrecognised.
 *
 * iPads ask for desktop pages and call themselves a Mac, so a Mac with a
 * touch screen counts as an iPad.
 */
export function detectPhone(userAgent: string, maxTouchPoints = 0): PhonePlatform | null {
  if (/windows/i.test(userAgent)) return null;
  if (/iphone|ipad|ipod/i.test(userAgent)) return "ios";
  if (/macintosh/i.test(userAgent) && maxTouchPoints > 1) return "ios";
  if (/android/i.test(userAgent)) {
    return /\btv\b|smart-?tv|bravia|\baft[a-z]/i.test(userAgent) ? null : "android";
  }
  return null;
}
