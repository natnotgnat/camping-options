import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const FACILITY_ID_RE = /^\d{1,12}$/;
const ALLOWED_CAMPFLARE_HOSTS = new Set(['campflare.com', 'api.campflare.com']);
const ALLOWED_RIDB_STATES = new Set(['NC', 'VA', 'SC', 'TN', 'WV', 'GA']);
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
  if (/\bboat|\bramp\b|\blunch\b|\bmarina\b/.test(lower)) found.add('boat');
  if (/\bbik|\bcycl/.test(lower)) found.add('bike');
  if (/\bocean|\bcoast|\bdune|\bbeach\b/.test(lower)) found.add('beach');
  if (/\bbird|\bwildlif/.test(lower)) found.add('bird');
  if (/\bwaterfall|\bcascade/.test(lower)) found.add('waterfall');
  if (/\bhorse|\bequest|\bbridle/.test(lower)) found.add('horse');
  if (/\btrout\b/.test(lower)) found.add('trout');
  return [...found];
}

interface SearchParkInput {
  id: number;
  campflareSupported: boolean;
  campflareFacilityId?: string;
}

interface ParkAvailabilityResult {
  parkId: number;
  status: 'available' | 'full' | 'unsupported_private' | 'needs_mapping' | 'unconfigured' | 'error';
  openSites?: number;
  note?: string;
}

function getCampflareBaseUrl(): string | null {
  const raw = process.env.CAMPFLARE_API_BASE_URL?.trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:' || !ALLOWED_CAMPFLARE_HOSTS.has(parsed.hostname)) {
      return null;
    }
    return parsed.origin + parsed.pathname.replace(/\/+$/, '');
  } catch {
    return null;
  }
}

function isValidIsoDate(value: unknown): value is string {
  if (typeof value !== 'string' || !DATE_RE.test(value)) return false;
  const parsed = new Date(`${value}T12:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(value);
}

async function start() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/availability/status', (_req, res) => {
    const configured = Boolean(process.env.CAMPFLARE_API_KEY?.trim());
    const baseUrlReady = Boolean(getCampflareBaseUrl());
    res.json({
      configured,
      baseUrlReady,
      provider: 'campflare',
    });
  });

  app.post('/api/availability/search', async (req, res) => {
    const body = req.body as {
      checkIn?: unknown;
      nights?: unknown;
      parks?: unknown;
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
        campflareSupported: p.campflareSupported,
        campflareFacilityId:
          typeof p.campflareFacilityId === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(p.campflareFacilityId)
            ? p.campflareFacilityId
            : undefined,
      }));

    const apiKey = process.env.CAMPFLARE_API_KEY?.trim();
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
        provider: 'campflare',
        checkIn: body.checkIn,
        nights,
        results,
      });
      return;
    }

    const checkOutDate = new Date(`${body.checkIn}T12:00:00Z`);
    checkOutDate.setUTCDate(checkOutDate.getUTCDate() + nights);
    const checkOut = checkOutDate.toISOString().slice(0, 10);

    for (const p of validParks) {
      if (!p.campflareSupported) {
        results[p.id] = {
          parkId: p.id,
          status: 'unsupported_private',
          note: 'Private / resort campground — not tracked by Campflare.',
        };
        continue;
      }
      if (!p.campflareFacilityId || !baseUrl) {
        results[p.id] = {
          parkId: p.id,
          status: 'needs_mapping',
          note: !baseUrl
            ? 'Set CAMPFLARE_API_BASE_URL from your Campflare invite docs to activate queries.'
            : 'Campflare facility ID not mapped yet for this park.',
        };
        continue;
      }

      try {
        const endpoint = new URL(`${baseUrl}/availability`);
        endpoint.searchParams.set('facilityId', p.campflareFacilityId);
        endpoint.searchParams.set('startDate', body.checkIn);
        endpoint.searchParams.set('endDate', checkOut);

        const upstream = await fetch(endpoint.toString(), {
          method: 'GET',
          headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
          signal: AbortSignal.timeout(8000),
        });

        if (!upstream.ok) {
          results[p.id] = {
            parkId: p.id,
            status: 'error',
            note: `Campflare returned HTTP ${upstream.status}.`,
          };
          continue;
        }

        const payload = (await upstream.json()) as {
          availableCount?: number;
          sites?: unknown[];
        };
        const openSites =
          typeof payload.availableCount === 'number'
            ? payload.availableCount
            : Array.isArray(payload.sites)
            ? payload.sites.length
            : 0;

        results[p.id] = {
          parkId: p.id,
          status: openSites > 0 ? 'available' : 'full',
          openSites,
          note:
            openSites > 0
              ? `${openSites} open site${openSites === 1 ? '' : 's'} for ${body.checkIn} (${nights}n)`
              : `No openings found for ${body.checkIn} (${nights}n)`,
        };
      } catch {
        results[p.id] = {
          parkId: p.id,
          status: 'error',
          note: 'Unable to reach Campflare right now.',
        };
      }
    }

    res.json({
      configured: true,
      baseUrlReady: Boolean(baseUrl),
      provider: 'campflare',
      checkIn: body.checkIn,
      nights,
      results,
    });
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
      res.status(400).json({ error: 'state must be NC, VA, SC, TN, WV, or GA.' });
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
        res.status(upstream.status === 401 || upstream.status === 403 ? 502 : upstream.status).json({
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
