import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Check,
  GitCompareArrows,
  Star,
} from 'lucide-react';
import type { FilterState, Park, UserParkMeta } from '../types/park';
import { ACTIVITY_META, DURHAM_HOME, MONTHS } from '../data/parks';
import {
  classifyTemp,
  countGoodMonths,
  countOpenMonths,
  formatDrive,
  formatHookup,
  formatParkType,
  formatPriceShort,
  formatSeason,
  isClosedAlert,
  isParkOpen,
  LEVEL_STYLE,
} from '../utils/climate';
import { ParkDetailPanel } from './ParkDetailPanel';

interface MatrixViewProps {
  parks: Park[];
  allParksCount: number;
  maxH: number;
  minL: number;
  tempMode: 'actual' | 'delta';
  onTempModeChange: (mode: 'actual' | 'delta') => void;
  hlMonth: number | null;
  onHlMonthChange: (month: number | null) => void;
  selectedId: number | null;
  onSelectPark: (id: number | null) => void;
  sortBy: FilterState['sortBy'];
  sortDir: FilterState['sortDir'];
  onSortChange: (col: FilterState['sortBy']) => void;
  userMeta: Record<number, UserParkMeta>;
  compareIds: number[];
  onToggleFavorite: (id: number) => void;
  onToggleVisited: (id: number) => void;
  onSaveNote: (id: number, note: string) => void;
  onToggleCompare: (id: number) => void;
  onViewOnMap: (id: number) => void;
  onDeleteCustom: (id: number) => void;
  onResetFilters: () => void;
  dark: boolean;
  defaultCheckIn?: string;
  defaultNights?: number;
  defaultMinRvLength?: number;
  defaultHookupPref?: '' | 'full' | 'ok';
}

export function MatrixView({
  parks,
  maxH,
  minL,
  tempMode,
  onTempModeChange,
  hlMonth,
  onHlMonthChange,
  selectedId,
  onSelectPark,
  sortBy,
  sortDir,
  onSortChange,
  userMeta,
  compareIds,
  onToggleFavorite,
  onToggleVisited,
  onSaveNote,
  onToggleCompare,
  onViewOnMap,
  onDeleteCustom,
  onResetFilters,
  dark,
  defaultCheckIn,
  defaultNights,
  defaultMinRvLength,
  defaultHookupPref,
}: MatrixViewProps) {
  const selectedPark = parks.find((p) => p.id === selectedId) || null;
  const compareFull = compareIds.length >= 4;

  const renderSortIcon = (col: FilterState['sortBy']) => {
    if (sortBy !== col) return null;
    return sortDir === 'asc' ? (
      <ArrowUp className="inline h-3 w-3 ml-0.5" />
    ) : (
      <ArrowDown className="inline h-3 w-3 ml-0.5" />
    );
  };

  return (
    <div className="space-y-4">
      {/* Legend & view mode row */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          {(['veryHot', 'hot', 'ideal', 'marginal', 'cold', 'veryCold'] as const).map(
            (key) => (
              <span key={key} className="inline-flex items-center gap-1.5">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-[2px]"
                  style={{ backgroundColor: LEVEL_STYLE[key].swatch }}
                  aria-hidden="true"
                />
                {LEVEL_STYLE[key].label}
              </span>
            )
          )}
          <span className="hidden text-faint lg:inline">
            Click a row for chart · Click a month header to highlight
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onSortChange('monthHigh')}
            className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2.5 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
              sortBy === 'monthHigh'
                ? 'border-forest/45 bg-forest/12 font-semibold text-forest'
                : 'border-line bg-surface text-muted hover:text-ink'
            }`}
            title={`Sort by ${MONTHS[hlMonth ?? 6]} high temperature`}
          >
            {MONTHS[hlMonth ?? 6]} high
            {renderSortIcon('monthHigh')}
          </button>

          <div className="inline-flex items-center rounded-lg border border-line bg-surface p-0.5 shrink-0">
            <button
              type="button"
              onClick={() => onTempModeChange('actual')}
              className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                tempMode === 'actual'
                  ? 'bg-subtle text-ink'
                  : 'text-muted hover:text-ink'
              }`}
            >
              Actual °F
            </button>
            <button
              type="button"
              onClick={() => onTempModeChange('delta')}
              className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                tempMode === 'delta'
                  ? 'bg-subtle text-ink'
                  : 'text-muted hover:text-ink'
              }`}
            >
              vs. Durham
            </button>
          </div>
        </div>
      </div>

      {/* Main Climate Matrix */}
      <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-[0_1px_2px_rgba(17,24,39,0.04)] dark:shadow-none">
        <div className="max-h-[540px] overflow-auto">
          <table className="w-full min-w-[980px] border-collapse text-left">
            <thead className="sticky top-0 z-10 border-b border-line bg-surface">
              <tr className="text-[11px] font-semibold text-faint">
                <th className="w-10 py-2.5 pl-3 pr-1 text-center" aria-label="Actions" />
                <th className="min-w-[240px] py-2.5 pl-1 pr-3">
                  <button
                    type="button"
                    onClick={() => onSortChange('name')}
                    className="inline-flex items-center hover:text-ink cursor-pointer"
                  >
                    Campground ({parks.filter((p) => !p.isHome).length})
                    {renderSortIcon('name')}
                  </button>
                </th>
                <th className="w-[74px] px-2 py-2.5 text-right">
                  <button
                    type="button"
                    onClick={() => onSortChange('drive')}
                    className="inline-flex items-center justify-end hover:text-ink cursor-pointer"
                  >
                    Drive{renderSortIcon('drive')}
                  </button>
                </th>
                {MONTHS.map((m, i) => {
                  const active = hlMonth === i;
                  return (
                    <th key={m} className="w-[46px] px-0.5 py-2.5 text-center">
                      <button
                        type="button"
                        onClick={() => onHlMonthChange(active ? null : i)}
                        className={`w-full rounded px-1 py-0.5 font-mono text-[11px] cursor-pointer transition-colors ${
                          active
                            ? 'bg-ink text-surface'
                            : 'hover:bg-subtle hover:text-ink'
                        }`}
                        title={`Highlight ${m}`}
                      >
                        {m}
                      </button>
                    </th>
                  );
                })}
                <th className="w-[62px] px-2 py-2.5 text-right">
                  <button
                    type="button"
                    onClick={() => onSortChange('season')}
                    className="inline-flex items-center justify-end hover:text-ink cursor-pointer"
                  >
                    OK{renderSortIcon('season')}
                  </button>
                </th>
                <th className="min-w-[165px] py-2.5 pl-2 pr-4">
                  <button
                    type="button"
                    onClick={() => onSortChange('activities')}
                    className="inline-flex items-center hover:text-ink cursor-pointer"
                  >
                    Activities{renderSortIcon('activities')}
                  </button>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line-soft">
              {parks.length === 0 ? (
                <tr>
                  <td colSpan={17} className="px-6 py-12 text-center">
                    <p className="text-sm text-muted">
                      No campgrounds match your current filters.
                    </p>
                    <button
                      type="button"
                      onClick={onResetFilters}
                      className="mt-3 rounded-lg border border-line bg-surface px-4 py-2 text-xs font-medium text-ink hover:bg-subtle cursor-pointer"
                    >
                      Reset filters
                    </button>
                  </td>
                </tr>
              ) : (
                parks.map((park) => {
                  const meta = userMeta[park.id] || {};
                  const closed = isClosedAlert(park);
                  const openCount = countOpenMonths(park);
                  const good = countGoodMonths(park, maxH, minL);
                  const ratio = openCount ? good / openCount : 0;
                  const scoreClass =
                    ratio >= 0.75
                      ? 'text-green-700 dark:text-green-400'
                      : ratio >= 0.5
                      ? 'text-amber-700 dark:text-amber-400'
                      : 'text-red-700 dark:text-red-400';
                  const isSel = selectedId === park.id;
                  const inCompare = compareIds.includes(park.id);

                  return (
                    <tr
                      key={park.id}
                      onClick={() => onSelectPark(isSel ? null : park.id)}
                      className={`cursor-pointer transition-colors ${
                        isSel
                          ? 'bg-cool/10 dark:bg-cool/15'
                          : 'even:bg-canvas/50 hover:bg-subtle/80'
                      } ${closed ? 'opacity-70' : ''}`}
                    >
                      <td
                        className="py-2 pl-2 pr-1 text-center"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {!park.isHome && (
                          <div className="flex items-center justify-center gap-0.5">
                            <button
                              type="button"
                              onClick={() => onToggleFavorite(park.id)}
                              aria-label={meta.favorite ? `Remove ${park.name} from saved` : `Save ${park.name}`}
                              className={`rounded p-1 cursor-pointer transition-colors ${
                                meta.favorite
                                  ? 'text-amber-600 dark:text-amber-400'
                                  : 'text-faint/60 hover:text-ink'
                              }`}
                            >
                              <Star className={`h-3.5 w-3.5 ${meta.favorite ? 'fill-current' : ''}`} />
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleCompare(park.id)}
                              disabled={!inCompare && compareFull}
                              aria-label={inCompare ? `Remove ${park.name} from compare` : `Compare ${park.name}`}
                              className={`rounded p-1 cursor-pointer transition-colors disabled:opacity-25 disabled:cursor-not-allowed ${
                                inCompare
                                  ? 'text-cool'
                                  : 'text-faint/60 hover:text-ink'
                              }`}
                            >
                              <GitCompareArrows className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </td>

                      <td className="py-2 pl-1 pr-3">
                        <div className="flex items-center gap-1.5">
                          {closed && (
                            <AlertTriangle
                              className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"
                              aria-label="Closed warning"
                            />
                          )}
                          <span
                            className={`text-[13px] font-medium ${
                              park.isHome
                                ? 'italic text-muted'
                                : park.hookup === 'lim'
                                ? 'text-amber-700 dark:text-amber-400'
                                : 'text-ink'
                            }`}
                          >
                            {park.name}
                          </span>
                          {meta.visited && (
                            <Check
                              className="h-3.5 w-3.5 shrink-0 text-forest"
                              aria-label="Visited"
                            />
                          )}
                        </div>
                        {!park.isHome && (
                          <div className="mt-0.5 text-[11px] text-faint">
                            <span>{park.state}</span>
                            <span aria-hidden="true"> · </span>
                            <span>{formatParkType(park)}</span>
                            <span aria-hidden="true"> · </span>
                            <span>{formatHookup(park)}</span>
                            <span aria-hidden="true"> · </span>
                            <span className="font-mono tabular-nums">{formatPriceShort(park) || park.price}</span>
                            {park.season !== 'year' && (
                              <>
                                <span aria-hidden="true"> · </span>
                                <span>{formatSeason(park)}</span>
                              </>
                            )}
                          </div>
                        )}
                      </td>

                      <td className="px-2 py-2 text-right font-mono text-xs tabular-nums text-muted">
                        {formatDrive(park.drive)}
                      </td>

                      {park.t.map(([h, l], mi) => {
                        const lv = classifyTemp(h, l, maxH, minL);
                        const style = LEVEL_STYLE[lv];
                        const open = isParkOpen(park, mi);
                        const isHl = hlMonth === mi;
                        const dh = h - DURHAM_HOME.t[mi][0];
                        const dl = l - DURHAM_HOME.t[mi][1];

                        return (
                          <td
                            key={mi}
                            className={`px-0.5 py-1.5 text-center ${
                              isHl ? 'bg-subtle/90' : ''
                            }`}
                          >
                            <div
                              className={`mx-auto flex h-[30px] w-[40px] flex-col items-center justify-center rounded-[4px] font-mono text-[9.5px] font-semibold leading-[1.1] tabular-nums ${
                                open ? '' : 'opacity-30'
                              } ${isHl ? 'ring-2 ring-ink/50 dark:ring-white/60' : ''}`}
                              style={{ backgroundColor: style.bg, color: style.fg }}
                              title={`${park.name} · ${MONTHS[mi]}: High ${h}°F / Low ${l}°F (${
                                open ? style.label : 'Closed'
                              }${
                                !park.isHome
                                  ? ` · ${dh >= 0 ? '+' : ''}${dh}° / ${dl >= 0 ? '+' : ''}${dl}° vs Durham`
                                  : ''
                              })`}
                            >
                              {tempMode === 'actual' || park.isHome ? (
                                <>
                                  <span>{h}</span>
                                  <span className="opacity-75">{l}</span>
                                </>
                              ) : (
                                <>
                                  <span>{dh === 0 ? '0' : `${dh > 0 ? '+' : ''}${dh}`}</span>
                                  <span className="opacity-75">
                                    {dl === 0 ? '0' : `${dl > 0 ? '+' : ''}${dl}`}
                                  </span>
                                </>
                              )}
                            </div>
                          </td>
                        );
                      })}

                      <td className="px-2 py-2 text-right font-mono tabular-nums">
                        <span className={`text-sm font-bold ${scoreClass}`}>{good}</span>
                        <span className="text-[11px] text-faint">/{openCount}</span>
                      </td>

                      <td className="py-2 pl-2 pr-4 text-[11px] text-muted">
                        {park.acts.length ? (
                          <span>
                            {park.acts.map((a) => ACTIVITY_META[a].short).join(' · ')}
                          </span>
                        ) : (
                          <span className="text-faint">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inline Detail Panel */}
      {selectedPark && (
        <ParkDetailPanel
          park={selectedPark}
          maxH={maxH}
          minL={minL}
          meta={userMeta[selectedPark.id] || {}}
          inCompare={compareIds.includes(selectedPark.id)}
          compareFull={compareFull}
          dark={dark}
          defaultCheckIn={defaultCheckIn}
          defaultNights={defaultNights}
          defaultMinRvLength={defaultMinRvLength}
          defaultHookupPref={defaultHookupPref}
          onClose={() => onSelectPark(null)}
          onToggleFavorite={onToggleFavorite}
          onToggleVisited={onToggleVisited}
          onSaveNote={onSaveNote}
          onToggleCompare={onToggleCompare}
          onViewOnMap={onViewOnMap}
          onDeleteCustom={onDeleteCustom}
        />
      )}
    </div>
  );
}
