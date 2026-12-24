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
  Square,
  Star,
} from 'lucide-react';
import type { Park, UserParkMeta } from '../types/park';
import { ACTIVITY_META, MONTHS } from '../data/parks';
import {
  classifyTemp,
  countGoodMonths,
  countOpenMonths,
  formatDrive,
  formatHookup,
  formatParkType,
  formatPriceShort,
  formatSeason,
  getCellSignalSummary,
  isClosedAlert,
  isParkOpen,
  LEVEL_STYLE,
} from '../utils/climate';

import {
  getParkSearchQuery,
  isQuotaError,
  loadCachedLocations,
  saveCachedLocations,
  type ResolvedLocation,
} from '../utils/mapCache';

export type { ResolvedLocation };

function getMarkerPalette(
  park: Park,
  monthIndex: number | null,
  maxH: number,
  minL: number
): { bg: string; border: string; fg: string; statusLabel: string } {
  if (park.isHome) {
    return {
      bg: '#0f172a',
      border: '#f8fafc',
      fg: '#ffffff',
      statusLabel: 'Home base',
    };
  }
  if (monthIndex !== null) {
    const [h, l] = park.t[monthIndex];
    const open = isParkOpen(park, monthIndex);
    if (!open) {
      return {
        bg: '#64748b',
        border: '#f1f5f9',
        fg: '#f8fafc',
        statusLabel: 'Closed',
      };
    }
    const lv = classifyTemp(h, l, maxH, minL);
    const st = LEVEL_STYLE[lv];
    return {
      bg: st.bg,
      border: '#ffffff',
      fg: st.fg,
      statusLabel: st.label,
    };
  }
  const good = countGoodMonths(park, maxH, minL);
  const open = countOpenMonths(park);
  const ratio = open > 0 ? good / open : 0;
  if (ratio >= 0.75) {
    return {
      bg: '#166534',
      border: '#dcfce7',
      fg: '#dcfce7',
      statusLabel: `${good}/${open} mo OK`,
    };
  }
  if (ratio >= 0.5) {
    return {
      bg: '#92400e',
      border: '#fef3c7',
      fg: '#fef3c7',
      statusLabel: `${good}/${open} mo OK`,
    };
  }
  return {
    bg: '#991b1b',
    border: '#fee2e2',
    fg: '#fee2e2',
    statusLabel: `${good}/${open} mo OK`,
  };
}

interface ParkMarkerProps {
  park: Park;
  loc: ResolvedLocation;
  isSelected: boolean;
  monthIndex: number | null;
  maxH: number;
  minL: number;
  onSelect: () => void;
  onClose: () => void;
  onInspect: (id: number) => void;
}

function ParkMarker({
  park,
  loc,
  isSelected,
  monthIndex,
  maxH,
  minL,
  onSelect,
  onClose,
  onInspect,
}: ParkMarkerProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const palette = getMarkerPalette(park, monthIndex, maxH, minL);
  const mapsUrl = loc.placeId
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        park.name
      )}&query_place_id=${encodeURIComponent(loc.placeId)}`
    : `https://www.google.com/maps/search/?api=1&query=${loc.lat},${loc.lng}`;

  const monthTemps = monthIndex !== null ? park.t[monthIndex] : null;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: loc.lat, lng: loc.lng }}
        title={`${park.name} — ${palette.statusLabel}`}
        zIndex={isSelected ? 50 : park.isHome ? 40 : 10}
        onClick={onSelect}
      >
        <Pin
          background={palette.bg}
          borderColor={isSelected ? '#facc15' : palette.border}
          glyphColor={palette.fg}
          scale={isSelected ? 1.25 : park.isHome ? 1.15 : 0.95}
          glyphText={park.isHome ? 'H' : undefined}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={270}
          onCloseClick={onClose}
        >
          <div className="p-0.5 text-slate-900">
            <div className="text-[11px] text-slate-500">
              {formatParkType(park)} · {park.state} · {park.region}
            </div>
            <div className="mt-0.5 text-sm font-semibold text-slate-900">
              {park.name}
            </div>
            {!park.isHome && (
              <div className="mt-1 text-xs text-slate-700 tabular-nums">
                {formatDrive(park.drive)} · {formatHookup(park)} · {formatPriceShort(park) || park.price} ·{' '}
                {formatSeason(park)}
              </div>
            )}
            {!park.isHome && (() => {
              const cell = getCellSignalSummary(park);
              if (!cell) return null;
              return (
                <div
                  className={`mt-0.5 text-[11px] ${
                    cell.status === 'none'
                      ? 'font-medium text-red-700'
                      : cell.status === 'weak'
                      ? 'font-medium text-amber-700'
                      : cell.status === 'unknown'
                      ? 'italic text-slate-500'
                      : 'text-slate-600'
                  }`}
                >
                  Cell: {cell.shortLabel}
                </div>
              );
            })()}
            <div className="mt-1.5 flex items-center gap-2 text-xs">
              <span
                className="rounded px-1.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums"
                style={{ backgroundColor: palette.bg, color: palette.fg }}
              >
                {palette.statusLabel}
              </span>
              {monthTemps && !park.isHome && (
                <span className="font-mono text-[11px] tabular-nums text-slate-600">
                  {MONTHS[monthIndex!]}: {monthTemps[0]}° / {monthTemps[1]}°F
                </span>
              )}
            </div>
            {park.acts.length > 0 && (
              <div className="mt-1.5 text-[11px] text-slate-500">
                {park.acts.slice(0, 5).map((a) => ACTIVITY_META[a].short).join(' · ')}
              </div>
            )}
            {loc.formattedAddress && (
              <div className="mt-1.5 text-[11px] text-slate-400">
                {loc.formattedAddress}
              </div>
            )}
            <div className="mt-2.5 flex items-center gap-2 border-t border-slate-200 pt-2">
              <button
                type="button"
                onClick={() => onInspect(park.id)}
                className="rounded bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-slate-800 cursor-pointer"
              >
                Details &amp; dates
              </button>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded border border-slate-300 px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100"
              >
                Directions
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

interface MapWorkspaceProps {
  parks: Park[];
  maxH: number;
  minL: number;
  monthIndex: number | null;
  onMonthChange: (m: number | null) => void;
  focusParkId: number | null;
  onFocusParkChange: (id: number | null) => void;
  userMeta: Record<number, UserParkMeta>;
  onToggleFavorite: (id: number) => void;
  onInspectPark: (id: number) => void;
  dark: boolean;
}

function MapWorkspace({
  parks,
  maxH,
  minL,
  monthIndex,
  onMonthChange,
  focusParkId,
  onFocusParkChange,
  userMeta,
  onToggleFavorite,
  onInspectPark,
  dark,
}: MapWorkspaceProps) {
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
  const [hideOutsideTemp, setHideOutsideTemp] = useState(true);

  const visibleParks = useMemo(() => {
    if (monthIndex === null || !hideOutsideTemp) return parks;
    return parks.filter(
      (p) => p.isHome || (p.t[monthIndex][0] <= maxH && p.t[monthIndex][1] >= minL)
    );
  }, [parks, monthIndex, hideOutsideTemp, maxH, minL]);
  const hiddenTempCount = parks.length - visibleParks.length;

  // Merge pre-seeded coordinates from bundled federal parks without spending Places quota
  const locations = useMemo(() => {
    const merged: Record<number, ResolvedLocation> = { ...cachedLocations };
    parks.forEach((p) => {
      if (!merged[p.id] && typeof p.lat === 'number' && typeof p.lng === 'number') {
        merged[p.id] = {
          lat: p.lat,
          lng: p.lng,
          placeId: '',
          formattedAddress: `${p.name}, ${p.state}`,
          cachedAt: Date.now(),
        };
      }
    });
    return merged;
  }, [cachedLocations, parks]);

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

  // Locate a focused park automatically if requested (e.g. from "View on map" button)
  const lastFocusedRef = useRef<number | null>(null);
  useEffect(() => {
    if (focusParkId === null) {
      lastFocusedRef.current = null;
      return;
    }
    if (!visibleParks.some((p) => p.id === focusParkId)) {
      lastFocusedRef.current = null;
      onFocusParkChange(null);
      return;
    }
    if (!placesLib || !map) return;
    if (lastFocusedRef.current === focusParkId) return;
    const park = visibleParks.find((p) => p.id === focusParkId);
    if (!park) return;

    lastFocusedRef.current = focusParkId;
    const existing = locationsRef.current[park.id];
    if (existing) {
      map.panTo({ lat: existing.lat, lng: existing.lng });
      if ((map.getZoom() ?? 0) < 9) map.setZoom(9);
      return;
    }

    let cancelled = false;
    setLocatingId(park.id);
    setErrorMsg('');
    lookupPark(park)
      .then((res) => {
        if (cancelled || !res) return;
        map.panTo({ lat: res.lat, lng: res.lng });
        if ((map.getZoom() ?? 0) < 9) map.setZoom(9);
      })
      .catch((err) => {
        if (cancelled) return;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          setErrorMsg('Map lookup quota reached. Cached pins remain visible.');
        } else {
          setErrorMsg(`Could not locate ${park.name}.`);
        }
      })
      .finally(() => {
        if (!cancelled) setLocatingId(null);
      });

    return () => {
      cancelled = true;
    };
  }, [focusParkId, visibleParks, onFocusParkChange, placesLib, map, lookupPark]);

  const unlocatedParks = useMemo(
    () => visibleParks.filter((p) => !locations[p.id] && !notFoundIds[p.id]),
    [visibleParks, locations, notFoundIds]
  );

  const pinnedParks = useMemo(
    () => visibleParks.filter((p) => Boolean(locations[p.id])),
    [visibleParks, locations]
  );

  const handleFitPins = useCallback(() => {
    if (!map || pinnedParks.length === 0) return;
    if (pinnedParks.length === 1) {
      const only = locations[pinnedParks[0].id];
      map.panTo({ lat: only.lat, lng: only.lng });
      map.setZoom(9);
      return;
    }
    const bounds = new google.maps.LatLngBounds();
    pinnedParks.forEach((p) => {
      const l = locations[p.id];
      if (l) bounds.extend({ lat: l.lat, lng: l.lng });
    });
    map.fitBounds(bounds, 48);
  }, [map, pinnedParks, locations]);

  const handleLocateAll = async () => {
    if (!placesLib || unlocatedParks.length === 0 || batchRunning) return;
    cancelBatchRef.current = false;
    setBatchRunning(true);
    setErrorMsg('');
    const queue = [...unlocatedParks];
    setBatchProgress({ done: 0, total: queue.length });

    let completed = 0;
    const foundCoords: { lat: number; lng: number }[] = [];

    for (const park of queue) {
      if (cancelBatchRef.current) break;
      setLocatingId(park.id);
      try {
        const res = await lookupPark(park);
        if (res) foundCoords.push({ lat: res.lat, lng: res.lng });
      } catch (err) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          setErrorMsg('Map lookup quota reached. Stopped locating remaining campgrounds.');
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

    if (map && (foundCoords.length > 0 || pinnedParks.length > 0)) {
      const bounds = new google.maps.LatLngBounds();
      pinnedParks.forEach((p) => {
        const l = locationsRef.current[p.id];
        if (l) bounds.extend({ lat: l.lat, lng: l.lng });
      });
      foundCoords.forEach((pt) => bounds.extend(pt));
      map.fitBounds(bounds, 48);
    }
  };

  const handleStopBatch = () => {
    cancelBatchRef.current = true;
  };

  const handleSidebarClick = async (park: Park) => {
    onFocusParkChange(park.id);
    lastFocusedRef.current = park.id;
    const existing = locations[park.id];
    if (existing) {
      if (map) {
        map.panTo({ lat: existing.lat, lng: existing.lng });
        if ((map.getZoom() ?? 0) < 9) map.setZoom(9);
      }
      return;
    }

    if (!placesLib || batchRunning) return;
    setLocatingId(park.id);
    setErrorMsg('');
    try {
      const res = await lookupPark(park);
      if (res && map) {
        map.panTo({ lat: res.lat, lng: res.lng });
        if ((map.getZoom() ?? 0) < 9) map.setZoom(9);
      }
    } catch (err) {
      if (isQuotaError(err)) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        setErrorMsg('Map lookup quota reached. Cached pins remain visible.');
      } else {
        setErrorMsg(`Could not locate ${park.name}.`);
      }
    } finally {
      setLocatingId(null);
    }
  };

  const mapFailed =
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE;

  return (
    <div className="space-y-3">
      {/* Map controls bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface px-3.5 py-2.5 shadow-[0_1px_2px_rgba(17,24,39,0.04)] dark:shadow-none">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted">Pin color:</span>
          <select
            aria-label="Color map pins by month"
            value={monthIndex === null ? '' : String(monthIndex)}
            onChange={(e) =>
              onMonthChange(e.target.value === '' ? null : Number(e.target.value))
            }
            className="h-8 rounded-md border border-line bg-surface px-2.5 text-xs text-ink cursor-pointer"
          >
            <option value="">Seasonal score (all year)</option>
            {MONTHS.map((m, i) => (
              <option key={m} value={i}>
                Comfort in {m}
              </option>
            ))}
          </select>

          <span className="text-xs text-faint tabular-nums">
            {pinnedParks.length} / {visibleParks.length} pinned
            {hiddenTempCount > 0 ? ` (${hiddenTempCount} outside temp)` : ''}
          </span>

          {monthIndex !== null && (
            <label className="inline-flex h-8 items-center gap-1.5 pl-1 text-xs text-muted cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                checked={hideOutsideTemp}
                onChange={(e) => setHideOutsideTemp(e.target.checked)}
                className="rounded border-line accent-forest"
              />
              Within {maxH}°/{minL}°
            </label>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {batchRunning ? (
            <button
              type="button"
              onClick={handleStopBatch}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-surface px-3 text-xs font-medium text-ink hover:bg-subtle whitespace-nowrap cursor-pointer"
            >
              <Square className="h-3 w-3 fill-current" />
              Stop ({batchProgress.done}/{batchProgress.total})
            </button>
          ) : (
            unlocatedParks.length > 0 && (
              <button
                type="button"
                onClick={handleLocateAll}
                disabled={!placesLib}
                className="inline-flex h-8 items-center gap-1.5 rounded-md bg-forest px-3 text-xs font-semibold text-forest-ink hover:opacity-90 disabled:opacity-40 whitespace-nowrap cursor-pointer"
              >
                <LocateFixed className="h-3.5 w-3.5" />
                Locate campgrounds ({unlocatedParks.length})
              </button>
            )
          )}

          {pinnedParks.length > 0 && (
            <button
              type="button"
              onClick={handleFitPins}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-surface px-3 text-xs font-medium text-ink hover:bg-subtle whitespace-nowrap cursor-pointer"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              Fit pins
            </button>
          )}
        </div>
      </div>

      {errorMsg && (
        <div className="flex items-center gap-2 rounded-lg border border-amber-600/30 bg-amber-500/10 px-3.5 py-2 text-xs text-amber-900 dark:text-amber-200">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Split Map + Campground list */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[310px_1fr] lg:items-stretch">
        {/* Sidebar list */}
        <aside className="flex max-h-[420px] flex-col overflow-hidden rounded-xl border border-line bg-surface lg:max-h-[580px]">
          <div className="border-b border-line-soft px-3.5 py-2.5 text-xs font-medium text-muted">
            Click any campground to pin &amp; zoom
          </div>
          <div className="flex-1 divide-y divide-line-soft overflow-y-auto">
            {visibleParks.length === 0 ? (
              <div className="px-4 py-10 text-center text-xs text-muted">
                No campgrounds match your filters.
              </div>
            ) : (
              visibleParks.map((park) => {
                const isPinned = Boolean(locations[park.id]);
                const notFound = Boolean(notFoundIds[park.id]);
                const isSelected = focusParkId === park.id;
                const isBusy = locatingId === park.id;
                const palette = getMarkerPalette(park, monthIndex, maxH, minL);
                const meta = userMeta[park.id] || {};
                const closed = isClosedAlert(park);

                return (
                  <div
                    key={park.id}
                    onClick={() => void handleSidebarClick(park)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        void handleSidebarClick(park);
                      }
                    }}
                    className={`flex items-start justify-between gap-2 px-3.5 py-2.5 transition-colors cursor-pointer ${
                      isSelected ? 'bg-subtle' : 'hover:bg-subtle/60'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="inline-block h-2.5 w-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: palette.bg }}
                          aria-hidden="true"
                        />
                        {closed && (
                          <AlertTriangle className="h-3 w-3 shrink-0 text-amber-600 dark:text-amber-400" />
                        )}
                        <span className="truncate text-xs font-semibold text-ink">
                          {park.name}
                        </span>
                      </div>
                      <div className="mt-0.5 pl-4 text-[11px] text-faint tabular-nums">
                        {park.isHome
                          ? 'Home base'
                          : `${park.state} · ${formatDrive(park.drive)} · ${palette.statusLabel}`}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0 pt-0.5">
                      {!park.isHome && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleFavorite(park.id);
                          }}
                          aria-label={meta.favorite ? `Unsave ${park.name}` : `Save ${park.name}`}
                          className={`p-0.5 cursor-pointer ${
                            meta.favorite
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-faint/50 hover:text-ink'
                          }`}
                        >
                          <Star className={`h-3.5 w-3.5 ${meta.favorite ? 'fill-current' : ''}`} />
                        </button>
                      )}
                      {isBusy ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-muted" />
                      ) : isPinned ? (
                        <MapPin className="h-3.5 w-3.5 text-forest" aria-label="Pinned" />
                      ) : notFound ? (
                        <span className="text-[10px] text-faint">N/A</span>
                      ) : (
                        <span className="text-[10px] text-faint">Pin</span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </aside>

        {/* Map container (explicit height per CF2) */}
        <div className="relative h-[440px] w-full overflow-hidden rounded-xl border border-line bg-surface lg:h-[580px]">
          {mapFailed ? (
            <div className="flex h-full flex-col items-center justify-center p-6 text-center">
              <AlertTriangle className="h-6 w-6 text-amber-600" />
              <p className="mt-2 text-sm font-medium text-ink">Unable to load Google Maps</p>
              <p className="mt-1 max-w-sm text-xs text-muted">
                Check your network connection or API key configuration and refresh the page.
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
              mapTypeControl={true}
              style={{ width: '100%', height: '100%' }}
            >
              {pinnedParks.map((park) => {
                const loc = locations[park.id];
                if (!loc) return null;
                return (
                  <ParkMarker
                    key={park.id}
                    park={park}
                    loc={loc}
                    isSelected={focusParkId === park.id}
                    monthIndex={monthIndex}
                    maxH={maxH}
                    minL={minL}
                    onSelect={() => {
                      lastFocusedRef.current = park.id;
                      onFocusParkChange(park.id);
                    }}
                    onClose={() => onFocusParkChange(null)}
                    onInspect={onInspectPark}
                  />
                );
              })}
            </GoogleMap>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-faint">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {monthIndex !== null ? (
            <>
              {(['veryHot', 'hot', 'ideal', 'marginal', 'cold', 'veryCold'] as const).map(
                (key) => (
                  <span key={key} className="inline-flex items-center gap-1">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: LEVEL_STYLE[key].swatch }}
                      aria-hidden="true"
                    />
                    {LEVEL_STYLE[key].label}
                  </span>
                )
              )}
              <span className="inline-flex items-center gap-1">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full bg-slate-500"
                  aria-hidden="true"
                />
                Closed
              </span>
            </>
          ) : (
            <>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#166534]" aria-hidden="true" />
                ≥ 75% open months OK
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#92400e]" aria-hidden="true" />
                50–74% OK
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#991b1b]" aria-hidden="true" />
                &lt; 50% OK
              </span>
            </>
          )}
        </div>
        <span>Coordinates resolved via Google Maps Places and cached for up to 30 days.</span>
      </div>
    </div>
  );
}

export interface MapViewProps {
  parks: Park[];
  maxH: number;
  minL: number;
  monthIndex: number | null;
  onMonthChange: (m: number | null) => void;
  focusParkId: number | null;
  onFocusParkChange: (id: number | null) => void;
  userMeta: Record<number, UserParkMeta>;
  onToggleFavorite: (id: number) => void;
  onInspectPark: (id: number) => void;
  dark: boolean;
}

export function MapView(props: MapViewProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  if (!apiKey) {
    return (
      <div className="rounded-xl border border-line bg-surface px-6 py-14 text-center">
        <MapPin className="mx-auto h-6 w-6 text-faint" />
        <p className="mt-2 text-sm font-medium text-ink">
          Google Maps API key not configured
        </p>
        <p className="mt-1 text-xs text-muted">
          Set <code className="font-mono">VITE_GOOGLE_MAPS_API_KEY</code> in your environment to enable the interactive campground map.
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
      <MapWorkspace {...props} />
    </APIProvider>
  );
}
