/**
 * Formats a region geohash for display as a compact badge.
 * Real geohash encoding belongs to the backend; here we only present it.
 */
export function formatRegionBadge(geohash?: string): string | null {
  if (!geohash) return null;
  return geohash.slice(0, 5).toUpperCase();
}
