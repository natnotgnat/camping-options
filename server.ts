import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ALLOWED_CAMPFLARE_HOSTS = new Set(['campflare.com', 'api.campflare.com']);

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
