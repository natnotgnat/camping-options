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
            .replace(/\s+Recreation\s+(?=[A-Z])/g, ' · ');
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
