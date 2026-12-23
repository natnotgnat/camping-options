import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ExternalLink,
  Loader2,
  MapPin,
  Plus,
  Search,
} from 'lucide-react';
import type {
  ActivityKey,
  Park,
  Region,
  RidbCampsiteSummary,
  RidbFacilitySummary,
  RidbStatus,
  StateCode,
} from '../types/park';
import { DURHAM_HOME } from '../data/parks';
import { formatDrive } from '../utils/climate';
import { loadCachedLocations, saveCachedLocations } from '../utils/mapCache';

interface RidbDiscoveryPanelProps {
  existingParks: Park[];
  onAddPark: (park: Park) => void;
}

function inferRegionFromCoords(state: StateCode, lng: number): { region: Region; tempOffset: number } {
  if (state === 'TN' || state === 'WV') return { region: 'Mountains', tempOffset: -8 };
  if (state === 'GA') {
    return lng <= -83.1
      ? { region: 'Mountains', tempOffset: -5 }
      : { region: 'Foothills', tempOffset: 0 };
  }
  if (state === 'NC') {
    if (lng <= -81.5) return { region: 'Mountains', tempOffset: -9 };
    if (lng <= -80.1) return { region: 'Foothills', tempOffset: -3 };
    if (lng <= -78.2) return { region: 'Piedmont', tempOffset: 0 };
    if (lng <= -76.4) return { region: 'Coastal Plain', tempOffset: 2 };
    return { region: 'Coast', tempOffset: 2 };
  }
  if (state === 'VA') {
    if (lng <= -79.6) return { region: 'Mountains', tempOffset: -7 };
    if (lng <= -78.8) return { region: 'Foothills', tempOffset: -2 };
    if (lng <= -77.1) return { region: 'Piedmont', tempOffset: 0 };
    return { region: 'Coast', tempOffset: 1 };
  }
  if (state === 'MD') {
    if (lng <= -78.0) return { region: 'Mountains', tempOffset: -5 };
    if (lng <= -76.7) return { region: 'Piedmont', tempOffset: -2 };
    return { region: 'Coast', tempOffset: 0 };
  }
  // SC
  if (lng <= -82.6) return { region: 'Foothills', tempOffset: -2 };
  if (lng <= -80.4) return { region: 'Piedmont', tempOffset: 2 };
  return { region: 'Coast', tempOffset: 4 };
}

function guessActivitiesFromText(text: string): ActivityKey[] {
  const lower = text.toLowerCase();
  const acts: ActivityKey[] = [];
  if (/\bhik|\btrail\b/.test(lower)) acts.push('hike');
  if (/\bswim|\bbeach\b/.test(lower)) acts.push('swim');
  if (/\bfish|\bangl|\blake\b/.test(lower)) acts.push('fish');
  if (/\bkayak|\bcanoe|\bpaddl/.test(lower)) acts.push('kayak');
  if (/\bboat|\bramp\b|\bmarina\b/.test(lower)) acts.push('boat');
  if (/\bbik|\bcycl/.test(lower)) acts.push('bike');
  if (/\bocean|\bcoast|\bdune|\bbeach\b/.test(lower)) acts.push('beach');
  if (/\bbird|\bwildlif/.test(lower)) acts.push('bird');
  if (/\bwaterfall|\bcascade/.test(lower)) acts.push('waterfall');
  if (/\bhorse|\bequest|\bbridle/.test(lower)) acts.push('horse');
  if (/\btrout\b/.test(lower)) acts.push('trout');
  return acts;
}

export function RidbDiscoveryPanel({
  existingParks,
  onAddPark,
}: RidbDiscoveryPanelProps) {
  const [status, setStatus] = useState<RidbStatus | null>(null);
  const [loadingStatus, setLoadingStatus] = useState(true);

  const [stateCode, setStateCode] = useState<StateCode>('NC');
  const [query, setQuery] = useState('');
  const [maxMiles, setMaxMiles] = useState(260);
  const [searching, setSearching] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [results, setResults] = useState<RidbFacilitySummary[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const [siteSummaries, setSiteSummaries] = useState<Record<string, RidbCampsiteSummary>>({});
  const [loadingSummaryId, setLoadingSummaryId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/ridb/status')
      .then((r) => (r.ok ? r.json() : { configured: false }))
      .then((data: RidbStatus) => {
        if (active) setStatus(data);
      })
      .catch(() => {
        if (active) setStatus({ configured: false });
      })
      .finally(() => {
        if (active) setLoadingStatus(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const existingIds = useMemo(() => {
    const ids = new Set<string>();
    const names = new Set<string>();
    existingParks.forEach((p) => {
      if (p.ridbFacilityId) ids.add(p.ridbFacilityId);
      names.add(p.name.toLowerCase().trim());
    });
    return { ids, names };
  }, [existingParks]);

  const handleSearch = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!status?.configured || searching) return;
    setSearching(true);
    setErrorMsg('');
    setHasSearched(true);
    try {
      const params = new URLSearchParams({
        state: stateCode,
        maxMiles: String(maxMiles),
      });
      if (query.trim()) params.set('query', query.trim());
      const res = await fetch(`/api/ridb/facilities?${params.toString()}`);
      const data = (await res.json()) as {
        facilities?: RidbFacilitySummary[];
        error?: string;
      };
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not search Recreation.gov.');
        setResults([]);
        return;
      }
      setResults(data.facilities || []);
    } catch {
      setErrorMsg('Unable to reach the server right now.');
    } finally {
      setSearching(false);
    }
  };

  const handleCheckHookups = async (facilityId: string) => {
    if (loadingSummaryId || siteSummaries[facilityId]) return;
    setLoadingSummaryId(facilityId);
    setErrorMsg('');
    try {
      const res = await fetch(
        `/api/ridb/facilities/${encodeURIComponent(facilityId)}/summary`
      );
      const data = (await res.json()) as RidbCampsiteSummary & { error?: string };
      if (!res.ok) {
        setErrorMsg(data.error || 'Unable to check hookups for this campground.');
        return;
      }
      setSiteSummaries((prev) => ({ ...prev, [facilityId]: data }));
    } catch {
      setErrorMsg('Unable to load campsite details right now.');
    } finally {
      setLoadingSummaryId(null);
    }
  };

  const handleImport = (fac: RidbFacilitySummary) => {
    const summary = siteSummaries[fac.facilityId];
    const { region, tempOffset } = inferRegionFromCoords(fac.state, fac.lng);
    const id = Date.now() + Math.floor(Math.random() * 1000);

    const hookup = summary
      ? summary.hasFullHookup
        ? 'full'
        : summary.hasElectric
        ? 'elec'
        : 'lim'
      : 'elec';

    const combinedActs = Array.from(
      new Set([
        ...guessActivitiesFromText(`${fac.name} ${fac.description}`),
        ...(summary?.activities || []),
      ])
    );

    const park: Park = {
      id,
      name: fac.name,
      state: fac.state,
      region,
      drive: fac.estDriveHours,
      hookup,
      type: 'nps',
      season: 'year',
      price: '$',
      rvmax: summary?.maxRvLength || 0,
      t: DURHAM_HOME.t.map(([h, l]) => [h + tempOffset, l + tempOffset]),
      acts: combinedActs,
      notes:
        fac.description ||
        `Imported from Recreation.gov (~${fac.milesFromDurham} mi from Durham). Confirm site hookups and seasonal dates before booking.`,
      isCustom: true,
      ridbFacilityId: fac.facilityId,
      bookingUrl: fac.bookingUrl,
    };

    // Pre-seed exact federal coordinates in shared map cache to avoid an extra Places API lookup
    const cached = loadCachedLocations();
    cached[id] = {
      lat: fac.lat,
      lng: fac.lng,
      placeId: '',
      formattedAddress: `${fac.name}, ${fac.state}`,
      cachedAt: Date.now(),
    };
    saveCachedLocations(cached);

    onAddPark(park);
  };

  if (loadingStatus) {
    return (
      <div className="flex items-center justify-center py-10 text-sm text-muted">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        Checking Recreation.gov connection...
      </div>
    );
  }

  if (!status?.configured) {
    return (
      <div className="mt-4 space-y-3 rounded-xl border border-line bg-canvas p-5 text-sm">
        <h3 className="font-display text-base font-semibold text-ink">
          Connect Recreation.gov (free API)
        </h3>
        <p className="leading-relaxed text-muted">
          Once connected, you can search federal campgrounds across NC, VA, SC, TN, WV, GA, and MD—including National Parks, Army Corps lakes, and National Forests—check real electric hookups and RV length limits, and add them straight to your planner and map.
        </p>
        <ol className="list-decimal space-y-1.5 pl-5 text-[13px] text-ink/90">
          <li>
            Grab a free API key at{' '}
            <a
              href="https://ridb.recreation.gov/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-semibold text-forest underline underline-offset-2"
            >
              ridb.recreation.gov
              <ExternalLink className="h-3 w-3" />
            </a>
          </li>
          <li>
            Add it in your app&apos;s server secrets as{' '}
            <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-ink">
              RIDB_API_KEY
            </code>
          </li>
          <li>Refresh the app and reopen this tab to browse and import spots.</li>
        </ol>
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-4">
      <form
        onSubmit={(e) => void handleSearch(e)}
        className="grid gap-2.5 sm:grid-cols-[84px_112px_1fr_auto]"
      >
        <select
          aria-label="State"
          value={stateCode}
          onChange={(e) => setStateCode(e.target.value as StateCode)}
          className="h-10 rounded-lg border border-line bg-canvas px-2.5 text-sm text-ink cursor-pointer"
        >
          <option value="NC">NC</option>
          <option value="VA">VA</option>
          <option value="SC">SC</option>
          <option value="TN">TN</option>
          <option value="WV">WV</option>
          <option value="GA">GA</option>
          <option value="MD">MD</option>
        </select>

        <select
          aria-label="Max distance from Durham"
          value={maxMiles}
          onChange={(e) => setMaxMiles(Number(e.target.value))}
          className="h-10 rounded-lg border border-line bg-canvas px-2.5 text-sm text-ink cursor-pointer"
        >
          <option value={100}>≤ 100 mi</option>
          <option value={180}>≤ 180 mi</option>
          <option value={260}>≤ 260 mi</option>
        </select>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Keyword (e.g., Kerr, Philpott, Pisgah)"
            className="h-10 w-full rounded-lg border border-line bg-canvas pl-9 pr-3 text-sm text-ink placeholder:text-faint"
          />
        </div>

        <button
          type="submit"
          disabled={searching}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-forest px-4 text-sm font-semibold text-forest-ink hover:opacity-90 disabled:opacity-50 whitespace-nowrap cursor-pointer"
        >
          {searching && <Loader2 className="h-4 w-4 animate-spin" />}
          Search
        </button>
      </form>

      {errorMsg && (
        <p className="rounded-lg bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-900 dark:text-amber-200">
          {errorMsg}
        </p>
      )}

      {!hasSearched && !searching && (
        <p className="py-6 text-center text-sm text-muted">
          Pick a state and press <strong>Search</strong> to browse federal campgrounds near Durham, NC.
        </p>
      )}

      {hasSearched && !searching && results.length === 0 && !errorMsg && (
        <p className="py-6 text-center text-sm text-muted">
          No federal campgrounds matched that search. Try widening the distance or clearing the keyword.
        </p>
      )}

      {results.length > 0 && (
        <div className="max-h-[420px] space-y-2.5 overflow-y-auto pr-1">
          {results.map((fac) => {
            const summary = siteSummaries[fac.facilityId];
            const alreadyAdded =
              existingIds.ids.has(fac.facilityId) ||
              existingIds.names.has(fac.name.toLowerCase().trim());

            return (
              <div
                key={fac.facilityId}
                className="rounded-xl border border-line bg-canvas p-3.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h4 className="font-display text-base font-semibold leading-snug text-ink">
                      {fac.name}
                    </h4>
                    <p className="mt-0.5 text-xs text-muted tabular-nums">
                      {fac.state} · ~{fac.milesFromDurham} mi · est. {formatDrive(fac.estDriveHours)} drive
                    </p>
                  </div>
                  <a
                    href={fac.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-muted hover:text-ink"
                    aria-label={`View ${fac.name} on Recreation.gov`}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                {fac.description && (
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink/80">
                    {fac.description}
                  </p>
                )}

                {summary && (
                  <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-ink">
                    <span
                      className={
                        summary.hasFullHookup || summary.hasElectric
                          ? 'text-forest'
                          : 'text-amber-700 dark:text-amber-400'
                      }
                    >
                      {summary.hasFullHookup
                        ? `Full hookups (${summary.electricSites}/${summary.totalSampled} electric)`
                        : summary.hasElectric
                        ? `Electric on ${summary.electricSites}/${summary.totalSampled} sampled sites`
                        : 'No electric hookups found in sample'}
                    </span>
                    {summary.maxRvLength > 0 && (
                      <span className="text-muted">
                        · Max RV {summary.maxRvLength} ft
                      </span>
                    )}
                  </div>
                )}

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {alreadyAdded ? (
                    <span className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-forest/30 bg-forest/10 px-3 text-xs font-semibold text-forest">
                      <Check className="h-3.5 w-3.5" />
                      In your planner
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleImport(fac)}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-forest px-3 text-xs font-semibold text-forest-ink hover:opacity-90 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add to planner
                    </button>
                  )}

                  {!summary && (
                    <button
                      type="button"
                      onClick={() => void handleCheckHookups(fac.facilityId)}
                      disabled={loadingSummaryId === fac.facilityId}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-xs font-medium text-ink hover:bg-subtle disabled:opacity-50 cursor-pointer"
                    >
                      {loadingSummaryId === fac.facilityId ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <MapPin className="h-3.5 w-3.5" />
                      )}
                      Check hookups
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
