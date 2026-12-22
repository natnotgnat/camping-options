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
  if (park.hookup === 'full') return 'Full hookups';
  if (park.hookup === 'lim') return 'Limited electric';
  return 'Water & electric';
}

export function formatHookupLong(park: Park): string {
  if (park.hookup === 'full') return 'Full hookup (Water / Electric / Sewer)';
  if (park.hookup === 'lim') return 'Limited electric (2 sites only)';
  return 'Water + Electric';
}

export function formatPriceLong(park: Park): string {
  if (park.type === 'nps') return '~$28 no hookups / $35 utilities (recreation.gov)';
  if (park.price === '$') return 'State park · ~$20–35 / night';
  if (park.price === '$$') return 'Private · ~$40–65 / night';
  return 'Resort / Jellystone · ~$65–100 / night';
}

export function filterAndSortParks(
  parks: Park[],
  filters: FilterState,
  maxH: number,
  minL: number
): Park[] {
  const q = filters.search.trim().toLowerCase();

  return parks
    .filter((p) => {
      if (p.isHome) return !q && !filters.activity && !filters.hookup && !filters.type && !filters.price && !filters.rvlen;
      if (q && !p.name.toLowerCase().includes(q) && !p.region.toLowerCase().includes(q) && !p.notes.toLowerCase().includes(q) && !p.state.toLowerCase().includes(q)) {
        return false;
      }
      if (filters.state && p.state !== filters.state) return false;
      if (filters.region && p.region !== filters.region) return false;
      if (p.drive > filters.maxDrive) return false;
      if (filters.activity && !p.acts.includes(filters.activity)) return false;
      if (filters.hookup === 'full' && p.hookup !== 'full') return false;
      if (filters.hookup === 'ok' && p.hookup === 'lim') return false;
      if (filters.type === 'state' && p.type && p.type !== 'state' && p.type !== 'nps') return false;
      if (filters.type === 'private' && p.type !== 'private' && p.type !== 'jellystone') return false;
      if (filters.type === 'jellystone' && p.type !== 'jellystone') return false;
      if (filters.rvlen > 0 && p.rvmax > 0 && p.rvmax < filters.rvlen) return false;
      if (filters.price && p.price !== filters.price) return false;
      if (filters.openInMonth !== null && !isParkOpen(p, filters.openInMonth)) return false;
      if (filters.hideClosed && isClosedAlert(p)) return false;
      return true;
    })
    .sort((a, b) => {
      if (a.isHome) return -1;
      if (b.isHome) return 1;
      const mult = filters.sortDir === 'asc' ? 1 : -1;
      if (filters.sortBy === 'season') {
        const diff = countGoodMonths(b, maxH, minL) - countGoodMonths(a, maxH, minL);
        if (diff !== 0) return filters.sortDir === 'desc' ? diff : -diff;
        const idealDiff = countIdealMonths(b, maxH, minL) - countIdealMonths(a, maxH, minL);
        if (idealDiff !== 0) return filters.sortDir === 'desc' ? idealDiff : -idealDiff;
        return a.drive - b.drive;
      }
      if (filters.sortBy === 'drive') {
        return (a.drive - b.drive) * mult;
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
    const s = String(val);
    if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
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
