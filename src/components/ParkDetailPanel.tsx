import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  BellRing,
  CalendarSearch,
  Check,
  Clock,
  ExternalLink,
  GitCompareArrows,
  Loader2,
  MapPin,
  Phone,
  Signal,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import type {
  OpenSiteDetail,
  Park,
  ParkAvailabilityResult,
  ParkLiveDetails,
  UserParkMeta,
} from '../types/park';
import { ACTIVITY_META, DURHAM_HOME, MONTHS } from '../data/parks';
import {
  classifyTemp,
  countGoodMonths,
  countIdealMonths,
  countOpenMonths,
  formatAmenityLabels,
  formatDrive,
  formatHookupLong,
  formatParkType,
  formatPriceLong,
  formatSeason,
  getBestMonthsSummary,
  isClosedAlert,
  isParkOpen,
  LEVEL_STYLE,
} from '../utils/climate';
import { getBookingInfo, getUpcomingFridayIso, normalizeBookingUrl } from '../utils/booking';
import { CampflareAlertModal } from './CampflareAlertModal';
import { TempChart } from './TempChart';

interface ParkDetailPanelProps {
  park: Park;
  maxH: number;
  minL: number;
  meta: UserParkMeta;
  inCompare: boolean;
  compareFull: boolean;
  dark: boolean;
  defaultCheckIn?: string;
  defaultNights?: number;
  defaultMinRvLength?: number;
  defaultHookupPref?: '' | 'full' | 'ok';
  onClose: () => void;
  onToggleFavorite: (id: number) => void;
  onToggleVisited: (id: number) => void;
  onSaveNote: (id: number, note: string) => void;
  onToggleCompare: (id: number) => void;
  onViewOnMap?: (id: number) => void;
  onDeleteCustom?: (id: number) => void;
}

function getSignalMeta(score?: number): {
  bars: number;
  label: string;
  colorClass: string;
  labelClass: string;
} | null {
  if (typeof score !== 'number' || !Number.isFinite(score)) return null;
  if (score >= 0.75) {
    return { bars: 4, label: 'Strong', colorClass: 'bg-forest', labelClass: 'text-ink' };
  }
  if (score >= 0.5) {
    return {
      bars: 3,
      label: 'Good',
      colorClass: 'bg-emerald-600 dark:bg-emerald-500',
      labelClass: 'text-ink',
    };
  }
  if (score >= 0.25) {
    return {
      bars: 2,
      label: 'Fair',
      colorClass: 'bg-amber-600 dark:bg-amber-400',
      labelClass: 'text-amber-700 dark:text-amber-400',
    };
  }
  if (score > 0) {
    return {
      bars: 1,
      label: 'Weak',
      colorClass: 'bg-red-600 dark:bg-red-400',
      labelClass: 'text-red-700 dark:text-red-400',
    };
  }
  return {
    bars: 0,
    label: 'No signal',
    colorClass: 'bg-line',
    labelClass: 'text-red-700 dark:text-red-400',
  };
}

function formatNoticeWindow(start?: string, end?: string): string | null {
  const clean = (s?: string) => (s ? s.slice(0, 10) : '');
  const a = clean(start);
  const b = clean(end);
  if (a && b) return `${a} – ${b}`;
  if (a) return `From ${a}`;
  if (b) return `Through ${b}`;
  return null;
}

function formatSiteSpecs(site: OpenSiteDetail): string[] {
  const parts: string[] = [];
  if (site.electricHookups && site.waterHookups && site.sewerHookups) {
    parts.push('Full hookup');
  } else if (site.electricHookups && site.waterHookups) {
    parts.push('Electric + water');
  } else if (site.electricHookups) {
    parts.push('Electric');
  } else if (site.waterHookups) {
    parts.push('Water only');
  } else if (
    site.electricHookups === false &&
    site.waterHookups === false &&
    site.sewerHookups === false
  ) {
    parts.push('No hookups');
  }
  if (typeof site.maxRvLength === 'number' && site.maxRvLength > 0) {
    parts.push(`Up to ${site.maxRvLength} ft`);
  }
  if (site.pullThrough === true) {
    parts.push('Pull-through');
  }
  if (site.kind && site.kind !== 'standard' && site.kind !== 'rv') {
    parts.push(site.kind.replace(/-/g, ' '));
  }
  if (typeof site.price === 'number' && site.price > 0) {
    parts.push(`$${site.price}/nt`);
  }
  return parts;
}

export function ParkDetailPanel({
  park,
  maxH,
  minL,
  meta,
  inCompare,
  compareFull,
  dark,
  defaultCheckIn,
  defaultNights = 2,
  defaultMinRvLength = 0,
  defaultHookupPref = '',
  onClose,
  onToggleFavorite,
  onToggleVisited,
  onSaveNote,
  onToggleCompare,
  onViewOnMap,
  onDeleteCustom,
}: ParkDetailPanelProps) {
  const [showBaseline, setShowBaseline] = useState(true);
  const [live, setLive] = useState<ParkLiveDetails | null>(null);
  const [liveLoading, setLiveLoading] = useState(false);

  const [checkIn, setCheckIn] = useState(() => defaultCheckIn || getUpcomingFridayIso(0));
  const [nights, setNights] = useState(() => defaultNights || 2);
  const [checkingAvail, setCheckingAvail] = useState(false);
  const [availResult, setAvailResult] = useState<ParkAvailabilityResult | null>(null);
  const [availError, setAvailError] = useState('');
  const [showOtherSites, setShowOtherSites] = useState(false);
  const [showAlertModal, setShowAlertModal] = useState(false);
  const activeParkIdRef = useRef(park.id);
  activeParkIdRef.current = park.id;

  const closed = isClosedAlert(park);
  const openCount = countOpenMonths(park);
  const goodCount = countGoodMonths(park, maxH, minL);
  const idealCount = countIdealMonths(park, maxH, minL);
  const julyDiff = park.t[6][0] - DURHAM_HOME.t[6][0];
  const janLowDiff = park.t[0][1] - DURHAM_HOME.t[0][1];
  const booking = getBookingInfo(park);

  useEffect(() => {
    setCheckIn(defaultCheckIn || getUpcomingFridayIso(0));
    setNights(defaultNights || 2);
    setAvailResult(null);
    setCheckingAvail(false);
    setShowOtherSites(false);
    setAvailError('');
  }, [park.id, defaultCheckIn, defaultNights, defaultMinRvLength, defaultHookupPref]);

  useEffect(() => {
    if (park.isHome || !park.campflareFacilityId) {
      setLive(null);
      setLiveLoading(false);
      return;
    }

    let cancelled = false;
    setLiveLoading(true);
    setLive(null);

    fetch(`/api/campflare/campground/${encodeURIComponent(park.campflareFacilityId)}/live`)
      .then(async (res) => {
        if (!res.ok) return null;
        return (await res.json()) as ParkLiveDetails;
      })
      .then((data) => {
        if (!cancelled) setLive(data);
      })
      .catch(() => {
        if (!cancelled) setLive(null);
      })
      .finally(() => {
        if (!cancelled) setLiveLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [park.id, park.isHome, park.campflareFacilityId]);

  const handleCheckAvailability = async () => {
    if (checkingAvail) return;
    const requestedParkId = park.id;
    setCheckingAvail(true);
    setAvailError('');
    setShowOtherSites(false);
    try {
      const res = await fetch('/api/availability/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          checkIn,
          nights,
          parks: [
            {
              id: park.id,
              name: park.name,
              state: park.state,
              lat: park.lat,
              lng: park.lng,
              ridbFacilityId: park.ridbFacilityId,
              campflareSupported: booking.campflareSupported,
              campflareFacilityId: park.campflareFacilityId,
              inSeason:
                checkIn.length >= 7
                  ? isParkOpen(park, Math.max(0, Math.min(11, Number(checkIn.slice(5, 7)) - 1)))
                  : undefined,
            },
          ],
          rigFilter: {
            minLengthFt: defaultMinRvLength,
            hookupPref: defaultHookupPref,
          },
        }),
      });
      const data = (await res.json()) as {
        configured?: boolean;
        results?: Record<number, ParkAvailabilityResult>;
        error?: string;
      };
      if (activeParkIdRef.current !== requestedParkId) return;
      if (!res.ok) {
        setAvailError(data.error || 'Could not check availability right now.');
        return;
      }
      const result = data.results?.[requestedParkId] || null;
      setAvailResult(result);
    } catch {
      if (activeParkIdRef.current === requestedParkId) {
        setAvailError('Unable to reach the availability service.');
      }
    } finally {
      if (activeParkIdRef.current === requestedParkId) {
        setCheckingAvail(false);
      }
    }
  };

  const effectivePricePark: Park =
    live?.priceRange && live.priceRange.length === 2
      ? { ...park, priceRange: live.priceRange }
      : park;
  const effectiveCell = live?.cellService || park.cell;
  const allCarrierRows = [
    { label: 'Verizon', meta: getSignalMeta(effectiveCell?.verizon) },
    { label: 'AT&T', meta: getSignalMeta(effectiveCell?.att) },
    { label: 'T-Mobile', meta: getSignalMeta(effectiveCell?.tmobile) },
  ];
  const hasAnyCellData = allCarrierRows.some((row) => Boolean(row.meta));
  const amenityLabels = formatAmenityLabels(park);
  const agencyName = live?.agencyName || park.agency;
  const bookingUrl = normalizeBookingUrl(live?.reservationUrl) || booking.url;
  const safePhoneHref = live?.phone ? `tel:${live.phone.replace(/[^+\d]/g, '')}` : null;
  const notices = live?.notices || [];

  return (
    <section
      id="park-detail-panel"
      aria-label={`Details for ${park.name}`}
      className="scroll-mt-24 rounded-xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(17,24,39,0.04)] dark:shadow-none md:p-6"
    >
      <div className="flex flex-col gap-4 border-b border-line-soft pb-4 md:flex-row md:items-start md:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
            <span>{formatParkType(park)}</span>
            <span aria-hidden="true">·</span>
            <span>
              {park.state} / {park.region}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {park.isHome ? 'Home reference' : `${formatDrive(park.drive)} from Durham`}
            </span>
            {agencyName && (
              <>
                <span aria-hidden="true">·</span>
                <span>{agencyName}</span>
              </>
            )}
            {park.isCustom && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-forest">Custom entry</span>
              </>
            )}
            {live && (
              <>
                <span aria-hidden="true">·</span>
                <span
                  className={`font-medium ${
                    live.status === 'closed'
                      ? 'text-red-700 dark:text-red-400'
                      : 'text-forest'
                  }`}
                >
                  {live.status === 'closed' ? 'Live: Closed' : 'Live: Open'}
                </span>
              </>
            )}
          </div>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-ink">
            {park.name}
          </h2>
          {!park.isHome && (
            <p className="mt-1 text-sm text-muted">
              {formatHookupLong(park)} · {formatSeason(park)} ·{' '}
              <span className="font-mono tabular-nums">
                {park.rvmax ? `Max ${park.rvmax} ft` : 'No stated RV length limit'}
              </span>{' '}
              · {formatPriceLong(effectivePricePark)}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {!park.isHome && (
            <>
              <button
                type="button"
                onClick={() => onToggleFavorite(park.id)}
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  meta.favorite
                    ? 'border-amber-600/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                    : 'border-line bg-surface text-muted hover:bg-subtle hover:text-ink'
                }`}
              >
                <Star className={`h-3.5 w-3.5 ${meta.favorite ? 'fill-current' : ''}`} />
                {meta.favorite ? 'Saved' : 'Save'}
              </button>
              <button
                type="button"
                onClick={() => onToggleVisited(park.id)}
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  meta.visited
                    ? 'border-forest/40 bg-forest/10 text-forest'
                    : 'border-line bg-surface text-muted hover:bg-subtle hover:text-ink'
                }`}
              >
                <Check className="h-3.5 w-3.5" />
                {meta.visited ? 'Visited' : 'Mark visited'}
              </button>
              <button
                type="button"
                onClick={() => onToggleCompare(park.id)}
                disabled={!inCompare && compareFull}
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 ${
                  inCompare
                    ? 'border-cool/40 bg-cool/10 text-cool'
                    : 'border-line bg-surface text-muted hover:bg-subtle hover:text-ink'
                }`}
                title={!inCompare && compareFull ? 'Compare supports up to 4 parks' : undefined}
              >
                <GitCompareArrows className="h-3.5 w-3.5" />
                {inCompare ? 'In compare' : 'Compare'}
              </button>
              {onViewOnMap && (
                <button
                  type="button"
                  onClick={() => onViewOnMap(park.id)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-xs font-medium text-muted hover:bg-subtle hover:text-ink whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  Map
                </button>
              )}
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-forest px-3 text-xs font-semibold text-forest-ink hover:opacity-90 whitespace-nowrap shrink-0"
              >
                {booking.isSearchFallback ? 'Find booking' : 'Reserve'}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </>
          )}
          {park.isCustom && onDeleteCustom && (
            <button
              type="button"
              onClick={() => onDeleteCustom(park.id)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-red-600/30 px-3 text-xs font-medium text-red-700 hover:bg-red-500/10 dark:text-red-400 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail panel"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted hover:bg-subtle hover:text-ink shrink-0 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Inline live availability check & Campflare alert */}
      {!park.isHome && booking.campflareSupported && (
        <div className="space-y-2.5 border-b border-line-soft py-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-ink">Check availability:</span>
              <input
                type="date"
                aria-label={`Check-in date for ${park.name}`}
                value={checkIn}
                onChange={(e) => {
                  setCheckIn(e.target.value);
                  setAvailResult(null);
                }}
                className="h-9 min-w-[140px] flex-1 rounded-md border border-line bg-surface px-2 font-mono text-[15px] text-ink sm:h-8 sm:flex-none sm:text-xs"
              />
              <select
                aria-label={`Nights for ${park.name}`}
                value={nights}
                onChange={(e) => {
                  setNights(Number(e.target.value));
                  setAvailResult(null);
                }}
                className="h-9 rounded-md border border-line bg-surface px-2 text-[15px] text-ink sm:h-8 sm:text-xs"
              >
                {[1, 2, 3, 4, 5, 6, 7, 10, 14].map((n) => (
                  <option key={n} value={n}>
                    {n} night{n === 1 ? '' : 's'}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => void handleCheckAvailability()}
                disabled={checkingAvail}
                className="inline-flex h-8 items-center gap-1.5 rounded-md bg-ink px-3 text-xs font-semibold text-surface hover:opacity-90 disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {checkingAvail ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <CalendarSearch className="h-3.5 w-3.5" />
                )}
                {checkingAvail ? 'Checking…' : availResult ? 'Re-check' : 'Check dates'}
              </button>
              <button
                type="button"
                onClick={() => setShowAlertModal(true)}
                className={`inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  availResult?.status === 'full' ||
                  availResult?.status === 'rig_mismatch' ||
                  availResult?.status === 'not_booking_yet'
                    ? 'border-amber-600/50 bg-amber-500/15 text-amber-800 hover:bg-amber-500/25 dark:text-amber-300'
                    : 'border-line bg-surface text-muted hover:bg-subtle hover:text-ink'
                }`}
              >
                <BellRing className="h-3.5 w-3.5" />
                Set alert
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {availError && (
                <span className="text-xs font-medium text-red-700 dark:text-red-400">
                  {availError}
                </span>
              )}
              {availResult?.status === 'available' && (
                <span className="inline-flex items-center gap-1 rounded-md bg-forest/15 px-2.5 py-1 text-xs font-semibold text-forest">
                  <Check className="h-3.5 w-3.5" />
                  {typeof availResult.openSites === 'number' && availResult.openSites > 0
                    ? `${availResult.openSites} open site${availResult.openSites === 1 ? '' : 's'}`
                    : 'Openings found'}
                </span>
              )}
              {availResult?.status === 'rig_mismatch' && (
                <span className="rounded-md bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:text-amber-300">
                  0 fit rig
                  {typeof availResult.totalOpenSites === 'number' && availResult.totalOpenSites > 0
                    ? ` (${availResult.totalOpenSites} other open)`
                    : ''}
                </span>
              )}
              {availResult?.status === 'full' && (
                <span className="rounded-md bg-red-500/15 px-2.5 py-1 text-xs font-semibold text-red-700 dark:text-red-400">
                  Booked full
                </span>
              )}
              {availResult?.status === 'not_booking_yet' && (
                <span className="rounded-md bg-cool/15 px-2.5 py-1 text-xs font-semibold text-cool">
                  Not booking yet
                </span>
              )}
              {availResult?.status === 'closed' && (
                <span className="rounded-md bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-800 dark:text-amber-300">
                  Closed for dates
                </span>
              )}
              {availResult?.status === 'fcfs' && (
                <span className="rounded-md bg-subtle px-2.5 py-1 text-xs font-semibold text-ink">
                  First-come, first-served
                </span>
              )}
              {availResult &&
                availResult.status !== 'available' &&
                availResult.status !== 'rig_mismatch' &&
                availResult.status !== 'full' &&
                availResult.status !== 'not_booking_yet' &&
                availResult.status !== 'closed' &&
                availResult.status !== 'fcfs' && (
                  <span className="text-xs text-muted">
                    {availResult.note || 'Availability unavailable for these dates.'}
                  </span>
                )}
            </div>
          </div>

          {/* Open site details list */}
          {availResult && (() => {
            const allSites = availResult.openSiteDetails || [];
            const matchingSites = allSites.filter((s) => s.matchesRig !== false);
            const otherSites = allSites.filter((s) => s.matchesRig === false);
            const hasFilter = defaultMinRvLength > 0 || Boolean(defaultHookupPref);
            const filterText = [
              defaultMinRvLength > 0 ? `${defaultMinRvLength} ft+` : null,
              defaultHookupPref === 'full'
                ? 'Full hookup'
                : defaultHookupPref === 'ok'
                ? 'Electric + water'
                : null,
            ]
              .filter(Boolean)
              .join(' · ');

            return (
              <div className="space-y-2 border-t border-line-soft pt-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span
                    className={`font-medium ${
                      availResult.status === 'available'
                        ? 'text-forest'
                        : availResult.status === 'full'
                        ? 'text-red-700 dark:text-red-400'
                        : availResult.status === 'rig_mismatch' || availResult.status === 'closed'
                        ? 'text-amber-800 dark:text-amber-300'
                        : availResult.status === 'not_booking_yet'
                        ? 'text-cool'
                        : 'text-muted'
                    }`}
                  >
                    {availResult.note ||
                      (availResult.status === 'available'
                        ? 'Open sites found for your dates.'
                        : availResult.status === 'not_booking_yet'
                        ? 'Reservations have not opened yet for your dates.'
                        : availResult.status === 'closed'
                        ? 'Campground is closed for your dates.'
                        : 'No openings found for your dates.')}
                  </span>
                  {hasFilter && (
                    <span className="text-[11px] text-faint">Filter: {filterText}</span>
                  )}
                </div>

                {matchingSites.length > 0 && (
                  <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
                    {matchingSites.map((site) => {
                      const specs = formatSiteSpecs(site);
                      const siteUrl = site.reservationUrl || bookingUrl;
                      return (
                        <div
                          key={site.id}
                          className="flex items-center justify-between gap-2 rounded-md border border-forest/25 bg-surface px-2.5 py-2"
                        >
                          <div className="min-w-0">
                            <div className="truncate text-xs font-semibold text-ink">
                              Site {site.name}
                              {site.loop && (
                                <span className="font-normal text-muted"> · {site.loop}</span>
                              )}
                            </div>
                            <div className="mt-0.5 truncate text-[11px] text-muted">
                              {specs.length > 0 ? specs.join(' · ') : 'See booking site for specs'}
                            </div>
                          </div>
                          <a
                            href={siteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-7 items-center gap-1 rounded border border-forest/30 bg-forest/10 px-2 text-[11px] font-semibold text-forest hover:bg-forest/20 whitespace-nowrap shrink-0"
                          >
                            Book
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      );
                    })}
                  </div>
                )}

                {otherSites.length > 0 && (
                  <div className="space-y-1.5">
                    <button
                      type="button"
                      onClick={() => setShowOtherSites((v) => !v)}
                      className="text-xs font-medium text-muted underline decoration-line underline-offset-2 hover:text-ink cursor-pointer"
                    >
                      {showOtherSites
                        ? `Hide ${otherSites.length} other open site${otherSites.length === 1 ? '' : 's'} (outside your requirements)`
                        : `Show ${otherSites.length} other open site${otherSites.length === 1 ? '' : 's'} (outside your requirements)`}
                    </button>
                    {showOtherSites && (
                      <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
                        {otherSites.map((site) => {
                          const specs = formatSiteSpecs(site);
                          const siteUrl = site.reservationUrl || bookingUrl;
                          return (
                            <div
                              key={site.id}
                              className="flex items-center justify-between gap-2 rounded-md border border-line-soft bg-surface/70 px-2.5 py-2"
                            >
                              <div className="min-w-0">
                                <div className="truncate text-xs font-medium text-muted">
                                  Site {site.name}
                                  {site.loop && (
                                    <span className="font-normal text-faint"> · {site.loop}</span>
                                  )}
                                </div>
                                <div className="mt-0.5 truncate text-[11px] text-faint">
                                  {specs.length > 0 ? specs.join(' · ') : 'Non-matching / tent site'}
                                </div>
                              </div>
                              <a
                                href={siteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-7 items-center gap-1 rounded border border-line bg-surface px-2 text-[11px] font-medium text-muted hover:text-ink whitespace-nowrap shrink-0"
                              >
                                View
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {typeof availResult.totalOpenSites === 'number' &&
                  availResult.totalOpenSites > allSites.length && (
                    <p className="text-[11px] text-faint">
                      Showing first {allSites.length} of {availResult.totalOpenSites} open sites.
                    </p>
                  )}
              </div>
            );
          })()}

          <p className="text-[11px] text-faint">
            Powered by{' '}
            <a
              href="https://campflare.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-ink"
            >
              Campflare
            </a>
            . Confirm openings on the official booking site before traveling; alerts send via webhook (not direct email).
          </p>
        </div>
      )}

      {(closed || live?.status === 'closed' || live?.statusDescription) && (
        <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-amber-600/30 bg-amber-500/10 px-3.5 py-2.5 text-sm text-amber-900 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            {live?.statusDescription
              ? `${live.status === 'closed' ? 'Live closure status' : 'Live park status'}: ${live.statusDescription}`
              : 'Status warning: This campground has a closure/rebuilding alert. Call ahead to confirm current operating status before booking.'}
          </span>
        </div>
      )}

      {/* Key metrics strip */}
      <div className="mt-4 grid grid-cols-2 gap-4 border-b border-line-soft pb-4 md:grid-cols-4">
        <div>
          <div className="text-xs text-muted">Comfortable months</div>
          <div className="mt-0.5 font-mono text-xl font-semibold tabular-nums text-ink">
            {goodCount}
            <span className="text-sm font-normal text-faint"> / {openCount} open</span>
          </div>
          <div className="text-xs text-faint">{idealCount} ideal</div>
        </div>
        <div>
          <div className="text-xs text-muted">July avg high</div>
          <div className="mt-0.5 font-mono text-xl font-semibold tabular-nums text-ink">
            {park.t[6][0]}°F
          </div>
          <div className="text-xs text-faint tabular-nums">
            {park.isHome
              ? 'Baseline'
              : julyDiff === 0
              ? 'Same as Durham'
              : `${julyDiff > 0 ? '+' : ''}${julyDiff}° vs Durham`}
          </div>
        </div>
        <div>
          <div className="text-xs text-muted">January avg low</div>
          <div className="mt-0.5 font-mono text-xl font-semibold tabular-nums text-ink">
            {park.t[0][1]}°F
          </div>
          <div className="text-xs text-faint tabular-nums">
            {park.isHome
              ? 'Baseline'
              : janLowDiff === 0
              ? 'Same as Durham'
              : `${janLowDiff > 0 ? '+' : ''}${janLowDiff}° vs Durham`}
          </div>
        </div>
        <div>
          <div className="text-xs text-muted">Activities</div>
          <div className="mt-1 text-sm text-ink">
            {park.acts.length
              ? park.acts.map((a) => ACTIVITY_META[a].label).join(' · ')
              : 'Reference location'}
          </div>
        </div>
      </div>

      {/* Campflare cell signal, amenities & live details */}
      {!park.isHome && (
        <div className="mt-4 grid gap-4 border-b border-line-soft pb-4 md:grid-cols-2">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
              <Signal className="h-3.5 w-3.5 text-muted" />
              Cell signal
            </div>
            {hasAnyCellData ? (
              <div className="mt-2 grid grid-cols-3 gap-2">
                {allCarrierRows.map(({ label, meta: signal }) => (
                  <div
                    key={label}
                    className={`rounded-lg border px-2.5 py-2 ${
                      signal
                        ? 'border-line-soft bg-surface'
                        : 'border-dashed border-line-soft bg-transparent'
                    }`}
                  >
                    <div className="text-[11px] text-muted">{label}</div>
                    {signal ? (
                      <div className="mt-1 flex items-center justify-between gap-1.5">
                        <div className="flex items-end gap-0.5 shrink-0" aria-hidden="true">
                          {[1, 2, 3, 4].map((bar) => (
                            <span
                              key={bar}
                              className={`w-1.5 rounded-[1px] ${
                                bar === 1
                                  ? 'h-1.5'
                                  : bar === 2
                                  ? 'h-2.5'
                                  : bar === 3
                                  ? 'h-3.5'
                                  : 'h-4.5'
                              } ${bar <= signal.bars ? signal.colorClass : 'bg-line/70'}`}
                            />
                          ))}
                        </div>
                        <span className={`text-[11px] font-medium ${signal.labelClass}`}>
                          {signal.label}
                        </span>
                      </div>
                    ) : (
                      <div className="mt-1 text-[11px] italic text-faint">No data</div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-1.5 text-xs italic text-faint">
                No cell data available (coverage unknown — does not mean no signal).
              </p>
            )}
          </div>

          <div className="space-y-2.5">
            <div>
              <div className="text-xs font-semibold text-ink">Amenities</div>
              {amenityLabels.length > 0 ? (
                <p className="mt-1 text-sm text-muted">{amenityLabels.join(' · ')}</p>
              ) : (
                <p className="mt-1 text-xs text-faint">No amenity list recorded.</p>
              )}
            </div>

            {(liveLoading || live?.checkInTime || live?.checkOutTime || live?.phone) && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                {liveLoading && (
                  <span className="inline-flex items-center gap-1.5 text-faint">
                    <Loader2 className="h-3 w-3 animate-spin" />
                    Loading live park details…
                  </span>
                )}
                {(live?.checkInTime || live?.checkOutTime) && (
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-faint" />
                    {live.checkInTime ? `Check-in ${live.checkInTime}` : ''}
                    {live.checkInTime && live.checkOutTime ? ' · ' : ''}
                    {live.checkOutTime ? `Check-out ${live.checkOutTime}` : ''}
                  </span>
                )}
                {safePhoneHref && live?.phone && (
                  <a
                    href={safePhoneHref}
                    className="inline-flex items-center gap-1 hover:text-ink"
                  >
                    <Phone className="h-3.5 w-3.5 text-faint" />
                    {live.phone}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Official live notices & closures */}
      {notices.length > 0 && (
        <div className="mt-4 space-y-2 border-b border-line-soft pb-4">
          <div className="text-xs font-semibold text-ink">
            Official notices ({notices.length})
          </div>
          <div className="space-y-2">
            {notices.map((notice, idx) => {
              const severe =
                notice.severity === 'danger' ||
                notice.severity === 'closure' ||
                notice.kind === 'closure';
              const warn = severe || notice.severity === 'warning' || notice.kind === 'alert';
              const windowLabel = formatNoticeWindow(notice.start, notice.end);
              return (
                <div
                  key={notice.id || `${notice.title}-${idx}`}
                  className={`rounded-lg border px-3 py-2 text-xs ${
                    severe
                      ? 'border-red-600/30 bg-red-500/10 text-red-900 dark:text-red-200'
                      : warn
                      ? 'border-amber-600/30 bg-amber-500/10 text-amber-900 dark:text-amber-200'
                      : 'border-line bg-canvas/70 text-ink'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold">{notice.title || 'Park notice'}</span>
                    {windowLabel && (
                      <span className="font-mono text-[11px] opacity-80">{windowLabel}</span>
                    )}
                  </div>
                  {notice.description && (
                    <p className="mt-1 leading-relaxed opacity-90">{notice.description}</p>
                  )}
                  {notice.sourceUrl && (
                    <a
                      href={notice.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 font-medium underline underline-offset-2 opacity-90 hover:opacity-100"
                    >
                      {notice.sourceName || 'Official source'}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Chart */}
      <div className="mt-5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-ink">Monthly highs &amp; lows</h3>
            <p className="text-xs text-muted">{getBestMonthsSummary(park, maxH, minL)}</p>
          </div>
          {!park.isHome && (
            <button
              type="button"
              onClick={() => setShowBaseline((v) => !v)}
              className={`inline-flex h-8 items-center rounded-md border px-2.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                showBaseline
                  ? 'border-ink/20 bg-subtle text-ink'
                  : 'border-line bg-surface text-muted hover:text-ink'
              }`}
            >
              {showBaseline ? 'Hide Durham baseline' : 'Show Durham baseline'}
            </button>
          )}
        </div>
        <TempChart
          park={park}
          maxH={maxH}
          minL={minL}
          showBaseline={showBaseline}
          dark={dark}
        />
      </div>

      {/* Compact monthly status breakdown */}
      <div className="mt-4 overflow-x-auto pb-1">
        <div className="grid min-w-[640px] grid-cols-12 gap-1.5">
          {MONTHS.map((m, i) => {
            const [h, l] = park.t[i];
            const open = isParkOpen(park, i);
            const lv = classifyTemp(h, l, maxH, minL);
            const style = LEVEL_STYLE[lv];
            return (
              <div
                key={m}
                className={`rounded-md p-1.5 text-center ${open ? '' : 'opacity-40'}`}
                style={{ backgroundColor: style.bg, color: style.fg }}
              >
                <div className="text-[10px] font-medium opacity-85">{m}</div>
                <div className="font-mono text-[11px] font-semibold tabular-nums leading-tight">
                  {h}°/{l}°
                </div>
                <div className="text-[10px] opacity-85">
                  {open ? style.short : 'Closed'}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Notes + Personal trip log */}
      <div className="mt-5 grid gap-5 border-t border-line-soft pt-4 md:grid-cols-2">
        <div>
          <h3 className="text-xs font-semibold text-ink">Campground notes</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            {park.notes || 'No notes recorded.'}
          </p>
        </div>
        {!park.isHome && (
          <div>
            <label
              htmlFor={`personal-note-${park.id}`}
              className="block text-xs font-semibold text-ink"
            >
              Your trip notes &amp; site picks
            </label>
            <textarea
              id={`personal-note-${park.id}`}
              value={meta.personalNote || ''}
              onChange={(e) => onSaveNote(park.id, e.target.value)}
              rows={3}
              placeholder="Favorite loop, site numbers with shade, cell signal, booking reminders..."
              className="mt-1.5 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink placeholder:text-faint focus:border-ink/40 focus:outline-none"
            />
            <p className="mt-1 text-[11px] text-faint">Saved automatically in your browser.</p>
          </div>
        )}
      </div>

      {showAlertModal && (
        <CampflareAlertModal
          park={park}
          defaultCheckIn={checkIn}
          defaultNights={nights}
          defaultMinRvLength={defaultMinRvLength}
          onClose={() => setShowAlertModal(false)}
        />
      )}
    </section>
  );
}
