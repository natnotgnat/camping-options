import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  AlertTriangle,
  ExternalLink,
  Loader2,
  LocateFixed,
  MapPin,
  Maximize2,
  Signal,
  Square,
} from 'lucide-react';
import type { Park, UserParkMeta } from '../types/park';
import { ACTIVITY_META, DURHAM_HOME } from '../data/parks';
import {
  formatDrive,
  formatHookupPlain,
  formatParkType,
  formatPriceShort,
  getCellSignalSummary,
  LEVEL_STYLE,
} from '../utils/climate';
import { getBookingInfo, type RankedTripMatch } from '../utils/booking';
import {
  getParkSearchQuery,
  isQuotaError,
  loadCachedLocations,
  saveCachedLocations,
  type ResolvedLocation,
} from '../utils/mapCache';

function getTripPinPalette(match: RankedTripMatch): {
  bg: string;
  border: string;
  fg: string;
  label: string;
} {
  if (!match.openAllNights) {
    return { bg: '#64748b', border: '#f1f5f9', fg: '#f8fafc', label: 'Closed' };
  }
  const st = LEVEL_STYLE[match.comfort];
  return {
    bg: st.bg,
    border: '#ffffff',
    fg: st.fg,
    label: st.label,
  };
}

function TripPinMarker({
  match,
  loc,
  isSelected,
  personalNote,
  onSelect,
  onClose,
  onInspectPark,
}: {
  match: RankedTripMatch;
  loc: ResolvedLocation;
  isSelected: boolean;
  personalNote?: string;
  onSelect: () => void;
  onClose: () => void;
  onInspectPark: (id: number) => void;
}) {
  const { park, avgHigh, avgLow, matchedActivities } = match;
  const [markerRef, marker] = useAdvancedMarkerRef();
  const palette = getTripPinPalette(match);
  const booking = getBookingInfo(park);
  const cellInfo = getCellSignalSummary(park);
  const priceText = formatPriceShort(park);

  const mapsUrl = loc.placeId
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        park.name
      )}&query_place_id=${encodeURIComponent(loc.placeId)}`
    : `https://www.google.com/maps/search/?api=1&query=${loc.lat},${loc.lng}`;

  const cleanNote = park.notes?.replace(/^⚠️\s*/, '').trim() || '';

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: loc.lat, lng: loc.lng }}
        title={`${park.name} — ${palette.label} (${avgHigh}°/${avgLow}°)`}
        zIndex={isSelected ? 60 : match.bucket === 'best' ? 30 : 15}
        onClick={onSelect}
      >
        <Pin
          background={palette.bg}
          borderColor={isSelected ? '#facc15' : palette.border}
          glyphColor={palette.fg}
          scale={isSelected ? 1.25 : match.bucket === 'best' ? 1.0 : 0.86}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow anchor={marker} maxWidth={300} onCloseClick={onClose}>
          <div className="p-1 text-stone-900">
            <div className="text-xs text-stone-500">
              {formatParkType(park)} · {park.state} · {formatDrive(park.drive)} away
            </div>
            <div className="mt-0.5 font-serif text-base font-semibold text-stone-900">
              {park.name}
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs">
              <span
                className="rounded px-2 py-0.5 text-xs font-semibold tabular-nums"
                style={{ backgroundColor: palette.bg, color: palette.fg }}
              >
                {palette.label} · {avgHigh}°/{avgLow}°
              </span>
              <span className="text-xs text-stone-600">
                {formatHookupPlain(park)} · {priceText}
              </span>
            </div>
            {cellInfo && (
              <div
                className={`mt-1 flex items-center gap-1 text-[11px] ${
                  cellInfo.status === 'none'
                    ? 'font-medium text-red-700'
                    : cellInfo.status === 'weak'
                    ? 'font-medium text-amber-700'
                    : cellInfo.status === 'unknown'
                    ? 'italic text-stone-500'
                    : 'text-stone-600'
                }`}
              >
                <Signal className="h-3 w-3 shrink-0" />
                <span>{cellInfo.label}</span>
              </div>
            )}
            {matchedActivities.length > 0 && (
              <div className="mt-1.5 text-xs font-medium text-stone-700">
                Has: {matchedActivities.map((a) => ACTIVITY_META[a].short).join(', ')}
              </div>
            )}
            {cleanNote && (
              <p className="mt-1.5 line-clamp-3 text-xs leading-snug text-stone-600">
                {cleanNote}
              </p>
            )}
            {personalNote?.trim() && (
              <p className="mt-1.5 text-xs italic text-stone-700">
                Your note: {personalNote.trim()}
              </p>
            )}
            <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-stone-200 pt-2.5">
              <a
                href={booking.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1 rounded-md bg-[#214e34] px-2.5 text-xs font-semibold text-white hover:opacity-90"
              >
                {booking.isSearchFallback ? 'Find booking' : 'Reserve'}
                <ExternalLink className="h-3 w-3" />
              </a>
              <button
                type="button"
                onClick={() => onInspectPark(park.id)}
                className="inline-flex h-8 items-center rounded-md border border-stone-300 px-2.5 text-xs font-medium text-stone-700 hover:bg-stone-100 cursor-pointer"
              >
                Details &amp; dates
              </button>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center rounded-md border border-stone-300 px-2.5 text-xs font-medium text-stone-700 hover:bg-stone-100"
              >
                Directions
              </a>
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

interface SpotMapWorkspaceProps {
  matches: RankedTripMatch[];
  activeParkId: number | null;
  onSelectPark: (id: number | null, fromPin?: boolean) => void;
  userMeta: Record<number, UserParkMeta>;
  onInspectPark: (id: number) => void;
  dark: boolean;
  fullWidth?: boolean;
}

function SpotMapWorkspace({
  matches,
  activeParkId,
  onSelectPark,
  userMeta,
  onInspectPark,
  dark,
  fullWidth = false,
}: SpotMapWorkspaceProps) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();

  const [cachedLocations, setCachedLocations] = useState<Record<number, ResolvedLocation>>(() =>
    loadCachedLocations()
  );
  const [notFoundIds, setNotFoundIds] = useState<Record<number, boolean>>({});
  const [locatingId, setLocatingId] = useState<number | null>(null);
  const [batchRunning, setBatchRunning] = useState(false);
  const [batchProgress, setBatchProgress] = useState({ done: 0, total: 0 });
  const [errorMsg, setErrorMsg] = useState('');

  // Merge pre-seeded coordinates from bundled federal parks without spending Places quota
  const locations = useMemo(() => {
    const merged: Record<number, ResolvedLocation> = { ...cachedLocations };
    matches.forEach((m) => {
      if (!merged[m.park.id] && typeof m.park.lat === 'number' && typeof m.park.lng === 'number') {
        merged[m.park.id] = {
          lat: m.park.lat,
          lng: m.park.lng,
          placeId: '',
          formattedAddress: `${m.park.name}, ${m.park.state}`,
          cachedAt: Date.now(),
        };
      }
    });
    return merged;
  }, [cachedLocations, matches]);

  const cancelBatchRef = useRef(false);
  const locationsRef = useRef<Record<number, ResolvedLocation>>(locations);
  locationsRef.current = locations;

  useEffect(() => {
    saveCachedLocations(cachedLocations);
  }, [cachedLocations]);

  const lookupPark = useCallback(
    async (park: Park): Promise<ResolvedLocation | null> => {
      if (!placesLib) return null;
      const cached = locationsRef.current[park.id];
      if (cached) return cached;

      const { places } = await placesLib.Place.searchByText({
        textQuery: getParkSearchQuery(park),
        fields: ['id', 'displayName', 'location', 'formattedAddress'],
        maxResultCount: 1,
        language: 'en-US',
        region: 'us',
      });

      const match = places?.[0];
      if (!match || !match.location) {
        setNotFoundIds((prev) => ({ ...prev, [park.id]: true }));
        return null;
      }

      const resolved: ResolvedLocation = {
        lat: match.location.lat(),
        lng: match.location.lng(),
        placeId: match.id || '',
        formattedAddress: match.formattedAddress || '',
        cachedAt: Date.now(),
      };

      setCachedLocations((prev) => ({ ...prev, [park.id]: resolved }));
      return resolved;
    },
    [placesLib]
  );

  // Pan/lookup when a card is selected externally
  const lastHandledRef = useRef<number | null>(null);
  useEffect(() => {
    if (activeParkId === null) {
      lastHandledRef.current = null;
      return;
    }
    if (!map) return;
    if (lastHandledRef.current === activeParkId) return;
    const match = matches.find((m) => m.park.id === activeParkId);
    if (!match) return;

    lastHandledRef.current = activeParkId;
    const existing = locationsRef.current[match.park.id];
    if (existing) {
      map.panTo({ lat: existing.lat, lng: existing.lng });
      if ((map.getZoom() ?? 0) < 8) map.setZoom(8);
      return;
    }

    if (!placesLib || batchRunning) return;
    let cancelled = false;
    setLocatingId(match.park.id);
    setErrorMsg('');
    lookupPark(match.park)
      .then((res) => {
        if (cancelled || !res) return;
        map.panTo({ lat: res.lat, lng: res.lng });
        if ((map.getZoom() ?? 0) < 8) map.setZoom(8);
      })
      .catch((err) => {
        if (cancelled) return;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          setErrorMsg('Map lookup quota reached. Cached pins remain visible.');
        } else {
          setErrorMsg(`Could not locate ${match.park.name}.`);
        }
      })
      .finally(() => {
        if (!cancelled) setLocatingId(null);
      });

    return () => {
      cancelled = true;
    };
  }, [activeParkId, matches, map, placesLib, batchRunning, lookupPark]);

  const homeLoc = locations[DURHAM_HOME.id];

  const pinnedMatches = useMemo(
    () => matches.filter((m) => Boolean(locations[m.park.id])),
    [matches, locations]
  );

  const unlocatedMatches = useMemo(
    () => matches.filter((m) => !locations[m.park.id] && !notFoundIds[m.park.id]),
    [matches, locations, notFoundIds]
  );

  const fitPins = useCallback(() => {
    if (!map) return;
    const pts: { lat: number; lng: number }[] = [];
    if (homeLoc) pts.push({ lat: homeLoc.lat, lng: homeLoc.lng });
    pinnedMatches.forEach((m) => {
      const l = locationsRef.current[m.park.id];
      if (l) pts.push({ lat: l.lat, lng: l.lng });
    });
    if (pts.length === 0) return;
    if (pts.length === 1) {
      map.panTo(pts[0]);
      map.setZoom(8);
      return;
    }
    const bounds = new google.maps.LatLngBounds();
    pts.forEach((pt) => bounds.extend(pt));
    map.fitBounds(bounds, 44);
  }, [map, homeLoc, pinnedMatches]);

  // Refit map politely when the matching filter count changes
  const matchSignature = matches.map((m) => m.park.id).join(',');
  const prevSigRef = useRef<string>('');
  useEffect(() => {
    if (!map) return;
    if (!matchSignature) {
      prevSigRef.current = '';
      return;
    }
    if (prevSigRef.current === matchSignature) return;
    if (pinnedMatches.length > 0 && activeParkId === null) {
      prevSigRef.current = matchSignature;
      fitPins();
    }
  }, [map, matchSignature, pinnedMatches.length, activeParkId, fitPins]);

  const handleLocateAll = async () => {
    if (!placesLib || batchRunning) return;
    const queue: Park[] = [];
    if (!locationsRef.current[DURHAM_HOME.id] && !notFoundIds[DURHAM_HOME.id]) {
      queue.push(DURHAM_HOME);
    }
    unlocatedMatches.forEach((m) => queue.push(m.park));
    if (queue.length === 0) return;

    cancelBatchRef.current = false;
    setBatchRunning(true);
    setErrorMsg('');
    setBatchProgress({ done: 0, total: queue.length });

    let completed = 0;
    const foundPts: { lat: number; lng: number }[] = [];

    for (const park of queue) {
      if (cancelBatchRef.current) break;
      setLocatingId(park.id);
      try {
        const res = await lookupPark(park);
        if (res) foundPts.push({ lat: res.lat, lng: res.lng });
      } catch (err) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          setErrorMsg('Map lookup quota reached. Stopped locating remaining parks.');
          break;
        }
        setErrorMsg(`Stopped while locating ${park.name}. Try again later.`);
        break;
      }
      completed += 1;
      setBatchProgress({ done: completed, total: queue.length });
    }

    setLocatingId(null);
    setBatchRunning(false);

    if (map && (foundPts.length > 0 || pinnedMatches.length > 0)) {
      const bounds = new google.maps.LatLngBounds();
      if (locationsRef.current[DURHAM_HOME.id]) {
        const h = locationsRef.current[DURHAM_HOME.id];
        bounds.extend({ lat: h.lat, lng: h.lng });
      }
      pinnedMatches.forEach((m) => {
        const l = locationsRef.current[m.park.id];
        if (l) bounds.extend({ lat: l.lat, lng: l.lng });
      });
      foundPts.forEach((pt) => bounds.extend(pt));
      map.fitBounds(bounds, 44);
    }
  };

  const mapFailed =
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE;

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface">
      {/* Compact map bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line-soft px-3.5 py-2.5">
        <div className="flex items-center gap-2 text-xs">
          <MapPin className="h-3.5 w-3.5 text-muted shrink-0" />
          <span className="font-medium text-ink tabular-nums">
            {pinnedMatches.length}/{matches.length} pinned
          </span>
          {locatingId !== null && (
            <Loader2 className="h-3.5 w-3.5 animate-spin text-muted" />
          )}
        </div>
        <div className="flex items-center gap-1.5">
          {batchRunning ? (
            <button
              type="button"
              onClick={() => {
                cancelBatchRef.current = true;
              }}
              className="inline-flex h-7 items-center gap-1 rounded-md border border-line bg-canvas px-2 text-[11px] font-medium text-ink hover:bg-subtle cursor-pointer whitespace-nowrap"
            >
              <Square className="h-2.5 w-2.5 fill-current" />
              Stop ({batchProgress.done}/{batchProgress.total})
            </button>
          ) : (
            unlocatedMatches.length > 0 && (
              <button
                type="button"
                onClick={() => void handleLocateAll()}
                disabled={!placesLib}
                className="inline-flex h-8 items-center gap-1.5 rounded-md bg-forest px-3 text-xs font-semibold text-forest-ink hover:opacity-90 disabled:opacity-40 cursor-pointer whitespace-nowrap"
              >
                <LocateFixed className="h-3.5 w-3.5" />
                Show pins ({unlocatedMatches.length})
              </button>
            )
          )}
          {pinnedMatches.length > 0 && (
            <button
              type="button"
              onClick={fitPins}
              className="inline-flex h-7 items-center gap-1 rounded-md border border-line bg-canvas px-2 text-[11px] font-medium text-ink hover:bg-subtle cursor-pointer whitespace-nowrap"
              aria-label="Fit matching pins in view"
            >
              <Maximize2 className="h-3 w-3" />
              Fit
            </button>
          )}
        </div>
      </div>

      {errorMsg && (
        <div className="flex items-center gap-2 border-b border-amber-600/30 bg-amber-500/10 px-3.5 py-2 text-[11px] text-amber-900 dark:text-amber-200">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Map canvas (explicit height) */}
      <div
        className={`relative w-full ${
          fullWidth ? 'h-[520px] lg:h-[600px]' : 'h-[420px] lg:h-[580px]'
        }`}
      >
        {mapFailed ? (
          <div className="flex h-full flex-col items-center justify-center p-6 text-center">
            <AlertTriangle className="h-6 w-6 text-amber-600" />
            <p className="mt-2 text-sm font-medium text-ink">Unable to load Google Maps</p>
            <p className="mt-1 max-w-xs text-xs text-muted">
              Check your connection or API key setup and refresh the page.
            </p>
          </div>
        ) : (
          <GoogleMap
            defaultBounds={{
              north: 39.2,
              south: 33.2,
              east: -75.2,
              west: -84.0,
            }}
            mapId="DEMO_MAP_ID"
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            colorScheme={dark ? 'DARK' : 'LIGHT'}
            gestureHandling="greedy"
            streetViewControl={false}
            mapTypeControl={false}
            style={{ width: '100%', height: '100%' }}
          >
            {homeLoc && (
              <AdvancedMarker
                position={{ lat: homeLoc.lat, lng: homeLoc.lng }}
                title="Durham, NC — Home base"
                zIndex={40}
              >
                <Pin
                  background="#0f172a"
                  borderColor="#f8fafc"
                  glyphColor="#ffffff"
                  scale={1.05}
                  glyphText="H"
                />
              </AdvancedMarker>
            )}

            {pinnedMatches.map((m) => {
              const loc = locations[m.park.id];
              if (!loc) return null;
              return (
                <TripPinMarker
                  key={m.park.id}
                  match={m}
                  loc={loc}
                  isSelected={activeParkId === m.park.id}
                  personalNote={userMeta[m.park.id]?.personalNote}
                  onSelect={() => {
                    lastHandledRef.current = m.park.id;
                    onSelectPark(m.park.id, true);
                  }}
                  onClose={() => {
                    lastHandledRef.current = null;
                    onSelectPark(null);
                  }}
                  onInspectPark={onInspectPark}
                />
              );
            })}
          </GoogleMap>
        )}

        {pinnedMatches.length === 0 && matches.length > 0 && !batchRunning && !mapFailed && (
          <div className="pointer-events-none absolute inset-x-3 bottom-3 rounded-lg border border-line bg-surface/95 px-3 py-2 text-center text-xs text-muted shadow-sm backdrop-blur">
            Tap <strong className="text-ink">Show pins ({unlocatedMatches.length})</strong> above or a card&apos;s <strong className="text-ink">Map</strong> button to drop pins.
          </div>
        )}
      </div>

      {/* Tiny legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line-soft px-3.5 py-2 text-[11px] text-faint">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          {(['ideal', 'marginal', 'hot', 'cold'] as const).map((k) => (
            <span key={k} className="inline-flex items-center gap-1">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: LEVEL_STYLE[k].swatch }}
                aria-hidden="true"
              />
              {LEVEL_STYLE[k].short}
            </span>
          ))}
        </div>
        <span>Cached via Google Maps</span>
      </div>
    </div>
  );
}

export interface SpotMapPanelProps {
  matches: RankedTripMatch[];
  activeParkId: number | null;
  onSelectPark: (id: number | null, fromPin?: boolean) => void;
  userMeta: Record<number, UserParkMeta>;
  onInspectPark: (id: number) => void;
  dark: boolean;
  fullWidth?: boolean;
}

export function SpotMapPanel(props: SpotMapPanelProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  if (!apiKey) {
    return (
      <div className="flex h-[320px] flex-col items-center justify-center rounded-xl border border-line bg-surface px-6 text-center">
        <MapPin className="h-5 w-5 text-faint" />
        <p className="mt-2 text-sm font-medium text-ink">Map unavailable</p>
        <p className="mt-1 text-xs text-muted">
          Set <code className="font-mono">VITE_GOOGLE_MAPS_API_KEY</code> to show matching pins.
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
      <SpotMapWorkspace {...props} />
    </APIProvider>
  );
}
