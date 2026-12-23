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
      className={`flex flex-col justify-between rounded-xl border bg-surface p-4 transition-colors sm:p-5 ${
        isSelected
          ? 'border-forest ring-1 ring-forest'
          : 'border-line hover:border-forest/40'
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
              <h3 className="font-display text-lg font-semibold leading-snug text-ink">
                {park.name}
              </h3>
            </div>
            <p className="mt-0.5 text-[13px] text-muted">
              {formatDrive(park.drive)} away · {park.state} {park.region} · {formatParkType(park)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onToggleFavorite(park.id)}
            aria-label={meta.favorite ? `Remove ${park.name} from saved` : `Save ${park.name}`}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg cursor-pointer shrink-0 transition-colors ${
              meta.favorite
                ? 'bg-amber-500/10 text-amber-700 dark:text-amber-400'
                : 'text-faint hover:bg-subtle hover:text-ink'
            }`}
          >
            <Star className={`h-5 w-5 ${meta.favorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Weather line */}
        <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px]">
          <span
            className="inline-flex items-center rounded-md px-2 py-0.5 font-semibold tabular-nums"
            style={{ backgroundColor: style.bg, color: style.fg }}
          >
            {style.label} · {avgHigh}° / {avgLow}°
          </span>
          <span className="text-muted">typical for {match.monthsLabel}</span>
        </div>

        {/* Short campground description + expandable full note */}
        {cleanNote && (
          <div className="mt-3 text-[13.5px] leading-relaxed text-ink/85">
            <p className={expanded ? '' : 'line-clamp-2'}>{cleanNote}</p>
            {hasLongNote && (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="mt-1 text-xs font-semibold text-forest underline decoration-forest/30 underline-offset-2 hover:decoration-forest cursor-pointer"
              >
                {expanded ? 'Show less' : 'Read more'}
              </button>
            )}
          </div>
        )}

        {/* User's saved trip note */}
        {meta.personalNote?.trim() && (
          <p className="mt-2.5 rounded-lg bg-canvas px-3 py-2 text-[13px] text-ink/90">
            <span className="font-semibold text-muted">Your note:</span> {meta.personalNote.trim()}
          </p>
        )}

        {/* Plain-English specs & matched activities */}
        <div className="mt-3 space-y-1 border-t border-line-soft pt-2.5 text-[13px] text-muted">
          <p>
            {formatHookupPlain(park)} · {park.rvmax ? `Fits up to ${park.rvmax} ft` : 'Any RV length'} ·{' '}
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
              <p className="text-amber-800 dark:text-amber-300">
                Confirm status before booking (recovery alert)
              </p>
            )}
            {!match.openAllNights && (
              <p className="text-amber-800 dark:text-amber-300">
                Closed part of your dates ({formatSeason(park)})
              </p>
            )}
            {match.rigIssue && (
              <p className="text-amber-800 dark:text-amber-300">{match.rigIssue}</p>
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
              <p className="text-amber-800 dark:text-amber-300">
                Weak signal:{' '}
                {match.weakCarriers
                  .map((k) => CELL_CARRIER_OPTIONS.find((o) => o.key === k)?.label || k)
                  .join(', ')}
              </p>
            )}
            {(match.unknownAmenities.length > 0 || match.unknownCarriers.length > 0) && (
              <p className="text-amber-800 dark:text-amber-300">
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

        {/* Live availability note & per-park check / alert actions */}
        {(booking.campflareSupported || availability) && (
          <div className="mt-3 space-y-1.5 rounded-lg bg-canvas px-2.5 py-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`text-xs font-medium ${
                  availability?.status === 'available'
                    ? 'text-forest'
                    : availability?.status === 'full'
                    ? 'text-red-700 dark:text-red-400'
                    : availability?.status === 'rig_mismatch' ||
                      availability?.status === 'closed'
                    ? 'text-amber-800 dark:text-amber-300'
                    : availability?.status === 'not_booking_yet'
                    ? 'text-cool'
                    : availability?.status === 'fcfs'
                    ? 'text-ink/80'
                    : 'text-muted'
                }`}
              >
                {isChecking
                  ? 'Checking live openings...'
                  : availability?.note ||
                    (canCheckLive
                      ? 'Check live openings for your dates'
                      : 'Book directly on park portal')}
              </span>
              <div className="flex items-center gap-1.5 shrink-0">
                {showAlertButton && (
                  <button
                    type="button"
                    onClick={() => onOpenAlert(park)}
                    className={`inline-flex h-7 items-center gap-1 rounded-md border px-2 text-xs font-semibold whitespace-nowrap cursor-pointer ${
                      availability?.status === 'not_booking_yet'
                        ? 'border-cool/40 bg-cool/10 text-cool hover:bg-cool/20'
                        : 'border-amber-600/40 bg-amber-500/10 text-amber-800 hover:bg-amber-500/20 dark:text-amber-300'
                    }`}
                  >
                    <Bell className="h-3 w-3" />
                    Set alert
                  </button>
                )}
                {booking.campflareSupported && canCheckLive && (
                  <button
                    type="button"
                    disabled={isChecking}
                    onClick={() => onCheckSingle(park)}
                    className="inline-flex h-7 items-center gap-1 rounded-md border border-line bg-surface px-2 text-xs font-medium text-ink hover:bg-subtle disabled:opacity-50 whitespace-nowrap cursor-pointer"
                  >
                    {isChecking ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <Calendar className="h-3 w-3" />
                    )}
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

      {/* Footer actions — 40px tap targets */}
      <div className="mt-4 flex items-center gap-2 border-t border-line-soft pt-3">
        <a
          href={booking.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-forest px-3 text-sm font-semibold text-forest-ink hover:opacity-90 whitespace-nowrap transition-opacity"
        >
          {booking.isSearchFallback ? 'Find booking' : booking.label === 'Park site' ? 'Book on site' : 'Reserve'}
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <button
          type="button"
          onClick={() => onSelectOnMap(park.id)}
          className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${
            isSelected
              ? 'border-forest bg-subtle text-forest'
              : 'border-line bg-canvas text-ink hover:bg-subtle'
          }`}
        >
          <MapPin className="h-4 w-4" />
          Map
        </button>
        <button
          type="button"
          onClick={() => onInspectPark(park.id)}
          className="inline-flex h-10 items-center rounded-lg border border-line bg-canvas px-3 text-sm font-medium text-ink hover:bg-subtle whitespace-nowrap cursor-pointer"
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
        return (
          b.matchedActivities.length - a.matchedActivities.length ||
          a.park.drive - b.park.drive
        );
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
  const outsideMatches = useMemo(
    () =>
      sortMatches(
        ranked.filter((m) => m.bucket === 'outside' && (showOutsideTemp || m.withinTempLimits))
      ),
    [ranked, sortBy, showOutsideTemp]
  );

  const availContextKey = `${query.mode}:${
    query.mode === 'dates' ? query.checkIn : query.month
  }:${query.nights}:${activeRig.maxLengthFt}:${activeRig.hookupPref}`;

  useEffect(() => {
    bulkCheckSeqRef.current += 1;
    setCheckingAvail(false);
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
      onlyAvailable
        ? [...visibleBestMatches, ...visibleGoodMatches]
        : showOutside
        ? [...bestMatches, ...goodMatches, ...outsideMatches]
        : [...bestMatches, ...goodMatches],
    [
      onlyAvailable,
      showOutside,
      visibleBestMatches,
      visibleGoodMatches,
      bestMatches,
      goodMatches,
      outsideMatches,
    ]
  );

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
    onQueryChange({
      ...query,
      activities: exists
        ? query.activities.filter((a) => a !== act)
        : [...query.activities, act],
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
      setAvailResults((prev) => ({
        ...prev,
        [park.id]: {
          parkId: park.id,
          status: 'error',
          note: 'Could not reach Campflare right now.',
        },
      }));
    } finally {
      setCheckingParkIds((prev) => {
        const next = new Set(prev);
        next.delete(park.id);
        return next;
      });
    }
  };

  const resetTripQuery = () => {
    onQueryChange({
      mode: 'dates',
      checkIn: getUpcomingFridayIso(0),
      nights: 2,
      month: new Date().getMonth(),
      activities: [],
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
  const activeFilterCount =
    query.activities.length +
    totalSelectedExtras +
    (query.maxDrive < 5 ? 1 : 0) +
    (query.activeRigId !== 'any' ? 1 : 0) +
    (query.hideClosed ? 1 : 0) +
    (query.jellystoneOnly ? 1 : 0);

  return (
    <div className="space-y-4 md:space-y-5">
      {/* Trip Builder (collapsible on phones so matches show immediately) */}
      <section
        aria-label="Find a camping spot"
        className="space-y-4 rounded-xl border border-line bg-surface p-4 md:p-5"
      >
        <div
          className={`flex flex-col gap-3 md:flex-row md:items-center md:justify-between ${
            filtersOpen ? 'border-b border-line-soft pb-3.5' : 'lg:border-b lg:border-line-soft lg:pb-3.5'
          }`}
        >
          <div>
            <p className="text-[15px] leading-snug text-ink">
              <span className="font-semibold">{windowLabel}</span>
              {query.activities.length > 0 && (
                <>
                  {' '}
                  ·{' '}
                  <span className="font-semibold">
                    {query.activities.map((a) => ACTIVITY_META[a].short).join(', ')}
                  </span>
                </>
              )}{' '}
              · within <span className="font-semibold tabular-nums">{query.maxDrive} hrs</span>
              {activeRig.id !== 'any' && (
                <>
                  {' '}
                  · <span className="font-semibold">{activeRig.name}</span>
                </>
              )}
            </p>
            <p className="mt-0.5 text-[13px] text-muted">
              Temp limits: highs ≤ <span className="tabular-nums">{maxH}°F</span>, lows ≥{' '}
              <span className="tabular-nums">{minL}°F</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setFiltersOpen((v) => !v)}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line bg-canvas px-3.5 text-sm font-semibold text-ink hover:bg-subtle whitespace-nowrap cursor-pointer lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              {filtersOpen
                ? 'Done'
                : activeFilterCount > 0
                ? `Filters (${activeFilterCount})`
                : 'Change trip'}
            </button>
            <button
              type="button"
              onClick={resetTripQuery}
              className="inline-flex h-10 items-center gap-1 rounded-lg border border-line bg-canvas px-3 text-sm font-medium text-muted hover:bg-subtle hover:text-ink whitespace-nowrap cursor-pointer lg:h-9 lg:text-xs"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Always-visible Campflare disclaimer */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line-soft bg-canvas/80 px-3 py-2 text-[11px] leading-relaxed text-muted">
          <span>
            Live availability, campsite specs, and notices are powered by{' '}
            <a
              href="https://campflare.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink underline underline-offset-2 hover:text-forest"
            >
              Campflare
            </a>
            . Openings change fast—confirm on the official booking site before traveling. Campflare alerts send via webhook (not direct email), with an optional forwarding URL for email or phone notifications.
          </span>
        </div>

        {/* Always-visible Temp Limit Sliders */}
        <div className="grid gap-4 rounded-lg bg-canvas p-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor="find-ac-limit" className="flex justify-between text-xs font-medium text-muted">
              <span>Warmest comfy high</span>
              <span className="font-semibold tabular-nums text-warm">{maxH}°F</span>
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
            <label htmlFor="find-heat-limit" className="flex justify-between text-xs font-medium text-muted">
              <span>Chilliest comfy low</span>
              <span className="font-semibold tabular-nums text-cool">{minL}°F</span>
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

        {/* Collapsible wrapper for mobile */}
        <div className={filtersOpen ? 'space-y-4' : 'hidden space-y-4 lg:block'}>

        {/* Row 1: When + Drive + Rig */}
        <div className="grid gap-4 lg:grid-cols-3">
          {/* When */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-ink">1. When</span>
              <div className="inline-flex rounded-md border border-line bg-canvas p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => onQueryChange({ ...query, mode: 'dates' })}
                  className={`rounded px-2 py-0.5 font-medium cursor-pointer ${
                    query.mode === 'dates' ? 'bg-surface text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  Dates
                </button>
                <button
                  type="button"
                  onClick={() => onQueryChange({ ...query, mode: 'month' })}
                  className={`rounded px-2 py-0.5 font-medium cursor-pointer ${
                    query.mode === 'month' ? 'bg-surface text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  Month
                </button>
              </div>
            </div>

            {query.mode === 'dates' ? (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="date"
                    aria-label="Check-in date"
                    value={query.checkIn}
                    onChange={(e) => {
                      if (e.target.value) {
                        onQueryChange({ ...query, checkIn: e.target.value });
                      }
                    }}
                    className="h-9 flex-1 rounded-lg border border-line bg-canvas px-2.5 font-mono text-xs text-ink"
                  />
                  <select
                    aria-label="Number of nights"
                    value={query.nights}
                    onChange={(e) => onQueryChange({ ...query, nights: Number(e.target.value) })}
                    className="h-9 rounded-lg border border-line bg-canvas px-2 text-xs text-ink cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 10, 14].map((n) => (
                      <option key={n} value={n}>
                        {n} night{n === 1 ? '' : 's'}
                      </option>
                    ))}
                  </select>
                </div>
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
                        className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                          active
                            ? 'border-forest bg-forest text-forest-ink'
                            : 'border-line bg-canvas text-muted hover:text-ink'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-6">
                {MONTHS.map((m, i) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => onQueryChange({ ...query, month: i })}
                    className={`rounded-lg border py-2 text-xs font-medium cursor-pointer transition-colors ${
                      query.month === i
                        ? 'border-forest bg-forest text-forest-ink'
                        : 'border-line bg-canvas text-muted hover:text-ink'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Drive Time */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-ink">2. Max drive from Durham</span>
            <div className="grid grid-cols-5 gap-1.5">
              {DRIVE_OPTIONS.map((hrs) => (
                <button
                  key={hrs}
                  type="button"
                  onClick={() => onQueryChange({ ...query, maxDrive: hrs })}
                  className={`h-10 rounded-lg border text-sm font-semibold tabular-nums cursor-pointer transition-colors lg:h-9 lg:text-xs ${
                    query.maxDrive === hrs
                      ? 'border-forest bg-forest text-forest-ink'
                      : 'border-line bg-canvas text-muted hover:text-ink'
                  }`}
                >
                  ≤ {hrs}h
                </button>
              ))}
            </div>
            <label className="inline-flex items-center gap-1.5 pt-1 text-xs text-muted cursor-pointer">
              <input
                type="checkbox"
                checked={query.hideClosed}
                onChange={(e) => onQueryChange({ ...query, hideClosed: e.target.checked })}
                className="rounded border-line accent-ink"
              />
              Hide closure / Helene-impacted parks
            </label>
          </div>

          {/* Site Requirements */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-ink">3. Site requirements</span>
              <button
                type="button"
                onClick={() => setShowRigEditor((v) => !v)}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-muted hover:text-ink cursor-pointer"
              >
                <Plus className="h-3 w-3" />
                {showRigEditor ? 'Close' : 'Save preset'}
              </button>
            </div>
            <div className="flex items-center gap-1.5">
              <select
                aria-label="Select site requirements"
                value={query.activeRigId}
                onChange={(e) => onQueryChange({ ...query, activeRigId: e.target.value })}
                className="h-9 flex-1 rounded-lg border border-line bg-canvas px-2.5 text-xs text-ink cursor-pointer"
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
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-red-600/30 text-red-700 hover:bg-red-500/10 dark:text-red-400 cursor-pointer shrink-0"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <p className="text-[11px] text-faint tabular-nums">
              {activeRig.maxLengthFt ? `Fits ≤ ${activeRig.maxLengthFt} ft` : 'Any length'} ·{' '}
              {activeRig.hookupPref === 'full'
                ? 'Full hookup'
                : activeRig.hookupPref === 'ok'
                ? 'Electric + water'
                : 'No hookup'}
              {activeRig.priceLimit ? ` · Max ${activeRig.priceLimit}` : ''}
            </p>
          </div>
        </div>

        {/* Custom Rig Preset Form */}
        {showRigEditor && (
          <form
            onSubmit={handleSaveCustomRig}
            className="grid gap-3 rounded-lg border border-line bg-canvas p-3.5 sm:grid-cols-2 lg:grid-cols-5 lg:items-end"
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
                className="mt-1 h-9 w-full rounded-md border border-line bg-surface px-2.5 text-xs text-ink"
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
                className="mt-1 h-9 w-full rounded-md border border-line bg-surface px-2.5 font-mono text-xs text-ink"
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
                className="mt-1 h-9 w-full rounded-md border border-line bg-surface px-2 text-xs text-ink"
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
                className="mt-1 h-9 w-full rounded-md border border-line bg-surface px-2 text-xs text-ink"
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

        {/* Row 2: Multi-select Activities */}
        <div className="border-t border-line-soft pt-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-ink">
              4. Activities &amp; toggles{' '}
              <span className="font-normal text-faint">
                ({query.activities.length + (query.jellystoneOnly ? 1 : 0)
                  ? `${query.activities.length + (query.jellystoneOnly ? 1 : 0)} selected`
                  : 'optional'})
              </span>
            </span>
            {(query.activities.length > 0 || query.jellystoneOnly) && (
              <button
                type="button"
                onClick={() => onQueryChange({ ...query, activities: [], jellystoneOnly: false })}
                className="text-xs font-medium text-muted hover:text-ink cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {ALL_ACTIVITIES.map((act) => {
              const active = query.activities.includes(act);
              return (
                <button
                  key={act}
                  type="button"
                  onClick={() => toggleActivity(act)}
                  className={`rounded-lg border px-3 py-2 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer lg:px-2.5 lg:py-1.5 lg:text-xs ${
                    active
                      ? 'border-forest bg-forest text-forest-ink'
                      : 'border-line bg-canvas text-muted hover:bg-subtle hover:text-ink'
                  }`}
                >
                  {ACTIVITY_META[act].label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => onQueryChange({ ...query, jellystoneOnly: !query.jellystoneOnly })}
              aria-pressed={Boolean(query.jellystoneOnly)}
              className={`rounded-lg border px-3 py-2 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer lg:px-2.5 lg:py-1.5 lg:text-xs ${
                query.jellystoneOnly
                  ? 'border-amber-600 bg-amber-600 text-white'
                  : 'border-line bg-canvas text-muted hover:bg-subtle hover:text-ink'
              }`}
            >
              Jellystone
            </button>
          </div>
          {query.activities.length > 0 && (
            <label className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-muted cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(query.requireAllActivities)}
                onChange={(e) =>
                  onQueryChange({ ...query, requireAllActivities: e.target.checked })
                }
                className="rounded border-line accent-ink"
              />
              Require all selected activities (hide parks missing any)
            </label>
          )}
        </div>

        {/* Row 3: Multi-select Amenities & Cell Signal (unknown data stays included & flagged) */}
        <div className="border-t border-line-soft pt-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-ink">
              5. Amenities &amp; cell service{' '}
              <span className="font-normal text-faint">
                ({totalSelectedExtras ? `${totalSelectedExtras} selected · ` : ''}missing data stays included &amp; flagged)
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
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {AMENITY_OPTIONS.map(({ key, label }) => {
              const active = selectedAmenities.includes(key);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleAmenity(key)}
                  aria-pressed={active}
                  className={`rounded-lg border px-3 py-2 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer lg:px-2.5 lg:py-1.5 lg:text-xs ${
                    active
                      ? 'border-cool bg-cool text-white'
                      : 'border-line bg-canvas text-muted hover:bg-subtle hover:text-ink'
                  }`}
                >
                  {label}
                </button>
              );
            })}
            <span className="hidden h-5 w-px bg-line-soft sm:inline-block" aria-hidden="true" />
            {CELL_CARRIER_OPTIONS.map(({ key, label }) => {
              const active = selectedCarriers.includes(key);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleCarrier(key)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1 rounded-lg border px-3 py-2 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer lg:px-2.5 lg:py-1.5 lg:text-xs ${
                    active
                      ? 'border-forest bg-forest text-forest-ink'
                      : 'border-line bg-canvas text-muted hover:bg-subtle hover:text-ink'
                  }`}
                >
                  <Signal className="h-3.5 w-3.5 shrink-0" />
                  {label}
                </button>
              );
            })}
          </div>
        </div>
        </div>
      </section>

      {/* Results Header & View Switcher (API banner only appears when configured) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-0.5">
        <div className="text-sm text-ink">
          <span className="font-semibold tabular-nums">
            {onlyAvailable
              ? `${visibleBestMatches.length + visibleGoodMatches.length} open campgrounds`
              : `${bestMatches.length + goodMatches.length} campgrounds`}
          </span>{' '}
          <span className="text-muted">
            {onlyAvailable
              ? `(of ${bestMatches.length + goodMatches.length} within ${query.maxDrive} hrs)`
              : `within ${query.maxDrive} hrs`}
          </span>
          {!onlyAvailable && outsideMatches.length > 0 && (
            <span className="hidden text-faint sm:inline">
              {' '}
              · {outsideMatches.length} outside other limits
            </span>
          )}
          {tempExcludedCount > 0 && (
            <span className="text-xs text-faint">
              {' '}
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
          {apiStatus?.configured && availNotice && (
            <p className="mt-0.5 text-xs text-muted">{availNotice}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => void handleCheckAvailability()}
            disabled={checkingAvail || bestMatches.length + goodMatches.length === 0 || apiStatus?.configured === false}
            title={
              apiStatus?.configured === false
                ? 'Add CAMPFLARE_API_KEY in server secrets to enable live checks'
                : 'Check live openings across all matching campgrounds'
            }
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-forest px-3.5 text-sm font-semibold text-forest-ink hover:opacity-90 disabled:opacity-45 whitespace-nowrap shrink-0 cursor-pointer lg:h-9 lg:text-xs"
          >
            {checkingAvail ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Calendar className="h-3.5 w-3.5" />
            )}
            {checkingAvail
              ? availProgress && availProgress.total > 50
                ? `Checking ${availProgress.done}/${availProgress.total}…`
                : 'Checking…'
              : 'Check all availability'}
          </button>

          <button
            type="button"
            onClick={handleToggleOnlyAvailable}
            disabled={bestMatches.length + goodMatches.length === 0 || apiStatus?.configured === false}
            aria-pressed={onlyAvailable}
            title="Search all matching campgrounds and show only parks with open sites"
            className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-3 text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors disabled:opacity-45 lg:h-9 lg:text-xs ${
              onlyAvailable
                ? 'border-forest bg-forest/15 font-semibold text-forest'
                : 'border-line bg-surface font-medium text-ink hover:bg-subtle'
            }`}
          >
            {onlyAvailable && <Check className="h-3.5 w-3.5" />}
            Only available
          </button>

          <div
            role="group"
            aria-label="Sort campgrounds"
            className="inline-flex min-h-10 flex-wrap items-center gap-0.5 rounded-lg border border-line bg-surface p-0.5 text-xs lg:min-h-9"
          >
            <span className="px-2 text-[11px] font-medium text-faint">Sort:</span>
            {(
              [
                { key: 'best', label: 'Best' },
                { key: 'temp', label: 'Temp' },
                { key: 'activities', label: 'Activities' },
                { key: 'drive', label: 'Distance' },
                { key: 'price', label: 'Price' },
                { key: 'cell', label: 'Cell' },
                { key: 'rvmax', label: 'RV size' },
              ] as const
            ).map(({ key, label }) => (
              <button
                key={key}
                type="button"
                onClick={() => setSortBy(key)}
                aria-pressed={sortBy === key}
                className={`h-8 rounded-md px-2.5 font-medium whitespace-nowrap cursor-pointer transition-colors lg:h-7 ${
                  sortBy === key
                    ? 'bg-ink text-surface'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div
            role="group"
            aria-label="Results layout"
            className="inline-flex h-10 items-center rounded-lg border border-line bg-surface p-0.5 text-sm lg:h-9 lg:text-xs"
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
                className={`${desktopOnly ? 'hidden lg:inline-flex' : 'inline-flex'} h-9 items-center gap-1.5 rounded-md px-3 font-medium whitespace-nowrap cursor-pointer transition-colors lg:h-7 lg:px-2.5 ${
                  layoutMode === key || (key === 'list' && layoutMode === 'split')
                    ? key === 'split'
                      ? 'bg-subtle text-ink'
                      : layoutMode === key
                      ? 'bg-subtle text-ink'
                      : 'bg-subtle text-ink lg:bg-transparent lg:text-muted lg:hover:text-ink'
                    : 'text-muted hover:text-ink'
                }`}
              >
                <Icon className="h-4 w-4 lg:h-3.5 lg:w-3.5" />
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setAlertPark(null)}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-sm font-medium text-ink hover:bg-subtle whitespace-nowrap shrink-0 cursor-pointer lg:h-9 lg:text-xs"
          >
            <Bell className="h-3.5 w-3.5" />
            Alerts{savedAlerts.length > 0 ? ` (${savedAlerts.length})` : ''}
          </button>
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
                        onClick={() => onQueryChange({ ...query, activities: [] })}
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

      {/* Floating thumb-friendly Map / List switch for phones */}
      {mapMatches.length > 0 && (
        <button
          type="button"
          onClick={() => setLayoutMode((prev) => (prev === 'map' ? 'list' : 'map'))}
          className="fixed bottom-20 right-4 z-30 inline-flex h-11 items-center gap-2 rounded-full bg-forest px-4 text-sm font-semibold text-forest-ink shadow-lg hover:opacity-95 cursor-pointer lg:hidden"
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
