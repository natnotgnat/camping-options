import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import crypto from 'node:crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const FACILITY_ID_RE = /^\d{1,12}$/;
const ALLOWED_CAMPFLARE_HOSTS = new Set(['campflare.com', 'api.campflare.com']);
const ALLOWED_RIDB_STATES = new Set(['NC', 'VA', 'SC', 'TN', 'WV', 'GA', 'MD']);
const RIDB_BASE_URL = 'https://ridb.recreation.gov/api/v1';
const DURHAM_LAT = 35.994;
const DURHAM_LNG = -78.8986;
const NOAA_INVENTORY_URL =
  'https://www.ncei.noaa.gov/data/normals-monthly/1991-2020/doc/inventory_30yr.txt';
const NOAA_NORMALS_URL = 'https://www.ncei.noaa.gov/access/services/data/v1';

interface NoaaStation {
  id: string;
  lat: number;
  lng: number;
  elevM: number;
  state: string;
  name: string;
}

let cachedNoaaStations: NoaaStation[] | null = null;
let noaaInventoryInFlight: Promise<NoaaStation[]> | null = null;
const cachedStationNormals = new Map<string, [number, number][]>();

function formatNoaaStationName(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/(\d+)([a-z]+)/g, '$1 $2')
    .replace(/\b([a-z])/g, (ch) => ch.toUpperCase())
    .replace(/\b(Ap|Wtp|Wfo|N|S|E|W|Ne|Nw|Se|Sw|Nne|Nnw|Sse|Ssw|Ene|Ese|Wnw|Wsw)\b/g, (m) =>
      m.toUpperCase()
    );
}

async function getNoaaStations(): Promise<NoaaStation[]> {
  if (cachedNoaaStations) return cachedNoaaStations;
  if (noaaInventoryInFlight) return noaaInventoryInFlight;

  noaaInventoryInFlight = (async () => {
    const res = await fetch(NOAA_INVENTORY_URL, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`NOAA inventory returned HTTP ${res.status}`);
    const text = await res.text();
    const parsed = text
      .split(/\r?\n/)
      .filter(Boolean)
      .filter((line) => !line.startsWith('US1'))
      .map((line) => ({
        id: line.slice(0, 11).trim(),
        lat: Number(line.slice(12, 20).trim()),
        lng: Number(line.slice(21, 30).trim()),
        elevM: Number(line.slice(31, 37).trim()),
        state: line.slice(38, 40).trim(),
        name: line.slice(41, 71).trim(),
      }))
      .filter(
        (s) =>
          Boolean(s.id) &&
          Number.isFinite(s.lat) &&
          Number.isFinite(s.lng) &&
          Number.isFinite(s.elevM) &&
          s.elevM <= 1450 &&
          /^[A-Z]{2}$/.test(s.state)
      );
    cachedNoaaStations = parsed;
    return parsed;
  })().finally(() => {
    noaaInventoryInFlight = null;
  });

  return noaaInventoryInFlight;
}

function stripHtmlPlain(input: unknown): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

function haversineMiles(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 3958.8;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function extractActivityKeys(text: string): string[] {
  const lower = text.toLowerCase();
  const found = new Set<string>();
  if (/\bhik|\btrail\b/.test(lower)) found.add('hike');
  if (/\bswim|\bbeach\b/.test(lower)) found.add('swim');
  if (/\bfish|\bangl/.test(lower)) found.add('fish');
  if (/\bkayak|\bcanoe|\bpaddl/.test(lower)) found.add('kayak');
  if (/\bboat|\bramp\b|\blaunch\b|\bmarina\b/.test(lower)) found.add('boat');
  if (/\bbik|\bcycl/.test(lower)) found.add('bike');
  if (/\bocean|\bcoast|\bdune|\bbeach\b/.test(lower)) found.add('beach');
  if (/\bbird|\bwildlif/.test(lower)) found.add('bird');
  if (/\bwaterfall|\bcascade/.test(lower)) found.add('waterfall');
  if (/\bhorse|\bequest|\bbridle/.test(lower)) found.add('horse');
  if (/\btrout\b/.test(lower)) found.add('trout');
  return [...found];
}

const DEFAULT_CAMPFLARE_BASE_URL = 'https://api.campflare.com/v2';

interface SearchParkInput {
  id: number;
  name?: string;
  state?: string;
  lat?: number;
  lng?: number;
  ridbFacilityId?: string;
  campflareSupported: boolean;
  campflareFacilityId?: string;
  inSeason?: boolean;
}

interface RigAvailabilityFilter {
  minLengthFt: number;
  hookupPref: '' | 'full' | 'ok';
}

interface OpenSiteDetail {
  id: string;
  name: string;
  loop?: string;
  kind?: string;
  maxRvLength?: number | null;
  electricHookups?: boolean | null;
  waterHookups?: boolean | null;
  sewerHookups?: boolean | null;
  pullThrough?: boolean | null;
  price?: number | null;
  reservationUrl?: string;
  matchesRig?: boolean;
}

interface ParkAvailabilityResult {
  parkId: number;
  status:
    | 'available'
    | 'rig_mismatch'
    | 'full'
    | 'not_booking_yet'
    | 'closed'
    | 'fcfs'
    | 'unsupported_private'
    | 'needs_mapping'
    | 'unconfigured'
    | 'error';
  openSites?: number;
  totalOpenSites?: number;
  note?: string;
  openSiteDetails?: OpenSiteDetail[];
}

interface CampflareResolvedPark {
  campgroundId: string;
  status?: string;
  statusDescription?: string;
  hasAvailabilityData?: boolean;
}

interface CampflareCampsiteSpec {
  id: string;
  name: string;
  loop?: string;
  kind?: string;
  allowsRv: boolean;
  electricHookups?: boolean | null;
  waterHookups?: boolean | null;
  sewerHookups?: boolean | null;
  maxRvLength?: number | null;
  pullThrough?: boolean | null;
  price?: number | null;
  reservationUrl?: string;
}

const campflareResolveCache = new Map<
  number,
  { match: CampflareResolvedPark | null; cachedAt: number }
>();
const campflareCampsitesCache = new Map<
  string,
  { sites: CampflareCampsiteSpec[]; cachedAt: number }
>();
const RESOLVE_HIT_TTL_MS = 24 * 60 * 60 * 1000;
const RESOLVE_MISS_TTL_MS = 10 * 60 * 1000;
const CAMPSITES_TTL_MS = 12 * 60 * 60 * 1000;

function getCampflareApiKey(): string | null {
  const candidates = [
    process.env.CAMPFLARE_API_KEY,
    process.env.CAMPFLARE_V2_API_KEY,
    process.env.CAMPFLARE_KEY,
    process.env.CAMPFLARE_API_TOKEN,
    process.env.CAMPFLARE_TOKEN,
  ];
  for (const val of candidates) {
    const trimmed = val?.trim();
    if (trimmed) return trimmed;
  }
  for (const [k, v] of Object.entries(process.env)) {
    if (
      /camp[-_]?flare/i.test(k) &&
      !/url|host|base|webhook|secret|email|user|org|id|enabled|debug/i.test(k) &&
      typeof v === 'string' &&
      v.trim()
    ) {
      return v.trim();
    }
  }
  return null;
}

function getCampflareBaseUrl(): string {
  const raw = process.env.CAMPFLARE_API_BASE_URL?.trim();
  if (!raw) return DEFAULT_CAMPFLARE_BASE_URL;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:' || !ALLOWED_CAMPFLARE_HOSTS.has(parsed.hostname)) {
      return DEFAULT_CAMPFLARE_BASE_URL;
    }
    const cleanPath = parsed.pathname.replace(/\/+$/, '');
    return `${parsed.origin}${cleanPath || '/v2'}`;
  } catch {
    return DEFAULT_CAMPFLARE_BASE_URL;
  }
}

function isValidIsoDate(value: unknown): value is string {
  if (typeof value !== 'string' || !DATE_RE.test(value)) return false;
  const parsed = new Date(`${value}T12:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(value);
}

function normalizeReservationUrl(rawUrl: unknown): string | undefined {
  if (typeof rawUrl !== 'string') return undefined;
  const trimmed = rawUrl.trim();
  if (!trimmed || /\s/.test(trimmed)) return undefined;
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return undefined;
  }
  if (parsed.protocol !== 'https:' || parsed.username || parsed.password) return undefined;
  return parsed.toString();
}

function isPublicHttpsWebhookUrl(raw: string): URL | null {
  if (!raw || /\s/.test(raw)) return null;
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    return null;
  }
  if (parsed.protocol !== 'https:' || parsed.username || parsed.password) return null;
  const host = parsed.hostname.toLowerCase();
  const bare = host.startsWith('[') && host.endsWith(']') ? host.slice(1, -1) : host;
  if (
    !bare ||
    bare === 'localhost' ||
    bare.endsWith('.local') ||
    bare === '::' ||
    bare === '::1' ||
    bare.startsWith('::ffff:') ||
    bare.includes(':ffff:') ||
    /^f[cd][0-9a-f]{0,2}:/i.test(bare) ||
    /^fe[89ab][0-9a-f]{0,1}:/i.test(bare) ||
    bare === '0.0.0.0' ||
    bare === '255.255.255.255' ||
    /^0\./.test(bare) ||
    /^127\./.test(bare) ||
    /^10\./.test(bare) ||
    /^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\./.test(bare) ||
    /^192\.168\./.test(bare) ||
    /^169\.254\./.test(bare) ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(bare)
  ) {
    return null;
  }
  return parsed;
}

function addDaysIso(isoDate: string, days: number): string {
  const d = new Date(`${isoDate}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function expandCampflareSearchName(name: string): string {
  return name
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[—–].*$/, ' ')
    .replace(/\bSP\b/g, 'State Park')
    .replace(/\bSRA\b/g, 'State Recreation Area')
    .replace(/\bNRA\b/g, 'National Recreation Area')
    .replace(/\bNF\b/g, 'National Forest')
    .replace(/\bNP\b/g, 'National Park')
    .replace(/\bCG\b/g, 'Campground')
    .replace(/\bRA\b/g, 'Recreation Area')
    .replace(/\s+/g, ' ')
    .trim();
}

const STOP_WORDS = new Set([
  'campground',
  'camp',
  'camping',
  'state',
  'park',
  'recreation',
  'area',
  'national',
  'forest',
  'resort',
  'the',
  'at',
  'and',
  'of',
]);

function normalizeNameTokens(name: string): string[] {
  return expandCampflareSearchName(name)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));
}

interface CampflareSearchItem {
  id?: string;
  name?: string;
  status?: string;
  status_description?: string;
  location?: {
    latitude?: number;
    longitude?: number;
    address?: { state_code?: string };
  };
  connections?: {
    ridb_facility_id?: string;
  };
  metadata?: {
    has_availability_data?: boolean;
  };
}

function pickBestCampflareMatch(
  park: SearchParkInput,
  candidates: CampflareSearchItem[]
): CampflareResolvedPark | null {
  if (!candidates.length) return null;

  if (park.ridbFacilityId) {
    const ridbExact = candidates.find(
      (c) => c.id && c.connections?.ridb_facility_id === park.ridbFacilityId
    );
    if (ridbExact?.id) {
      return {
        campgroundId: ridbExact.id,
        status: ridbExact.status,
        statusDescription: ridbExact.status_description,
        hasAvailabilityData: ridbExact.metadata?.has_availability_data,
      };
    }
  }

  const targetTokens = normalizeNameTokens(park.name || '');
  const targetClean = expandCampflareSearchName(park.name || '').toLowerCase();

  let best: { item: CampflareSearchItem; score: number } | null = null;
  for (const cand of candidates) {
    if (!cand.id || !cand.name) continue;
    const candClean = cand.name.toLowerCase();
    const candTokens = new Set(normalizeNameTokens(cand.name));

    let score = 0;
    if (candClean === targetClean) score += 100;
    else if (targetClean && (candClean.includes(targetClean) || targetClean.includes(candClean))) {
      score += 45;
    }

    if (targetTokens.length > 0) {
      let overlap = 0;
      for (const t of targetTokens) {
        if (candTokens.has(t) || candClean.includes(t)) overlap += 1;
      }
      score += (overlap / targetTokens.length) * 50;
      if (overlap === 0 && targetClean !== candClean) score -= 20;
    }

    const candState = cand.location?.address?.state_code?.toUpperCase();
    if (park.state && candState) {
      score += candState === park.state.toUpperCase() ? 15 : -25;
    }

    if (
      typeof park.lat === 'number' &&
      typeof park.lng === 'number' &&
      typeof cand.location?.latitude === 'number' &&
      typeof cand.location?.longitude === 'number'
    ) {
      const dist = haversineMiles(
        park.lat,
        park.lng,
        cand.location.latitude,
        cand.location.longitude
      );
      if (dist <= 3) score += 30;
      else if (dist <= 10) score += 18;
      else if (dist <= 20) score += 6;
      else if (dist > 45) score -= 40;
    }

    if (cand.metadata?.has_availability_data) score += 8;
    if (
      /\b(shelters?|picnic|conference|banquet|hunts?|yurts?|cabins?|auditorium|amphitheater|day use)\b/i.test(
        cand.name
      ) &&
      !/campground/i.test(cand.name)
    ) {
      score -= 60;
    }

    if (!best || score > best.score) {
      best = { item: cand, score };
    }
  }

  if (best && best.score >= 35 && best.item.id) {
    return {
      campgroundId: best.item.id,
      status: best.item.status,
      statusDescription: best.item.status_description,
      hasAvailabilityData: best.item.metadata?.has_availability_data,
    };
  }
  return null;
}

async function resolveCampflarePark(
  park: SearchParkInput,
  baseUrl: string,
  apiKey: string
): Promise<CampflareResolvedPark | null> {
  if (park.campflareFacilityId) {
    return { campgroundId: park.campflareFacilityId };
  }

  const cached = campflareResolveCache.get(park.id);
  const now = Date.now();
  if (cached) {
    const ttl = cached.match ? RESOLVE_HIT_TTL_MS : RESOLVE_MISS_TTL_MS;
    if (now - cached.cachedAt < ttl) {
      return cached.match;
    }
  }

  if (!park.name) return null;

  const searchPost = async (body: Record<string, unknown>): Promise<CampflareSearchItem[]> => {
    const res = await fetch(`${baseUrl}/campgrounds/search`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: apiKey,
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    });
    if (res.status === 401 || res.status === 403) {
      throw new Error(`AUTH_ERROR:${res.status}`);
    }
    if (res.status === 429) {
      throw new Error('RATE_LIMIT');
    }
    if (!res.ok) return [];
    const json = (await res.json()) as { campgrounds?: CampflareSearchItem[] };
    return Array.isArray(json.campgrounds) ? json.campgrounds : [];
  };

  let match: CampflareResolvedPark | null = null;

  if (typeof park.lat === 'number' && typeof park.lng === 'number') {
    const nearby = await searchPost({
      bbox: {
        min_latitude: park.lat - 0.25,
        max_latitude: park.lat + 0.25,
        min_longitude: park.lng - 0.25,
        max_longitude: park.lng + 0.25,
      },
      limit: 50,
    });
    match = pickBestCampflareMatch(park, nearby);
  }

  if (!match) {
    const expanded = expandCampflareSearchName(park.name);
    const byQuery = await searchPost({
      query: expanded,
      limit: 15,
    });
    match = pickBestCampflareMatch(park, byQuery);
  }

  campflareResolveCache.set(park.id, { match, cachedAt: now });
  if (campflareResolveCache.size > 500) {
    const oldest = campflareResolveCache.keys().next().value;
    if (oldest !== undefined) campflareResolveCache.delete(oldest);
  }
  return match;
}

async function getCampflareCampsites(
  campgroundId: string,
  baseUrl: string,
  apiKey: string
): Promise<CampflareCampsiteSpec[]> {
  const cached = campflareCampsitesCache.get(campgroundId);
  if (cached && Date.now() - cached.cachedAt < CAMPSITES_TTL_MS) {
    return cached.sites;
  }

  try {
    const res = await fetch(`${baseUrl}/campground/${encodeURIComponent(campgroundId)}/campsites`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        Authorization: apiKey,
      },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return [];
    const rows = (await res.json()) as Array<{
      id?: string;
      name?: string;
      site_name?: string;
      label?: string;
      loop?: string;
      area?: string;
      section?: string;
      kind?: string;
      equipment?: Array<{ kind?: string }> | null;
      electric_hookups?: boolean | null;
      water_hookups?: boolean | null;
      sewer_hookups?: boolean | null;
      pull_through?: boolean | null;
      driveway_entry?: string | null;
      site_access?: string | null;
      max_rv_length?: number | null;
      max_trailer_length?: number | null;
      price?: number | { minimum?: number; maximum?: number } | null;
      min_price?: number | null;
      reservation_url?: string | null;
      booking_url?: string | null;
      url?: string | null;
    }>;
    if (!Array.isArray(rows)) return [];
    const parsed: CampflareCampsiteSpec[] = rows
      .filter((r) => typeof r.id === 'string' && r.id)
      .map((r) => {
        const equipAllowsRv = Array.isArray(r.equipment)
          ? r.equipment.some((eq) => eq.kind === 'rv' || eq.kind === 'trailer')
          : r.kind === 'rv' || r.kind === 'standard' || r.kind === 'group';
        const maxLen =
          typeof r.max_rv_length === 'number' && r.max_rv_length > 0
            ? r.max_rv_length
            : typeof r.max_trailer_length === 'number' && r.max_trailer_length > 0
            ? Math.round(r.max_trailer_length)
            : null;
        const rawName =
          (typeof r.name === 'string' && r.name.trim()) ||
          (typeof r.site_name === 'string' && r.site_name.trim()) ||
          (typeof r.label === 'string' && r.label.trim()) ||
          r.id!;
        const rawLoop =
          (typeof r.loop === 'string' && r.loop.trim()) ||
          (typeof r.area === 'string' && r.area.trim()) ||
          (typeof r.section === 'string' && r.section.trim()) ||
          undefined;
        const entryStr = `${r.driveway_entry || ''} ${r.site_access || ''}`.trim();
        const pullThrough =
          typeof r.pull_through === 'boolean'
            ? r.pull_through
            : entryStr
            ? /pull[- ]?through/i.test(entryStr)
            : null;
        const rawPrice =
          typeof r.price === 'number' && Number.isFinite(r.price) && r.price > 0
            ? Math.round(r.price)
            : r.price &&
              typeof r.price === 'object' &&
              typeof r.price.minimum === 'number' &&
              r.price.minimum > 0
            ? Math.round(r.price.minimum)
            : typeof r.min_price === 'number' && r.min_price > 0
            ? Math.round(r.min_price)
            : null;
        const urlCandidate = [r.reservation_url, r.booking_url, r.url].find(
          (u): u is string => Boolean(normalizeReservationUrl(u))
        );
        const normalizedUrl = normalizeReservationUrl(urlCandidate);
        const isNonRvStructure =
          /\b(bunk\s*house|cabin|cottage|yurt|lodge|villa|suite|house|chalet|shelter|pavilion|picnic|gazebo|amphitheater|tent\s*only|walk[- ]?to|paddle[- ]?in|hike[- ]?in|boat[- ]?in)\b/i.test(
            rawName
          );
        return {
          id: r.id!,
          name: rawName.slice(0, 64),
          loop: rawLoop ? rawLoop.slice(0, 64) : undefined,
          kind: r.kind,
          allowsRv:
            !isNonRvStructure &&
            r.kind !== 'tent-only' &&
            r.kind !== 'cabin' &&
            r.kind !== 'management' &&
            r.kind !== 'walk-to' &&
            equipAllowsRv,
          electricHookups: r.electric_hookups ?? null,
          waterHookups: r.water_hookups ?? null,
          sewerHookups: r.sewer_hookups ?? null,
          maxRvLength: maxLen,
          pullThrough,
          price: rawPrice,
          reservationUrl: normalizedUrl,
        };
      });
    campflareCampsitesCache.set(campgroundId, { sites: parsed, cachedAt: Date.now() });
    if (campflareCampsitesCache.size > 250) {
      const oldest = campflareCampsitesCache.keys().next().value;
      if (oldest) campflareCampsitesCache.delete(oldest);
    }
    return parsed;
  } catch {
    return [];
  }
}

async function runWithConcurrency<T>(
  items: T[],
  limit: number,
  worker: (item: T) => Promise<void>
): Promise<void> {
  let idx = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (idx < items.length) {
      const current = items[idx];
      idx += 1;
      await worker(current);
    }
  });
  await Promise.all(runners);
}

async function start() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/availability/status', (_req, res) => {
    const configured = Boolean(getCampflareApiKey());
    res.json({
      configured,
      baseUrlReady: true,
      provider: 'campflare',
    });
  });

  app.post('/api/availability/search', async (req, res) => {
    const body = req.body as {
      checkIn?: unknown;
      nights?: unknown;
      parks?: unknown;
      rigFilter?: unknown;
    };

    if (!isValidIsoDate(body?.checkIn)) {
      res.status(400).json({ error: 'checkIn must be a valid YYYY-MM-DD date.' });
      return;
    }

    const nights = Number(body?.nights);
    if (!Number.isInteger(nights) || nights < 1 || nights > 14) {
      res.status(400).json({ error: 'nights must be an integer between 1 and 14.' });
      return;
    }

    if (!Array.isArray(body?.parks) || body.parks.length > 60) {
      res.status(400).json({ error: 'parks must be an array with up to 60 items.' });
      return;
    }

    const validParks: SearchParkInput[] = body.parks
      .filter((item): item is SearchParkInput => {
        if (!item || typeof item !== 'object') return false;
        const p = item as Record<string, unknown>;
        return (
          typeof p.id === 'number' &&
          Number.isFinite(p.id) &&
          typeof p.campflareSupported === 'boolean'
        );
      })
      .map((p) => ({
        id: p.id,
        name: typeof p.name === 'string' ? p.name.slice(0, 120) : undefined,
        state: typeof p.state === 'string' ? p.state.slice(0, 4) : undefined,
        lat: typeof p.lat === 'number' && Number.isFinite(p.lat) ? p.lat : undefined,
        lng: typeof p.lng === 'number' && Number.isFinite(p.lng) ? p.lng : undefined,
        ridbFacilityId:
          typeof p.ridbFacilityId === 'string' && FACILITY_ID_RE.test(p.ridbFacilityId)
            ? p.ridbFacilityId
            : undefined,
        campflareSupported: p.campflareSupported,
        campflareFacilityId:
          typeof p.campflareFacilityId === 'string' &&
          /^[A-Za-z0-9_-]{1,96}$/.test(p.campflareFacilityId)
            ? p.campflareFacilityId
            : undefined,
        inSeason: typeof p.inSeason === 'boolean' ? p.inSeason : undefined,
      }));

    const rawRig =
      body.rigFilter && typeof body.rigFilter === 'object'
        ? (body.rigFilter as Record<string, unknown>)
        : null;
    const rigFilter: RigAvailabilityFilter = {
      minLengthFt:
        rawRig && typeof rawRig.minLengthFt === 'number' && Number.isFinite(rawRig.minLengthFt)
          ? Math.max(0, Math.min(80, Math.round(rawRig.minLengthFt)))
          : 0,
      hookupPref:
        rawRig && (rawRig.hookupPref === 'full' || rawRig.hookupPref === 'ok')
          ? rawRig.hookupPref
          : '',
    };

    const apiKey = getCampflareApiKey();
    const baseUrl = getCampflareBaseUrl();
    const results: Record<number, ParkAvailabilityResult> = {};

    if (!apiKey) {
      for (const p of validParks) {
        results[p.id] = p.campflareSupported
          ? {
              parkId: p.id,
              status: 'unconfigured',
              note: 'Add CAMPFLARE_API_KEY in server secrets to check live openings.',
            }
          : {
              parkId: p.id,
              status: 'unsupported_private',
              note: 'Private / resort campground — check directly on the park site.',
            };
      }
      res.json({
        configured: false,
        baseUrlReady: true,
        provider: 'campflare',
        checkIn: body.checkIn,
        nights,
        results,
      });
      return;
    }

    const nightDates = Array.from({ length: nights }, (_, i) => addDaysIso(body.checkIn as string, i));
    const startDate = nightDates[0];
    const endDate = nightDates[nightDates.length - 1];
    const daysAhead = Math.round(
      (Date.parse(`${startDate}T00:00:00Z`) - Date.now()) / 86_400_000
    );

    const supportedParks: SearchParkInput[] = [];
    for (const p of validParks) {
      if (!p.campflareSupported) {
        results[p.id] = {
          parkId: p.id,
          status: 'unsupported_private',
          note: 'Private / resort campground — check directly on the park site.',
        };
      } else {
        supportedParks.push(p);
      }
    }

    const resolvedByParkId = new Map<number, CampflareResolvedPark>();
    let authFailureStatus: number | null = null;
    let rateLimited = false;

    await runWithConcurrency(supportedParks, 5, async (p) => {
      if (authFailureStatus || rateLimited) return;
      try {
        const resolved = await resolveCampflarePark(p, baseUrl, apiKey);
        if (resolved) {
          resolvedByParkId.set(p.id, resolved);
        } else {
          results[p.id] = {
            parkId: p.id,
            status: 'needs_mapping',
            note: 'No matching Campflare v2 listing found — use booking link to check.',
          };
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : '';
        if (msg.startsWith('AUTH_ERROR:')) {
          authFailureStatus = Number(msg.split(':')[1]) || 401;
        } else if (msg === 'RATE_LIMIT') {
          rateLimited = true;
        } else {
          results[p.id] = {
            parkId: p.id,
            status: 'error',
            note: 'Unable to look up park in Campflare right now.',
          };
        }
      }
    });

    if (authFailureStatus) {
      res.status(502).json({
        error: `Campflare returned HTTP ${authFailureStatus}. Check your CAMPFLARE_API_KEY.`,
      });
      return;
    }
    if (rateLimited) {
      res.status(429).json({
        error: 'Campflare rate limit reached. Wait a few seconds and try again.',
      });
      return;
    }

    const parksWithIds = supportedParks.filter((p) => {
      const m = resolvedByParkId.get(p.id);
      if (!m) return false;
      if (m.hasAvailabilityData === false) {
        results[p.id] = {
          parkId: p.id,
          status: 'needs_mapping',
          note: 'Live calendar unavailable on Campflare for this park — check portal directly.',
        };
        return false;
      }
      return true;
    });

    // Fetch bulk availability in chunks of 25 (Campflare v2 limit)
    const availabilityByCampgroundId = new Map<
      string,
      Array<{ campsite_id: string; availability: Record<string, string> }>
    >();

    for (let i = 0; i < parksWithIds.length; i += 25) {
      const batchParks = parksWithIds.slice(i, i + 25);
      const uniqueIds = Array.from(
        new Set(batchParks.map((p) => resolvedByParkId.get(p.id)!.campgroundId))
      );

      try {
        const upstream = await fetch(`${baseUrl}/campgrounds/availability`, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: apiKey,
          },
          body: JSON.stringify({
            campground_ids: uniqueIds,
            start_date: startDate,
            end_date: endDate,
          }),
          signal: AbortSignal.timeout(12000),
        });

        if (upstream.status === 401 || upstream.status === 403) {
          res.status(502).json({
            error: `Campflare returned HTTP ${upstream.status}. Check your CAMPFLARE_API_KEY.`,
          });
          return;
        }
        if (upstream.status === 429) {
          res.status(429).json({
            error: 'Campflare rate limit reached. Wait a few seconds and try again.',
          });
          return;
        }
        if (!upstream.ok) {
          for (const bp of batchParks) {
            results[bp.id] = {
              parkId: bp.id,
              status: 'error',
              note: `Campflare returned HTTP ${upstream.status}.`,
            };
          }
          continue;
        }

        const payload = (await upstream.json()) as {
          campgrounds?: Array<{
            campground_id?: string;
            campsite_availability?: Array<{
              campsite_id?: string;
              availability?: Record<string, string>;
            }>;
          }>;
        };

        for (const cg of Array.isArray(payload.campgrounds) ? payload.campgrounds : []) {
          if (!cg.campground_id) continue;
          const rows = (Array.isArray(cg.campsite_availability) ? cg.campsite_availability : [])
            .filter((r) => typeof r.campsite_id === 'string' && r.availability)
            .map((r) => ({
              campsite_id: r.campsite_id!,
              availability: r.availability!,
            }));
          availabilityByCampgroundId.set(cg.campground_id, rows);
        }
      } catch {
        for (const bp of batchParks) {
          results[bp.id] = {
            parkId: bp.id,
            status: 'error',
            note: 'Unable to reach Campflare availability right now.',
          };
        }
      }
    }

    // Fetch campsite specs (cached in memory) for parks that returned availability or need rig matching
    const cgIdsToInspect = parksWithIds
      .map((p) => resolvedByParkId.get(p.id)!.campgroundId)
      .filter((id) => availabilityByCampgroundId.has(id));

    await runWithConcurrency(Array.from(new Set(cgIdsToInspect)), 6, async (cgId) => {
      await getCampflareCampsites(cgId, baseUrl, apiKey);
    });

    for (const p of parksWithIds) {
      if (results[p.id]) continue;
      const resolved = resolvedByParkId.get(p.id)!;
      const rows = availabilityByCampgroundId.get(resolved.campgroundId);
      if (!rows) {
        if (resolved.status === 'closed') {
          results[p.id] = {
            parkId: p.id,
            status: 'closed',
            openSites: 0,
            totalOpenSites: 0,
            note: 'Campground closed for these dates.',
          };
        } else if (daysAhead >= 170 && p.inSeason !== false) {
          results[p.id] = {
            parkId: p.id,
            status: 'not_booking_yet',
            openSites: 0,
            totalOpenSites: 0,
            note: 'Not booking yet — reservations not open yet for these dates.',
          };
        } else if (p.inSeason === false) {
          results[p.id] = {
            parkId: p.id,
            status: 'closed',
            openSites: 0,
            totalOpenSites: 0,
            note: 'Campground closed for these dates.',
          };
        } else {
          results[p.id] = {
            parkId: p.id,
            status: 'not_booking_yet',
            openSites: 0,
            totalOpenSites: 0,
            note: 'Not booking yet — reservations not open yet for these dates.',
          };
        }
        continue;
      }

      const specs = campflareCampsitesCache.get(resolved.campgroundId)?.sites || [];
      const specById = new Map(specs.map((s) => [s.id, s]));
      const hasElectricData = specs.some((s) => s.electricHookups === true);
      const hasElectricWaterData = specs.some(
        (s) => s.electricHookups === true && s.waterHookups === true
      );
      const hasFullData = specs.some(
        (s) => s.electricHookups === true && s.waterHookups === true && s.sewerHookups === true
      );

      let totalAvailable = 0;
      let rigMatchingAvailable = 0;
      let fcfsCount = 0;
      const statusCounts: Record<string, number> = {};
      const openSitesList: OpenSiteDetail[] = [];

      for (const cs of rows) {
        for (const d of nightDates) {
          const val = cs.availability[d] ?? 'missing';
          statusCounts[val] = (statusCounts[val] || 0) + 1;
        }
        const isAllAvailable = nightDates.every((d) => cs.availability[d] === 'available');
        const isAllFcfs =
          !isAllAvailable &&
          nightDates.every((d) => cs.availability[d] === 'first-come-first-serve');

        if (isAllFcfs) {
          fcfsCount += 1;
          continue;
        }
        if (!isAllAvailable) continue;

        totalAvailable += 1;
        const spec = specById.get(cs.campsite_id);
        let matchesRig = true;
        if (spec) {
          if (!spec.allowsRv) matchesRig = false;
          else if (
            rigFilter.minLengthFt > 0 &&
            typeof spec.maxRvLength === 'number' &&
            spec.maxRvLength < rigFilter.minLengthFt
          ) {
            matchesRig = false;
          } else if (rigFilter.hookupPref === 'ok') {
            if (hasElectricWaterData) {
              if (!(spec.electricHookups === true && spec.waterHookups === true)) {
                matchesRig = false;
              }
            } else if (hasElectricData && spec.electricHookups === false) {
              matchesRig = false;
            }
          } else if (
            rigFilter.hookupPref === 'full' &&
            hasFullData &&
            !(spec.electricHookups && spec.waterHookups && spec.sewerHookups)
          ) {
            matchesRig = false;
          }
        }
        if (matchesRig) {
          rigMatchingAvailable += 1;
        }

        openSitesList.push({
          id: cs.campsite_id,
          name: spec?.name || cs.campsite_id,
          loop: spec?.loop,
          kind: spec?.kind,
          maxRvLength: spec?.maxRvLength ?? null,
          electricHookups: spec?.electricHookups ?? null,
          waterHookups: spec?.waterHookups ?? null,
          sewerHookups: spec?.sewerHookups ?? null,
          pullThrough: spec?.pullThrough ?? null,
          price: spec?.price ?? null,
          reservationUrl: spec?.reservationUrl,
          matchesRig,
        });
      }

      openSitesList.sort((a, b) => {
        if (Boolean(a.matchesRig) !== Boolean(b.matchesRig)) {
          return a.matchesRig ? -1 : 1;
        }
        const loopCmp = (a.loop || '').localeCompare(b.loop || '', undefined, { numeric: true });
        if (loopCmp !== 0) return loopCmp;
        return a.name.localeCompare(b.name, undefined, { numeric: true });
      });

      const detailLimit = validParks.length === 1 ? 60 : 6;
      const openSiteDetails = openSitesList.slice(0, detailLimit);

      const effectiveOpen = specs.length > 0 ? rigMatchingAvailable : totalAvailable;
      if (effectiveOpen > 0) {
        const rigQualifier =
          specs.length > 0 && rigMatchingAvailable < totalAvailable
            ? ` RV-fit (${totalAvailable} total)`
            : '';
        results[p.id] = {
          parkId: p.id,
          status: 'available',
          openSites: effectiveOpen,
          totalOpenSites: totalAvailable,
          note: `${effectiveOpen} open${rigQualifier} site${effectiveOpen === 1 ? '' : 's'} for ${startDate} (${nights}n)`,
          openSiteDetails,
        };
      } else if (totalAvailable > 0 && specs.length > 0) {
        results[p.id] = {
          parkId: p.id,
          status: 'rig_mismatch',
          openSites: 0,
          totalOpenSites: totalAvailable,
          note: `0 sites fit your rig requirements (${totalAvailable} other site${totalAvailable === 1 ? '' : 's'} open)`,
          openSiteDetails,
        };
      } else if (fcfsCount > 0) {
        results[p.id] = {
          parkId: p.id,
          status: 'fcfs',
          openSites: 0,
          totalOpenSites: 0,
          note: `First-come, first-served only (${fcfsCount} walk-up site${fcfsCount === 1 ? '' : 's'})`,
        };
      } else {
        const availableNights = statusCounts['available'] || 0;
        const reservedNights = statusCounts['reserved'] || 0;
        const notReleasedNights =
          (statusCounts['not-yet-released'] || 0) + (statusCounts['not-reservable'] || 0);
        const unknownNights = statusCounts['unknown'] || 0;
        const closedNights = statusCounts['closed'] || 0;

        if (notReleasedNights > 0) {
          results[p.id] = {
            parkId: p.id,
            status: 'not_booking_yet',
            openSites: 0,
            totalOpenSites: 0,
            note: 'Not booking yet — reservations not open yet for these dates.',
          };
        } else if (reservedNights > 0 || availableNights > 0) {
          results[p.id] = {
            parkId: p.id,
            status: 'full',
            openSites: 0,
            totalOpenSites: 0,
            note: 'Booked full — no openings found for these dates.',
          };
        } else if (resolved.status === 'closed' || (p.inSeason === false && daysAhead < 170)) {
          results[p.id] = {
            parkId: p.id,
            status: 'closed',
            openSites: 0,
            totalOpenSites: 0,
            note: 'Campground closed for these dates.',
          };
        } else if (closedNights > 0 && unknownNights === 0) {
          if (daysAhead >= 170) {
            results[p.id] = {
              parkId: p.id,
              status: 'not_booking_yet',
              openSites: 0,
              totalOpenSites: 0,
              note: 'Not booking yet — reservations not open yet for these dates.',
            };
          } else {
            results[p.id] = {
              parkId: p.id,
              status: 'closed',
              openSites: 0,
              totalOpenSites: 0,
              note: 'Campground closed for these dates.',
            };
          }
        } else {
          results[p.id] = {
            parkId: p.id,
            status: 'not_booking_yet',
            openSites: 0,
            totalOpenSites: 0,
            note: 'Not booking yet — reservations not open yet for these dates.',
          };
        }
      }
    }

    res.json({
      configured: true,
      baseUrlReady: true,
      provider: 'campflare',
      checkIn: body.checkIn,
      nights,
      results,
    });
  });

  // --- Live Campflare v2 Campground Details & Official Notices ---
  const liveCampgroundCache = new Map<string, { data: unknown; cachedAt: number }>();

  app.get('/api/campflare/campground/:id/live', async (req, res) => {
    const apiKey = getCampflareApiKey();
    if (!apiKey) {
      res.status(503).json({ error: 'Campflare API key is not configured.' });
      return;
    }

    const cgId = String(req.params.id || '').trim();
    if (!/^[A-Za-z0-9_-]{1,120}$/.test(cgId)) {
      res.status(400).json({ error: 'Invalid Campflare campground ID.' });
      return;
    }

    const cached = liveCampgroundCache.get(cgId);
    if (cached && Date.now() - cached.cachedAt < 10 * 60 * 1000) {
      res.json(cached.data);
      return;
    }

    const baseUrl = getCampflareBaseUrl();
    const headers = {
      Accept: 'application/json',
      Authorization: apiKey,
    };

    try {
      const [cgRes, noticesRes] = await Promise.all([
        fetch(`${baseUrl}/campground/${encodeURIComponent(cgId)}`, {
          headers,
          signal: AbortSignal.timeout(8000),
        }),
        fetch(`${baseUrl}/campground/${encodeURIComponent(cgId)}/notices`, {
          headers,
          signal: AbortSignal.timeout(8000),
        }),
      ]);

      if (!cgRes.ok) {
        res.status(cgRes.status === 404 ? 404 : 502).json({
          error: `Campflare returned HTTP ${cgRes.status}.`,
        });
        return;
      }

      const cg = (await cgRes.json()) as Record<string, any>;
      const noticesRaw = noticesRes.ok ? ((await noticesRes.json()) as unknown) : [];
      const noticeRows = Array.isArray(noticesRaw)
        ? noticesRaw
        : noticesRaw &&
          typeof noticesRaw === 'object' &&
          Array.isArray((noticesRaw as { notices?: unknown[] }).notices)
        ? (noticesRaw as { notices: unknown[] }).notices
        : [];

      const notices = noticeRows
        .filter((n): n is Record<string, any> => Boolean(n && typeof n === 'object'))
        .map((n) => ({
          id: typeof n.id === 'string' ? n.id : '',
          title: stripHtmlPlain(n.title),
          description: stripHtmlPlain(n.description),
          kind: typeof n.kind === 'string' ? stripHtmlPlain(n.kind) : 'info',
          severity: typeof n.severity === 'string' ? stripHtmlPlain(n.severity) : 'info',
          start: typeof n.start === 'string' ? n.start : undefined,
          end: typeof n.end === 'string' ? n.end : undefined,
          sourceName: typeof n.source?.name === 'string' ? stripHtmlPlain(n.source.name) : undefined,
          sourceUrl: normalizeReservationUrl(n.source?.url),
        }))
        .filter((n) => n.title || n.description);

      const livePayload = {
        campgroundId: cgId,
        status: cg.status === 'closed' ? 'closed' : 'open',
        statusDescription: stripHtmlPlain(cg.status_description) || undefined,
        checkInTime: stripHtmlPlain(cg.default_campsite_schedule?.check_in_time) || undefined,
        checkOutTime: stripHtmlPlain(cg.default_campsite_schedule?.check_out_time) || undefined,
        reservationUrl: normalizeReservationUrl(cg.reservation_url),
        agencyName: stripHtmlPlain(cg.management?.agency_name) || undefined,
        phone: stripHtmlPlain(cg.contact?.primary_phone) || undefined,
        priceRange:
          typeof cg.price?.minimum === 'number' && typeof cg.price?.maximum === 'number'
            ? [Math.round(cg.price.minimum), Math.round(cg.price.maximum)]
            : undefined,
        cellService: cg.cell_service
          ? {
              verizon: typeof cg.cell_service.verizon === 'number' ? cg.cell_service.verizon : undefined,
              att: typeof cg.cell_service.att === 'number' ? cg.cell_service.att : undefined,
              tmobile: typeof cg.cell_service.tmobile === 'number' ? cg.cell_service.tmobile : undefined,
            }
          : undefined,
        notices,
      };

      liveCampgroundCache.set(cgId, { data: livePayload, cachedAt: Date.now() });
      if (liveCampgroundCache.size > 250) {
        const oldest = liveCampgroundCache.keys().next().value;
        if (oldest) liveCampgroundCache.delete(oldest);
      }
      res.json(livePayload);
    } catch {
      res.status(502).json({ error: 'Unable to load live Campflare campground details.' });
    }
  });

  // --- Live Campflare v2 Availability Alerts & Webhook Receiver ---
  const webhookNotificationsByAlertId = new Map<
    string,
    Array<{ id: string; triggeredAt: string; message: string; availableCount?: number }>
  >();

  app.post('/api/campflare/webhook', (req, res) => {
    const expectedSecret = process.env.CAMPFLARE_WEBHOOK_SECRET?.trim();
    if (expectedSecret) {
      const providedHeader = String(
        req.headers['x-campflare-secret'] ||
          req.headers['x-webhook-secret'] ||
          ''
      ).trim();
      const expectedBuf = Buffer.from(expectedSecret);
      const providedBuf = Buffer.from(providedHeader);
      if (
        expectedBuf.length !== providedBuf.length ||
        !crypto.timingSafeEqual(expectedBuf, providedBuf)
      ) {
        res.status(401).json({ error: 'Unauthorized webhook request.' });
        return;
      }
    }
    const payload = (req.body || {}) as Record<string, any>;
    const alertId = typeof payload.alert_id === 'string' ? payload.alert_id.trim() : '';
    if (/^[A-Za-z0-9_-]{1,120}$/.test(alertId)) {
      const list = webhookNotificationsByAlertId.get(alertId) || [];
      const rawCount = Array.isArray(payload.available_campsites)
        ? payload.available_campsites.length
        : typeof payload.available_count === 'number' && Number.isFinite(payload.available_count)
        ? Math.max(0, Math.min(1000, Math.round(payload.available_count)))
        : undefined;
      list.unshift({
        id:
          typeof payload.id === 'string' && payload.id.length <= 120
            ? payload.id
            : `${Date.now()}`,
        triggeredAt:
          typeof payload.timestamp === 'string' && payload.timestamp.length <= 64
            ? payload.timestamp
            : new Date().toISOString(),
        availableCount: rawCount,
        message:
          typeof rawCount === 'number'
            ? `${rawCount} matching campsite${rawCount === 1 ? '' : 's'} opened`
            : 'Availability change detected by Campflare',
      });
      webhookNotificationsByAlertId.set(alertId, list.slice(0, 20));
      if (webhookNotificationsByAlertId.size > 100) {
        const oldestKey = webhookNotificationsByAlertId.keys().next().value;
        if (oldestKey) webhookNotificationsByAlertId.delete(oldestKey);
      }
    }
    res.status(200).json({ received: true });
  });

  app.post('/api/availability/alerts', async (req, res) => {
    const apiKey = getCampflareApiKey();
    if (!apiKey) {
      res.status(503).json({ error: 'Campflare API key is not configured.' });
      return;
    }

    const body = (req.body || {}) as {
      park?: SearchParkInput;
      checkIn?: string;
      nights?: number;
      minRvLength?: number;
      webhookOverrideUrl?: string;
      emailNote?: string;
    };

    if (!isValidIsoDate(body.checkIn)) {
      res.status(400).json({ error: 'Please select a valid check-in date (YYYY-MM-DD).' });
      return;
    }
    const nights = Number(body.nights) || 2;
    if (!Number.isInteger(nights) || nights < 1 || nights > 14) {
      res.status(400).json({ error: 'Stay length must be between 1 and 14 nights.' });
      return;
    }
    if (!body.park || typeof body.park.id !== 'number' || !Number.isFinite(body.park.id)) {
      res.status(400).json({ error: 'Missing campground details.' });
      return;
    }
    const sanitizedPark: SearchParkInput = {
      id: body.park.id,
      name: typeof body.park.name === 'string' ? body.park.name.slice(0, 120) : undefined,
      state: typeof body.park.state === 'string' ? body.park.state.slice(0, 4) : undefined,
      lat: typeof body.park.lat === 'number' && Number.isFinite(body.park.lat) ? body.park.lat : undefined,
      lng: typeof body.park.lng === 'number' && Number.isFinite(body.park.lng) ? body.park.lng : undefined,
      ridbFacilityId:
        typeof body.park.ridbFacilityId === 'string' && FACILITY_ID_RE.test(body.park.ridbFacilityId)
          ? body.park.ridbFacilityId
          : undefined,
      campflareSupported: Boolean(body.park.campflareSupported),
      campflareFacilityId:
        typeof body.park.campflareFacilityId === 'string' &&
        /^[A-Za-z0-9_-]{1,96}$/.test(body.park.campflareFacilityId)
          ? body.park.campflareFacilityId
          : undefined,
    };

    const rawOverride = typeof body.webhookOverrideUrl === 'string' ? body.webhookOverrideUrl.trim() : '';
    let validatedWebhookUrl: string | undefined;
    if (rawOverride) {
      const parsedUrl = isPublicHttpsWebhookUrl(rawOverride);
      if (!parsedUrl) {
        res.status(400).json({
          error: 'Custom webhook URL must be a public https:// URL (no localhost or private network addresses).',
        });
        return;
      }
      validatedWebhookUrl = parsedUrl.toString();
    }

    const baseUrl = getCampflareBaseUrl();

    try {
      const resolved = await resolveCampflarePark(sanitizedPark, baseUrl, apiKey);
      if (!resolved?.campgroundId) {
        res.status(404).json({
          error: 'Could not match this campground to a Campflare facility ID yet.',
        });
        return;
      }

      const parameters: Record<string, unknown> = {
        date_ranges: [{ starting_date: body.checkIn, nights }],
        status: ['available'],
      };
      if (typeof body.minRvLength === 'number' && body.minRvLength > 0 && body.minRvLength <= 80) {
        parameters.min_rv_length = Math.round(body.minRvLength);
      }

      const metadata: Record<string, string> = {};
      if (body.park.name) metadata.parkName = String(body.park.name).slice(0, 120);
      if (body.emailNote && typeof body.emailNote === 'string') {
        metadata.emailNote = body.emailNote.trim().slice(0, 120);
      }

      const requestBody: Record<string, unknown> = {
        campground_ids: [resolved.campgroundId],
        parameters,
        ...(Object.keys(metadata).length > 0 ? { metadata } : {}),
        ...(validatedWebhookUrl ? { webhook_override_url: validatedWebhookUrl } : {}),
      };

      const createAlert = async (payload: Record<string, unknown>) =>
        fetch(`${baseUrl}/alert/create`, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: apiKey,
          },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(10000),
        });

      let upstream = await createAlert(requestBody);

      // If the Campflare account has no default webhook configured yet, retry using our validated public HTTPS webhook receiver
      if (upstream.status === 400 && !requestBody.webhook_override_url) {
        const forwardedProto = String(req.headers['x-forwarded-proto'] || req.protocol || '')
          .split(',')[0]
          .trim()
          .toLowerCase();
        const rawHost = String(req.headers['x-forwarded-host'] || req.get('host') || '')
          .split(',')[0]
          .trim();
        const appUrlEnv = process.env.APP_URL?.trim();
        let fallbackWebhook = '';
        if (appUrlEnv) {
          const parsedAppUrl = isPublicHttpsWebhookUrl(`${appUrlEnv.replace(/\/$/, '')}/api/campflare/webhook`);
          if (parsedAppUrl) fallbackWebhook = parsedAppUrl.toString();
        } else if (
          forwardedProto === 'https' &&
          rawHost &&
          /^[a-z0-9.-]+(?::\d{1,5})?$/i.test(rawHost)
        ) {
          const parsedHostUrl = isPublicHttpsWebhookUrl(`https://${rawHost}/api/campflare/webhook`);
          if (parsedHostUrl) fallbackWebhook = parsedHostUrl.toString();
        }
        if (fallbackWebhook) {
          upstream = await createAlert({
            ...requestBody,
            webhook_override_url: fallbackWebhook,
          });
        }
      }

      const text = await upstream.text();
      let parsed: Record<string, any> = {};
      try {
        parsed = text ? (JSON.parse(text) as Record<string, any>) : {};
      } catch {
        parsed = {};
      }

      if (!upstream.ok) {
        const upstreamMsg =
          typeof parsed.message === 'string'
            ? parsed.message
            : typeof parsed.error === 'string'
            ? parsed.error
            : `Campflare returned HTTP ${upstream.status}.`;
        res.status(upstream.status >= 400 && upstream.status < 500 ? 400 : 502).json({
          error: upstreamMsg,
          campgroundId: resolved.campgroundId,
        });
        return;
      }

      res.json({
        id: parsed.id,
        status: parsed.status || 'active',
        campgroundId: resolved.campgroundId,
        checkIn: body.checkIn,
        nights,
        minRvLength:
          typeof body.minRvLength === 'number' && body.minRvLength > 0
            ? Math.round(body.minRvLength)
            : undefined,
        createdAt: parsed.created_at || new Date().toISOString(),
        notifications: Array.isArray(parsed.notifications) ? parsed.notifications : [],
      });
    } catch (err) {
      const isAuthError = err instanceof Error && err.message.startsWith('AUTH_ERROR');
      res.status(isAuthError ? 502 : 500).json({
        error: isAuthError
          ? 'Campflare rejected the API key. Check server configuration.'
          : 'Unable to create Campflare alert right now.',
      });
    }
  });

  app.get('/api/availability/alerts/:id', async (req, res) => {
    const apiKey = getCampflareApiKey();
    if (!apiKey) {
      res.status(503).json({ error: 'Campflare API key is not configured.' });
      return;
    }
    const alertId = String(req.params.id || '').trim();
    if (!/^[A-Za-z0-9_-]{1,120}$/.test(alertId)) {
      res.status(400).json({ error: 'Invalid alert ID.' });
      return;
    }
    const baseUrl = getCampflareBaseUrl();
    try {
      const upstream = await fetch(`${baseUrl}/alert/${encodeURIComponent(alertId)}`, {
        headers: {
          Accept: 'application/json',
          Authorization: apiKey,
        },
        signal: AbortSignal.timeout(8000),
      });
      if (!upstream.ok) {
        res.status(upstream.status === 404 ? 404 : 502).json({
          error: `Campflare returned HTTP ${upstream.status}.`,
        });
        return;
      }
      const data = (await upstream.json()) as Record<string, any>;
      const apiNotifications = Array.isArray(data.notifications) ? data.notifications : [];
      const webhookNotes = webhookNotificationsByAlertId.get(alertId) || [];
      res.json({
        id: data.id || alertId,
        status: data.status || 'active',
        notifications: apiNotifications.length > 0 ? apiNotifications : webhookNotes,
      });
    } catch {
      res.status(502).json({ error: 'Unable to check alert status.' });
    }
  });

  app.post('/api/availability/alerts/:id/cancel', async (req, res) => {
    const apiKey = getCampflareApiKey();
    if (!apiKey) {
      res.status(503).json({ error: 'Campflare API key is not configured.' });
      return;
    }
    const alertId = String(req.params.id || '').trim();
    if (!/^[A-Za-z0-9_-]{1,120}$/.test(alertId)) {
      res.status(400).json({ error: 'Invalid alert ID.' });
      return;
    }
    const baseUrl = getCampflareBaseUrl();
    try {
      const upstream = await fetch(`${baseUrl}/alert/${encodeURIComponent(alertId)}/cancel`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          Authorization: apiKey,
        },
        signal: AbortSignal.timeout(8000),
      });
      if (!upstream.ok) {
        res.status(upstream.status === 404 ? 404 : 502).json({
          error: `Campflare returned HTTP ${upstream.status}.`,
        });
        return;
      }
      const data = (await upstream.json()) as Record<string, any>;
      res.json({
        id: data.id || alertId,
        status: data.status || 'cancelled',
      });
    } catch {
      res.status(502).json({ error: 'Unable to cancel Campflare alert.' });
    }
  });

  // --- Recreation.gov RIDB Discovery Proxy (server-side API key only) ---
  app.get('/api/ridb/status', (_req, res) => {
    const configured = Boolean(process.env.RIDB_API_KEY?.trim());
    res.json({ configured });
  });

  app.get('/api/ridb/facilities', async (req, res) => {
    const apiKey = process.env.RIDB_API_KEY?.trim();
    if (!apiKey) {
      res.json({ configured: false, facilities: [] });
      return;
    }

    const rawState = String(req.query.state || 'NC').toUpperCase();
    if (!ALLOWED_RIDB_STATES.has(rawState)) {
      res.status(400).json({ error: 'state must be NC, VA, SC, TN, WV, GA, or MD.' });
      return;
    }

    const rawQuery = typeof req.query.query === 'string' ? req.query.query.trim().slice(0, 80) : '';
    const maxMilesRaw = Number(req.query.maxMiles ?? 260);
    const maxMiles = Number.isFinite(maxMilesRaw)
      ? Math.min(Math.max(Math.round(maxMilesRaw), 10), 320)
      : 260;

    try {
      const url = new URL(`${RIDB_BASE_URL}/facilities`);
      url.searchParams.set('state', rawState);
      url.searchParams.set('limit', '50');
      url.searchParams.set('full', 'false');
      if (rawQuery) url.searchParams.set('query', rawQuery);

      const upstream = await fetch(url.toString(), {
        headers: {
          Accept: 'application/json',
          apikey: apiKey,
        },
        signal: AbortSignal.timeout(8000),
      });

      if (!upstream.ok) {
        const status = upstream.status === 429 ? 429 : 502;
        res.status(status).json({
          error: `Recreation.gov returned HTTP ${upstream.status}. Check your RIDB_API_KEY.`,
        });
        return;
      }

      const payload = (await upstream.json()) as {
        RECDATA?: Array<Record<string, unknown>>;
      };

      const rows = Array.isArray(payload.RECDATA) ? payload.RECDATA : [];
      const mapped = rows
        .map((row) => {
          const facilityId = String(row.FacilityID || '').trim();
          const lat = Number(row.FacilityLatitude);
          const lng = Number(row.FacilityLongitude);
          const rawName = stripHtmlPlain(row.FacilityName);
          const name =
            rawName && rawName === rawName.toUpperCase() && rawName.length > 4
              ? rawName
                  .toLowerCase()
                  .replace(/\b([a-z])/g, (ch) => ch.toUpperCase())
                  .replace(/\b(Sra|Sp|Ns|Nf|Usa|Usace|Ohv|Rv|Atv)\b/g, (m) => m.toUpperCase())
              : rawName;
          if (!FACILITY_ID_RE.test(facilityId) || !name || !Number.isFinite(lat) || !Number.isFinite(lng) || (lat === 0 && lng === 0)) {
            return null;
          }
          const miles = haversineMiles(DURHAM_LAT, DURHAM_LNG, lat, lng);
          if (miles > maxMiles) return null;
          const estDriveHours = Math.max(0.2, Math.round(((miles * 1.22) / 52) * 10) / 10);
          const rawDesc = stripHtmlPlain(row.FacilityDescription)
            .replace(/^Overview\s+/, '')
            .replace(/\s+Recreation\s+(?!(?:Area|Site|Center)\b)(?=[A-Z])/g, ' · ');
          return {
            facilityId,
            name,
            state: rawState,
            lat,
            lng,
            milesFromDurham: Math.round(miles),
            estDriveHours,
            description: rawDesc.slice(0, 420),
            phone: stripHtmlPlain(row.FacilityPhone) || undefined,
            bookingUrl: `https://www.recreation.gov/camping/campgrounds/${encodeURIComponent(facilityId)}`,
            reservable: Boolean(row.Reservable),
          };
        })
        .filter((item): item is NonNullable<typeof item> => item !== null)
        .sort((a, b) => {
          if (a.reservable !== b.reservable) return a.reservable ? -1 : 1;
          return a.milesFromDurham - b.milesFromDurham;
        });

      const facilities = mapped.some((f) => f.reservable)
        ? mapped.filter((f) => f.reservable)
        : mapped;

      res.json({ configured: true, facilities });
    } catch {
      res.status(502).json({ error: 'Could not reach Recreation.gov right now. Please try again.' });
    }
  });

  app.get('/api/ridb/facilities/:facilityId/summary', async (req, res) => {
    const apiKey = process.env.RIDB_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({ error: 'RIDB_API_KEY is not configured.' });
      return;
    }

    const facilityId = String(req.params.facilityId || '').trim();
    if (!FACILITY_ID_RE.test(facilityId)) {
      res.status(400).json({ error: 'Invalid Recreation.gov facility ID.' });
      return;
    }

    try {
      const url = new URL(`${RIDB_BASE_URL}/facilities/${encodeURIComponent(facilityId)}/campsites`);
      url.searchParams.set('limit', '50');

      const upstream = await fetch(url.toString(), {
        headers: {
          Accept: 'application/json',
          apikey: apiKey,
        },
        signal: AbortSignal.timeout(8000),
      });

      if (!upstream.ok) {
        res.status(502).json({ error: `Recreation.gov returned HTTP ${upstream.status}.` });
        return;
      }

      const payload = (await upstream.json()) as {
        RECDATA?: Array<{
          ATTRIBUTES?: Array<{ AttributeName?: string; AttributeValue?: string }>;
          PERMITTEDEQUIPMENT?: Array<{ EquipmentName?: string; MaxLength?: number | string }>;
          CampsiteType?: string;
        }>;
      };

      const sites = Array.isArray(payload.RECDATA) ? payload.RECDATA : [];
      let electricSites = 0;
      let hasFullHookup = false;
      let maxRvLength = 0;
      const textChunks: string[] = [];

      for (const site of sites) {
        const attrs = Array.isArray(site.ATTRIBUTES) ? site.ATTRIBUTES : [];
        let siteElec = false;
        let siteWater = false;
        let siteSewer = false;

        for (const attr of attrs) {
          const name = String(attr.AttributeName || '').toLowerCase();
          const val = String(attr.AttributeValue || '').trim();
          const valLower = val.toLowerCase();

          if (name.includes('full hookup') && val && valLower !== '0' && valLower !== 'no' && valLower !== 'none' && valLower !== 'n/a') {
            siteElec = true;
            siteWater = true;
            siteSewer = true;
          }
          if ((name === 'electricity hookup' || name.includes('electric hookup')) && val && valLower !== '0' && valLower !== 'no' && valLower !== 'none' && valLower !== 'n/a') {
            siteElec = true;
          }
          if (name === 'water hookup' && val && valLower !== '0' && valLower !== 'no' && valLower !== 'none' && valLower !== 'n/a') {
            siteWater = true;
          }
          if (name === 'sewer hookup' && val && valLower !== '0' && valLower !== 'no' && valLower !== 'none' && valLower !== 'n/a') {
            siteSewer = true;
          }
          if (name.includes('max vehicle length')) {
            const num = Number(val);
            if (Number.isFinite(num) && num > maxRvLength && num <= 120) {
              maxRvLength = Math.round(num);
            }
          }
          if (val) textChunks.push(`${name} ${val}`);
        }

        const equip = Array.isArray(site.PERMITTEDEQUIPMENT) ? site.PERMITTEDEQUIPMENT : [];
        for (const eq of equip) {
          const maxLen = Number(eq.MaxLength);
          if (Number.isFinite(maxLen) && maxLen > maxRvLength && maxLen <= 120) {
            maxRvLength = Math.round(maxLen);
          }
        }

        if (siteElec) electricSites += 1;
        if (siteElec && siteWater && siteSewer) hasFullHookup = true;
      }

      res.json({
        facilityId,
        totalSampled: sites.length,
        hasElectric: electricSites > 0,
        hasFullHookup,
        electricSites,
        maxRvLength,
        activities: extractActivityKeys(textChunks.join(' ')),
      });
    } catch {
      res.status(502).json({ error: 'Unable to load campsite details from Recreation.gov.' });
    }
  });

  // --- NOAA 1991-2020 Monthly Climate Normals Lookup (keyless) ---
  app.get('/api/climate/normals', async (req, res) => {
    const lat = Number(req.query.lat);
    const lng = Number(req.query.lng);

    if (
      !Number.isFinite(lat) ||
      !Number.isFinite(lng) ||
      lat < 24 ||
      lat > 50 ||
      lng < -126 ||
      lng > -66
    ) {
      res.status(400).json({ error: 'lat and lng must be valid US coordinates.' });
      return;
    }

    try {
      const stations = await getNoaaStations();
      const nearest = stations
        .map((s) => ({
          ...s,
          distanceMiles: haversineMiles(lat, lng, s.lat, s.lng),
        }))
        .sort((a, b) => a.distanceMiles - b.distanceMiles)
        .slice(0, 6);

      const milesFromDurham = Math.round(haversineMiles(DURHAM_LAT, DURHAM_LNG, lat, lng));
      const estDriveHours = Math.max(0.2, Math.round(((milesFromDurham * 1.18) / 56) * 10) / 10);

      for (const st of nearest) {
        const cached = cachedStationNormals.get(st.id);
        if (cached) {
          res.json({
            stationId: st.id,
            stationLabel: `${formatNoaaStationName(st.name)}, ${st.state}`,
            distanceMiles: Math.max(1, Math.round(st.distanceMiles)),
            milesFromDurham,
            estDriveHours,
            temps: cached,
          });
          return;
        }
      }

      const endpoint = new URL(NOAA_NORMALS_URL);
      endpoint.searchParams.set('dataset', 'normals-monthly-1991-2020');
      endpoint.searchParams.set('stations', nearest.map((s) => s.id).join(','));
      endpoint.searchParams.set('dataTypes', 'MLY-TMAX-NORMAL,MLY-TMIN-NORMAL');
      endpoint.searchParams.set('format', 'json');

      const upstream = await fetch(endpoint.toString(), {
        signal: AbortSignal.timeout(15000),
      });
      if (!upstream.ok) {
        res.status(502).json({ error: 'NOAA climate service returned an error.' });
        return;
      }

      const rows = (await upstream.json()) as Array<Record<string, unknown>>;
      const byStation = new Map<string, Array<[number, number] | null>>();
      for (const row of Array.isArray(rows) ? rows : []) {
        const sid = typeof row.STATION === 'string' ? row.STATION : '';
        if (!sid) continue;
        if (!byStation.has(sid)) byStation.set(sid, Array(12).fill(null));
        const m = Number(row.DATE) - 1;
        const rawH = typeof row['MLY-TMAX-NORMAL'] === 'string' ? row['MLY-TMAX-NORMAL'].trim() : '';
        const rawL = typeof row['MLY-TMIN-NORMAL'] === 'string' ? row['MLY-TMIN-NORMAL'].trim() : '';
        if (!rawH || !rawL || m < 0 || m > 11) continue;
        const h = Math.round(Number(rawH));
        const l = Math.round(Number(rawL));
        if (!Number.isFinite(h) || !Number.isFinite(l) || h < 10 || h > 115 || l < -15 || l > 95 || h < l) {
          continue;
        }
        byStation.get(sid)![m] = [h, l];
      }

      for (const st of nearest) {
        const arr = byStation.get(st.id);
        if (arr && !arr.some((cell) => cell === null)) {
          const valid = arr as [number, number][];
          cachedStationNormals.set(st.id, valid);
          if (cachedStationNormals.size > 500) {
            const oldest = cachedStationNormals.keys().next().value;
            if (oldest !== undefined) cachedStationNormals.delete(oldest);
          }
          res.json({
            stationId: st.id,
            stationLabel: `${formatNoaaStationName(st.name)}, ${st.state}`,
            distanceMiles: Math.max(1, Math.round(st.distanceMiles)),
            milesFromDurham,
            estDriveHours,
            temps: valid,
          });
          return;
        }
      }

      res.status(404).json({ error: 'No nearby NOAA 1991-2020 temperature station found.' });
    } catch {
      res.status(502).json({ error: 'Unable to reach NOAA climate normals right now.' });
    }
  });

  const distPath = path.join(__dirname, 'dist');
  const isProd = process.env.NODE_ENV === 'production' || (fs.existsSync(distPath) && process.env.USE_VITE_DEV !== '1' && process.argv.includes('--prod'));

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distPath));
    app.use((req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`RV Camping Planner server listening on http://${HOST}:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
