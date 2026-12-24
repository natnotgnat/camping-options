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
const MAX_CACHE_ENTRIES = 500;

export function loadCachedLocations(): Record<number, ResolvedLocation> {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, ResolvedLocation>;
    if (!parsed || typeof parsed !== 'object') return {};
    const now = Date.now();
    const valid: Record<number, ResolvedLocation> = {};
    for (const [k, val] of Object.entries(parsed)) {
      const id = Number(k);
      if (
        Number.isFinite(id) &&
        val &&
        typeof val.lat === 'number' &&
        Number.isFinite(val.lat) &&
        val.lat >= -90 &&
        val.lat <= 90 &&
        typeof val.lng === 'number' &&
        Number.isFinite(val.lng) &&
        val.lng >= -180 &&
        val.lng <= 180 &&
        typeof val.cachedAt === 'number' &&
        now - val.cachedAt < CACHE_TTL_MS
      ) {
        valid[id] = {
          lat: val.lat,
          lng: val.lng,
          placeId: typeof val.placeId === 'string' ? val.placeId : '',
          formattedAddress: typeof val.formattedAddress === 'string' ? val.formattedAddress : '',
          cachedAt: val.cachedAt,
        };
      }
    }
    return valid;
  } catch {
    return {};
  }
}

export function saveCachedLocations(locs: Record<number, ResolvedLocation>): void {
  try {
    const entries = Object.entries(locs);
    const trimmed =
      entries.length > MAX_CACHE_ENTRIES
        ? Object.fromEntries(
            entries
              .sort(([, a], [, b]) => (b.cachedAt || 0) - (a.cachedAt || 0))
              .slice(0, MAX_CACHE_ENTRIES)
          )
        : locs;
    localStorage.setItem(CACHE_KEY, JSON.stringify(trimmed));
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
