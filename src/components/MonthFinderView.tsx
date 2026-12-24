import { useState } from 'react';
import { AlertTriangle, Star } from 'lucide-react';
import type { ComfortLevel, Park, UserParkMeta } from '../types/park';
import { ACTIVITY_META, DURHAM_HOME, FULL_MONTHS, MONTHS } from '../data/parks';
import {
  classifyTemp,
  comfortMargin,
  formatDrive,
  formatHookup,
  formatParkType,
  formatPriceShort,
  getCellSignalSummary,
  isClosedAlert,
  isParkOpen,
  LEVEL_STYLE,
} from '../utils/climate';

interface MonthFinderViewProps {
  parks: Park[];
  monthIndex: number;
  onMonthChange: (index: number) => void;
  maxH: number;
  minL: number;
  userMeta: Record<number, UserParkMeta>;
  onToggleFavorite: (id: number) => void;
  onInspectPark: (id: number) => void;
}

const GROUPS: { key: string; title: string; levels: ComfortLevel[] }[] = [
  { key: 'ideal', title: 'Ideal comfort', levels: ['ideal'] },
  { key: 'marginal', title: 'Marginal comfort', levels: ['marginal'] },
  { key: 'hot', title: 'Too hot', levels: ['hot', 'veryHot'] },
  { key: 'cold', title: 'Too cold', levels: ['cold', 'veryCold'] },
];

export function MonthFinderView({
  parks,
  monthIndex,
  onMonthChange,
  maxH,
  minL,
  userMeta,
  onToggleFavorite,
  onInspectPark,
}: MonthFinderViewProps) {
  const [showOutsideTemp, setShowOutsideTemp] = useState(false);

  const nonHome = parks.filter((p) => !p.isHome);
  const openParks = nonHome.filter((p) => isParkOpen(p, monthIndex));
  const inTempParks = openParks.filter((p) => {
    const [h, l] = p.t[monthIndex];
    return h <= maxH && l >= minL;
  });
  const outTempCount = openParks.length - inTempParks.length;
  const visibleParks = showOutsideTemp ? openParks : inTempParks;
  const closedCount = nonHome.length - openParks.length;
  const [homeH, homeL] = DURHAM_HOME.t[monthIndex];

  return (
    <div className="space-y-5">
      {/* Month selector bar */}
      <div className="space-y-3 border-b border-line pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-semibold text-ink">
              Best campgrounds in {FULL_MONTHS[monthIndex]}
            </h2>
            <p className="text-xs text-muted">
              Durham baseline: <span className="font-mono tabular-nums">{homeH}° / {homeL}°F</span> ·{' '}
              <span className="font-mono tabular-nums">{inTempParks.length}</span> open within limits
              {outTempCount > 0 && ` · ${outTempCount} outside ${maxH}°/${minL}°`}
              {closedCount > 0 && ` · ${closedCount} seasonally closed`}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {outTempCount > 0 && (
              <button
                type="button"
                onClick={() => setShowOutsideTemp((v) => !v)}
                className="rounded-md border border-line bg-surface px-2.5 py-1 text-xs font-medium text-muted hover:text-ink cursor-pointer"
              >
                {showOutsideTemp
                  ? 'Hide outside temp'
                  : `Show outside temp (${outTempCount})`}
              </button>
            )}
            <span className="text-xs text-faint tabular-nums">
              Limits: ≤ <span className="font-mono">{maxH}°F</span> high · ≥{' '}
              <span className="font-mono">{minL}°F</span> low
            </span>
          </div>
        </div>

        <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-12">
          {MONTHS.map((m, i) => {
            const active = i === monthIndex;
            const idealCount = nonHome.filter(
              (p) => isParkOpen(p, i) && classifyTemp(p.t[i][0], p.t[i][1], maxH, minL) === 'ideal'
            ).length;
            return (
              <button
                key={m}
                type="button"
                onClick={() => onMonthChange(i)}
                className={`rounded-lg border px-2 py-2 text-center transition-colors cursor-pointer ${
                  active
                    ? 'border-forest bg-forest text-forest-ink'
                    : 'border-line bg-surface text-ink hover:bg-subtle'
                }`}
              >
                <div className="font-mono text-xs font-semibold">{m}</div>
                <div className={`mt-0.5 font-mono text-[10px] tabular-nums ${active ? 'opacity-85' : 'text-faint'}`}>
                  {idealCount} ideal
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Grouped results */}
      {visibleParks.length === 0 ? (
        <div className="rounded-xl border border-line bg-surface px-6 py-12 text-center text-sm text-muted">
          {openParks.length === 0
            ? `No matching campgrounds are open in ${FULL_MONTHS[monthIndex]}.`
            : `No open campgrounds stay within ${maxH}°F high / ${minL}°F low in ${FULL_MONTHS[monthIndex]}.`}
        </div>
      ) : (
        <div className="space-y-5">
          {GROUPS.filter((group) => showOutsideTemp || (group.key !== 'hot' && group.key !== 'cold')).map((group) => {
            const items = visibleParks
              .filter((p) =>
                group.levels.includes(classifyTemp(p.t[monthIndex][0], p.t[monthIndex][1], maxH, minL))
              )
              .sort((a, b) => {
                const ma = comfortMargin(a.t[monthIndex][0], a.t[monthIndex][1], maxH, minL);
                const mb = comfortMargin(b.t[monthIndex][0], b.t[monthIndex][1], maxH, minL);
                if (mb !== ma) return mb - ma;
                if (homeH >= 72) return a.t[monthIndex][0] - b.t[monthIndex][0] || a.drive - b.drive;
                return a.drive - b.drive;
              });

            if (items.length === 0) return null;
            const swatch = LEVEL_STYLE[group.levels[0]].swatch;

            return (
              <section key={group.key} className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-[2px]"
                    style={{ backgroundColor: swatch }}
                    aria-hidden="true"
                  />
                  <h3 className="text-sm font-semibold text-ink">
                    {group.title}{' '}
                    <span className="font-mono text-xs font-normal text-faint tabular-nums">
                      ({items.length})
                    </span>
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((park) => {
                    const [h, l] = park.t[monthIndex];
                    const dh = h - homeH;
                    const lv = classifyTemp(h, l, maxH, minL);
                    const style = LEVEL_STYLE[lv];
                    const meta = userMeta[park.id] || {};
                    const closed = isClosedAlert(park);

                    return (
                      <div
                        key={park.id}
                        onClick={() => onInspectPark(park.id)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onInspectPark(park.id);
                          }
                        }}
                        className="flex flex-col justify-between rounded-xl border border-line bg-surface p-4 text-left transition-[border-color,box-shadow] duration-150 hover:border-ink/20 hover:shadow-[0_4px_14px_rgba(17,24,39,0.06)] dark:hover:shadow-[0_4px_16px_rgba(0,0,0,0.3)] cursor-pointer"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              {closed && (
                                <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                              )}
                              <h4 className="truncate font-display text-[15px] font-semibold text-ink">
                                {park.name}
                              </h4>
                            </div>
                            <p className="mt-0.5 text-xs text-muted">
                              {park.state} · {park.region} · {formatParkType(park)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleFavorite(park.id);
                            }}
                            aria-label={meta.favorite ? `Remove ${park.name} from saved` : `Save ${park.name}`}
                            className={`rounded p-1 cursor-pointer shrink-0 ${
                              meta.favorite
                                ? 'text-amber-500'
                                : 'text-faint hover:text-ink'
                            }`}
                          >
                            <Star className={`h-4 w-4 ${meta.favorite ? 'fill-current' : ''}`} />
                          </button>
                        </div>

                        <div className="mt-3 flex items-baseline justify-between gap-2 border-t border-line-soft pt-2.5">
                          <div className="flex items-center gap-1.5">
                            <span
                              className="inline-block h-2 w-2 rounded-full shrink-0"
                              style={{ backgroundColor: style.swatch }}
                              aria-hidden="true"
                            />
                            <span className="font-mono text-xs font-semibold tabular-nums text-ink">
                              {h}° / {l}°
                            </span>
                            <span className="font-mono text-[11px] tabular-nums text-faint">
                              {dh === 0 ? 'same' : `${dh > 0 ? '+' : ''}${dh}° hi`}
                            </span>
                          </div>
                          <span className="font-mono text-xs tabular-nums text-muted">
                            {formatDrive(park.drive)} · {formatHookup(park)} · {formatPriceShort(park) || park.price}
                          </span>
                        </div>

                        {(() => {
                          const cell = getCellSignalSummary(park);
                          if (!cell && park.acts.length === 0) return null;
                          return (
                            <p className="mt-2 text-[11px] leading-relaxed text-faint">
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
                              {cell && park.acts.length > 0 && ' · '}
                              {park.acts.map((a) => ACTIVITY_META[a].short).join(' · ')}
                            </p>
                          );
                        })()}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
