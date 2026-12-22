import type { Park } from '../types/park';

export interface ResolvedLocation {
  lat: number;
  lng: number;
  placeId: string;
  formattedAddress: string;
  cachedAt: number;
}

const CACHE_KEY = 'rv_map_locs_v1';
const CACHE_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30-day cache limit per GMP Terms

export function loadCachedLocations(): Record<number, ResolvedLocation> {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, ResolvedLocation>;
    const now = Date.now();
    const valid: Record<number, ResolvedLocation> = {};
    for (const [k, val] of Object.entries(parsed)) {
      if (
        val &&
        typeof val.lat === 'number' &&
        typeof val.lng === 'number' &&
        now - (val.cachedAt || 0) < CACHE_TTL_MS
      ) {
        valid[Number(k)] = val;
      }
    }
    return valid;
  } catch {
    return {};
  }
}

export function saveCachedLocations(locs: Record<number, ResolvedLocation>): void {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(locs));
  } catch {
    // Ignore storage quota errors
  }
}

export function isQuotaError(err: unknown): boolean {
  const msg =
    err instanceof Error
      ? err.message
      : typeof err === 'object' && err !== null
      ? JSON.stringify(err)
      : String(err);
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('QuotaExceeded') ||
    msg.includes('OverQuota') ||
    msg.includes('429')
  );
}

export function getParkSearchQuery(park: Park): string {
  if (park.isHome) return 'Durham, NC, USA';
  const expandedName = park.name
    .replace(/\bSP\b/g, 'State Park')
    .replace(/\bSRA\b/g, 'State Recreation Area')
    .replace(/\bNS\b/g, 'National Seashore');
  return `${expandedName}, ${park.state}, USA`;
}
