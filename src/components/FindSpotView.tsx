import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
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
  SlidersHorizontal,
  Star,
  Trash2,
} from 'lucide-react';
import type {
  ActivityKey,
  AvailabilityApiStatus,
  Park,
  ParkAvailabilityResult,
  PriceTier,
  RigProfile,
  TripQuery,
  UserParkMeta,
} from '../types/park';
import { ACTIVITY_META, MONTHS } from '../data/parks';
import {
  formatDrive,
  formatHookupPlain,
  formatParkType,
  formatSeason,
  LEVEL_STYLE,
} from '../utils/climate';
import {
  getBookingInfo,
  getTripWindowLabel,
  getUpcomingFridayIso,
  rankParksForTrip,
  type RankedTripMatch,
} from '../utils/booking';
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
  meta,
  isSelected,
  onSelectOnMap,
  onToggleFavorite,
  onInspectPark,
}: {
  match: RankedTripMatch;
  availability?: ParkAvailabilityResult;
  meta: UserParkMeta;
  isSelected: boolean;
  onSelectOnMap: (id: number) => void;
  onToggleFavorite: (id: number) => void;
  onInspectPark: (id: number) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const { park, comfort, avgHigh, avgLow, matchedActivities, missingActivities } = match;
  const style = LEVEL_STYLE[comfort];
  const booking = getBookingInfo(park);
  const cleanNote = park.notes?.replace(/^⚠️\s*/, '').trim() || '';
  const hasLongNote = cleanNote.length > 110;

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
            {formatHookupPlain(park)} · {park.rvmax ? `Fits up to ${park.rvmax} ft` : 'Any RV length'} · {park.price}
          </p>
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
        </div>

        {/* Reasons outside ideal */}
        {(match.closedAlert || !match.openAllNights || match.rigIssue) && (
          <div className="mt-2 space-y-0.5 text-xs font-medium text-amber-800 dark:text-amber-300">
            {match.closedAlert && <p>Confirm status before booking (recovery alert)</p>}
            {!match.openAllNights && <p>Closed part of your dates ({formatSeason(park)})</p>}
            {match.rigIssue && <p>{match.rigIssue}</p>}
          </div>
        )}

        {/* Live availability note (only shown after live check) */}
        {availability && (
          <p
            className={`mt-2 text-xs font-medium ${
              availability.status === 'available'
                ? 'text-forest'
                : availability.status === 'full'
                ? 'text-red-700 dark:text-red-400'
                : 'text-faint'
            }`}
          >
            {availability.note || availability.status}
          </p>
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
          {booking.isSearchFallback ? 'Find booking' : 'Check dates'}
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
          Weather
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
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [layoutMode, setLayoutMode] = useState<'split' | 'list' | 'map'>('split');
  const [activeParkId, setActiveParkId] = useState<number | null>(null);

  const [newRigName, setNewRigName] = useState('');
  const [newRigLen, setNewRigLen] = useState('30');
  const [newRigHook, setNewRigHook] = useState<'' | 'full' | 'ok'>('ok');
  const [newRigPrice, setNewRigPrice] = useState<'' | PriceTier>('');
  const [rigError, setRigError] = useState('');

  const [apiStatus, setApiStatus] = useState<AvailabilityApiStatus | null>(null);
  const [checkingAvail, setCheckingAvail] = useState(false);
  const [availNotice, setAvailNotice] = useState('');
  const [availResults, setAvailResults] = useState<Record<number, ParkAvailabilityResult>>({});
  const [usedLiveCampflare, setUsedLiveCampflare] = useState(false);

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

  const bestMatches = ranked.filter((m) => m.bucket === 'best');
  const goodMatches = ranked.filter((m) => m.bucket === 'good');
  const outsideMatches = ranked.filter((m) => m.bucket === 'outside');
  const mapMatches = useMemo(
    () => (showOutside ? ranked : [...bestMatches, ...goodMatches]),
    [showOutside, ranked, bestMatches, goodMatches]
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

  const handleSaveCustomRig = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newRigName.trim();
    if (!trimmed) {
      setRigError('Enter a name for this rig preset.');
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
    const targets = [...bestMatches, ...goodMatches].slice(0, 40).map((m) => {
      const info = getBookingInfo(m.park);
      return {
        id: m.park.id,
        campflareSupported: info.campflareSupported,
        campflareFacilityId: m.park.campflareFacilityId,
      };
    });

    if (targets.length === 0) return;

    const checkInDate = query.mode === 'dates' ? query.checkIn : getUpcomingFridayIso(0);
    const stayNights = query.mode === 'dates' ? query.nights : 2;

    setCheckingAvail(true);
    setAvailNotice('');
    try {
      const res = await fetch('/api/availability/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          checkIn: checkInDate,
          nights: stayNights,
          parks: targets,
        }),
      });
      const data = (await res.json()) as {
        configured?: boolean;
        baseUrlReady?: boolean;
        results?: Record<number, ParkAvailabilityResult>;
        error?: string;
      };
      if (!res.ok) {
        setAvailNotice(data.error || 'Unable to check availability right now.');
        return;
      }
      setAvailResults(data.results || {});
      if (!data.configured) {
        setUsedLiveCampflare(false);
        setAvailNotice(
          'Live availability is ready to wire up once CAMPFLARE_API_KEY is added to server secrets. Use the booking buttons below to check official portals directly.'
        );
      } else if (!data.baseUrlReady) {
        setUsedLiveCampflare(true);
        setAvailNotice(
          'Campflare key detected — add CAMPFLARE_API_BASE_URL and facility IDs from your invite docs to pull live site counts.'
        );
      } else {
        setUsedLiveCampflare(true);
        setAvailNotice(`Checked ${targets.length} matching parks for ${checkInDate} (${stayNights}n).`);
      }
    } catch {
      setAvailNotice('Could not reach the availability endpoint. Try again in a moment.');
    } finally {
      setCheckingAvail(false);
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
    });
    setAvailResults({});
    setAvailNotice('');
  };

  const windowLabel = getTripWindowLabel(query);
  const activeFilterCount =
    query.activities.length +
    (query.maxDrive < 5 ? 1 : 0) +
    (query.activeRigId !== 'any' ? 1 : 0) +
    (query.hideClosed ? 1 : 0);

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
              Ideal weather: highs ≤ <span className="tabular-nums">{maxH}°F</span>, lows ≥{' '}
              <span className="tabular-nums">{minL}°F</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setFiltersOpen((v) => !v)}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-forest px-3.5 text-sm font-semibold text-forest-ink hover:opacity-90 whitespace-nowrap cursor-pointer lg:hidden"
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

          {/* Rig Profile */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-ink">3. Rig profile</span>
              <button
                type="button"
                onClick={() => setShowRigEditor((v) => !v)}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-muted hover:text-ink cursor-pointer"
              >
                <Plus className="h-3 w-3" />
                {showRigEditor ? 'Close' : 'Save custom rig'}
              </button>
            </div>
            <div className="flex items-center gap-1.5">
              <select
                aria-label="Select rig profile"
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
                ? 'Full hookup (W/E/S)'
                : activeRig.hookupPref === 'ok'
                ? 'Exclude limited-electric sites'
                : 'Any hookup'}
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
                placeholder="e.g., Our 24ft Trailer"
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
                <option value="">Any electric</option>
                <option value="ok">Exclude limited</option>
                <option value="full">Full (W/E/S) only</option>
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
              4. Activities you want{' '}
              <span className="font-normal text-faint">
                ({query.activities.length ? `${query.activities.length} selected` : 'optional'})
              </span>
            </span>
            {query.activities.length > 0 && (
              <button
                type="button"
                onClick={() => onQueryChange({ ...query, activities: [] })}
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
          </div>
        </div>
        </div>
      </section>

      {/* Results Header & View Switcher (API banner only appears when configured) */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-0.5">
        <div className="text-sm text-ink">
          <span className="font-semibold tabular-nums">
            {bestMatches.length + goodMatches.length} campgrounds
          </span>{' '}
          <span className="text-muted">within {query.maxDrive} hrs</span>
          {outsideMatches.length > 0 && (
            <span className="hidden text-faint sm:inline">
              {' '}
              · {outsideMatches.length} outside limits
            </span>
          )}
          {apiStatus?.configured && availNotice && (
            <p className="mt-0.5 text-xs text-muted">
              {availNotice}
              {usedLiveCampflare && (
                <>
                  {' '}
                  · Powered by{' '}
                  <a
                    href="https://campflare.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-ink"
                  >
                    Campflare
                  </a>
                </>
              )}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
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

          {apiStatus?.configured && (
            <button
              type="button"
              onClick={() => void handleCheckAvailability()}
              disabled={checkingAvail || bestMatches.length + goodMatches.length === 0}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface px-3.5 text-sm font-medium text-ink hover:bg-subtle disabled:opacity-45 whitespace-nowrap shrink-0 cursor-pointer lg:h-9 lg:text-xs"
            >
              {checkingAvail ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Calendar className="h-3.5 w-3.5" />
              )}
              Check availability
            </button>
          )}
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
            {bestMatches.length === 0 && goodMatches.length === 0 && (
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
            )}

            {/* Best Matches */}
            {bestMatches.length > 0 && (
              <section className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-base font-semibold text-ink">
                    Best matches{' '}
                    <span className="font-mono text-xs font-normal text-faint tabular-nums">
                      ({bestMatches.length})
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
                  {bestMatches.map((m) => (
                    <MatchCard
                      key={m.park.id}
                      match={m}
                      availability={availResults[m.park.id]}
                      meta={userMeta[m.park.id] || {}}
                      isSelected={activeParkId === m.park.id}
                      onSelectOnMap={(id) => handleSelectOnMap(id)}
                      onToggleFavorite={onToggleFavorite}
                      onInspectPark={onInspectPark}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Good Alternatives */}
            {goodMatches.length > 0 && (
              <section className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-base font-semibold text-ink">
                    Good alternatives{' '}
                    <span className="font-mono text-xs font-normal text-faint tabular-nums">
                      ({goodMatches.length})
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
                  {goodMatches.map((m) => (
                    <MatchCard
                      key={m.park.id}
                      match={m}
                      availability={availResults[m.park.id]}
                      meta={userMeta[m.park.id] || {}}
                      isSelected={activeParkId === m.park.id}
                      onSelectOnMap={(id) => handleSelectOnMap(id)}
                      onToggleFavorite={onToggleFavorite}
                      onInspectPark={onInspectPark}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Outside Limits / Closed */}
            {outsideMatches.length > 0 && (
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
                        meta={userMeta[m.park.id] || {}}
                        isSelected={activeParkId === m.park.id}
                        onSelectOnMap={(id) => handleSelectOnMap(id)}
                        onToggleFavorite={onToggleFavorite}
                        onInspectPark={onInspectPark}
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
    </div>
  );
}
