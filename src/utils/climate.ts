import type { ComfortLevel, FilterState, Park } from '../types/park';
import { FULL_MONTHS, MONTHS } from '../data/parks';

export const LEVEL_STYLE: Record<
  ComfortLevel,
  { bg: string; fg: string; label: string; short: string; swatch: string }
> = {
  veryHot: {
    bg: '#7f1d1d',
    fg: '#fee2e2',
    label: 'Very hot',
    short: 'V.Hot',
    swatch: '#7f1d1d',
  },
  hot: {
    bg: '#c2410c',
    fg: '#ffedd5',
    label: 'Too hot',
    short: 'Hot',
    swatch: '#c2410c',
  },
  ideal: {
    bg: '#166534',
    fg: '#dcfce7',
    label: 'Ideal',
    short: 'Ideal',
    swatch: '#166534',
  },
  marginal: {
    bg: '#92400e',
    fg: '#fef3c7',
    label: 'Marginal',
    short: 'Marg.',
    swatch: '#92400e',
  },
  cold: {
    bg: '#1e40af',
    fg: '#dbeafe',
    label: 'Too cold',
    short: 'Cold',
    swatch: '#1e40af',
  },
  veryCold: {
    bg: '#172554',
    fg: '#bfdbfe',
    label: 'Very cold',
    short: 'V.Cold',
    swatch: '#172554',
  },
};

export function classifyTemp(
  high: number,
  low: number,
  maxH: number,
  minL: number
): ComfortLevel {
  if (high > maxH + 8) return 'veryHot';
  if (high > maxH) return 'hot';
  if (low < minL - 8) return 'veryCold';
  if (low < minL) return 'cold';
  return Math.min(maxH - high, low - minL) >= 5 ? 'ideal' : 'marginal';
}

export function comfortMargin(
  high: number,
  low: number,
  maxH: number,
  minL: number
): number {
  return Math.min(maxH - high, low - minL);
}

export function isParkOpen(park: Park, monthIndex: number): boolean {
  if (!park.season || park.season === 'year') return true;
  const [start, end] = park.season;
  return monthIndex + 1 >= start && monthIndex + 1 <= end;
}

export function isClosedAlert(park: Park): boolean {
  return park.notes.startsWith('⚠️ CLOSED');
}

export function countOpenMonths(park: Park): number {
  return park.t.filter((_, i) => isParkOpen(park, i)).length;
}

export function countGoodMonths(park: Park, maxH: number, minL: number): number {
  return park.t.filter(([h, l], i) => {
    if (!isParkOpen(park, i)) return false;
    const lv = classifyTemp(h, l, maxH, minL);
    return lv === 'ideal' || lv === 'marginal';
  }).length;
}

export function countIdealMonths(park: Park, maxH: number, minL: number): number {
  return park.t.filter(([h, l], i) => {
    if (!isParkOpen(park, i)) return false;
    return classifyTemp(h, l, maxH, minL) === 'ideal';
  }).length;
}

export function formatSeason(park: Park): string {
  if (!park.season || park.season === 'year') return 'Year-round';
  return `${MONTHS[park.season[0] - 1]}–${MONTHS[park.season[1] - 1]}`;
}

export function formatDrive(drive: number): string {
  if (drive === 0) return 'Home';
  const hrs = Math.floor(drive);
  const mins = Math.round((drive - hrs) * 60);
  if (mins === 0) return `${hrs}h`;
  if (hrs === 0) return `${mins}m`;
  return `${hrs}h ${mins}m`;
}

export function formatParkType(park: Park): string {
  if (park.isHome) return 'Home reference';
  if (park.type === 'nps') return 'NPS campground';
  if (park.type === 'private') return 'Private';
  if (park.type === 'jellystone') return 'Jellystone';
  return 'State park';
}

export function formatHookup(park: Park): string {
  if (park.isHome) return '—';
  if (park.hookup === 'full') return 'W/E/S';
  if (park.hookup === 'lim') return 'Limited E';
  return 'W/E';
}

export function formatHookupPlain(park: Park): string {
  if (park.isHome) return 'Home base';
  if (park.hookup === 'full') return 'Full hookup';
  if (park.hookup === 'lim') return 'Limited / no hookup';
  return 'Electric + water';
}

export function formatHookupLong(park: Park): string {
  if (park.hookup === 'full') return 'Full hookup (water, electric, sewer)';
  if (park.hookup === 'lim') return 'Limited / no hookup';
  return 'Electric + water';
}

export function formatPriceLong(park: Park): string {
  if (park.priceRange && park.priceRange.length === 2) {
    const [minP, maxP] = park.priceRange;
    if (minP > 0 && maxP >= minP) {
      if (maxP > 400 || minP === maxP) return `From $${minP}/night`;
      return `$${minP}–$${maxP}/night`;
    }
  }
  if (park.type === 'nps') return '~$28 no hookups / $35 utilities (recreation.gov)';
  if (park.price === '$') return 'State park · ~$20–35 / night';
  if (park.price === '$$') return 'Private · ~$40–65 / night';
  return 'Resort / Jellystone · ~$65–100 / night';
}

export function formatPriceShort(park: Park): string | null {
  if (park.priceRange && park.priceRange.length === 2) {
    const [minP, maxP] = park.priceRange;
    if (minP > 0 && maxP >= minP) {
      if (maxP > 400 || minP === maxP) return `From $${minP}/nt`;
      return `$${minP}–$${maxP}/nt`;
    }
  }
  return null;
}

export type CarrierSignalStatus = 'good' | 'weak' | 'none' | 'unknown';

export interface CarrierCellStatus {
  name: string;
  status: CarrierSignalStatus;
  score?: number;
}

export interface CellSignalSummary {
  status: 'good' | 'weak' | 'none' | 'unknown';
  /** Clear label for cards/tables (e.g. "Verizon (no AT&T, T-Mobile)", "No cell signal", "No cell data") */
  label: string;
  /** Short label suitable after a "Cell:" prefix */
  shortLabel: string;
  carriers: CarrierCellStatus[];
}

function classifyCarrierScore(score?: number): CarrierSignalStatus {
  if (typeof score !== 'number' || !Number.isFinite(score)) return 'unknown';
  if (score >= 0.35) return 'good';
  if (score > 0) return 'weak';
  return 'none';
}

export function getCellSignalSummary(park: Park): CellSignalSummary | null {
  if (park.isHome) return null;
  const carriers: CarrierCellStatus[] = [
    { name: 'Verizon', status: classifyCarrierScore(park.cell?.verizon), score: park.cell?.verizon },
    { name: 'AT&T', status: classifyCarrierScore(park.cell?.att), score: park.cell?.att },
    { name: 'T-Mobile', status: classifyCarrierScore(park.cell?.tmobile), score: park.cell?.tmobile },
  ];

  const good = carriers.filter((c) => c.status === 'good').map((c) => c.name);
  const weak = carriers.filter((c) => c.status === 'weak').map((c) => c.name);
  const none = carriers.filter((c) => c.status === 'none').map((c) => c.name);
  const unknown = carriers.filter((c) => c.status === 'unknown').map((c) => c.name);

  if (unknown.length === 3) {
    return { status: 'unknown', label: 'No cell data', shortLabel: 'No data', carriers };
  }
  if (none.length === 3) {
    return { status: 'none', label: 'No cell signal', shortLabel: 'No signal', carriers };
  }
  if (good.length === 3) {
    const joined = good.join(' · ');
    return { status: 'good', label: joined, shortLabel: joined, carriers };
  }

  const headParts: string[] = [];
  if (good.length > 0) headParts.push(good.join(' · '));
  if (weak.length > 0) headParts.push(`${weak.join(', ')} weak`);

  const tailParts: string[] = [];
  if (none.length > 0) tailParts.push(`no ${none.join(', ')}`);
  if (unknown.length > 0) tailParts.push(`${unknown.join(', ')} no data`);

  if (headParts.length > 0) {
    const head = headParts.join(' · ');
    const full = tailParts.length > 0 ? `${head} (${tailParts.join(' · ')})` : head;
    return {
      status: good.length > 0 ? 'good' : 'weak',
      label: full,
      shortLabel: full,
      carriers,
    };
  }

  // Only none + unknown (e.g. "No Verizon, AT&T · T-Mobile no data")
  const combined = tailParts.join(' · ');
  const label = combined.charAt(0).toUpperCase() + combined.slice(1);
  return {
    status: 'none',
    label,
    shortLabel: label,
    carriers,
  };
}

export function formatCellSummary(park: Park): string | null {
  return getCellSignalSummary(park)?.label ?? null;
}

export function formatAmenityLabels(park: Park): string[] {
  const a = park.amenities;
  if (!a) return [];
  const items: string[] = [];
  if (a.dumpStation) items.push('Dump station');
  if (a.showers) items.push('Showers');
  if (a.flushToilets) items.push('Flush toilets');
  if (a.water) items.push('Potable water');
  if (a.petsAllowed) items.push('Pets allowed');
  if (a.pullThrough) items.push('Pull-through');
  if (a.bigRigFriendly) items.push('Big-rig friendly');
  if (a.wifi) items.push('Wi-Fi');
  return items;
}

export function filterAndSortParks(
  parks: Park[],
  filters: FilterState,
  maxH: number,
  minL: number,
  hlMonth: number | null = null
): Park[] {
  const q = filters.search.trim().toLowerCase();
  const targetTempMonth = filters.openInMonth ?? hlMonth;
  const sortTempMonth = hlMonth ?? filters.openInMonth ?? 6;
  const queryActs =
    filters.activities && filters.activities.length > 0
      ? filters.activities
      : filters.activity
      ? [filters.activity]
      : [];

  return parks
    .filter((p) => {
      if (p.isHome)
        return (
          !q &&
          queryActs.length === 0 &&
          !filters.hookup &&
          !filters.type &&
          !filters.price &&
          !filters.rvlen &&
          !filters.withinTemp
        );
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.region.toLowerCase().includes(q) &&
        !p.notes.toLowerCase().includes(q) &&
        !p.state.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (filters.state && p.state !== filters.state) return false;
      if (filters.region && p.region !== filters.region) return false;
      if (p.drive > filters.maxDrive) return false;
      if (queryActs.length > 0) {
        if (filters.requireAllActivities) {
          if (!queryActs.every((a) => p.acts.includes(a))) return false;
        } else {
          if (!queryActs.some((a) => p.acts.includes(a))) return false;
        }
      }
      if (filters.hookup === 'full' && p.hookup !== 'full') return false;
      if (filters.hookup === 'ok' && p.hookup === 'lim') return false;
      if (
        filters.type === 'state' &&
        p.type &&
        p.type !== 'state' &&
        p.type !== 'nps'
      )
        return false;
      if (
        filters.type === 'private' &&
        p.type !== 'private' &&
        p.type !== 'jellystone'
      )
        return false;
      if (filters.type === 'jellystone' && p.type !== 'jellystone') return false;
      if (filters.rvlen > 0 && p.rvmax > 0 && p.rvmax < filters.rvlen) return false;
      if (filters.price && p.price !== filters.price) return false;
      if (
        filters.openInMonth !== null &&
        !isParkOpen(p, filters.openInMonth)
      )
        return false;
      if (filters.hideClosed && isClosedAlert(p)) return false;
      if (filters.withinTemp) {
        if (targetTempMonth !== null) {
          const [h, l] = p.t[targetTempMonth];
          if (h > maxH || l < minL) return false;
        } else if (countGoodMonths(p, maxH, minL) === 0) {
          return false;
        }
      }
      return true;
    })
    .sort((a, b) => {
      if (a.isHome) return -1;
      if (b.isHome) return 1;
      const mult = filters.sortDir === 'asc' ? 1 : -1;
      if (filters.sortBy === 'activities') {
        if (queryActs.length > 0) {
          const matchA = queryActs.filter((act) => a.acts.includes(act)).length;
          const matchB = queryActs.filter((act) => b.acts.includes(act)).length;
          if (matchB !== matchA) return filters.sortDir === 'desc' ? matchB - matchA : matchA - matchB;
        } else {
          const diff = b.acts.length - a.acts.length;
          if (diff !== 0) return filters.sortDir === 'desc' ? diff : -diff;
        }
      }
      if (filters.sortBy === 'season') {
        const diff = countGoodMonths(b, maxH, minL) - countGoodMonths(a, maxH, minL);
        if (diff !== 0) return filters.sortDir === 'desc' ? diff : -diff;
        const idealDiff =
          countIdealMonths(b, maxH, minL) - countIdealMonths(a, maxH, minL);
        if (idealDiff !== 0) return filters.sortDir === 'desc' ? idealDiff : -idealDiff;
        return a.drive - b.drive;
      }
      if (filters.sortBy === 'drive') {
        return (a.drive - b.drive) * mult;
      }
      if (filters.sortBy === 'monthHigh') {
        const diff = (a.t[sortTempMonth][0] - b.t[sortTempMonth][0]) * mult;
        return diff !== 0 ? diff : a.drive - b.drive;
      }
      if (filters.sortBy === 'julyHigh') {
        return (a.t[6][0] - b.t[6][0]) * mult;
      }
      if (filters.sortBy === 'janLow') {
        return (a.t[0][1] - b.t[0][1]) * mult;
      }
      return a.name.localeCompare(b.name) * mult;
    });
}

export function exportParksCsv(parks: Park[], maxH: number, minL: number): void {
  const headers = [
    'Name',
    'State',
    'Region',
    'Type',
    'Drive (hrs)',
    'Hookup',
    'Season',
    'Price',
    'Max RV (ft)',
    `Good Months (AC ${maxH} / Heat ${minL})`,
    'Open Months',
    'Activities',
    ...MONTHS.flatMap((m) => [`${m} High`, `${m} Low`]),
    'Notes',
  ];

  const escape = (val: string | number) => {
    let s = String(val);
    if (typeof val === 'string' && /^[=+\-@\t\r]/.test(s)) {
      s = `'${s}`;
    }
    if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };

  const rows = parks
    .filter((p) => !p.isHome)
    .map((p) => [
      p.name,
      p.state,
      p.region,
      formatParkType(p),
      p.drive,
      formatHookup(p),
      formatSeason(p),
      p.price,
      p.rvmax || 'No stated limit',
      countGoodMonths(p, maxH, minL),
      countOpenMonths(p),
      p.acts.join('; '),
      ...p.t.flatMap(([h, l]) => [h, l]),
      p.notes,
    ]);

  const csv = [headers, ...rows].map((row) => row.map(escape).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `rv-camping-planner-${maxH}F-${minL}F.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function getBestMonthsSummary(park: Park, maxH: number, minL: number): string {
  const ideal: string[] = [];
  const marginal: string[] = [];
  park.t.forEach(([h, l], i) => {
    if (!isParkOpen(park, i)) return;
    const lv = classifyTemp(h, l, maxH, minL);
    if (lv === 'ideal') ideal.push(FULL_MONTHS[i]);
    if (lv === 'marginal') marginal.push(FULL_MONTHS[i]);
  });
  if (!ideal.length && !marginal.length) return 'None at current comfort limits';
  const parts: string[] = [];
  if (ideal.length) parts.push(`Ideal: ${ideal.map((m) => m.slice(0, 3)).join(', ')}`);
  if (marginal.length) parts.push(`Marginal: ${marginal.map((m) => m.slice(0, 3)).join(', ')}`);
  return parts.join(' · ');
}
