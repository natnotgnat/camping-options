import { useState } from 'react';
import { X } from 'lucide-react';
import type {
  ActivityKey,
  HookupType,
  Park,
  ParkCategory,
  PriceTier,
  Region,
  StateCode,
} from '../types/park';
import { ACTIVITY_META, DURHAM_HOME, MONTHS } from '../data/parks';
import { RidbDiscoveryPanel } from './RidbDiscoveryPanel';
import { GooglePlacesDiscoveryPanel } from './GooglePlacesDiscoveryPanel';

interface AddParkModalProps {
  existingParks: Park[];
  onClose: () => void;
  onAdd: (park: Park) => void;
}

const REGIONS: Region[] = [
  'Mountains',
  'Foothills',
  'Piedmont',
  'Coastal Plain',
  'Coast',
];

const REGION_OFFSET: Record<Region, number> = {
  Mountains: -9,
  Foothills: -3,
  Piedmont: 0,
  'Coastal Plain': 2,
  Coast: 2,
};

const ALL_ACTIVITIES = Object.keys(ACTIVITY_META) as ActivityKey[];

export function AddParkModal({ existingParks, onClose, onAdd }: AddParkModalProps) {
  const [tab, setTab] = useState<'google' | 'ridb' | 'manual'>('google');
  const [name, setName] = useState('');
  const [state, setState] = useState<StateCode>('NC');
  const [region, setRegion] = useState<Region>('Mountains');
  const [drive, setDrive] = useState('2.5');
  const [hookup, setHookup] = useState<HookupType>('full');
  const [type, setType] = useState<ParkCategory>('private');
  const [price, setPrice] = useState<PriceTier>('$$');
  const [rvmax, setRvmax] = useState('45');
  const [seasonMode, setSeasonMode] = useState<'year' | 'custom'>('year');
  const [seasonStart, setSeasonStart] = useState(4);
  const [seasonEnd, setSeasonEnd] = useState(10);
  const [acts, setActs] = useState<ActivityKey[]>(['hike', 'fish']);
  const [tempOffset, setTempOffset] = useState(REGION_OFFSET.Mountains);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const handleRegionChange = (next: Region) => {
    setRegion(next);
    setTempOffset(REGION_OFFSET[next]);
  };

  const toggleAct = (a: ActivityKey) => {
    setActs((prev) =>
      prev.includes(a) ? prev.filter((item) => item !== a) : [...prev, a]
    );
  };

  const previewTemps: [number, number][] = DURHAM_HOME.t.map(([h, l]) => [
    h + tempOffset,
    l + tempOffset,
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Enter a campground name.');
      return;
    }
    const driveNum = Number(drive);
    if (!Number.isFinite(driveNum) || driveNum <= 0 || driveNum > 12) {
      setError('Enter a drive time between 0.1 and 12 hours.');
      return;
    }

    const park: Park = {
      id: Date.now(),
      name: trimmed,
      state,
      region,
      drive: Math.round(driveNum * 10) / 10,
      hookup,
      type,
      price,
      rvmax: Math.max(0, Number(rvmax) || 0),
      season:
        seasonMode === 'year'
          ? 'year'
          : [Math.min(seasonStart, seasonEnd), Math.max(seasonStart, seasonEnd)],
      t: previewTemps,
      acts,
      notes: notes.trim() || `Added manually with ${tempOffset >= 0 ? '+' : ''}${tempOffset}°F offset from Durham normals.`,
      isCustom: true,
    };

    onAdd(park);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-park-title"
    >
      <div
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border border-line bg-surface p-5 md:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-line-soft pb-3">
          <div>
            <h2 id="add-park-title" className="font-display text-xl font-semibold text-ink">
              Add campground
            </h2>
            <p className="text-xs text-muted">
              Search Google Maps for private RV parks, browse Recreation.gov, or add a spot manually.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted hover:bg-subtle hover:text-ink cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-1 rounded-lg border border-line bg-canvas p-1 text-xs sm:text-sm">
          <button
            type="button"
            onClick={() => setTab('google')}
            className={`h-9 rounded-md font-medium transition-colors cursor-pointer ${
              tab === 'google'
                ? 'bg-surface text-ink shadow-xs'
                : 'text-muted hover:text-ink'
            }`}
          >
            Google Maps
          </button>
          <button
            type="button"
            onClick={() => setTab('ridb')}
            className={`h-9 rounded-md font-medium transition-colors cursor-pointer ${
              tab === 'ridb'
                ? 'bg-surface text-ink shadow-xs'
                : 'text-muted hover:text-ink'
            }`}
          >
            Recreation.gov
          </button>
          <button
            type="button"
            onClick={() => setTab('manual')}
            className={`h-9 rounded-md font-medium transition-colors cursor-pointer ${
              tab === 'manual'
                ? 'bg-surface text-ink shadow-xs'
                : 'text-muted hover:text-ink'
            }`}
          >
            Add manually
          </button>
        </div>

        {tab === 'google' ? (
          <GooglePlacesDiscoveryPanel
            existingParks={existingParks}
            onAddPark={onAdd}
            onDone={onClose}
          />
        ) : tab === 'ridb' ? (
          <RidbDiscoveryPanel
            existingParks={existingParks}
            onAddPark={onAdd}
          />
        ) : (
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label htmlFor="custom-name" className="block text-xs font-medium text-ink">
              Campground name
            </label>
            <input
              id="custom-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError('');
              }}
              placeholder="e.g., Grayson Highlands SP"
              className="mt-1 h-10 w-full rounded-lg border border-line bg-canvas px-3 text-sm text-ink placeholder:text-faint focus:border-ink/40 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div>
              <label htmlFor="custom-state" className="block text-xs font-medium text-ink">
                State
              </label>
              <select
                id="custom-state"
                value={state}
                onChange={(e) => setState(e.target.value as StateCode)}
                className="mt-1 h-10 w-full rounded-lg border border-line bg-canvas px-2.5 text-sm text-ink"
              >
                <option value="NC">NC</option>
                <option value="VA">VA</option>
                <option value="SC">SC</option>
                <option value="TN">TN</option>
                <option value="WV">WV</option>
                <option value="GA">GA</option>
                <option value="MD">MD</option>
              </select>
            </div>
            <div>
              <label htmlFor="custom-region" className="block text-xs font-medium text-ink">
                Region
              </label>
              <select
                id="custom-region"
                value={region}
                onChange={(e) => handleRegionChange(e.target.value as Region)}
                className="mt-1 h-10 w-full rounded-lg border border-line bg-canvas px-2.5 text-sm text-ink"
              >
                {REGIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="custom-drive" className="block text-xs font-medium text-ink">
                Drive (hours)
              </label>
              <input
                id="custom-drive"
                type="number"
                step="0.1"
                min="0.1"
                max="12"
                value={drive}
                onChange={(e) => setDrive(e.target.value)}
                className="mt-1 h-10 w-full rounded-lg border border-line bg-canvas px-3 font-mono text-sm tabular-nums text-ink"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div>
              <label htmlFor="custom-type" className="block text-xs font-medium text-ink">
                Type
              </label>
              <select
                id="custom-type"
                value={type}
                onChange={(e) => setType(e.target.value as ParkCategory)}
                className="mt-1 h-10 w-full rounded-lg border border-line bg-canvas px-2 text-sm text-ink"
              >
                <option value="state">State park</option>
                <option value="nps">NPS</option>
                <option value="private">Private</option>
                <option value="jellystone">Jellystone</option>
              </select>
            </div>
            <div>
              <label htmlFor="custom-hookup" className="block text-xs font-medium text-ink">
                Hookups
              </label>
              <select
                id="custom-hookup"
                value={hookup}
                onChange={(e) => setHookup(e.target.value as HookupType)}
                className="mt-1 h-10 w-full rounded-lg border border-line bg-canvas px-2 text-sm text-ink"
              >
                <option value="lim">No hookup</option>
                <option value="elec">Electric + water</option>
                <option value="full">Full hookup</option>
              </select>
            </div>
            <div>
              <label htmlFor="custom-price" className="block text-xs font-medium text-ink">
                Price tier
              </label>
              <select
                id="custom-price"
                value={price}
                onChange={(e) => setPrice(e.target.value as PriceTier)}
                className="mt-1 h-10 w-full rounded-lg border border-line bg-canvas px-2 text-sm text-ink"
              >
                <option value="$">$</option>
                <option value="$$">$$</option>
                <option value="$$$">$$$</option>
              </select>
            </div>
            <div>
              <label htmlFor="custom-rvmax" className="block text-xs font-medium text-ink">
                Max RV (ft)
              </label>
              <input
                id="custom-rvmax"
                type="number"
                min="0"
                max="100"
                value={rvmax}
                onChange={(e) => setRvmax(e.target.value)}
                className="mt-1 h-10 w-full rounded-lg border border-line bg-canvas px-2.5 font-mono text-sm tabular-nums text-ink"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <span className="block text-xs font-medium text-ink">Season</span>
              <div className="mt-1 flex items-center gap-2">
                <select
                  value={seasonMode}
                  onChange={(e) => setSeasonMode(e.target.value as 'year' | 'custom')}
                  aria-label="Season schedule"
                  className="h-9 rounded-lg border border-line bg-canvas px-2.5 text-xs text-ink"
                >
                  <option value="year">Year-round</option>
                  <option value="custom">Seasonal</option>
                </select>
                {seasonMode === 'custom' && (
                  <>
                    <select
                      value={seasonStart}
                      onChange={(e) => setSeasonStart(Number(e.target.value))}
                      aria-label="Opening month"
                      className="h-9 rounded-lg border border-line bg-canvas px-2 text-xs text-ink"
                    >
                      {MONTHS.map((m, i) => (
                        <option key={m} value={i + 1}>
                          {m}
                        </option>
                      ))}
                    </select>
                    <span className="text-xs text-faint">to</span>
                    <select
                      value={seasonEnd}
                      onChange={(e) => setSeasonEnd(Number(e.target.value))}
                      aria-label="Closing month"
                      className="h-9 rounded-lg border border-line bg-canvas px-2 text-xs text-ink"
                    >
                      {MONTHS.map((m, i) => (
                        <option key={m} value={i + 1}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="custom-offset" className="block text-xs font-medium text-ink">
                Temp estimate vs. Durham:{' '}
                <span className="font-mono tabular-nums">
                  {tempOffset >= 0 ? `+${tempOffset}` : tempOffset}°F
                </span>
              </label>
              <input
                id="custom-offset"
                type="range"
                min={-16}
                max={8}
                step={1}
                value={tempOffset}
                onChange={(e) => setTempOffset(Number(e.target.value))}
                className="mt-2.5 w-full range-cool"
              />
              <p className="mt-0.5 text-[11px] text-faint tabular-nums">
                Est. July {previewTemps[6][0]}°/{previewTemps[6][1]}° · Jan {previewTemps[0][0]}°/
                {previewTemps[0][1]}°
              </p>
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-ink">Activities</span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {ALL_ACTIVITIES.map((a) => {
                const active = acts.includes(a);
                return (
                  <button
                    key={a}
                    type="button"
                    onClick={() => toggleAct(a)}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-ink bg-ink text-surface'
                        : 'border-line bg-canvas text-muted hover:text-ink'
                    }`}
                  >
                    {ACTIVITY_META[a].short}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="custom-notes" className="block text-xs font-medium text-ink">
              Notes
            </label>
            <textarea
              id="custom-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Site tips, water access, booking link details..."
              className="mt-1 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink placeholder:text-faint focus:border-ink/40 focus:outline-none"
            />
          </div>

          {error && <p className="text-xs font-medium text-red-600 dark:text-red-400">{error}</p>}

          <div className="flex justify-end gap-2 border-t border-line-soft pt-3">
            <button
              type="button"
              onClick={onClose}
              className="h-9 rounded-lg border border-line px-4 text-xs font-medium text-muted hover:bg-subtle hover:text-ink cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-10 rounded-lg bg-forest px-4 text-sm font-semibold text-forest-ink hover:opacity-90 cursor-pointer"
            >
              Save campground
            </button>
          </div>
        </form>
        )}
      </div>
    </div>
  );
}
