import { CalendarSearch, Check, Download, Star, Trash2 } from 'lucide-react';
import type { Park, UserParkMeta } from '../types/park';
import {
  countGoodMonths,
  countOpenMonths,
  exportParksCsv,
  formatAmenityLabels,
  formatDrive,
  formatHookup,
  formatParkType,
  formatPriceShort,
  formatSeason,
  getBestMonthsSummary,
  getCellSignalSummary,
} from '../utils/climate';

interface SavedViewProps {
  allParks: Park[];
  userMeta: Record<number, UserParkMeta>;
  maxH: number;
  minL: number;
  onToggleFavorite: (id: number) => void;
  onToggleVisited: (id: number) => void;
  onDeleteCustom: (id: number) => void;
  onInspectPark: (id: number) => void;
  onOpenAddModal: () => void;
}

export function SavedView({
  allParks,
  userMeta,
  maxH,
  minL,
  onToggleFavorite,
  onToggleVisited,
  onDeleteCustom,
  onInspectPark,
  onOpenAddModal,
}: SavedViewProps) {
  const favorites = allParks.filter((p) => !p.isHome && userMeta[p.id]?.favorite);
  const visited = allParks.filter((p) => !p.isHome && userMeta[p.id]?.visited);
  const withNotes = allParks.filter(
    (p) => !p.isHome && userMeta[p.id]?.personalNote?.trim()
  );
  const customParks = allParks.filter((p) => p.isCustom);

  const relevantIds = new Set<number>([
    ...favorites.map((p) => p.id),
    ...visited.map((p) => p.id),
    ...withNotes.map((p) => p.id),
    ...customParks.map((p) => p.id),
  ]);
  const combined = allParks.filter((p) => relevantIds.has(p.id));

  return (
    <div className="space-y-5">
      {/* Header strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface p-4">
        <div>
          <h2 className="text-base font-semibold text-ink">Saved &amp; trip log</h2>
          <p className="text-xs text-muted">
            <span className="font-mono tabular-nums">{favorites.length}</span> saved ·{' '}
            <span className="font-mono tabular-nums">{visited.length}</span> visited ·{' '}
            <span className="font-mono tabular-nums">{withNotes.length}</span> with notes ·{' '}
            <span className="font-mono tabular-nums">{customParks.length}</span> custom
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => exportParksCsv(combined.length ? combined : allParks, maxH, minL)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-canvas px-3 text-xs font-medium text-ink hover:bg-subtle whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            {combined.length ? 'Export saved CSV' : 'Export all CSV'}
          </button>
          <button
            type="button"
            onClick={onOpenAddModal}
            className="inline-flex h-9 items-center rounded-lg bg-ink px-3.5 text-xs font-medium text-surface hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Add campground
          </button>
        </div>
      </div>

      {combined.length === 0 ? (
        <div className="rounded-xl border border-line bg-surface px-6 py-14 text-center">
          <Star className="mx-auto h-6 w-6 text-faint" />
          <p className="mt-2 text-sm font-medium text-ink">No saved campgrounds yet</p>
          <p className="mt-1 text-xs text-muted">
            Star campgrounds in the Matrix, mark places visited, write site notes, or add your own campground.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-line-soft overflow-hidden rounded-xl border border-line bg-surface">
          {combined.map((park) => {
            const meta = userMeta[park.id] || {};
            return (
              <div
                key={park.id}
                className="flex flex-col gap-3 p-4 transition-colors hover:bg-subtle/40 md:flex-row md:items-start md:justify-between"
              >
                <div
                  className="min-w-0 flex-1 cursor-pointer"
                  onClick={() => onInspectPark(park.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onInspectPark(park.id);
                    }
                  }}
                >
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <h3 className="text-sm font-semibold text-ink">{park.name}</h3>
                    {park.isCustom && (
                      <span className="text-[11px] font-medium text-forest">Custom</span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-muted">
                    {park.state} · {park.region} · {formatParkType(park)} ·{' '}
                    <span className="font-mono tabular-nums">{formatDrive(park.drive)}</span> ·{' '}
                    {formatHookup(park)} · {formatSeason(park)} ·{' '}
                    <span className="font-mono tabular-nums">{formatPriceShort(park) || park.price}</span>
                  </p>
                  {(() => {
                    const cell = getCellSignalSummary(park);
                    const amens = formatAmenityLabels(park).slice(0, 4);
                    if (!cell && amens.length === 0) return null;
                    return (
                      <p className="mt-0.5 text-xs text-faint">
                        {cell && (
                          <span
                            className={
                              cell.status === 'none'
                                ? 'font-medium text-red-700 dark:text-red-400'
                                : cell.status === 'weak'
                                ? 'font-medium text-amber-700 dark:text-amber-400'
                                : cell.status === 'unknown'
                                ? 'italic text-faint'
                                : 'text-muted'
                            }
                          >
                            {cell.label}
                          </span>
                        )}
                        {cell && amens.length > 0 && ' · '}
                        {amens.length > 0 && amens.join(' · ')}
                      </p>
                    );
                  })()}
                  <p className="mt-1 text-xs text-faint">
                    <span className="font-mono font-semibold text-ink tabular-nums">
                      {countGoodMonths(park, maxH, minL)}/{countOpenMonths(park)}
                    </span>{' '}
                    comfortable · {getBestMonthsSummary(park, maxH, minL)}
                  </p>
                  {meta.personalNote?.trim() && (
                    <p className="mt-2 rounded-md bg-canvas px-3 py-2 text-xs leading-relaxed text-ink">
                      {meta.personalNote}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onInspectPark(park.id)}
                    className="inline-flex h-8 items-center gap-1 rounded-md border border-line bg-canvas px-2.5 text-xs font-medium text-ink hover:bg-subtle cursor-pointer"
                  >
                    <CalendarSearch className="h-3.5 w-3.5" />
                    Check dates
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(park.id)}
                    className={`inline-flex h-8 items-center gap-1 rounded-md border px-2.5 text-xs font-medium cursor-pointer ${
                      meta.favorite
                        ? 'border-amber-600/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                        : 'border-line text-muted hover:bg-subtle hover:text-ink'
                    }`}
                  >
                    <Star className={`h-3.5 w-3.5 ${meta.favorite ? 'fill-current' : ''}`} />
                    {meta.favorite ? 'Saved' : 'Save'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleVisited(park.id)}
                    className={`inline-flex h-8 items-center gap-1 rounded-md border px-2.5 text-xs font-medium cursor-pointer ${
                      meta.visited
                        ? 'border-forest/40 bg-forest/10 text-forest'
                        : 'border-line text-muted hover:bg-subtle hover:text-ink'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                    {meta.visited ? 'Visited' : 'Mark visited'}
                  </button>
                  {park.isCustom && (
                    <button
                      type="button"
                      onClick={() => onDeleteCustom(park.id)}
                      aria-label={`Delete ${park.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-red-600/30 text-red-700 hover:bg-red-500/10 dark:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
