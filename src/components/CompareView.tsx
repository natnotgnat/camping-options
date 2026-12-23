import { useState } from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Plus, X } from 'lucide-react';
import type { ActivityKey, Park } from '../types/park';
import { ACTIVITY_META, MONTHS } from '../data/parks';
import {
  countGoodMonths,
  countIdealMonths,
  countOpenMonths,
  formatAmenityLabels,
  formatDrive,
  formatHookupLong,
  formatParkType,
  formatPriceShort,
  formatSeason,
  getBestMonthsSummary,
  getCellSignalSummary,
} from '../utils/climate';

interface CompareViewProps {
  allParks: Park[];
  compareIds: number[];
  maxH: number;
  minL: number;
  dark: boolean;
  onRemoveCompare: (id: number) => void;
  onAddCompare: (id: number) => void;
  onClearCompare: () => void;
}

const SERIES_COLORS = ['#c2410c', '#1d4ed8', '#15803d', '#9333ea'];
const SERIES_COLORS_DARK = ['#fb923c', '#60a5fa', '#4ade80', '#c084fc'];

export function CompareView({
  allParks,
  compareIds,
  maxH,
  minL,
  dark,
  onRemoveCompare,
  onAddCompare,
  onClearCompare,
}: CompareViewProps) {
  const [metric, setMetric] = useState<'high' | 'low'>('high');
  const [pickerVal, setPickerVal] = useState('');

  const selectedParks = compareIds
    .map((id) => allParks.find((p) => p.id === id))
    .filter((p): p is Park => Boolean(p));

  const availableParks = allParks
    .filter((p) => !p.isHome && !compareIds.includes(p.id))
    .sort((a, b) => a.name.localeCompare(b.name));

  const colors = dark ? SERIES_COLORS_DARK : SERIES_COLORS;
  const gridColor = dark ? 'rgba(148,163,184,0.12)' : 'rgba(15,23,42,0.08)';
  const tickColor = dark ? '#7c8da5' : '#64748b';

  const chartData = MONTHS.map((month, i) => {
    const row: Record<string, string | number> = { month };
    selectedParks.forEach((p) => {
      row[`p_${p.id}`] = metric === 'high' ? p.t[i][0] : p.t[i][1];
    });
    return row;
  });

  const allActivities = Object.keys(ACTIVITY_META) as ActivityKey[];

  const handleAddFromPicker = (val: string) => {
    if (!val) return;
    onAddCompare(Number(val));
    setPickerVal('');
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface p-4">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-base font-semibold text-ink">Compare campgrounds</h2>
          <span className="text-xs text-faint">
            {selectedParks.length} / 4 selected
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {compareIds.length < 4 && (
            <div className="flex items-center gap-1.5">
              <select
                value={pickerVal}
                onChange={(e) => handleAddFromPicker(e.target.value)}
                aria-label="Add campground to compare"
                className="h-9 rounded-lg border border-line bg-canvas px-3 text-xs text-ink focus:border-ink/40 focus:outline-none cursor-pointer"
              >
                <option value="">+ Add campground...</option>
                {availableParks.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.state}, {formatDrive(p.drive)})
                  </option>
                ))}
              </select>
            </div>
          )}

          {selectedParks.length > 0 && (
            <button
              type="button"
              onClick={onClearCompare}
              className="h-9 rounded-lg border border-line px-3 text-xs font-medium text-muted hover:bg-subtle hover:text-ink cursor-pointer"
            >
              Clear all
            </button>
          )}
        </div>
      </div>

      {selectedParks.length === 0 ? (
        <div className="rounded-xl border border-line bg-surface px-6 py-14 text-center">
          <Plus className="mx-auto h-6 w-6 text-faint" />
          <p className="mt-2 text-sm font-medium text-ink">No campgrounds selected</p>
          <p className="mt-1 text-xs text-muted">
            Pick up to 4 campgrounds using the dropdown above or the compare icon in the Matrix.
          </p>
        </div>
      ) : (
        <>
          {/* Overlaid Temperature Chart */}
          <div className="rounded-xl border border-line bg-surface p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-ink">
                Monthly average {metric === 'high' ? 'highs' : 'lows'}
              </h3>
              <div className="inline-flex rounded-lg border border-line bg-canvas p-0.5">
                <button
                  type="button"
                  onClick={() => setMetric('high')}
                  className={`rounded-md px-3 py-1 text-xs font-medium cursor-pointer transition-colors ${
                    metric === 'high' ? 'bg-surface text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  Avg highs (AC {maxH}°)
                </button>
                <button
                  type="button"
                  onClick={() => setMetric('low')}
                  className={`rounded-md px-3 py-1 text-xs font-medium cursor-pointer transition-colors ${
                    metric === 'low' ? 'bg-surface text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  Avg lows (Heat {minL}°)
                </button>
              </div>
            </div>

            <div className="h-[270px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 10, right: 16, left: -12, bottom: 2 }}>
                  <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 11, fill: tickColor }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={metric === 'high' ? [30, 100] : [10, 80]}
                    tick={{ fontSize: 11, fill: tickColor }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `${v}°`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: dark ? '#111927' : '#ffffff',
                      borderColor: dark ? '#233044' : '#dbe2ea',
                      borderRadius: '8px',
                      fontSize: '12px',
                      color: dark ? '#f1f5f9' : '#0f172a',
                    }}
                    formatter={(val: number, name: string) => [`${val}°F`, name]}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <ReferenceLine
                    y={metric === 'high' ? maxH : minL}
                    stroke={metric === 'high' ? (dark ? '#fb923c' : '#c2410c') : dark ? '#60a5fa' : '#1d4ed8'}
                    strokeDasharray="5 4"
                    strokeWidth={1.5}
                  />
                  {selectedParks.map((p, idx) => (
                    <Line
                      key={p.id}
                      type="monotone"
                      dataKey={`p_${p.id}`}
                      name={p.name}
                      stroke={colors[idx % colors.length]}
                      strokeWidth={2.25}
                      dot={{ r: 3 }}
                      activeDot={{ r: 5 }}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Side-by-side comparison matrix */}
          <div className="overflow-x-auto rounded-xl border border-line bg-surface">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line">
                  <th className="w-[180px] p-4 text-xs font-semibold text-faint">Attribute</th>
                  {selectedParks.map((p, idx) => (
                    <th key={p.id} className="p-4 align-top">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span
                              className="inline-block h-2.5 w-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: colors[idx % colors.length] }}
                              aria-hidden="true"
                            />
                            <span className="font-semibold text-ink">{p.name}</span>
                          </div>
                          <div className="mt-0.5 text-xs font-normal text-muted">
                            {p.state} · {p.region} · {formatParkType(p)}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveCompare(p.id)}
                          aria-label={`Remove ${p.name}`}
                          className="rounded p-1 text-faint hover:bg-subtle hover:text-ink cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line-soft text-xs">
                <tr>
                  <td className="px-4 py-3 font-medium text-muted">Comfortable months</td>
                  {selectedParks.map((p) => (
                    <td key={p.id} className="px-4 py-3 font-mono tabular-nums text-ink">
                      <span className="text-sm font-bold">
                        {countGoodMonths(p, maxH, minL)}
                      </span>{' '}
                      / {countOpenMonths(p)} open ({countIdealMonths(p, maxH, minL)} ideal)
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-muted">Best windows</td>
                  {selectedParks.map((p) => (
                    <td key={p.id} className="px-4 py-3 text-muted">
                      {getBestMonthsSummary(p, maxH, minL)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-muted">Drive from Durham</td>
                  {selectedParks.map((p) => (
                    <td key={p.id} className="px-4 py-3 font-mono tabular-nums text-ink">
                      {formatDrive(p.drive)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-muted">Hookups</td>
                  {selectedParks.map((p) => (
                    <td key={p.id} className="px-4 py-3 text-ink">
                      {formatHookupLong(p)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-muted">Season</td>
                  {selectedParks.map((p) => (
                    <td key={p.id} className="px-4 py-3 text-ink">
                      {formatSeason(p)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-muted">Price</td>
                  {selectedParks.map((p) => (
                    <td key={p.id} className="px-4 py-3 font-mono tabular-nums text-ink">
                      {formatPriceShort(p) || p.price}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-muted">Cell signal</td>
                  {selectedParks.map((p) => {
                    const cell = getCellSignalSummary(p);
                    return (
                      <td
                        key={p.id}
                        className={`px-4 py-3 ${
                          cell?.status === 'none'
                            ? 'font-medium text-red-700 dark:text-red-400'
                            : cell?.status === 'weak'
                            ? 'font-medium text-amber-700 dark:text-amber-400'
                            : cell?.status === 'unknown'
                            ? 'italic text-faint'
                            : 'text-ink'
                        }`}
                      >
                        {cell?.label ?? '—'}
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-muted">Amenities</td>
                  {selectedParks.map((p) => (
                    <td key={p.id} className="px-4 py-3 text-muted">
                      {formatAmenityLabels(p).join(' · ') || '—'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-muted">Agency</td>
                  {selectedParks.map((p) => (
                    <td key={p.id} className="px-4 py-3 text-muted">
                      {p.agency || '—'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-muted">Max RV length</td>
                  {selectedParks.map((p) => (
                    <td key={p.id} className="px-4 py-3 font-mono tabular-nums text-ink">
                      {p.rvmax ? `${p.rvmax} ft` : 'No stated limit'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-muted">July high / Jan low</td>
                  {selectedParks.map((p) => (
                    <td key={p.id} className="px-4 py-3 font-mono tabular-nums text-ink">
                      {p.t[6][0]}°F / {p.t[0][1]}°F
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-muted">Activities</td>
                  {selectedParks.map((p) => (
                    <td key={p.id} className="px-4 py-3 text-ink">
                      {allActivities
                        .filter((a) => p.acts.includes(a))
                        .map((a) => ACTIVITY_META[a].label)
                        .join(' · ') || '—'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="px-4 py-3 align-top font-medium text-muted">Notes</td>
                  {selectedParks.map((p) => (
                    <td key={p.id} className="px-4 py-3 align-top leading-relaxed text-muted">
                      {p.notes || '—'}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
