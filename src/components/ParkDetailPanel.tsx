import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  ExternalLink,
  GitCompareArrows,
  MapPin,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import type { Park, UserParkMeta } from '../types/park';
import { ACTIVITY_META, DURHAM_HOME, MONTHS } from '../data/parks';
import {
  classifyTemp,
  countGoodMonths,
  countIdealMonths,
  countOpenMonths,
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
import { getBookingInfo } from '../utils/booking';
import { TempChart } from './TempChart';

interface ParkDetailPanelProps {
  park: Park;
  maxH: number;
  minL: number;
  meta: UserParkMeta;
  inCompare: boolean;
  compareFull: boolean;
  dark: boolean;
  onClose: () => void;
  onToggleFavorite: (id: number) => void;
  onToggleVisited: (id: number) => void;
  onSaveNote: (id: number, note: string) => void;
  onToggleCompare: (id: number) => void;
  onViewOnMap?: (id: number) => void;
  onDeleteCustom?: (id: number) => void;
}

export function ParkDetailPanel({
  park,
  maxH,
  minL,
  meta,
  inCompare,
  compareFull,
  dark,
  onClose,
  onToggleFavorite,
  onToggleVisited,
  onSaveNote,
  onToggleCompare,
  onViewOnMap,
  onDeleteCustom,
}: ParkDetailPanelProps) {
  const [showBaseline, setShowBaseline] = useState(true);
  const closed = isClosedAlert(park);
  const openCount = countOpenMonths(park);
  const goodCount = countGoodMonths(park, maxH, minL);
  const idealCount = countIdealMonths(park, maxH, minL);
  const julyDiff = park.t[6][0] - DURHAM_HOME.t[6][0];
  const janLowDiff = park.t[0][1] - DURHAM_HOME.t[0][1];
  const booking = getBookingInfo(park);

  return (
    <section
      aria-label={`Details for ${park.name}`}
      className="rounded-xl border border-line bg-surface p-5 md:p-6"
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
            {park.isCustom && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-forest">Custom entry</span>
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
              · {formatPriceLong(park)}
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
                href={booking.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-forest px-3 text-xs font-semibold text-forest-ink hover:opacity-90 whitespace-nowrap shrink-0"
              >
                {booking.isSearchFallback ? 'Find booking' : 'Check dates'}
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

      {closed && (
        <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-amber-600/30 bg-amber-500/10 px-3.5 py-2.5 text-sm text-amber-900 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            Status warning: This campground has a closure/rebuilding alert. Call ahead to confirm current operating status before booking.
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
    </section>
  );
}
