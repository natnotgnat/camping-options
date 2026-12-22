import type {
  ActivityKey,
  BookingInfo,
  ComfortLevel,
  Park,
  RigProfile,
  TripQuery,
} from '../types/park';
import { FULL_MONTHS, MONTHS } from '../data/parks';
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
    name: 'Compact ≤ 30 ft · W/E',
    maxLengthFt: 30,
    hookupPref: 'ok',
    priceLimit: '',
  },
  {
    id: 'mid-we',
    name: 'Midsize ≤ 35 ft · W/E',
    maxLengthFt: 35,
    hookupPref: 'ok',
    priceLimit: '',
  },
  {
    id: 'full-hookup',
    name: 'Full hookup (W/E/S)',
    maxLengthFt: 40,
    hookupPref: 'full',
    priceLimit: '',
  },
];

export function getBookingInfo(park: Park): BookingInfo {
  const safeHttpsUrl =
    typeof park.bookingUrl === 'string' && /^https:\/\/[^\s]+$/i.test(park.bookingUrl.trim())
      ? park.bookingUrl.trim()
      : null;

  const safeDirectRecGov =
    safeHttpsUrl && safeHttpsUrl.startsWith('https://www.recreation.gov/')
      ? safeHttpsUrl
      : null;

  if (park.type === 'nps' || safeDirectRecGov) {
    return {
      system: 'nps',
      label: 'Recreation.gov',
      url: safeDirectRecGov || 'https://www.recreation.gov/',
      campflareSupported: true,
      isSearchFallback: false,
    };
  }
  if (park.type === 'jellystone') {
    return {
      system: 'jellystone',
      label: safeHttpsUrl ? 'Park site' : 'Search site',
      url:
        safeHttpsUrl ||
        `https://www.google.com/search?q=${encodeURIComponent(
          `${park.name} ${park.state} RV reservations`
        )}`,
      campflareSupported: false,
      isSearchFallback: !safeHttpsUrl,
    };
  }
  if (park.type === 'private') {
    return {
      system: 'private',
      label: safeHttpsUrl ? 'Park site' : 'Search site',
      url:
        safeHttpsUrl ||
        `https://www.google.com/search?q=${encodeURIComponent(
          `${park.name} ${park.state} campground reservations`
        )}`,
      campflareSupported: false,
      isSearchFallback: !safeHttpsUrl,
    };
  }
  if (park.state === 'VA') {
    return {
      system: 'va_sp',
      label: 'ReserveVA Parks',
      url: safeHttpsUrl || 'https://reservevaparks.com/web/',
      campflareSupported: true,
      isSearchFallback: false,
    };
  }
  if (park.state === 'SC') {
    return {
      system: 'sc_sp',
      label: 'Reserve SC Parks',
      url: safeHttpsUrl || 'https://reserve.southcarolinaparks.com/',
      campflareSupported: true,
      isSearchFallback: false,
    };
  }
  if (park.state === 'TN') {
    return {
      system: 'tn_sp',
      label: 'TN State Parks',
      url: safeHttpsUrl || 'https://reserve.tnstateparks.com/',
      campflareSupported: true,
      isSearchFallback: false,
    };
  }
  if (park.state === 'WV') {
    return {
      system: 'wv_sp',
      label: 'WV State Parks',
      url: safeHttpsUrl || 'https://wvstateparks.com/',
      campflareSupported: false,
      isSearchFallback: false,
    };
  }
  if (park.state === 'GA') {
    return {
      system: 'ga_sp',
      label: 'GA ReserveAmerica',
      url: safeHttpsUrl || 'https://gastateparks.reserveamerica.com/',
      campflareSupported: true,
      isSearchFallback: false,
    };
  }
  return {
    system: 'nc_sp',
    label: 'NC ReserveAmerica',
    url: safeHttpsUrl || 'https://northcarolinastateparks.reserveamerica.com/',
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

export function getMonthsForTrip(query: TripQuery): number[] {
  if (query.mode === 'month') return [query.month];
  const [y, m, d] = query.checkIn.split('-').map(Number);
  if (!y || !m || !d) return [query.month];
  const months = new Set<number>();
  for (let i = 0; i <= query.nights; i++) {
    const dt = new Date(y, m - 1, d + i);
    months.add(dt.getMonth());
  }
  return Array.from(months).sort((a, b) => a - b);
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
  withinDrive: boolean;
  monthsLabel: string;
}

export function rankParksForTrip(
  parks: Park[],
  query: TripQuery,
  rig: RigProfile,
  maxH: number,
  minL: number
): RankedTripMatch[] {
  const tripMonths = getMonthsForTrip(query);
  const monthsLabel = tripMonths.map((i) => MONTHS[i]).join(' / ');

  return parks
    .filter((p) => !p.isHome)
    .filter((p) => !(query.hideClosed && isClosedAlert(p)))
    .filter((p) => p.drive <= query.maxDrive)
    .map((park) => {
      const openAllNights = tripMonths.every((mi) => isParkOpen(park, mi));
      const closedAlert = isClosedAlert(park);

      const highs = tripMonths.map((mi) => park.t[mi][0]);
      const lows = tripMonths.map((mi) => park.t[mi][1]);
      const avgHigh = Math.round(highs.reduce((a, b) => a + b, 0) / highs.length);
      const avgLow = Math.round(lows.reduce((a, b) => a + b, 0) / lows.length);

      const comfort = classifyTemp(avgHigh, avgLow, maxH, minL);
      const margin = comfortMargin(avgHigh, avgLow, maxH, minL);

      const matchedActivities = query.activities.filter((a) => park.acts.includes(a));
      const missingActivities = query.activities.filter((a) => !park.acts.includes(a));

      let rigIssue: string | null = null;
      if (rig.maxLengthFt > 0 && park.rvmax > 0 && park.rvmax < rig.maxLengthFt) {
        rigIssue = `Max ${park.rvmax} ft (under ${rig.maxLengthFt} ft)`;
      } else if (rig.hookupPref === 'full' && park.hookup !== 'full') {
        rigIssue = park.hookup === 'lim' ? 'Limited electric only' : 'W/E only (no sewer)';
      } else if (rig.hookupPref === 'ok' && park.hookup === 'lim') {
        rigIssue = 'Only 2 electric sites';
      } else if (rig.priceLimit) {
        const tiers = ['$', '$$', '$$$'];
        if (tiers.indexOf(park.price) > tiers.indexOf(rig.priceLimit)) {
          rigIssue = `Price ${park.price} (above ${rig.priceLimit})`;
        }
      }

      const rigFits = rigIssue === null;
      const allActsMatch =
        query.activities.length === 0 || missingActivities.length === 0;
      const goodClimate = comfort === 'ideal' || comfort === 'marginal';

      let bucket: RankedTripMatch['bucket'];
      if (closedAlert || !openAllNights || !rigFits || !goodClimate) {
        bucket = 'outside';
      } else if (comfort === 'ideal' && allActsMatch) {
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
        withinDrive: true,
        monthsLabel,
      };
    })
    .sort((a, b) => {
      const bucketOrder = { best: 0, good: 1, outside: 2 };
      if (bucketOrder[a.bucket] !== bucketOrder[b.bucket]) {
        return bucketOrder[a.bucket] - bucketOrder[b.bucket];
      }
      // Within bucket: open > closed alert
      if (a.openAllNights !== b.openAllNights) return a.openAllNights ? -1 : 1;
      if (a.closedAlert !== b.closedAlert) return a.closedAlert ? 1 : -1;
      // More matched activities first
      if (b.matchedActivities.length !== a.matchedActivities.length) {
        return b.matchedActivities.length - a.matchedActivities.length;
      }
      // Better comfort tier first
      if (COMFORT_RANK[a.comfort] !== COMFORT_RANK[b.comfort]) {
        return COMFORT_RANK[a.comfort] - COMFORT_RANK[b.comfort];
      }
      // Rig fits before rig issues
      if (a.rigFits !== b.rigFits) return a.rigFits ? -1 : 1;
      // Shorter drive time first, then wider comfort margin
      if (a.park.drive !== b.park.drive) return a.park.drive - b.park.drive;
      return b.margin - a.margin;
    });
}
