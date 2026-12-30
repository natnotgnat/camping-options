import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  Columns2,
  ExternalLink,
  LayoutGrid,
  Loader2,
  Map as MapIcon,
  MapPin,
  Plus,
  RotateCcw,
  Signal,
  SlidersHorizontal,
  Star,
  Trash2,
} from 'lucide-react';
import type {
  ActivityKey,
  AmenityKey,
  AvailabilityApiStatus,
  CellCarrierKey,
  Park,
  ParkAvailabilityResult,
  PriceTier,
  RigProfile,
  SavedCampflareAlert,
  TripQuery,
  UserParkMeta,
} from '../types/park';
import { ACTIVITY_META, MONTHS } from '../data/parks';
import {
  formatAmenityLabels,
  formatDrive,
  formatHookupPlain,
  formatParkType,
  formatPriceShort,
  formatSeason,
  getCellSignalSummary,
  isParkOpen,
  LEVEL_STYLE,
} from '../utils/climate';
import {
  AMENITY_OPTIONS,
  CELL_CARRIER_OPTIONS,
  getBookingInfo,
  getTripWindowLabel,
  getUpcomingFridayIso,
  rankParksForTrip,
  type RankedTripMatch,
} from '../utils/booking';
import { loadSavedAlerts } from '../utils/alerts';
import { CampflareAlertModal } from './CampflareAlertModal';
import { SpotMapPanel } from './SpotMapPanel';

interface FindSpotViewProps {
  allParks: Park[];
  query: TripQuery;
  onQueryChange: (next: TripQuery) => void;
  rigPresets: RigProfile[];
  onSaveRigPreset: (rig: RigProfile) => void;
  onDeleteRigPreset: (id: string) => void;
  maxH: number;
  minL: number;
  onMaxHChange: (v: number) => void;
  onMinLChange: (v: number) => void;
  userMeta: Record<number, UserParkMeta>;
  onToggleFavorite: (id: number) => void;
  onInspectPark: (id: number) => void;
  onViewOnMap: (id: number) => void;
  dark: boolean;
}

const DRIVE_OPTIONS = [1, 2, 3, 4, 5];
const ALL_ACTIVITIES = Object.keys(ACTIVITY_META) as ActivityKey[];

function MatchCard({
  match,
  availability,
  isChecking,
  canCheckLive,
  meta,
  isSelected,
  onSelectOnMap,
  onToggleFavorite,
  onInspectPark,
  onCheckSingle,
  onOpenAlert,
}: {
  match: RankedTripMatch;
  availability?: ParkAvailabilityResult;
  isChecking: boolean;
  canCheckLive: boolean;
  meta: UserParkMeta;
  isSelected: boolean;
  onSelectOnMap: (id: number) => void;
  onToggleFavorite: (id: number) => void;
  onInspectPark: (id: number) => void;
  onCheckSingle: (park: Park) => void;
  onOpenAlert: (park: Park) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const { park, comfort, avgHigh, avgLow, matchedActivities, missingActivities } = match;
  const style = LEVEL_STYLE[comfort];
  const booking = getBookingInfo(park);
  const cleanNote = park.notes?.replace(/^⚠️\s*/, '').trim() || '';
  const hasLongNote = cleanNote.length > 110;
  const priceLabel = formatPriceShort(park);
  const cellInfo = getCellSignalSummary(park);
  const amenityItems = formatAmenityLabels(park).slice(0, 4);
  const showAlertButton =
    canCheckLive &&
    booking.campflareSupported &&
    (availability?.status === 'full' ||
      availability?.status === 'rig_mismatch' ||
      availability?.status === 'not_booking_yet');

  return (
    <article
      id={`spot-card-${park.id}`}
      className={`flex flex-col justify-between rounded-xl border bg-surface p-4 transition-[border-color,box-shadow] duration-150 sm:p-5 ${
        isSelected
          ? 'border-forest ring-1 ring-forest'
          : 'border-line hover:border-ink/20 hover:shadow-[0_4px_14px_rgba(17,24,39,0.06)] dark:hover:shadow-[0_4px_16px_rgba(0,0,0,0.3)]'
      }`}
    >
      <div>
        {/* Top row: Title + Save star */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              {match.closedAlert && (
                <AlertTriangle
                  className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                  aria-label="Closure alert"
                />
              )}
              <h3 className="font-display text-[17px] font-semibold leading-snug tracking-tight text-ink">
                {park.name}
              </h3>
            </div>
            <p className="mt-0.5 text-[13px] text-muted">
              {formatDrive(park.drive)} · {park.state} {park.region} · {formatParkType(park)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onToggleFavorite(park.id)}
            aria-label={meta.favorite ? `Remove ${park.name} from saved` : `Save ${park.name}`}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-lg cursor-pointer shrink-0 transition-colors ${
              meta.favorite
                ? 'text-amber-500 hover:bg-amber-500/10'
                : 'text-faint hover:bg-subtle hover:text-ink'
            }`}
          >
            <Star className={`h-[18px] w-[18px] ${meta.favorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Weather line — crisp dot + readable tabular text */}
        <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px]">
          <span className="inline-flex items-center gap-1.5 font-medium text-ink tabular-nums">
            <span
              className="inline-block h-2 w-2 rounded-full shrink-0"
              style={{ backgroundColor: style.swatch }}
              aria-hidden="true"
            />
            {style.label}
            <span className="text-faint">·</span>
            <span className="font-mono text-[12.5px]">
              {avgHigh}° / {avgLow}°
            </span>
          </span>
          <span className="text-faint">for {match.monthsLabel}</span>
        </div>

        {/* Short campground description + expandable full note */}
        {cleanNote && (
          <div className="mt-2.5 text-[13.5px] leading-relaxed text-muted">
            <p className={expanded ? '' : 'line-clamp-2'}>{cleanNote}</p>
            {hasLongNote && (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="mt-1 text-xs font-medium text-ink underline decoration-line underline-offset-2 hover:decoration-ink cursor-pointer"
              >
                {expanded ? 'Show less' : 'Read more'}
              </button>
            )}
          </div>
        )}

        {/* User's saved trip note — quiet left accent instead of nested box */}
        {meta.personalNote?.trim() && (
          <p className="mt-2.5 border-l-2 border-forest/50 pl-2.5 text-[12.5px] leading-relaxed text-ink/90">
            <span className="font-medium text-muted">Your note:</span> {meta.personalNote.trim()}
          </p>
        )}

        {/* Plain-English specs & matched activities */}
        <div className="mt-3 space-y-1 border-t border-line-soft pt-2.5 text-[12.5px] text-muted">
          <p>
            {formatHookupPlain(park)} · {park.rvmax ? `Up to ${park.rvmax} ft` : 'Any RV length'} ·{' '}
            {priceLabel || park.price}
          </p>
          {(cellInfo || amenityItems.length > 0) && (
            <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-faint">
              {cellInfo && (
                <span
                  className={`inline-flex items-center gap-1 ${
                    cellInfo.status === 'none'
                      ? 'font-medium text-red-700 dark:text-red-400'
                      : cellInfo.status === 'weak'
                      ? 'font-medium text-amber-700 dark:text-amber-400'
                      : cellInfo.status === 'unknown'
                      ? 'italic text-faint'
                      : 'text-ink/75'
                  }`}
                >
                  <Signal className="h-3 w-3 shrink-0" />
                  {cellInfo.label}
                </span>
              )}
              {cellInfo && amenityItems.length > 0 && <span aria-hidden="true">·</span>}
              {amenityItems.length > 0 && <span>{amenityItems.join(' · ')}</span>}
            </p>
          )}
          {matchedActivities.length > 0 || missingActivities.length > 0 ? (
            <p className="text-ink">
              <span className="font-semibold tabular-nums">
                {matchedActivities.length} of {matchedActivities.length + missingActivities.length}
              </span>{' '}
              activities
              {matchedActivities.length > 0 && (
                <span className="text-muted">
                  {' '}
                  · {matchedActivities.map((a) => ACTIVITY_META[a].short).join(', ')}
                </span>
              )}
              {missingActivities.length > 0 && (
                <span className="text-faint">
                  {' '}
                  (no {missingActivities.map((a) => ACTIVITY_META[a].short.toLowerCase()).join(', ')})
                </span>
              )}
            </p>
          ) : (
            park.acts.length > 0 && (
              <p className="text-faint">
                {park.acts.slice(0, 5).map((a) => ACTIVITY_META[a].short).join(' · ')}
              </p>
            )
          )}

          {(match.matchedAmenities.length > 0 ||
            match.missingAmenities.length > 0 ||
            match.unknownAmenities.length > 0) && (
            <p className="text-ink">
              <span className="font-semibold tabular-nums">
                {match.matchedAmenities.length} of{' '}
                {match.matchedAmenities.length +
                  match.missingAmenities.length +
                  match.unknownAmenities.length}
              </span>{' '}
              amenities
              {match.matchedAmenities.length > 0 && (
                <span className="text-muted">
                  {' '}
                  ·{' '}
                  {match.matchedAmenities
                    .map((k) => AMENITY_OPTIONS.find((o) => o.key === k)?.short || k)
                    .join(', ')}
                </span>
              )}
            </p>
          )}
        </div>

        {/* Reasons outside ideal / missing or unverified amenity & cell flags */}
        {(match.closedAlert ||
          !match.openAllNights ||
          match.rigIssue ||
          match.missingAmenities.length > 0 ||
          match.unknownAmenities.length > 0 ||
          match.missingCarriers.length > 0 ||
          match.weakCarriers.length > 0 ||
          match.unknownCarriers.length > 0) && (
          <div className="mt-2 space-y-0.5 text-xs font-medium">
            {match.closedAlert && (
              <p className="text-amber-700 dark:text-amber-300">
                Confirm status before booking (recovery alert)
              </p>
            )}
            {!match.openAllNights && (
              <p className="text-amber-700 dark:text-amber-300">
                Closed part of your dates ({formatSeason(park)})
              </p>
            )}
            {match.rigIssue && (
              <p className="text-amber-700 dark:text-amber-300">{match.rigIssue}</p>
            )}
            {(match.missingAmenities.length > 0 || match.missingCarriers.length > 0) && (
              <p className="text-red-700 dark:text-red-400">
                No{' '}
                {[
                  ...match.missingAmenities.map((k) =>
                    (AMENITY_OPTIONS.find((o) => o.key === k)?.label || k).toLowerCase()
                  ),
                  ...match.missingCarriers.map(
                    (k) => `${CELL_CARRIER_OPTIONS.find((o) => o.key === k)?.label || k} signal`
                  ),
                ].join(', ')}
              </p>
            )}
            {match.weakCarriers.length > 0 && (
              <p className="text-amber-700 dark:text-amber-300">
                Weak signal:{' '}
                {match.weakCarriers
                  .map((k) => CELL_CARRIER_OPTIONS.find((o) => o.key === k)?.label || k)
                  .join(', ')}
              </p>
            )}
            {(match.unknownAmenities.length > 0 || match.unknownCarriers.length > 0) && (
              <p className="text-amber-700 dark:text-amber-300">
                Unverified (missing data):{' '}
                {[
                  ...match.unknownAmenities.map(
                    (k) => AMENITY_OPTIONS.find((o) => o.key === k)?.label || k
                  ),
                  ...match.unknownCarriers.map(
                    (k) => CELL_CARRIER_OPTIONS.find((o) => o.key === k)?.label || k
                  ),
                ].join(', ')}
              </p>
            )}
          </div>
        )}

        {/* Live availability status — clean hairline row, no nested box */}
        {(booking.campflareSupported || availability) && (
          <div className="mt-3 space-y-1 border-t border-line-soft pt-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`text-xs font-medium ${
                  availability?.status === 'available'
                    ? 'text-forest'
                    : availability?.status === 'full'
                    ? 'text-red-700 dark:text-red-400'
                    : availability?.status === 'rig_mismatch' ||
                      availability?.status === 'closed'
                    ? 'text-amber-700 dark:text-amber-300'
                    : availability?.status === 'not_booking_yet'
                    ? 'text-cool'
                    : availability?.status === 'fcfs'
                    ? 'text-ink/80'
                    : 'text-faint'
                }`}
              >
                {isChecking
                  ? 'Checking live openings...'
                  : availability?.note ||
                    (canCheckLive
                      ? 'Live availability not checked yet'
                      : 'Book directly on park portal')}
              </span>
              <div className="flex items-center gap-2 shrink-0">
                {showAlertButton && (
                  <button
                    type="button"
                    onClick={() => onOpenAlert(park)}
                    className={`inline-flex items-center gap-1 text-xs font-semibold underline underline-offset-2 whitespace-nowrap cursor-pointer ${
                      availability?.status === 'not_booking_yet'
                        ? 'text-cool hover:opacity-80'
                        : 'text-amber-700 hover:opacity-80 dark:text-amber-300'
                    }`}
                  >
                    <Bell className="h-3 w-3" />
                    Alert
                  </button>
                )}
                {booking.campflareSupported && canCheckLive && (
                  <button
                    type="button"
                    disabled={isChecking}
                    onClick={() => onCheckSingle(park)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-ink underline decoration-line underline-offset-2 hover:decoration-ink disabled:opacity-50 whitespace-nowrap cursor-pointer"
                  >
                    {isChecking && <Loader2 className="h-3 w-3 animate-spin" />}
                    {availability ? 'Re-check' : 'Check dates'}
                  </button>
                )}
              </div>
            </div>
            {!isChecking &&
              availability?.openSiteDetails &&
              availability.openSiteDetails.some((s) => s.matchesRig !== false) && (() => {
                const matched = availability.openSiteDetails.filter((s) => s.matchesRig !== false);
                const shown = matched.slice(0, 4);
                const extra = (availability.openSites ?? matched.length) - shown.length;
                return (
                  <p className="text-[11px] text-muted">
                    Open:{' '}
                    {shown
                      .map((s) => {
                        const hook =
                          s.electricHookups && s.waterHookups && s.sewerHookups
                            ? 'Full'
                            : s.electricHookups && s.waterHookups
                            ? 'E+W'
                            : s.electricHookups
                            ? 'E'
                            : null;
                        const len = s.maxRvLength ? `${s.maxRvLength}ft` : null;
                        const meta = [hook, len].filter(Boolean).join(', ');
                        return meta ? `Site ${s.name} (${meta})` : `Site ${s.name}`;
                      })
                      .join(' · ')}
                    {extra > 0 ? ` · +${extra} more` : ''}
                  </p>
                );
              })()}
          </div>
        )}
      </div>

      {/* Footer actions */}
      <div className="mt-3.5 flex items-center gap-2 border-t border-line-soft pt-3">
        <a
          href={booking.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-forest px-3 text-sm font-semibold text-forest-ink hover:opacity-90 whitespace-nowrap transition-opacity"
        >
          {booking.isSearchFallback ? 'Find booking' : booking.label === 'Park site' ? 'Book on site' : 'Reserve'}
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <button
          type="button"
          onClick={() => onSelectOnMap(park.id)}
          className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
            isSelected
              ? 'border-forest bg-forest/10 text-forest'
              : 'border-line bg-surface text-ink hover:bg-subtle'
          }`}
        >
          <MapPin className="h-3.5 w-3.5" />
          Map
        </button>
        <button
          type="button"
          onClick={() => onInspectPark(park.id)}
          className="inline-flex h-9 items-center rounded-lg border border-line bg-surface px-3 text-xs font-medium text-ink hover:bg-subtle whitespace-nowrap cursor-pointer transition-colors"
        >
          Details
        </button>
      </div>
    </article>
  );
}

export function FindSpotView({
  allParks,
  query,
  onQueryChange,
  rigPresets,
  onSaveRigPreset,
  onDeleteRigPreset,
  maxH,
  minL,
  onMaxHChange,
  onMinLChange,
  userMeta,
  onToggleFavorite,
  onInspectPark,
  onViewOnMap,
  dark,
}: FindSpotViewProps) {
  const [showRigEditor, setShowRigEditor] = useState(false);
  const [showOutside, setShowOutside] = useState(false);
  const [showOutsideTemp, setShowOutsideTemp] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [layoutMode, setLayoutMode] = useState<'split' | 'list' | 'map'>('split');
  const [sortBy, setSortBy] = useState<
    'best' | 'temp' | 'activities' | 'drive' | 'price' | 'cell' | 'rvmax'
  >('best');
  const [activeParkId, setActiveParkId] = useState<number | null>(null);

  const [newRigName, setNewRigName] = useState('');
  const [newRigLen, setNewRigLen] = useState('30');
  const [newRigHook, setNewRigHook] = useState<'' | 'full' | 'ok'>('ok');
  const [newRigPrice, setNewRigPrice] = useState<'' | PriceTier>('');
  const [rigError, setRigError] = useState('');

  const [apiStatus, setApiStatus] = useState<AvailabilityApiStatus | null>(null);
  const [checkingAvail, setCheckingAvail] = useState(false);
  const [availProgress, setAvailProgress] = useState<{ done: number; total: number } | null>(null);
  const [checkingParkIds, setCheckingParkIds] = useState<Set<number>>(new Set());
  const [availNotice, setAvailNotice] = useState('');
  const [availResults, setAvailResults] = useState<Record<number, ParkAvailabilityResult>>({});
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [alertPark, setAlertPark] = useState<Park | null | undefined>(undefined);
  const [savedAlerts, setSavedAlerts] = useState<SavedCampflareAlert[]>(() => loadSavedAlerts());
  const bulkCheckSeqRef = useRef(0);
  const availEpochRef = useRef(0);

  useEffect(() => {
    let active = true;
    fetch('/api/availability/status')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: AvailabilityApiStatus | null) => {
        if (active && data) setApiStatus(data);
      })
      .catch(() => {
        // Silent if preview server unavailable
      });
    return () => {
      active = false;
    };
  }, []);

  const activeRig = useMemo(
    () => rigPresets.find((r) => r.id === query.activeRigId) || rigPresets[0],
    [rigPresets, query.activeRigId]
  );

  const ranked = useMemo(
    () => rankParksForTrip(allParks, query, activeRig, maxH, minL),
    [allParks, query, activeRig, maxH, minL]
  );

  const sortMatches = (items: RankedTripMatch[]): RankedTripMatch[] => {
    if (sortBy === 'best') return items;
    const isWarmTrip = items.some((m) => m.avgHigh >= 74);
    const priceScore = (p: Park) => {
      if (p.priceRange && p.priceRange[0] > 0) return p.priceRange[0];
      return p.price === '$' ? 30 : p.price === '$$' ? 55 : 85;
    };
    const cellScore = (p: Park) => {
      if (!p.cell) return -1;
      const vals = [p.cell.verizon, p.cell.att, p.cell.tmobile].filter(
        (v): v is number => typeof v === 'number'
      );
      return vals.length ? Math.max(...vals) : -1;
    };
    return [...items].sort((a, b) => {
      if (sortBy === 'activities') {
        const diff =
          query.activities.length > 0
            ? b.matchedActivities.length - a.matchedActivities.length
            : b.park.acts.length - a.park.acts.length;
        return diff || a.park.drive - b.park.drive;
      }
      if (sortBy === 'temp') {
        if (isWarmTrip) {
          return a.avgHigh - b.avgHigh || b.margin - a.margin || a.park.drive - b.park.drive;
        }
        return b.avgHigh - a.avgHigh || b.avgLow - a.avgLow || a.park.drive - b.park.drive;
      }
      if (sortBy === 'drive') {
        return a.park.drive - b.park.drive || b.margin - a.margin;
      }
      if (sortBy === 'price') {
        return priceScore(a.park) - priceScore(b.park) || a.park.drive - b.park.drive;
      }
      if (sortBy === 'cell') {
        return cellScore(b.park) - cellScore(a.park) || a.park.drive - b.park.drive;
      }
      // rvmax: largest first, unspecified (0) last
      const av = a.park.rvmax > 0 ? a.park.rvmax : -1;
      const bv = b.park.rvmax > 0 ? b.park.rvmax : -1;
      return bv - av || a.park.drive - b.park.drive;
    });
  };

  const bestMatches = useMemo(
    () => sortMatches(ranked.filter((m) => m.withinTempLimits && m.bucket === 'best')),
    [ranked, sortBy]
  );
  const goodMatches = useMemo(
    () => sortMatches(ranked.filter((m) => m.withinTempLimits && m.bucket === 'good')),
    [ranked, sortBy]
  );
  const tempExcludedCount = useMemo(
    () => ranked.filter((m) => !m.withinTempLimits).length,
    [ranked]
  );
  const requireAllFilter = (m: RankedTripMatch) =>
    !query.requireAllActivities ||
    query.activities.length === 0 ||
    m.missingActivities.length === 0;

  const outsideMatches = useMemo(
    () =>
      sortMatches(
        ranked.filter(
          (m) =>
            m.bucket === 'outside' &&
            (showOutsideTemp || m.withinTempLimits) &&
            requireAllFilter(m)
        )
      ),
    [ranked, sortBy, showOutsideTemp, query.requireAllActivities, query.activities.length]
  );

  const availContextKey = `${query.mode}:${
    query.mode === 'dates' ? query.checkIn : query.month
  }:${query.nights}:${activeRig.maxLengthFt}:${activeRig.hookupPref}`;

  useEffect(() => {
    bulkCheckSeqRef.current += 1;
    availEpochRef.current += 1;
    setCheckingAvail(false);
    setCheckingParkIds(new Set());
    setAvailProgress(null);
    setAvailResults({});
    setAvailNotice('');
  }, [availContextKey]);

  const visibleBestMatches = useMemo(
    () =>
      onlyAvailable
        ? bestMatches.filter((m) => availResults[m.park.id]?.status === 'available')
        : bestMatches,
    [onlyAvailable, bestMatches, availResults]
  );
  const visibleGoodMatches = useMemo(
    () =>
      onlyAvailable
        ? goodMatches.filter((m) => availResults[m.park.id]?.status === 'available')
        : goodMatches,
    [onlyAvailable, goodMatches, availResults]
  );

  const mapMatches = useMemo(
    () =>
      (onlyAvailable
        ? [...visibleBestMatches, ...visibleGoodMatches]
        : showOutside
        ? [...bestMatches, ...goodMatches, ...outsideMatches]
        : [...bestMatches, ...goodMatches]
      ).filter(requireAllFilter),
    [
      onlyAvailable,
      showOutside,
      visibleBestMatches,
      visibleGoodMatches,
      bestMatches,
      goodMatches,
      outsideMatches,
      query.requireAllActivities,
      query.activities.length,
    ]
  );

  const uncheckedMatchCount = useMemo(() => {
    if (Object.keys(availResults).length === 0) return 0;
    return [...bestMatches, ...goodMatches].filter((m) => !availResults[m.park.id]).length;
  }, [bestMatches, goodMatches, availResults]);

  useEffect(() => {
    if (activeParkId !== null && !mapMatches.some((m) => m.park.id === activeParkId)) {
      setActiveParkId(null);
    }
  }, [activeParkId, mapMatches]);

  const handleSelectOnMap = (id: number | null, fromPin?: boolean) => {
    setActiveParkId(id);
    if (id === null) return;
    if (!fromPin) {
      const isNarrow = typeof window !== 'undefined' && window.innerWidth < 1024;
      if (isNarrow) {
        setLayoutMode('map');
      } else if (layoutMode === 'list') {
        setLayoutMode('split');
      }
    }
    if (fromPin) {
      const el = document.getElementById(`spot-card-${id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const toggleActivity = (act: ActivityKey) => {
    const exists = query.activities.includes(act);
    const next = exists
      ? query.activities.filter((a) => a !== act)
      : [...query.activities, act];
    onQueryChange({
      ...query,
      activities: next,
      requireAllActivities: next.length === 0 ? false : query.requireAllActivities,
    });
  };

  const toggleAmenity = (key: AmenityKey) => {
    const current = query.amenities || [];
    const exists = current.includes(key);
    onQueryChange({
      ...query,
      amenities: exists ? current.filter((k) => k !== key) : [...current, key],
    });
  };

  const toggleCarrier = (key: CellCarrierKey) => {
    const current = query.requiredCarriers || [];
    const exists = current.includes(key);
    onQueryChange({
      ...query,
      requiredCarriers: exists ? current.filter((k) => k !== key) : [...current, key],
    });
  };

  const handleSaveCustomRig = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newRigName.trim();
    if (!trimmed) {
      setRigError('Enter a name for these site requirements.');
      return;
    }
    const len = Number(newRigLen);
    if (!Number.isFinite(len) || len < 0 || len > 80) {
      setRigError('Enter a length between 0 and 80 ft.');
      return;
    }
    const preset: RigProfile = {
      id: `rig-${Date.now()}`,
      name: trimmed,
      maxLengthFt: Math.round(len),
      hookupPref: newRigHook,
      priceLimit: newRigPrice,
      isCustom: true,
    };
    onSaveRigPreset(preset);
    onQueryChange({ ...query, activeRigId: preset.id });
    setNewRigName('');
    setRigError('');
    setShowRigEditor(false);
  };

  const handleCheckAvailability = async () => {
    const checkInDate = query.mode === 'dates' ? query.checkIn : getUpcomingFridayIso(0);
    const stayNights = query.mode === 'dates' ? query.nights : 2;
    const checkInMonth =
      checkInDate.length >= 7
        ? Math.max(0, Math.min(11, Number(checkInDate.slice(5, 7)) - 1))
        : query.month;

    const targets = [...bestMatches, ...goodMatches].map((m) => {
      const info = getBookingInfo(m.park);
      return {
        id: m.park.id,
        name: m.park.name,
        state: m.park.state,
        lat: m.park.lat,
        lng: m.park.lng,
        ridbFacilityId: m.park.ridbFacilityId,
        campflareSupported: info.campflareSupported,
        campflareFacilityId: m.park.campflareFacilityId,
        inSeason: isParkOpen(m.park, checkInMonth),
      };
    });

    if (targets.length === 0) return;

    const seq = ++bulkCheckSeqRef.current;

    setCheckingAvail(true);
    setAvailNotice('');
    setAvailProgress({ done: 0, total: targets.length });

    const accumulated: Record<number, ParkAvailabilityResult> = {};
    let unconfigured = false;

    try {
      const chunkSize = 50;
      for (let i = 0; i < targets.length; i += chunkSize) {
        if (seq !== bulkCheckSeqRef.current) return;
        const chunk = targets.slice(i, i + chunkSize);
        const res = await fetch('/api/availability/search', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            checkIn: checkInDate,
            nights: stayNights,
            parks: chunk,
            rigFilter: {
              minLengthFt: activeRig.maxLengthFt,
              hookupPref: activeRig.hookupPref,
            },
          }),
        });
        const data = (await res.json()) as {
          configured?: boolean;
          baseUrlReady?: boolean;
          results?: Record<number, ParkAvailabilityResult>;
          error?: string;
        };
        if (seq !== bulkCheckSeqRef.current) return;
        if (!res.ok) {
          setAvailNotice(data.error || 'Unable to check availability right now.');
          return;
        }
        const chunkMap = data.results || {};
        Object.assign(accumulated, chunkMap);
        setAvailResults((prev) => ({ ...prev, ...chunkMap }));
        setAvailProgress({ done: Math.min(i + chunk.length, targets.length), total: targets.length });
        if (!data.configured) {
          unconfigured = true;
          break;
        }
      }

      if (unconfigured) {
        setAvailNotice(
          'Live availability is ready once CAMPFLARE_API_KEY is added to server secrets. Use the booking buttons below to check official portals directly.'
        );
      } else {
        const vals = targets.map((t) => accumulated[t.id]).filter(Boolean);
        const openCount = vals.filter((r) => r.status === 'available').length;
        const fullCount = vals.filter((r) => r.status === 'full').length;
        const notBookingCount = vals.filter((r) => r.status === 'not_booking_yet').length;
        const closedCount = vals.filter((r) => r.status === 'closed').length;
        const rigMismatchCount = vals.filter((r) => r.status === 'rig_mismatch').length;
        const fcfsCount = vals.filter((r) => r.status === 'fcfs').length;
        const untrackedCount = vals.filter(
          (r) => r.status === 'unsupported_private' || r.status === 'needs_mapping'
        ).length;

        const breakdown: string[] = [`${openCount} open`];
        if (fullCount > 0) breakdown.push(`${fullCount} booked full`);
        if (notBookingCount > 0) breakdown.push(`${notBookingCount} not booking yet`);
        if (closedCount > 0) breakdown.push(`${closedCount} closed`);
        if (rigMismatchCount > 0) breakdown.push(`${rigMismatchCount} rig mismatch`);
        if (fcfsCount > 0) breakdown.push(`${fcfsCount} walk-up/FCFS`);
        if (untrackedCount > 0) breakdown.push(`${untrackedCount} private/untracked`);

        setAvailNotice(
          `Checked ${targets.length} parks for ${checkInDate} (${stayNights}n): ${breakdown.join(' · ')}`
        );
      }
    } catch {
      if (seq === bulkCheckSeqRef.current) {
        setAvailNotice('Could not reach the availability endpoint. Try again in a moment.');
      }
    } finally {
      if (seq === bulkCheckSeqRef.current) {
        setCheckingAvail(false);
        setAvailProgress(null);
      }
    }
  };

  const handleToggleOnlyAvailable = () => {
    const next = !onlyAvailable;
    setOnlyAvailable(next);
    if (next) {
      setShowOutside(false);
      const targets = [...bestMatches, ...goodMatches];
      const hasMissing = targets.some((m) => !availResults[m.park.id]);
      if (targets.length > 0 && hasMissing && apiStatus?.configured !== false && !checkingAvail) {
        void handleCheckAvailability();
      }
    }
  };

  const handleCheckSingleAvailability = async (park: Park) => {
    const epoch = availEpochRef.current;
    const info = getBookingInfo(park);
    const checkInDate = query.mode === 'dates' ? query.checkIn : getUpcomingFridayIso(0);
    const stayNights = query.mode === 'dates' ? query.nights : 2;
    const checkInMonth =
      checkInDate.length >= 7
        ? Math.max(0, Math.min(11, Number(checkInDate.slice(5, 7)) - 1))
        : query.month;

    setCheckingParkIds((prev) => {
      const next = new Set(prev);
      next.add(park.id);
      return next;
    });
    try {
      const res = await fetch('/api/availability/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          checkIn: checkInDate,
          nights: stayNights,
          parks: [
            {
              id: park.id,
              name: park.name,
              state: park.state,
              lat: park.lat,
              lng: park.lng,
              ridbFacilityId: park.ridbFacilityId,
              campflareSupported: info.campflareSupported,
              campflareFacilityId: park.campflareFacilityId,
              inSeason: isParkOpen(park, checkInMonth),
            },
          ],
          rigFilter: {
            minLengthFt: activeRig.maxLengthFt,
            hookupPref: activeRig.hookupPref,
          },
        }),
      });
      const data = (await res.json()) as {
        configured?: boolean;
        results?: Record<number, ParkAvailabilityResult>;
        error?: string;
      };
      if (epoch !== availEpochRef.current) return;
      if (!res.ok) {
        setAvailResults((prev) => ({
          ...prev,
          [park.id]: {
            parkId: park.id,
            status: 'error',
            note: data.error || 'Unable to check availability right now.',
          },
        }));
        return;
      }
      if (data.results && data.results[park.id]) {
        setAvailResults((prev) => ({
          ...prev,
          [park.id]: data.results![park.id],
        }));
      }
    } catch {
      if (epoch === availEpochRef.current) {
        setAvailResults((prev) => ({
          ...prev,
          [park.id]: {
            parkId: park.id,
            status: 'error',
            note: 'Could not reach Campflare right now.',
          },
        }));
      }
    } finally {
      if (epoch === availEpochRef.current) {
        setCheckingParkIds((prev) => {
          const next = new Set(prev);
          next.delete(park.id);
          return next;
        });
      }
    }
  };

  const resetTripQuery = () => {
    onQueryChange({
      mode: 'dates',
      checkIn: getUpcomingFridayIso(0),
      nights: 2,
      month: new Date().getMonth(),
      activities: [],
      requireAllActivities: false,
      maxDrive: 5,
      activeRigId: 'any',
      hideClosed: false,
      jellystoneOnly: false,
      amenities: [],
      requiredCarriers: [],
    });
    setShowOutsideTemp(false);
    setOnlyAvailable(false);
    setAvailProgress(null);
    setAvailResults({});
    setAvailNotice('');
  };

  const windowLabel = getTripWindowLabel(query);
  const selectedAmenities = query.amenities || [];
  const selectedCarriers = query.requiredCarriers || [];
  const totalSelectedExtras = selectedAmenities.length + selectedCarriers.length;
  const secondaryFilterCount =
    totalSelectedExtras + (query.hideClosed ? 1 : 0) + (query.jellystoneOnly ? 1 : 0);
  const hasAnyActiveFilter =
    query.activities.length > 0 ||
    totalSelectedExtras > 0 ||
    query.maxDrive < 5 ||
    query.activeRigId !== 'any' ||
    query.hideClosed ||
    Boolean(query.jellystoneOnly);

  return (
    <div className="space-y-4">
      {/* Compact Horizontal Search Bar */}
      <section aria-label="Find a camping spot" className="space-y-3">
        <div className="rounded-xl border border-line bg-surface p-2.5 shadow-[0_1px_2px_rgba(17,24,39,0.04)] dark:shadow-none lg:p-2">
          <div className="flex flex-col divide-y divide-line-soft lg:flex-row lg:items-center lg:divide-y-0 lg:divide-x">
            {/* Dates / Month mode + picker */}
            <div className="flex flex-col gap-2 pb-2.5 lg:flex-row lg:items-center lg:gap-2 lg:pb-0 lg:pr-3">
              <div className="grid grid-cols-2 rounded-lg bg-subtle p-0.5 text-xs lg:inline-flex lg:shrink-0">
                <button
                  type="button"
                  onClick={() => onQueryChange({ ...query, mode: 'dates' })}
                  className={`rounded-md px-2.5 py-1.5 font-medium cursor-pointer transition-colors lg:py-1 ${
                    query.mode === 'dates'
                      ? 'bg-surface text-ink shadow-xs'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  Dates
                </button>
                <button
                  type="button"
                  onClick={() => onQueryChange({ ...query, mode: 'month' })}
                  className={`rounded-md px-2.5 py-1.5 font-medium cursor-pointer transition-colors lg:py-1 ${
                    query.mode === 'month'
                      ? 'bg-surface text-ink shadow-xs'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  Month
                </button>
              </div>

              {query.mode === 'dates' ? (
                <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 lg:flex lg:items-center lg:gap-1.5">
                  <input
                    type="date"
                    aria-label="Check-in date"
                    value={query.checkIn}
                    onChange={(e) => {
                      if (e.target.value) {
                        onQueryChange({ ...query, checkIn: e.target.value });
                      }
                    }}
                    className="h-10 min-w-0 rounded-lg border border-line-soft bg-subtle/60 px-2.5 font-mono text-[15px] font-medium text-ink hover:bg-subtle focus:border-line focus:bg-surface lg:h-9 lg:w-[144px] lg:border-transparent lg:bg-transparent lg:px-2 lg:text-xs"
                  />
                  <select
                    aria-label="Number of nights"
                    value={query.nights}
                    onChange={(e) => onQueryChange({ ...query, nights: Number(e.target.value) })}
                    className="h-10 rounded-lg border border-line-soft bg-subtle/60 px-2.5 text-[15px] font-medium text-ink hover:bg-subtle focus:border-line focus:bg-surface cursor-pointer lg:h-9 lg:border-transparent lg:bg-transparent lg:px-2 lg:text-xs"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 10, 14].map((n) => (
                      <option key={n} value={n}>
                        {n} nt{n === 1 ? '' : 's'}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <select
                  aria-label="Select trip month"
                  value={query.month}
                  onChange={(e) => onQueryChange({ ...query, month: Number(e.target.value) })}
                  className="h-10 w-full rounded-lg border border-line-soft bg-subtle/60 px-2.5 text-[15px] font-medium text-ink hover:bg-subtle focus:border-line focus:bg-surface cursor-pointer lg:h-9 lg:min-w-[140px] lg:border-transparent lg:bg-transparent lg:px-2 lg:text-xs"
                >
                  {MONTHS.map((m, i) => (
                    <option key={m} value={i}>
                      {m} (typical weather)
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Drive + Site (balanced 2-column row on mobile, inline divided on desktop) */}
            <div className="grid grid-cols-[104px_minmax(0,1fr)] gap-2 py-2.5 lg:contents">
              {/* Max Drive */}
              <div className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-1.5 lg:px-3">
                <span className="text-[11px] font-medium text-faint whitespace-nowrap">Drive</span>
                <select
                  aria-label="Max drive from Durham"
                  value={query.maxDrive}
                  onChange={(e) => onQueryChange({ ...query, maxDrive: Number(e.target.value) })}
                  className="h-10 w-full rounded-lg border border-line-soft bg-subtle/60 px-2 text-[15px] font-semibold text-ink hover:bg-subtle focus:border-line focus:bg-surface cursor-pointer lg:h-9 lg:w-auto lg:border-transparent lg:bg-transparent lg:text-xs"
                >
                  {DRIVE_OPTIONS.map((hrs) => (
                    <option key={hrs} value={hrs}>
                      ≤ {hrs} hrs
                    </option>
                  ))}
                </select>
              </div>

              {/* Site / Rig requirements */}
              <div className="flex min-w-0 flex-col gap-1 lg:flex-1 lg:flex-row lg:items-center lg:gap-1.5 lg:px-3">
                <span className="text-[11px] font-medium text-faint whitespace-nowrap">Site</span>
                <div className="flex min-w-0 flex-1 items-center gap-1.5">
                  <select
                    aria-label="Select site requirements"
                    value={query.activeRigId}
                    onChange={(e) => onQueryChange({ ...query, activeRigId: e.target.value })}
                    className="h-10 min-w-0 flex-1 rounded-lg border border-line-soft bg-subtle/60 px-2.5 text-[15px] font-medium text-ink hover:bg-subtle focus:border-line focus:bg-surface cursor-pointer lg:h-9 lg:border-transparent lg:bg-transparent lg:px-2 lg:text-xs"
                  >
                    {rigPresets.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name}
                      </option>
                    ))}
                  </select>
                  {activeRig.isCustom && (
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteRigPreset(activeRig.id);
                        onQueryChange({ ...query, activeRigId: 'any' });
                      }}
                      aria-label={`Delete preset ${activeRig.name}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md text-red-600 hover:bg-red-500/10 dark:text-red-400 cursor-pointer shrink-0 lg:h-8 lg:w-8"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Filters toggle + Reset */}
            <div className="flex items-center gap-2 pt-2.5 lg:justify-end lg:pt-0 lg:pl-3">
              <button
                type="button"
                onClick={() => setFiltersOpen((v) => !v)}
                aria-expanded={filtersOpen}
                className={`inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors lg:h-9 lg:flex-none lg:text-xs ${
                  filtersOpen || secondaryFilterCount > 0
                    ? 'border-forest/45 bg-forest/10 text-forest'
                    : 'border-line bg-surface text-ink hover:bg-subtle'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Filters
                {secondaryFilterCount > 0 && (
                  <span className="font-mono tabular-nums">({secondaryFilterCount})</span>
                )}
              </button>
              {hasAnyActiveFilter && (
                <button
                  type="button"
                  onClick={resetTripQuery}
                  title="Reset trip filters"
                  className="inline-flex h-10 items-center justify-center gap-1 rounded-lg border border-line px-3 text-sm font-medium text-muted hover:bg-subtle hover:text-ink whitespace-nowrap cursor-pointer lg:h-9 lg:border-transparent lg:px-2 lg:text-xs"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Expandable Secondary Filters Tray */}
          {filtersOpen && (
            <div className="mt-2 space-y-4 border-t border-line-soft px-2 pt-4 pb-2">
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {/* Quick dates / months */}
                <div className="space-y-2">
                  <span className="block text-xs font-semibold text-ink">
                    {query.mode === 'dates' ? 'Quick weekends' : 'Pick a month'}
                  </span>
                  {query.mode === 'dates' ? (
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { label: 'This weekend', weeks: 0 },
                        { label: 'Next weekend', weeks: 1 },
                        { label: 'In 2 weeks', weeks: 2 },
                      ].map((opt) => {
                        const iso = getUpcomingFridayIso(opt.weeks);
                        const active = query.checkIn === iso && query.nights === 2;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() =>
                              onQueryChange({ ...query, mode: 'dates', checkIn: iso, nights: 2 })
                            }
                            className={`rounded-md border px-2.5 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                              active
                                ? 'border-forest/45 bg-forest/12 text-forest font-semibold'
                                : 'border-line bg-surface text-muted hover:bg-subtle hover:text-ink'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="grid grid-cols-6 gap-1">
                      {MONTHS.map((m, i) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => onQueryChange({ ...query, month: i })}
                          className={`rounded-md border py-1.5 text-[11px] font-medium cursor-pointer transition-colors ${
                            query.month === i
                              ? 'border-forest/45 bg-forest/12 text-forest font-semibold'
                              : 'border-line bg-surface text-muted hover:text-ink'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Comfort temperature sliders */}
                <div className="space-y-3 lg:col-span-2">
                  <span className="block text-xs font-semibold text-ink">Temperature limits</span>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="find-ac-limit" className="flex justify-between text-xs text-muted">
                        <span>Max high temp</span>
                        <span className="font-mono font-semibold tabular-nums text-warm">{maxH}°F</span>
                      </label>
                      <input
                        id="find-ac-limit"
                        type="range"
                        min={75}
                        max={100}
                        value={maxH}
                        onChange={(e) => onMaxHChange(Number(e.target.value))}
                        className="range-warm mt-1.5 w-full cursor-pointer"
                      />
                    </div>
                    <div>
                      <label htmlFor="find-heat-limit" className="flex justify-between text-xs text-muted">
                        <span>Min low temp</span>
                        <span className="font-mono font-semibold tabular-nums text-cool">{minL}°F</span>
                      </label>
                      <input
                        id="find-heat-limit"
                        type="range"
                        min={20}
                        max={55}
                        value={minL}
                        onChange={(e) => onMinLChange(Number(e.target.value))}
                        className="range-cool mt-1.5 w-full cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Amenities & Cell carriers */}
              <div className="space-y-2 border-t border-line-soft pt-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-ink">
                    Amenities &amp; cell service{' '}
                    <span className="font-normal text-faint">
                      (unverified parks stay included &amp; flagged)
                    </span>
                  </span>
                  {totalSelectedExtras > 0 && (
                    <button
                      type="button"
                      onClick={() => onQueryChange({ ...query, amenities: [], requiredCarriers: [] })}
                      className="text-xs font-medium text-muted hover:text-ink cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {AMENITY_OPTIONS.map(({ key, label }) => {
                    const active = selectedAmenities.includes(key);
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleAmenity(key)}
                        aria-pressed={active}
                        className={`rounded-md border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                          active
                            ? 'border-cool/45 bg-cool/12 text-cool font-semibold'
                            : 'border-line bg-surface text-muted hover:bg-subtle hover:text-ink'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                  <span className="hidden h-4 w-px bg-line sm:inline-block" aria-hidden="true" />
                  {CELL_CARRIER_OPTIONS.map(({ key, label }) => {
                    const active = selectedCarriers.includes(key);
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleCarrier(key)}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                          active
                            ? 'border-forest/45 bg-forest/12 text-forest font-semibold'
                            : 'border-line bg-surface text-muted hover:bg-subtle hover:text-ink'
                        }`}
                      >
                        <Signal className="h-3 w-3 shrink-0" />
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Other options + Custom Rig Preset */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line-soft pt-3">
                <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={query.hideClosed}
                      onChange={(e) => onQueryChange({ ...query, hideClosed: e.target.checked })}
                      className="rounded border-line accent-forest"
                    />
                    Hide closure / Helene-impacted parks
                  </label>
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(query.jellystoneOnly)}
                      onChange={(e) => onQueryChange({ ...query, jellystoneOnly: e.target.checked })}
                      className="rounded border-line accent-forest"
                    />
                    Jellystone parks only
                  </label>
                </div>

                <button
                  type="button"
                  onClick={() => setShowRigEditor((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-ink underline decoration-line underline-offset-2 hover:decoration-ink cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  {showRigEditor ? 'Close preset form' : 'Save rig preset'}
                </button>
              </div>

              {showRigEditor && (
                <form
                  onSubmit={handleSaveCustomRig}
                  className="grid gap-3 border-t border-line-soft pt-3 sm:grid-cols-2 lg:grid-cols-5 lg:items-end"
                >
                  <div>
                    <label htmlFor="rig-name" className="block text-[11px] font-medium text-muted">
                      Preset name
                    </label>
                    <input
                      id="rig-name"
                      type="text"
                      value={newRigName}
                      onChange={(e) => {
                        setNewRigName(e.target.value);
                        setRigError('');
                      }}
                      placeholder="e.g., 24ft w/ electric & water"
                      className="mt-1 h-9 w-full rounded-md border border-line bg-canvas px-2.5 text-xs text-ink"
                    />
                  </div>
                  <div>
                    <label htmlFor="rig-len" className="block text-[11px] font-medium text-muted">
                      Length (ft, 0=any)
                    </label>
                    <input
                      id="rig-len"
                      type="number"
                      min={0}
                      max={80}
                      value={newRigLen}
                      onChange={(e) => setNewRigLen(e.target.value)}
                      className="mt-1 h-9 w-full rounded-md border border-line bg-canvas px-2.5 font-mono text-xs text-ink"
                    />
                  </div>
                  <div>
                    <label htmlFor="rig-hook" className="block text-[11px] font-medium text-muted">
                      Hookups
                    </label>
                    <select
                      id="rig-hook"
                      value={newRigHook}
                      onChange={(e) => setNewRigHook(e.target.value as '' | 'full' | 'ok')}
                      className="mt-1 h-9 w-full rounded-md border border-line bg-canvas px-2 text-xs text-ink"
                    >
                      <option value="">No hookup</option>
                      <option value="ok">Electric + water</option>
                      <option value="full">Full hookup</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="rig-price" className="block text-[11px] font-medium text-muted">
                      Max price
                    </label>
                    <select
                      id="rig-price"
                      value={newRigPrice}
                      onChange={(e) => setNewRigPrice(e.target.value as '' | PriceTier)}
                      className="mt-1 h-9 w-full rounded-md border border-line bg-canvas px-2 text-xs text-ink"
                    >
                      <option value="">Any price</option>
                      <option value="$">$ (State / NPS)</option>
                      <option value="$$">$$ (Private)</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="h-9 rounded-lg bg-forest px-3 text-xs font-semibold text-forest-ink hover:opacity-90 cursor-pointer"
                  >
                    Save preset
                  </button>
                  {rigError && (
                    <p className="text-xs text-red-600 dark:text-red-400 sm:col-span-2 lg:col-span-5">
                      {rigError}
                    </p>
                  )}
                </form>
              )}
            </div>
          )}
        </div>

        {/* Always-visible Activities strip: single swipeable row on phones, wrapped on desktop */}
        <div className="space-y-2 sm:flex sm:flex-wrap sm:items-center sm:gap-1.5 sm:space-y-0 sm:px-0.5">
          <div className="-mx-4 flex items-center gap-1.5 overflow-x-auto px-4 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {ALL_ACTIVITIES.map((act) => {
              const active = query.activities.includes(act);
              return (
                <button
                  key={act}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleActivity(act)}
                  className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'border-forest/45 bg-forest/12 text-forest font-semibold'
                      : 'border-line bg-surface text-muted hover:bg-subtle hover:text-ink'
                  }`}
                >
                  {active && <Check className="h-3 w-3 shrink-0" />}
                  {ACTIVITY_META[act].label}
                </button>
              );
            })}
          </div>

          {query.activities.length > 0 && (
            <div className="flex items-center gap-3 px-0.5 sm:px-0">
              <span className="hidden h-4 w-px bg-line sm:inline-block" aria-hidden="true" />
              <label className="inline-flex items-center gap-1.5 text-xs font-medium text-ink cursor-pointer whitespace-nowrap">
                <input
                  type="checkbox"
                  checked={Boolean(query.requireAllActivities)}
                  onChange={(e) =>
                    onQueryChange({ ...query, requireAllActivities: e.target.checked })
                  }
                  className="rounded border-line accent-forest"
                />
                Require all selected
              </label>
              <button
                type="button"
                onClick={() =>
                  onQueryChange({
                    ...query,
                    activities: [],
                    requireAllActivities: false,
                  })
                }
                className="text-xs text-muted underline decoration-line underline-offset-2 hover:text-ink cursor-pointer"
              >
                Clear
              </button>
            </div>
          )}

          <span className="ml-auto hidden text-xs text-faint tabular-nums md:inline">
            {windowLabel} · ≤ {maxH}° / ≥ {minL}°
          </span>
        </div>
      </section>

      {/* Clean Results Toolbar (balanced 2-row stack on mobile, single row on desktop) */}
      <div className="flex flex-col gap-3 border-t border-line-soft pt-3.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 text-sm text-ink">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="font-semibold tabular-nums">
              {onlyAvailable
                ? `${visibleBestMatches.length + visibleGoodMatches.length} open campgrounds`
                : `${bestMatches.length + goodMatches.length} campgrounds`}
            </span>
            <span className="text-xs text-muted">
              {onlyAvailable
                ? `of ${bestMatches.length + goodMatches.length} within ${query.maxDrive} hrs`
                : `within ${query.maxDrive} hrs`}
              {!onlyAvailable && outsideMatches.length > 0
                ? ` · ${outsideMatches.length} outside other limits`
                : ''}
            </span>
            {tempExcludedCount > 0 && (
              <span className="text-xs text-faint">
                · {tempExcludedCount} outside {maxH}°/{minL}°{' '}
                <button
                  type="button"
                  onClick={() => {
                    const next = !showOutsideTemp;
                    setShowOutsideTemp(next);
                    if (next) setShowOutside(true);
                  }}
                  className="font-medium text-muted underline decoration-line underline-offset-2 hover:text-ink cursor-pointer"
                >
                  {showOutsideTemp ? 'Hide' : 'Show'}
                </button>
              </span>
            )}
          </div>
          <p className="mt-0.5 text-[11px] text-faint tabular-nums md:hidden">
            {windowLabel} · ≤ {maxH}° / ≥ {minL}°
          </p>
          {apiStatus?.configured && availNotice && (
            <p className="mt-0.5 text-xs text-muted">{availNotice}</p>
          )}
          {apiStatus?.configured && uncheckedMatchCount > 0 && !checkingAvail && (
            <p className="mt-0.5 text-xs text-amber-700 dark:text-amber-300">
              {uncheckedMatchCount} matching campground{uncheckedMatchCount === 1 ? '' : 's'}{' '}
              {uncheckedMatchCount === 1 ? 'has' : 'have'} not been checked yet.{' '}
              <button
                type="button"
                onClick={() => void handleCheckAvailability()}
                className="font-semibold underline underline-offset-2 hover:opacity-80 cursor-pointer"
              >
                Check now
              </button>
            </p>
          )}
        </div>

        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center lg:shrink-0">
          {/* Primary live availability buttons */}
          <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
            <button
              type="button"
              onClick={() => void handleCheckAvailability()}
              disabled={checkingAvail || bestMatches.length + goodMatches.length === 0 || apiStatus?.configured === false}
              title={
                apiStatus?.configured === false
                  ? 'Add CAMPFLARE_API_KEY in server secrets to enable live checks'
                  : 'Check live openings across all matching campgrounds'
              }
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-forest px-3 text-xs font-semibold text-forest-ink hover:opacity-90 disabled:opacity-45 whitespace-nowrap cursor-pointer transition-opacity sm:h-9"
            >
              {checkingAvail ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />
              ) : (
                <Calendar className="h-3.5 w-3.5 shrink-0" />
              )}
              <span className="truncate">
                {checkingAvail
                  ? availProgress && availProgress.total > 50
                    ? `${availProgress.done}/${availProgress.total}…`
                    : 'Checking…'
                  : 'Check availability'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleToggleOnlyAvailable}
              disabled={bestMatches.length + goodMatches.length === 0 || apiStatus?.configured === false}
              aria-pressed={onlyAvailable}
              title="Search all matching campgrounds and show only parks with open sites"
              className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border px-3 text-xs whitespace-nowrap cursor-pointer transition-colors disabled:opacity-45 sm:h-9 ${
                onlyAvailable
                  ? 'border-forest/45 bg-forest/12 font-semibold text-forest'
                  : 'border-line bg-surface font-medium text-ink hover:bg-subtle'
              }`}
            >
              {onlyAvailable && <Check className="h-3.5 w-3.5 shrink-0" />}
              Only available
            </button>
          </div>

          {/* Sort + Layout + Alerts */}
          <div className="flex items-center gap-2">
            <select
              aria-label="Sort campgrounds"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="h-9 min-w-0 flex-1 rounded-lg border border-line bg-surface px-2.5 text-[14px] font-medium text-ink hover:bg-subtle cursor-pointer sm:flex-none sm:text-xs"
            >
              <option value="best">Sort: Best match</option>
              <option value="temp">Sort: Temperature</option>
              <option value="activities">Sort: Activities</option>
              <option value="drive">Sort: Closest</option>
              <option value="price">Sort: Lowest price</option>
              <option value="cell">Sort: Best cell</option>
              <option value="rvmax">Sort: Largest RV</option>
            </select>

            <div
              role="group"
              aria-label="Results layout"
              className="inline-flex h-9 items-center rounded-lg border border-line bg-surface p-0.5 text-xs shrink-0"
            >
              {(
                [
                  { key: 'split', label: 'Split', icon: Columns2, desktopOnly: true },
                  { key: 'list', label: 'List', icon: LayoutGrid, desktopOnly: false },
                  { key: 'map', label: 'Map', icon: MapIcon, desktopOnly: false },
                ] as const
              ).map(({ key, label, icon: Icon, desktopOnly }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setLayoutMode(key)}
                  className={`${desktopOnly ? 'hidden lg:inline-flex' : 'inline-flex'} h-7 items-center gap-1 rounded-md px-2 font-medium whitespace-nowrap cursor-pointer transition-colors sm:gap-1.5 sm:px-2.5 ${
                    layoutMode === key
                      ? 'bg-subtle text-ink'
                      : key === 'list' && layoutMode === 'split'
                      ? 'bg-subtle text-ink lg:bg-transparent lg:text-muted lg:hover:text-ink'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setAlertPark(null)}
              aria-label={`Alerts${savedAlerts.length > 0 ? ` (${savedAlerts.length})` : ''}`}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 text-xs font-medium text-ink hover:bg-subtle whitespace-nowrap shrink-0 cursor-pointer transition-colors sm:px-3"
            >
              <Bell className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Alerts</span>
              {savedAlerts.length > 0 && (
                <span className="font-mono tabular-nums">{savedAlerts.length}</span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Results Area: List / Split + Live Map / Full Map */}
      {layoutMode === 'map' ? (
        <div className="space-y-3">
          <SpotMapPanel
            matches={mapMatches}
            activeParkId={activeParkId}
            onSelectPark={handleSelectOnMap}
            userMeta={userMeta}
            onInspectPark={onInspectPark}
            dark={dark}
            fullWidth
          />
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
            <span>
              Showing {mapMatches.length} matching campgrounds. Click any pin for highlights, weather, and booking links.
            </span>
            <button
              type="button"
              onClick={() => {
                if (activeParkId !== null) onViewOnMap(activeParkId);
                else setLayoutMode('split');
              }}
              className="font-medium text-ink underline decoration-line underline-offset-2 hover:decoration-ink cursor-pointer"
            >
              {activeParkId !== null ? 'Open in full Map tab' : 'Back to Split view'}
            </button>
          </div>
        </div>
      ) : (
        <div
          className={
            layoutMode === 'split'
              ? 'grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_420px] xl:grid-cols-[minmax(0,1fr)_480px] lg:items-start'
              : 'space-y-5'
          }
        >
          {/* Ranked Cards Column */}
          <div className="space-y-5 min-w-0">
            {/* Results: Empty State */}
            {visibleBestMatches.length === 0 && visibleGoodMatches.length === 0 && (
              bestMatches.length + goodMatches.length > 0 && onlyAvailable ? (
                checkingAvail ? (
                  <div className="rounded-xl border border-line bg-surface px-6 py-12 text-center">
                    <Loader2 className="mx-auto h-5 w-5 animate-spin text-forest" />
                    <p className="mt-3 text-sm font-medium text-ink">
                      Searching availability across {bestMatches.length + goodMatches.length} matching campgrounds…
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {availProgress
                        ? `Checked ${availProgress.done} of ${availProgress.total} so far.`
                        : 'Parks with live openings will appear here as soon as they respond.'}
                    </p>
                  </div>
                ) : Object.keys(availResults).length === 0 ? (
                  <div className="rounded-xl border border-line bg-surface px-6 py-12 text-center">
                    <p className="text-sm font-medium text-ink">
                      Availability hasn&apos;t been searched for these dates or site settings yet.
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      Search all {bestMatches.length + goodMatches.length} matching campgrounds to see which ones have open sites.
                    </p>
                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => void handleCheckAvailability()}
                        className="rounded-lg bg-forest px-3.5 py-2 text-xs font-semibold text-forest-ink hover:opacity-90 cursor-pointer"
                      >
                        Search all availability
                      </button>
                      <button
                        type="button"
                        onClick={() => setOnlyAvailable(false)}
                        className="rounded-lg border border-line bg-canvas px-3.5 py-2 text-xs font-medium text-ink hover:bg-subtle cursor-pointer"
                      >
                        Show all {bestMatches.length + goodMatches.length} parks
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-line bg-surface px-6 py-12 text-center">
                    <p className="text-sm font-medium text-ink">
                      No campgrounds have matching live openings for{' '}
                      {query.mode === 'dates' ? query.checkIn : 'these dates'}.
                    </p>
                    {availNotice && (
                      <p className="mt-1.5 text-xs text-muted">{availNotice}</p>
                    )}
                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => setOnlyAvailable(false)}
                        className="rounded-lg bg-ink px-3.5 py-2 text-xs font-medium text-surface hover:opacity-90 cursor-pointer"
                      >
                        Show all {bestMatches.length + goodMatches.length} parks
                      </button>
                    </div>
                  </div>
                )
              ) : (
                <div className="rounded-xl border border-line bg-surface px-6 py-12 text-center">
                  <p className="text-sm font-medium text-ink">
                    No campgrounds match every constraint right now.
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Try expanding your drive radius, relaxing rig requirements, or checking the outside-limits list below.
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2">
                    {query.maxDrive < 5 && (
                      <button
                        type="button"
                        onClick={() => onQueryChange({ ...query, maxDrive: 5 })}
                        className="rounded-lg bg-ink px-3.5 py-2 text-xs font-medium text-surface hover:opacity-90 cursor-pointer"
                      >
                        Expand to ≤ 5h
                      </button>
                    )}
                    {query.activities.length > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          onQueryChange({ ...query, activities: [], requireAllActivities: false })
                        }
                        className="rounded-lg border border-line bg-canvas px-3.5 py-2 text-xs font-medium text-ink hover:bg-subtle cursor-pointer"
                      >
                        Clear activities
                      </button>
                    )}
                  </div>
                </div>
              )
            )}

            {/* Best Matches */}
            {visibleBestMatches.length > 0 && (
              <section className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-base font-semibold text-ink">
                    Best matches{' '}
                    <span className="font-mono text-xs font-normal text-faint tabular-nums">
                      ({visibleBestMatches.length})
                    </span>
                  </h2>
                  <span className="text-xs text-faint">
                    Ideal weather · Open all nights · Matches all selected activities
                  </span>
                </div>
                <div
                  className={
                    layoutMode === 'split'
                      ? 'grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2'
                      : 'grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3'
                  }
                >
                  {visibleBestMatches.map((m) => (
                    <MatchCard
                      key={m.park.id}
                      match={m}
                      availability={availResults[m.park.id]}
                      isChecking={checkingParkIds.has(m.park.id)}
                      canCheckLive={apiStatus?.configured !== false}
                      meta={userMeta[m.park.id] || {}}
                      isSelected={activeParkId === m.park.id}
                      onSelectOnMap={(id) => handleSelectOnMap(id)}
                      onToggleFavorite={onToggleFavorite}
                      onInspectPark={onInspectPark}
                      onCheckSingle={(park) => void handleCheckSingleAvailability(park)}
                      onOpenAlert={(park) => setAlertPark(park)}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Good Alternatives */}
            {visibleGoodMatches.length > 0 && (
              <section className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-base font-semibold text-ink">
                    Good alternatives{' '}
                    <span className="font-mono text-xs font-normal text-faint tabular-nums">
                      ({visibleGoodMatches.length})
                    </span>
                  </h2>
                  <span className="text-xs text-faint">
                    Marginal weather or partial activity match · Still open &amp; fits rig
                  </span>
                </div>
                <div
                  className={
                    layoutMode === 'split'
                      ? 'grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2'
                      : 'grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3'
                  }
                >
                  {visibleGoodMatches.map((m) => (
                    <MatchCard
                      key={m.park.id}
                      match={m}
                      availability={availResults[m.park.id]}
                      isChecking={checkingParkIds.has(m.park.id)}
                      canCheckLive={apiStatus?.configured !== false}
                      meta={userMeta[m.park.id] || {}}
                      isSelected={activeParkId === m.park.id}
                      onSelectOnMap={(id) => handleSelectOnMap(id)}
                      onToggleFavorite={onToggleFavorite}
                      onInspectPark={onInspectPark}
                      onCheckSingle={(park) => void handleCheckSingleAvailability(park)}
                      onOpenAlert={(park) => setAlertPark(park)}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Outside Limits / Closed */}
            {!onlyAvailable && outsideMatches.length > 0 && (
              <section className="space-y-3 border-t border-line-soft pt-4">
                <button
                  type="button"
                  onClick={() => setShowOutside((v) => !v)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink cursor-pointer"
                >
                  {showOutside ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                  Outside comfort, closed, or rig limits ({outsideMatches.length})
                </button>

                {showOutside && (
                  <div
                    className={
                      layoutMode === 'split'
                        ? 'grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2'
                        : 'grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3'
                    }
                  >
                    {outsideMatches.map((m) => (
                      <MatchCard
                        key={m.park.id}
                        match={m}
                        availability={availResults[m.park.id]}
                        isChecking={checkingParkIds.has(m.park.id)}
                        canCheckLive={apiStatus?.configured !== false}
                        meta={userMeta[m.park.id] || {}}
                        isSelected={activeParkId === m.park.id}
                        onSelectOnMap={(id) => handleSelectOnMap(id)}
                        onToggleFavorite={onToggleFavorite}
                        onInspectPark={onInspectPark}
                        onCheckSingle={(park) => void handleCheckSingleAvailability(park)}
                        onOpenAlert={(park) => setAlertPark(park)}
                      />
                    ))}
                  </div>
                )}
              </section>
            )}
          </div>

          {/* Sticky Live Map Column (Desktop Split Mode only — mobile uses Map/List toggle) */}
          {layoutMode === 'split' && (
            <div className="hidden lg:sticky lg:top-20 lg:block">
              <SpotMapPanel
                matches={mapMatches}
                activeParkId={activeParkId}
                onSelectPark={handleSelectOnMap}
                userMeta={userMeta}
                onInspectPark={onInspectPark}
                dark={dark}
              />
            </div>
          )}
        </div>
      )}

      {/* Quiet Campflare attribution below results */}
      <p className="border-t border-line-soft pt-4 text-[11px] leading-relaxed text-faint">
        Live availability, campsite specs, and park notices are powered by{' '}
        <a
          href="https://campflare.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-muted underline underline-offset-2 hover:text-ink"
        >
          Campflare
        </a>
        . Openings change quickly—confirm on the official booking site before traveling. Campflare alerts send via webhook (not direct email), with an optional forwarding URL for email or phone notifications.
      </p>

      {/* Floating thumb-friendly Map / List switch for phones */}
      {mapMatches.length > 0 && (
        <button
          type="button"
          onClick={() => setLayoutMode((prev) => (prev === 'map' ? 'list' : 'map'))}
          className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-4 z-30 inline-flex h-10 items-center gap-2 rounded-full bg-forest px-4 text-sm font-semibold text-forest-ink shadow-lg hover:opacity-95 cursor-pointer lg:hidden"
        >
          {layoutMode === 'map' ? (
            <>
              <LayoutGrid className="h-4 w-4" />
              Show list
            </>
          ) : (
            <>
              <MapIcon className="h-4 w-4" />
              Show map
            </>
          )}
        </button>
      )}

      {alertPark !== undefined && (
        <CampflareAlertModal
          park={alertPark}
          defaultCheckIn={query.mode === 'dates' ? query.checkIn : getUpcomingFridayIso(0)}
          defaultNights={query.mode === 'dates' ? query.nights : 2}
          defaultMinRvLength={activeRig.maxLengthFt}
          onClose={() => setAlertPark(undefined)}
          onAlertsChange={(next) => setSavedAlerts(next)}
        />
      )}
    </div>
  );
}
