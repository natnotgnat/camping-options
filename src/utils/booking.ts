import type {
  ActivityKey,
  AmenityKey,
  BookingInfo,
  CellCarrierKey,
  ComfortLevel,
  Park,
  RigProfile,
  TripQuery,
} from '../types/park';
import { FULL_MONTHS, MONTHS } from '../data/parks';

export const AMENITY_OPTIONS: Array<{ key: AmenityKey; label: string; short: string }> = [
  { key: 'dumpStation', label: 'Dump station', short: 'Dump' },
  { key: 'showers', label: 'Showers', short: 'Showers' },
  { key: 'flushToilets', label: 'Flush toilets', short: 'Flush toilets' },
  { key: 'water', label: 'Potable water', short: 'Water' },
  { key: 'petsAllowed', label: 'Pets allowed', short: 'Pets' },
  { key: 'pullThrough', label: 'Pull-through', short: 'Pull-through' },
  { key: 'bigRigFriendly', label: 'Big-rig friendly', short: 'Big-rig' },
  { key: 'wifi', label: 'Wi-Fi', short: 'Wi-Fi' },
];

export const CELL_CARRIER_OPTIONS: Array<{ key: CellCarrierKey; label: string }> = [
  { key: 'verizon', label: 'Verizon' },
  { key: 'att', label: 'AT&T' },
  { key: 'tmobile', label: 'T-Mobile' },
];
import {
  classifyTemp,
  comfortMargin,
  isClosedAlert,
  isParkOpen,
} from './climate';

export const DEFAULT_RIG_PRESETS: RigProfile[] = [
  {
    id: 'any',
    name: 'Any rig / flexible',
    maxLengthFt: 0,
    hookupPref: '',
    priceLimit: '',
  },
  {
    id: 'compact-we',
    name: 'Compact ≤ 30 ft · Electric + water',
    maxLengthFt: 30,
    hookupPref: 'ok',
    priceLimit: '',
  },
  {
    id: 'mid-we',
    name: 'Midsize ≤ 35 ft · Electric + water',
    maxLengthFt: 35,
    hookupPref: 'ok',
    priceLimit: '',
  },
  {
    id: 'full-hookup',
    name: 'Full hookup',
    maxLengthFt: 40,
    hookupPref: 'full',
    priceLimit: '',
  },
];

export function normalizeBookingUrl(rawUrl?: string | null): string | null {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!/^https?:\/\/[^\s]+$/i.test(trimmed)) return null;
  // Virginia State Parks legacy hash-bang links (e.g. /Web/#!park/24) can render blank;
  // normalize to the official entry portal linked by dcr.virginia.gov.
  if (/^https?:\/\/(www\.)?reservevaparks\.com\/web\/#!park\//i.test(trimmed)) {
    return 'https://reservevaparks.com/web/';
  }
  return trimmed;
}

export function getBookingInfo(park: Park): BookingInfo {
  const safeBookingUrl = normalizeBookingUrl(park.bookingUrl);

  const safeDirectRecGov =
    safeBookingUrl && safeBookingUrl.startsWith('https://www.recreation.gov/')
      ? safeBookingUrl
      : null;

  if (park.type === 'nps' || safeDirectRecGov) {
    const url = safeDirectRecGov || safeBookingUrl || 'https://www.recreation.gov/';
    return {
      system: 'nps',
      label: safeDirectRecGov || !safeBookingUrl ? 'Recreation.gov' : 'Park site',
      url,
      campflareSupported: true,
      isSearchFallback: false,
    };
  }
  if (park.type === 'jellystone') {
    return {
      system: 'jellystone',
      label: safeBookingUrl ? 'Park site' : 'Search site',
      url:
        safeBookingUrl ||
        `https://www.google.com/search?q=${encodeURIComponent(
          `${park.name} ${park.state} RV reservations`
        )}`,
      campflareSupported: Boolean(park.campflareFacilityId),
      isSearchFallback: !safeBookingUrl,
    };
  }
  if (park.type === 'private') {
    return {
      system: 'private',
      label: safeBookingUrl ? 'Park site' : 'Search site',
      url:
        safeBookingUrl ||
        `https://www.google.com/search?q=${encodeURIComponent(
          `${park.name} ${park.state} campground reservations`
        )}`,
      campflareSupported: Boolean(park.campflareFacilityId),
      isSearchFallback: !safeBookingUrl,
    };
  }
  if (park.state === 'VA') {
    return {
      system: 'va_sp',
      label: 'ReserveVA Parks',
      url: safeBookingUrl || 'https://reservevaparks.com/web/',
      campflareSupported: true,
      isSearchFallback: false,
    };
  }
  if (park.state === 'SC') {
    return {
      system: 'sc_sp',
      label: 'Reserve SC Parks',
      url: safeBookingUrl || 'https://reserve.southcarolinaparks.com/',
      campflareSupported: true,
      isSearchFallback: false,
    };
  }
  if (park.state === 'TN') {
    return {
      system: 'tn_sp',
      label: 'TN State Parks',
      url: safeBookingUrl || 'https://reserve.tnstateparks.com/',
      campflareSupported: true,
      isSearchFallback: false,
    };
  }
  if (park.state === 'WV') {
    return {
      system: 'wv_sp',
      label: 'WV State Parks',
      url: safeBookingUrl || 'https://wvstateparks.com/',
      campflareSupported: true,
      isSearchFallback: false,
    };
  }
  if (park.state === 'GA') {
    return {
      system: 'ga_sp',
      label: 'GA ReserveAmerica',
      url: safeBookingUrl || 'https://gastateparks.reserveamerica.com/',
      campflareSupported: true,
      isSearchFallback: false,
    };
  }
  if (park.state === 'MD') {
    return {
      system: 'md_sp',
      label: 'MD State Parks',
      url: safeBookingUrl || 'https://parkreservations.maryland.gov/',
      campflareSupported: true,
      isSearchFallback: false,
    };
  }
  return {
    system: 'nc_sp',
    label: 'NC ReserveAmerica',
    url: safeBookingUrl || 'https://northcarolinastateparks.reserveamerica.com/',
    campflareSupported: true,
    isSearchFallback: false,
  };
}

export function formatIsoDateLocal(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getUpcomingFridayIso(offsetWeeks = 0): string {
  const now = new Date();
  const day = now.getDay(); // 0=Sun..5=Fri..6=Sat
  const daysUntilFri = (5 - day + 7) % 7;
  const target = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  target.setDate(target.getDate() + daysUntilFri + offsetWeeks * 7);
  return formatIsoDateLocal(target);
}

export function getCheckOutIso(checkIn: string, nights: number): string {
  const [y, m, d] = checkIn.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + nights);
  return formatIsoDateLocal(dt);
}

export function formatStaySummary(checkIn: string, nights: number): string {
  const [y, m, d] = checkIn.split('-').map(Number);
  if (!y || !m || !d) return 'Select dates';
  const start = new Date(y, m - 1, d);
  const end = new Date(y, m - 1, d);
  end.setDate(end.getDate() + nights);
  const fmt = (dt: Date) =>
    `${dt.toLocaleDateString('en-US', { weekday: 'short' })}, ${MONTHS[dt.getMonth()]} ${dt.getDate()}`;
  return `${fmt(start)} – ${fmt(end)} (${nights} night${nights === 1 ? '' : 's'})`;
}

export function getStayMonthOccurrences(query: TripQuery): number[] {
  if (query.mode === 'month') return [query.month];
  const [y, m, d] = query.checkIn.split('-').map(Number);
  if (!y || !m || !d) return [query.month];
  const count = Math.max(1, query.nights);
  const months: number[] = [];
  for (let i = 0; i < count; i++) {
    const dt = new Date(y, m - 1, d + i);
    months.push(dt.getMonth());
  }
  return months;
}

export function getMonthsForTrip(query: TripQuery): number[] {
  return Array.from(new Set(getStayMonthOccurrences(query))).sort((a, b) => a - b);
}

export function getTripWindowLabel(query: TripQuery): string {
  if (query.mode === 'month') return FULL_MONTHS[query.month];
  return formatStaySummary(query.checkIn, query.nights);
}

const COMFORT_RANK: Record<ComfortLevel, number> = {
  ideal: 0,
  marginal: 1,
  hot: 2,
  cold: 2,
  veryHot: 3,
  veryCold: 3,
};

export interface RankedTripMatch {
  park: Park;
  bucket: 'best' | 'good' | 'outside';
  openAllNights: boolean;
  closedAlert: boolean;
  rigFits: boolean;
  rigIssue: string | null;
  comfort: ComfortLevel;
  avgHigh: number;
  avgLow: number;
  margin: number;
  matchedActivities: ActivityKey[];
  missingActivities: ActivityKey[];
  matchedAmenities: AmenityKey[];
  missingAmenities: AmenityKey[];
  unknownAmenities: AmenityKey[];
  matchedCarriers: CellCarrierKey[];
  weakCarriers: CellCarrierKey[];
  missingCarriers: CellCarrierKey[];
  unknownCarriers: CellCarrierKey[];
  withinDrive: boolean;
  withinTempLimits: boolean;
  monthsLabel: string;
}

export function rankParksForTrip(
  parks: Park[],
  query: TripQuery,
  rig: RigProfile,
  maxH: number,
  minL: number
): RankedTripMatch[] {
  const stayMonths = getStayMonthOccurrences(query);
  const uniqueMonths = Array.from(new Set(stayMonths)).sort((a, b) => a - b);
  const monthsLabel = uniqueMonths.map((i) => MONTHS[i]).join(' / ');

  return parks
    .filter((p) => !p.isHome)
    .filter((p) => !(query.hideClosed && isClosedAlert(p)))
    .filter((p) => !query.jellystoneOnly || p.type === 'jellystone')
    .filter((p) => p.drive <= query.maxDrive)
    .map((park) => {
      const openAllNights = uniqueMonths.every((mi) => isParkOpen(park, mi));
      const closedAlert = isClosedAlert(park);

      const highs = stayMonths.map((mi) => park.t[mi][0]);
      const lows = stayMonths.map((mi) => park.t[mi][1]);
      const avgHigh = Math.round(highs.reduce((a, b) => a + b, 0) / highs.length);
      const avgLow = Math.round(lows.reduce((a, b) => a + b, 0) / lows.length);

      const comfort = classifyTemp(avgHigh, avgLow, maxH, minL);
      const margin = comfortMargin(avgHigh, avgLow, maxH, minL);
      const withinTempLimits = avgHigh <= maxH && avgLow >= minL;

      const matchedActivities = query.activities.filter((a) => park.acts.includes(a));
      const missingActivities = query.activities.filter((a) => !park.acts.includes(a));

      const selectedAmenities = query.amenities || [];
      const matchedAmenities: AmenityKey[] = [];
      const missingAmenities: AmenityKey[] = [];
      const unknownAmenities: AmenityKey[] = [];
      for (const key of selectedAmenities) {
        const val = park.amenities?.[key];
        if (val === true) matchedAmenities.push(key);
        else if (val === false) missingAmenities.push(key);
        else unknownAmenities.push(key);
      }

      const selectedCarriers = query.requiredCarriers || [];
      const matchedCarriers: CellCarrierKey[] = [];
      const weakCarriers: CellCarrierKey[] = [];
      const missingCarriers: CellCarrierKey[] = [];
      const unknownCarriers: CellCarrierKey[] = [];
      for (const key of selectedCarriers) {
        const score = park.cell?.[key];
        if (typeof score !== 'number' || !Number.isFinite(score)) {
          unknownCarriers.push(key);
        } else if (score >= 0.35) {
          matchedCarriers.push(key);
        } else if (score > 0) {
          weakCarriers.push(key);
        } else {
          missingCarriers.push(key);
        }
      }

      let rigIssue: string | null = null;
      if (rig.maxLengthFt > 0 && park.rvmax > 0 && park.rvmax < rig.maxLengthFt) {
        rigIssue = `Max ${park.rvmax} ft (under ${rig.maxLengthFt} ft)`;
      } else if (rig.hookupPref === 'full' && park.hookup !== 'full') {
        rigIssue = park.hookup === 'lim' ? 'Limited / no hookup' : 'Electric + water only (no sewer)';
      } else if (rig.hookupPref === 'ok' && park.hookup === 'lim') {
        rigIssue = 'Limited / no hookup';
      } else if (rig.priceLimit) {
        const tiers = ['$', '$$', '$$$'];
        if (tiers.indexOf(park.price) > tiers.indexOf(rig.priceLimit)) {
          rigIssue = `Price ${park.price} (above ${rig.priceLimit})`;
        }
      }

      const rigFits = rigIssue === null;
      const allActsMatch =
        query.activities.length === 0 || missingActivities.length === 0;
      const noConfirmedMissingAmenity =
        missingAmenities.length === 0 && missingCarriers.length === 0;
      const goodClimate = comfort === 'ideal' || comfort === 'marginal';

      // Never exclude parks missing amenity/cell data: keep them visible and
      // flagged on the card. Only confirmed false/zero values move a park to
      // the 'outside' bucket (still visible, never hidden).
      let bucket: RankedTripMatch['bucket'];
      if (
        closedAlert ||
        !openAllNights ||
        !rigFits ||
        !goodClimate ||
        !noConfirmedMissingAmenity ||
        (query.requireAllActivities && missingActivities.length > 0)
      ) {
        bucket = 'outside';
      } else if (
        comfort === 'ideal' &&
        allActsMatch &&
        unknownAmenities.length === 0 &&
        unknownCarriers.length === 0 &&
        weakCarriers.length === 0
      ) {
        bucket = 'best';
      } else {
        bucket = 'good';
      }

      return {
        park,
        bucket,
        openAllNights,
        closedAlert,
        rigFits,
        rigIssue,
        comfort,
        avgHigh,
        avgLow,
        margin,
        matchedActivities,
        missingActivities,
        matchedAmenities,
        missingAmenities,
        unknownAmenities,
        matchedCarriers,
        weakCarriers,
        missingCarriers,
        unknownCarriers,
        withinDrive: true,
        withinTempLimits,
        monthsLabel,
      };
    })
    .sort((a, b) => {
      const bucketOrder = { best: 0, good: 1, outside: 2 };
      if (bucketOrder[a.bucket] !== bucketOrder[b.bucket]) {
        return bucketOrder[a.bucket] - bucketOrder[b.bucket];
      }
      // Within bucket: more matched activities first
      const aActs = a.matchedActivities.length;
      const bActs = b.matchedActivities.length;
      if (bActs !== aActs) return bActs - aActs;
      // Open > closed alert
      if (a.openAllNights !== b.openAllNights) return a.openAllNights ? -1 : 1;
      if (a.closedAlert !== b.closedAlert) return a.closedAlert ? 1 : -1;
      // More confirmed matched amenities & carriers first
      const aConfirmed = a.matchedAmenities.length + a.matchedCarriers.length;
      const bConfirmed = b.matchedAmenities.length + b.matchedCarriers.length;
      if (bConfirmed !== aConfirmed) {
        return bConfirmed - aConfirmed;
      }
      // Fewer unverified/missing amenities & carriers first
      const aUnknown = a.unknownAmenities.length + a.unknownCarriers.length;
      const bUnknown = b.unknownAmenities.length + b.unknownCarriers.length;
      if (aUnknown !== bUnknown) {
        return aUnknown - bUnknown;
      }
      // Better comfort tier first
      if (COMFORT_RANK[a.comfort] !== COMFORT_RANK[b.comfort]) {
        return COMFORT_RANK[a.comfort] - COMFORT_RANK[b.comfort];
      }
      // Rig fits before rig issues
      if (a.rigFits !== b.rigFits) return a.rigFits ? -1 : 1;
      // For marginal / outside temps, put wider comfort margin (cooler in summer / warmer in winter) first
      if (a.comfort !== 'ideal' && a.margin !== b.margin) {
        return b.margin - a.margin;
      }
      // Shorter drive time first, then wider comfort margin
      if (a.park.drive !== b.park.drive) return a.park.drive - b.park.drive;
      return b.margin - a.margin;
    });
}
