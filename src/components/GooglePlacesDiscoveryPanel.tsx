import { useMemo, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  CloudSun,
  ExternalLink,
  Loader2,
  MapPin,
  Plus,
  Search,
} from 'lucide-react';
import type {
  ActivityKey,
  ClimateNormalsResult,
  HookupType,
  Park,
  ParkCategory,
  PriceTier,
  Region,
  StateCode,
} from '../types/park';
import { ACTIVITY_META, DURHAM_HOME, MONTHS } from '../data/parks';
import { formatDrive } from '../utils/climate';
import { isQuotaError, loadCachedLocations, saveCachedLocations } from '../utils/mapCache';

interface GooglePlacesDiscoveryPanelProps {
  existingParks: Park[];
  onAddPark: (park: Park) => void;
  onDone?: () => void;
}

interface PlaceSearchCandidate {
  id: string;
  name: string;
  formattedAddress: string;
  state: StateCode;
  rawState: string;
  lat: number;
  lng: number;
  milesFromDurham: number;
  estDriveHours: number;
  attributions: { provider?: string; providerURI?: string }[];
  placeRef: google.maps.places.Place;
}

const VALID_STATES = new Set<StateCode>(['NC', 'VA', 'SC', 'TN', 'WV', 'GA', 'MD']);
const REGIONS: Region[] = ['Mountains', 'Foothills', 'Piedmont', 'Coastal Plain', 'Coast'];
const ALL_ACTIVITIES = Object.keys(ACTIVITY_META) as ActivityKey[];

function isSafeHttpUrl(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  return /^https?:\/\/[^\s]+$/i.test(trimmed) ? trimmed : null;
}

function haversineMiles(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const R = 3958.8;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function inferRegionFromCoords(state: StateCode, lng: number): Region {
  if (state === 'TN' || state === 'WV') return 'Mountains';
  if (state === 'GA') return lng <= -83.1 ? 'Mountains' : 'Foothills';
  if (state === 'MD') {
    if (lng <= -78.0) return 'Mountains';
    if (lng <= -76.7) return 'Piedmont';
    return 'Coast';
  }
  if (state === 'NC') {
    if (lng <= -81.5) return 'Mountains';
    if (lng <= -80.1) return 'Foothills';
    if (lng <= -78.2) return 'Piedmont';
    if (lng <= -76.4) return 'Coastal Plain';
    return 'Coast';
  }
  if (state === 'VA') {
    if (lng <= -79.6) return 'Mountains';
    if (lng <= -78.8) return 'Foothills';
    if (lng <= -77.1) return 'Piedmont';
    return 'Coast';
  }
  if (lng <= -82.6) return 'Foothills';
  if (lng <= -80.4) return 'Piedmont';
  return 'Coast';
}

function inferCategoryAndPrice(name: string): { type: ParkCategory; price: PriceTier } {
  const lower = name.toLowerCase();
  if (lower.includes('jellystone')) return { type: 'jellystone', price: '$$$' };
  if (lower.includes('state park') || lower.includes('state recreation')) {
    return { type: 'state', price: '$' };
  }
  if (lower.includes('national') || lower.includes('corps') || lower.includes('recreation area')) {
    return { type: 'nps', price: '$' };
  }
  if (lower.includes('resort') || lower.includes('koa')) {
    return { type: 'private', price: '$$$' };
  }
  return { type: 'private', price: '$$' };
}

function extractStateFromComponents(
  components?: google.maps.places.AddressComponent[]
): { state: StateCode; rawState: string } {
  if (Array.isArray(components)) {
    const admin = components.find((c) => c.types?.includes('administrative_area_level_1'));
    const shortCode = (admin?.shortText || '').toUpperCase();
    if (VALID_STATES.has(shortCode as StateCode)) {
      return { state: shortCode as StateCode, rawState: shortCode };
    }
    if (shortCode) {
      return { state: 'NC', rawState: shortCode };
    }
  }
  return { state: 'NC', rawState: '' };
}

function GooglePlacesWorkspace({
  existingParks,
  onAddPark,
  onDone,
}: GooglePlacesDiscoveryPanelProps) {
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();

  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [results, setResults] = useState<PlaceSearchCandidate[]>([]);

  // Draft import step state
  const [selected, setSelected] = useState<PlaceSearchCandidate | null>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [noaaResult, setNoaaResult] = useState<ClimateNormalsResult | null>(null);
  const [noaaError, setNoaaError] = useState('');

  const [draftName, setDraftName] = useState('');
  const [draftState, setDraftState] = useState<StateCode>('NC');
  const [draftRegion, setDraftRegion] = useState<Region>('Coast');
  const [draftDrive, setDraftDrive] = useState('3.5');
  const [draftType, setDraftType] = useState<ParkCategory>('private');
  const [draftHookup, setDraftHookup] = useState<HookupType>('full');
  const [draftPrice, setDraftPrice] = useState<PriceTier>('$$');
  const [draftRvmax, setDraftRvmax] = useState('45');
  const [draftSeasonMode, setDraftSeasonMode] = useState<'year' | 'custom'>('year');
  const [draftSeasonStart, setDraftSeasonStart] = useState(4);
  const [draftSeasonEnd, setDraftSeasonEnd] = useState(10);
  const [draftActs, setDraftActs] = useState<ActivityKey[]>([]);
  const [draftBookingUrl, setDraftBookingUrl] = useState('');
  const [draftNotes, setDraftNotes] = useState('');

  const existingNames = useMemo(() => {
    const set = new Set<string>();
    existingParks.forEach((p) => set.add(p.name.toLowerCase().trim()));
    return set;
  }, [existingParks]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed || !placesLib || searching) return;

    setSearching(true);
    setHasSearched(true);
    setErrorMsg('');
    setSelected(null);

    try {
      const textQuery = /\b(camp|rv|park|resort|koa|jellystone|forest|lake|beach)\b/i.test(trimmed)
        ? trimmed
        : `${trimmed} RV park campground`;

      const { places } = await placesLib.Place.searchByText({
        textQuery,
        fields: [
          'id',
          'displayName',
          'formattedAddress',
          'addressComponents',
          'location',
          'businessStatus',
          'types',
        ],
        locationBias: { lat: 35.994, lng: -78.8986 },
        maxResultCount: 10,
        language: 'en-US',
        region: 'us',
        internalUsageAttributionIds: ['gmp_mcp_codeassist_v1_aistudio'],
      });

      const mapped: PlaceSearchCandidate[] = (places || [])
        .map((p): PlaceSearchCandidate | null => {
          if (!p.location || !p.displayName) return null;
          const lat = p.location.lat();
          const lng = p.location.lng();
          const miles = Math.round(haversineMiles(35.994, -78.8986, lat, lng));
          const estDriveHours = Math.max(0.2, Math.round(((miles * 1.18) / 56) * 10) / 10);
          const { state, rawState } = extractStateFromComponents(p.addressComponents);

          return {
            id: p.id || '',
            name: p.displayName,
            formattedAddress: p.formattedAddress || '',
            state,
            rawState,
            lat,
            lng,
            milesFromDurham: miles,
            estDriveHours,
            attributions: Array.isArray(p.attributions)
              ? p.attributions.map((a) => ({
                  provider: a.provider ?? undefined,
                  providerURI: a.providerURI ?? undefined,
                }))
              : [],
            placeRef: p,
          };
        })
        .filter((item): item is PlaceSearchCandidate => item !== null);

      setResults(mapped);
    } catch (err) {
      setResults([]);
      if (isQuotaError(err)) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        setErrorMsg('Google Maps search quota reached. Please try again later.');
      } else {
        setErrorMsg('Unable to search Google Maps right now. Please try again.');
      }
    } finally {
      setSearching(false);
    }
  };

  const handleChooseCandidate = async (cand: PlaceSearchCandidate) => {
    setSelected(cand);
    setLoadingDetails(true);
    setNoaaResult(null);
    setNoaaError('');

    const { type, price } = inferCategoryAndPrice(cand.name);
    const inferredRegion = inferRegionFromCoords(cand.state, cand.lng);

    setDraftName(cand.name);
    setDraftState(cand.state);
    setDraftRegion(inferredRegion);
    setDraftDrive(String(cand.estDriveHours));
    setDraftType(type);
    setDraftPrice(price);
    setDraftHookup(type === 'state' || type === 'nps' ? 'elec' : 'full');
    setDraftRvmax('45');
    setDraftSeasonMode('year');
    setDraftActs(
      inferredRegion === 'Coast'
        ? ['beach', 'swim', 'fish']
        : inferredRegion === 'Mountains'
        ? ['hike', 'fish']
        : ['fish', 'hike']
    );
    setDraftBookingUrl('');
    setDraftNotes(cand.formattedAddress ? `${cand.formattedAddress}.` : '');

    // Fetch website/phone on demand + NOAA 1991-2020 climate normals in parallel
    const [detailsRes, noaaRes] = await Promise.allSettled([
      cand.placeRef.fetchFields({ fields: ['websiteURI', 'nationalPhoneNumber'] }),
      fetch(
        `/api/climate/normals?lat=${encodeURIComponent(cand.lat)}&lng=${encodeURIComponent(
          cand.lng
        )}`
      ).then(async (r) => {
        const json = (await r.json()) as ClimateNormalsResult & { error?: string };
        if (!r.ok) throw new Error(json.error || 'NOAA climate lookup failed');
        return json;
      }),
    ]);

    let website = '';
    let phone = '';
    if (detailsRes.status === 'fulfilled') {
      const rawSite = cand.placeRef.websiteURI || '';
      if (/^https:\/\/[^\s]+$/i.test(rawSite.trim())) {
        website = rawSite.trim();
      }
      phone = cand.placeRef.nationalPhoneNumber || '';
    } else if (isQuotaError(detailsRes.reason)) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
    setDraftBookingUrl(website);

    const noteParts: string[] = [];
    if (cand.formattedAddress) noteParts.push(cand.formattedAddress);
    if (phone) noteParts.push(`Phone: ${phone}`);

    if (noaaRes.status === 'fulfilled') {
      const climate = noaaRes.value;
      setNoaaResult(climate);
      setDraftDrive(String(climate.estDriveHours));
      noteParts.push(
        `Climate: NOAA 1991–2020 (${climate.stationLabel}, ${climate.distanceMiles} mi away)`
      );
    } else {
      setNoaaError('Could not load nearby NOAA station; using regional estimate instead.');
    }

    setDraftNotes(noteParts.join('. ') + (noteParts.length ? '.' : ''));
    setLoadingDetails(false);
  };

  const toggleDraftAct = (a: ActivityKey) => {
    setDraftActs((prev) => (prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]));
  };

  const handleSaveSelected = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected || !draftName.trim()) return;

    const id = Date.now() + Math.floor(Math.random() * 1000);
    const driveNum = Number(draftDrive);
    const cleanDrive =
      Number.isFinite(driveNum) && driveNum > 0 && driveNum <= 24
        ? Math.round(driveNum * 10) / 10
        : selected.estDriveHours;

    const fallbackOffset =
      draftRegion === 'Mountains'
        ? -8
        : draftRegion === 'Foothills'
        ? -3
        : draftRegion === 'Coastal Plain' || draftRegion === 'Coast'
        ? 2
        : 0;

    const temps: [number, number][] = noaaResult?.temps
      ? noaaResult.temps
      : DURHAM_HOME.t.map(([h, l]) => [h + fallbackOffset, l + fallbackOffset]);

    const newPark: Park = {
      id,
      name: draftName.trim(),
      state: draftState,
      region: draftRegion,
      drive: cleanDrive,
      hookup: draftHookup,
      type: draftType,
      price: draftPrice,
      rvmax: Math.max(0, Number(draftRvmax) || 0),
      season:
        draftSeasonMode === 'year'
          ? 'year'
          : [Math.min(draftSeasonStart, draftSeasonEnd), Math.max(draftSeasonStart, draftSeasonEnd)],
      t: temps,
      acts: draftActs,
      notes: draftNotes.trim(),
      isCustom: true,
      bookingUrl: /^https:\/\/[^\s]+$/i.test(draftBookingUrl.trim())
        ? draftBookingUrl.trim()
        : undefined,
      lat: selected.lat,
      lng: selected.lng,
    };

    const cached = loadCachedLocations();
    cached[id] = {
      lat: selected.lat,
      lng: selected.lng,
      placeId: selected.id,
      formattedAddress: selected.formattedAddress || `${newPark.name}, ${newPark.state}`,
      cachedAt: Date.now(),
    };
    saveCachedLocations(cached);

    onAddPark(newPark);
    onDone?.();
  };

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="mt-4 rounded-xl border border-amber-600/30 bg-amber-500/10 p-4 text-xs text-amber-900 dark:text-amber-200">
        Unable to load Google Maps search. Check your network connection or API key settings and try again.
      </div>
    );
  }

  if (selected) {
    return (
      <form onSubmit={handleSaveSelected} className="mt-4 space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-ink cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to results
          </button>
          <a
            href={
              selected.id
                ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    selected.name
                  )}&query_place_id=${encodeURIComponent(selected.id)}`
                : `https://www.google.com/maps/search/?api=1&query=${selected.lat},${selected.lng}`
            }
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-forest hover:underline"
          >
            Open in Google Maps
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {/* NOAA weather banner */}
        <div className="rounded-lg border border-line bg-canvas p-3 text-xs">
          {loadingDetails ? (
            <div className="flex items-center gap-2 text-muted">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Matching nearest NOAA 1991–2020 climate station &amp; park website...
            </div>
          ) : noaaResult ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 font-medium text-ink">
                <CloudSun className="h-4 w-4 text-forest shrink-0" />
                <span>
                  NOAA 1991–2020 matched: <strong>{noaaResult.stationLabel}</strong> (
                  {noaaResult.distanceMiles} mi away)
                </span>
              </div>
              <span className="font-mono text-[11px] text-muted tabular-nums">
                July {noaaResult.temps[6][0]}°/{noaaResult.temps[6][1]}° · Jan{' '}
                {noaaResult.temps[0][0]}°/{noaaResult.temps[0][1]}°
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-amber-800 dark:text-amber-300">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              <span>{noaaError || 'Using regional temperature estimate.'}</span>
            </div>
          )}
        </div>

        {selected.rawState && !VALID_STATES.has(selected.rawState as StateCode) && (
          <p className="rounded-lg bg-amber-500/10 px-3 py-2 text-xs text-amber-900 dark:text-amber-200">
            Heads up: this place is in {selected.rawState}. Assigned state filter defaults to NC below—you can still save and view it on your planner.
          </p>
        )}

        <div>
          <label htmlFor="gp-name" className="block text-xs font-medium text-ink">
            Campground name
          </label>
          <input
            id="gp-name"
            type="text"
            value={draftName}
            onChange={(e) => setDraftName(e.target.value)}
            required
            className="mt-1 h-9 w-full rounded-lg border border-line bg-canvas px-3 text-sm text-ink"
          />
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <div>
            <label htmlFor="gp-state" className="block text-xs font-medium text-ink">
              State
            </label>
            <select
              id="gp-state"
              value={draftState}
              onChange={(e) => setDraftState(e.target.value as StateCode)}
              className="mt-1 h-9 w-full rounded-lg border border-line bg-canvas px-2 text-xs text-ink"
            >
              <option value="NC">NC</option>
              <option value="VA">VA</option>
              <option value="SC">SC</option>
              <option value="TN">TN</option>
              <option value="WV">WV</option>
              <option value="GA">GA</option>
              <option value="MD">MD</option>
            </select>
          </div>
          <div>
            <label htmlFor="gp-region" className="block text-xs font-medium text-ink">
              Region
            </label>
            <select
              id="gp-region"
              value={draftRegion}
              onChange={(e) => setDraftRegion(e.target.value as Region)}
              className="mt-1 h-9 w-full rounded-lg border border-line bg-canvas px-2 text-xs text-ink"
            >
              {REGIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="gp-drive" className="block text-xs font-medium text-ink">
              Drive (hrs)
            </label>
            <input
              id="gp-drive"
              type="number"
              step="0.1"
              min="0.1"
              max="24"
              value={draftDrive}
              onChange={(e) => setDraftDrive(e.target.value)}
              className="mt-1 h-9 w-full rounded-lg border border-line bg-canvas px-2.5 font-mono text-xs tabular-nums text-ink"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div>
            <label htmlFor="gp-type" className="block text-xs font-medium text-ink">
              Type
            </label>
            <select
              id="gp-type"
              value={draftType}
              onChange={(e) => setDraftType(e.target.value as ParkCategory)}
              className="mt-1 h-9 w-full rounded-lg border border-line bg-canvas px-2 text-xs text-ink"
            >
              <option value="private">Private</option>
              <option value="jellystone">Jellystone</option>
              <option value="state">State park</option>
              <option value="nps">NPS / Federal</option>
            </select>
          </div>
          <div>
            <label htmlFor="gp-hookup" className="block text-xs font-medium text-ink">
              Hookups
            </label>
            <select
              id="gp-hookup"
              value={draftHookup}
              onChange={(e) => setDraftHookup(e.target.value as HookupType)}
              className="mt-1 h-9 w-full rounded-lg border border-line bg-canvas px-2 text-xs text-ink"
            >
              <option value="lim">No hookup</option>
              <option value="elec">Electric + water</option>
              <option value="full">Full hookup</option>
            </select>
          </div>
          <div>
            <label htmlFor="gp-price" className="block text-xs font-medium text-ink">
              Price
            </label>
            <select
              id="gp-price"
              value={draftPrice}
              onChange={(e) => setDraftPrice(e.target.value as PriceTier)}
              className="mt-1 h-9 w-full rounded-lg border border-line bg-canvas px-2 text-xs text-ink"
            >
              <option value="$">$</option>
              <option value="$$">$$</option>
              <option value="$$$">$$$</option>
            </select>
          </div>
          <div>
            <label htmlFor="gp-rvmax" className="block text-xs font-medium text-ink">
              Max RV (ft)
            </label>
            <input
              id="gp-rvmax"
              type="number"
              min="0"
              max="100"
              value={draftRvmax}
              onChange={(e) => setDraftRvmax(e.target.value)}
              className="mt-1 h-9 w-full rounded-lg border border-line bg-canvas px-2 font-mono text-xs tabular-nums text-ink"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-ink">Season:</span>
          <select
            aria-label="Season mode"
            value={draftSeasonMode}
            onChange={(e) => setDraftSeasonMode(e.target.value as 'year' | 'custom')}
            className="h-8 rounded-lg border border-line bg-canvas px-2 text-xs text-ink"
          >
            <option value="year">Year-round</option>
            <option value="custom">Seasonal</option>
          </select>
          {draftSeasonMode === 'custom' && (
            <>
              <select
                aria-label="Open month"
                value={draftSeasonStart}
                onChange={(e) => setDraftSeasonStart(Number(e.target.value))}
                className="h-8 rounded-lg border border-line bg-canvas px-2 text-xs text-ink"
              >
                {MONTHS.map((m, i) => (
                  <option key={m} value={i + 1}>
                    {m}
                  </option>
                ))}
              </select>
              <span className="text-xs text-faint">to</span>
              <select
                aria-label="Close month"
                value={draftSeasonEnd}
                onChange={(e) => setDraftSeasonEnd(Number(e.target.value))}
                className="h-8 rounded-lg border border-line bg-canvas px-2 text-xs text-ink"
              >
                {MONTHS.map((m, i) => (
                  <option key={m} value={i + 1}>
                    {m}
                  </option>
                ))}
              </select>
            </>
          )}
        </div>

        <div>
          <span className="block text-xs font-medium text-ink">Activities</span>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {ALL_ACTIVITIES.map((a) => {
              const active = draftActs.includes(a);
              return (
                <button
                  key={a}
                  type="button"
                  onClick={() => toggleDraftAct(a)}
                  className={`rounded-md border px-2 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'border-ink bg-ink text-surface'
                      : 'border-line bg-canvas text-muted hover:text-ink'
                  }`}
                >
                  {ACTIVITY_META[a].short}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="gp-notes" className="block text-xs font-medium text-ink">
            Notes
          </label>
          <textarea
            id="gp-notes"
            rows={2}
            value={draftNotes}
            onChange={(e) => setDraftNotes(e.target.value)}
            className="mt-1 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-xs text-ink"
          />
        </div>

        <div className="flex justify-end gap-2 border-t border-line-soft pt-3">
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="h-9 rounded-lg border border-line px-3.5 text-xs font-medium text-muted hover:bg-subtle hover:text-ink cursor-pointer"
          >
            Back
          </button>
          <button
            type="submit"
            disabled={loadingDetails}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-forest px-4 text-xs font-semibold text-forest-ink hover:opacity-90 disabled:opacity-50 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            Add campground
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="mt-4 space-y-4">
      <form onSubmit={(e) => void handleSearch(e)} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search private RV parks (e.g., Ocean Lakes, Asheville KOA, Sun Outdoors)"
            className="h-10 w-full rounded-lg border border-line bg-canvas pl-9 pr-3 text-sm text-ink placeholder:text-faint focus:border-ink/40 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={searching || !placesLib || !query.trim()}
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
          Search any RV resort, KOA, Jellystone, or private campground on Google Maps—we&apos;ll automatically pull its coordinates, website, and nearest <strong>NOAA 1991–2020</strong> climate station.
        </p>
      )}

      {hasSearched && !searching && results.length === 0 && !errorMsg && (
        <p className="py-6 text-center text-sm text-muted">
          No campgrounds matched that search. Try adding a city or state name.
        </p>
      )}

      {results.length > 0 && (
        <div className="max-h-[390px] space-y-2.5 overflow-y-auto pr-1">
          {results.map((cand) => {
            const alreadyAdded = existingNames.has(cand.name.toLowerCase().trim());
            const mapsUrl = cand.id
              ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  cand.name
                )}&query_place_id=${encodeURIComponent(cand.id)}`
              : `https://www.google.com/maps/search/?api=1&query=${cand.lat},${cand.lng}`;

            return (
              <div
                key={cand.id || `${cand.lat},${cand.lng}`}
                className="rounded-xl border border-line bg-canvas p-3.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h4 className="font-display text-base font-semibold leading-snug text-ink">
                      {cand.name}
                    </h4>
                    <p className="mt-0.5 text-xs text-muted tabular-nums">
                      {cand.rawState || cand.state} · ~{cand.milesFromDurham} mi · est.{' '}
                      {formatDrive(cand.estDriveHours)} drive
                    </p>
                    {cand.formattedAddress && (
                      <p className="mt-1 text-xs text-ink/75">{cand.formattedAddress}</p>
                    )}
                    {cand.attributions.length > 0 && (
                      <div className="mt-1 flex flex-wrap gap-2 text-[11px] text-faint">
                        {cand.attributions.map((attr, idx) => {
                          const safeUri = isSafeHttpUrl(attr.providerURI);
                          if (safeUri) {
                            return (
                              <a
                                key={idx}
                                href={safeUri}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline"
                              >
                                {attr.provider || 'Map data'}
                              </a>
                            );
                          }
                          return attr.provider ? <span key={idx}>{attr.provider}</span> : null;
                        })}
                      </div>
                    )}
                  </div>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${cand.name} on Google Maps`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-muted hover:text-ink"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  {alreadyAdded ? (
                    <span className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-forest/30 bg-forest/10 px-3 text-xs font-semibold text-forest">
                      <Check className="h-3.5 w-3.5" />
                      In your planner
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => void handleChooseCandidate(cand)}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-forest px-3 text-xs font-semibold text-forest-ink hover:opacity-90 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Select &amp; match weather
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

export function GooglePlacesDiscoveryPanel(props: GooglePlacesDiscoveryPanelProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  if (!apiKey) {
    return (
      <div className="mt-4 rounded-xl border border-line bg-canvas p-5 text-center">
        <MapPin className="mx-auto h-6 w-6 text-faint" />
        <p className="mt-2 text-sm font-medium text-ink">
          Google Maps API key not configured
        </p>
        <p className="mt-1 text-xs text-muted">
          Set <code className="font-mono">VITE_GOOGLE_MAPS_API_KEY</code> to search campgrounds on Google Maps.
        </p>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={apiKey}
      language="en"
      region="US"
      libraries={['marker', 'places']}
    >
      <GooglePlacesWorkspace {...props} />
    </APIProvider>
  );
}
