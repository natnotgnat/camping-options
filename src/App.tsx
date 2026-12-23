import { useEffect, useMemo, useState } from 'react';
import {
  Compass,
  Download,
  GitCompareArrows,
  Map as MapIcon,
  Moon,
  Plus,
  RotateCcw,
  Search,
  Star,
  Sun,
  Table2,
} from 'lucide-react';
import type {
  ActivityKey,
  FilterState,
  Park,
  PriceTier,
  Region,
  RigProfile,
  StateCode,
  TripQuery,
  UserParkMeta,
} from './types/park';
import { ACTIVITY_META, MONTHS, PARKS } from './data/parks';
import {
  classifyTemp,
  countGoodMonths,
  exportParksCsv,
  filterAndSortParks,
  formatDrive,
  isParkOpen,
} from './utils/climate';
import { DEFAULT_RIG_PRESETS, getUpcomingFridayIso } from './utils/booking';
import { FindSpotView } from './components/FindSpotView';
import { MatrixView } from './components/MatrixView';
import { MapView } from './components/MapView';
import { MonthFinderView } from './components/MonthFinderView';
import { CompareView } from './components/CompareView';
import { SavedView } from './components/SavedView';
import { AddParkModal } from './components/AddParkModal';

type ViewKey = 'find' | 'matrix' | 'map' | 'month' | 'compare' | 'saved';

const DEFAULT_FILTERS: FilterState = {
  search: '',
  state: '',
  region: '',
  maxDrive: 5,
  activity: '',
  hookup: '',
  type: '',
  rvlen: 0,
  price: '',
  openInMonth: null,
  hideClosed: false,
  withinTemp: false,
  sortBy: 'season',
  sortDir: 'desc',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function App() {
  const savedPrefs = useMemo(
    () =>
      readStorage<{ maxH?: number; minL?: number; theme?: 'light' | 'dark' }>(
        'rv_prefs',
        {}
      ),
    []
  );

  const [view, setView] = useState<ViewKey>('find');
  const [maxH, setMaxH] = useState<number>(savedPrefs.maxH ?? 85);
  const [minL, setMinL] = useState<number>(savedPrefs.minL ?? 40);
  const [dark, setDark] = useState<boolean>(() => {
    if (savedPrefs.theme) return savedPrefs.theme === 'dark';
    return (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    );
  });

  const [customParks, setCustomParks] = useState<Park[]>(() =>
    readStorage<Park[]>('rv_custom_parks', [])
  );
  const [customRigs, setCustomRigs] = useState<RigProfile[]>(() =>
    readStorage<RigProfile[]>('rv_custom_rigs', [])
  );
  const [tripQuery, setTripQuery] = useState<TripQuery>(() =>
    readStorage<TripQuery>('rv_trip_query', {
      mode: 'dates',
      checkIn: getUpcomingFridayIso(0),
      nights: 2,
      month: new Date().getMonth(),
      activities: [],
      maxDrive: 5,
      activeRigId: 'any',
      hideClosed: false,
    })
  );
  const [userMeta, setUserMeta] = useState<Record<number, UserParkMeta>>(() =>
    readStorage<Record<number, UserParkMeta>>('rv_user_meta', {})
  );
  const [compareIds, setCompareIds] = useState<number[]>(() =>
    readStorage<number[]>('rv_compare_ids', [1, 18])
  );

  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [tempMode, setTempMode] = useState<'actual' | 'delta'>('actual');
  const [hlMonth, setHlMonth] = useState<number | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [mapFocusId, setMapFocusId] = useState<number | null>(null);
  const [mapMonth, setMapMonth] = useState<number | null>(null);
  const [finderMonth, setFinderMonth] = useState<number>(() => new Date().getMonth());
  const [showAddModal, setShowAddModal] = useState(false);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  // Listen for Google Maps quota/auth exhaustion events
  useEffect(() => {
    const onQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  // Sync theme class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  // Persist user preferences
  useEffect(() => {
    try {
      localStorage.setItem(
        'rv_prefs',
        JSON.stringify({ maxH, minL, theme: dark ? 'dark' : 'light' })
      );
    } catch {
      // Ignore storage errors
    }
  }, [maxH, minL, dark]);

  useEffect(() => {
    try {
      localStorage.setItem('rv_custom_parks', JSON.stringify(customParks));
    } catch {
      // Ignore storage errors
    }
  }, [customParks]);

  useEffect(() => {
    try {
      localStorage.setItem('rv_user_meta', JSON.stringify(userMeta));
    } catch {
      // Ignore storage errors
    }
  }, [userMeta]);

  useEffect(() => {
    try {
      localStorage.setItem('rv_custom_rigs', JSON.stringify(customRigs));
    } catch {
      // Ignore storage errors
    }
  }, [customRigs]);

  useEffect(() => {
    try {
      localStorage.setItem('rv_trip_query', JSON.stringify(tripQuery));
    } catch {
      // Ignore storage errors
    }
  }, [tripQuery]);

  useEffect(() => {
    try {
      localStorage.setItem('rv_compare_ids', JSON.stringify(compareIds));
    } catch {
      // Ignore storage errors
    }
  }, [compareIds]);

  const allParks = useMemo(() => [...PARKS, ...customParks], [customParks]);
  const rigPresets = useMemo(
    () => [...DEFAULT_RIG_PRESETS, ...customRigs],
    [customRigs]
  );

  const filteredParks = useMemo(
    () => filterAndSortParks(allParks, filters, maxH, minL, hlMonth),
    [allParks, filters, maxH, minL, hlMonth]
  );

  const stats = useMemo(() => {
    const items = filteredParks.filter((p) => !p.isHome);
    if (!items.length) return { count: 0, avgGood: 0, topPark: null as Park | null };
    const totalGood = items.reduce(
      (sum, p) => sum + countGoodMonths(p, maxH, minL),
      0
    );
    const topPark = items.reduce((best, curr) => {
      const bGood = countGoodMonths(best, maxH, minL);
      const cGood = countGoodMonths(curr, maxH, minL);
      if (cGood !== bGood) return cGood > bGood ? curr : best;
      return curr.drive < best.drive ? curr : best;
    }, items[0]);
    return {
      count: items.length,
      avgGood: Math.round((totalGood / items.length) * 10) / 10,
      topPark,
    };
  }, [filteredParks, maxH, minL]);

  const savedCount = useMemo(() => {
    return allParks.filter(
      (p) =>
        !p.isHome &&
        (userMeta[p.id]?.favorite ||
          userMeta[p.id]?.visited ||
          userMeta[p.id]?.personalNote?.trim() ||
          p.isCustom)
    ).length;
  }, [allParks, userMeta]);

  const activeFilterCount = useMemo(() => {
    let n = 0;
    if (filters.search.trim()) n++;
    if (filters.state) n++;
    if (filters.region) n++;
    if (filters.maxDrive !== 5) n++;
    if (filters.activity) n++;
    if (filters.hookup) n++;
    if (filters.type) n++;
    if (filters.rvlen > 0) n++;
    if (filters.price) n++;
    if (filters.openInMonth !== null) n++;
    if (filters.hideClosed) n++;
    if (filters.withinTemp) n++;
    return n;
  }, [filters]);

  const handleSortHeader = (col: FilterState['sortBy']) => {
    setFilters((prev) => {
      if (prev.sortBy === col) {
        return { ...prev, sortDir: prev.sortDir === 'asc' ? 'desc' : 'asc' };
      }
      return {
        ...prev,
        sortBy: col,
        sortDir: col === 'season' ? 'desc' : 'asc',
      };
    });
  };

  const handleToggleFavorite = (id: number) => {
    setUserMeta((prev) => ({
      ...prev,
      [id]: { ...prev[id], favorite: !prev[id]?.favorite },
    }));
  };

  const handleToggleVisited = (id: number) => {
    setUserMeta((prev) => ({
      ...prev,
      [id]: { ...prev[id], visited: !prev[id]?.visited },
    }));
  };

  const handleSaveNote = (id: number, note: string) => {
    setUserMeta((prev) => ({
      ...prev,
      [id]: { ...prev[id], personalNote: note },
    }));
  };

  const handleToggleCompare = (id: number) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 4) return prev;
      return [...prev, id];
    });
  };

  const handleAddCustomPark = (park: Park) => {
    setCustomParks((prev) => [...prev, park]);
    setSelectedId(park.id);
    setView('matrix');
  };

  const handleDeleteCustomPark = (id: number) => {
    setCustomParks((prev) => prev.filter((p) => p.id !== id));
    setCompareIds((prev) => prev.filter((cid) => cid !== id));
    if (selectedId === id) setSelectedId(null);
  };

  const handleSaveRigPreset = (rig: RigProfile) => {
    setCustomRigs((prev) => [...prev, rig]);
  };

  const handleDeleteRigPreset = (id: string) => {
    setCustomRigs((prev) => prev.filter((r) => r.id !== id));
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setHlMonth(null);
    setSelectedId(null);
  };

  const handleInspectPark = (id: number) => {
    setSelectedId(id);
    setView('matrix');
  };

  const handleViewOnMap = (id: number) => {
    setMapFocusId(id);
    setView('map');
  };

  const idealNowCount = useMemo(() => {
    const mi = new Date().getMonth();
    return filteredParks.filter(
      (p) => !p.isHome && isParkOpen(p, mi) && classifyTemp(p.t[mi][0], p.t[mi][1], maxH, minL) === 'ideal'
    ).length;
  }, [filteredParks, maxH, minL]);

  const navItems: { key: ViewKey; label: string }[] = [
    { key: 'find', label: 'Find a Spot' },
    { key: 'matrix', label: 'Matrix' },
    { key: 'map', label: 'Map' },
    { key: 'month', label: 'By Month' },
    { key: 'compare', label: `Compare (${compareIds.length})` },
    { key: 'saved', label: `Saved (${savedCount})` },
  ];

  const mobileNavItems: {
    key: ViewKey;
    label: string;
    icon: typeof Compass;
    badge?: number;
  }[] = [
    { key: 'find', label: 'Find', icon: Compass },
    { key: 'map', label: 'Map', icon: MapIcon },
    { key: 'matrix', label: 'Matrix', icon: Table2 },
    { key: 'compare', label: 'Compare', icon: GitCompareArrows, badge: compareIds.length },
    { key: 'saved', label: 'Saved', icon: Star, badge: savedCount },
  ];

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {quotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Top Bar: Clean 3-zone desktop header, compact phone header */}
      <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-[1380px] items-center justify-between gap-4 px-4 md:gap-8 md:px-6">
          <button
            type="button"
            onClick={() => setView('find')}
            className="font-display text-lg font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 cursor-pointer"
          >
            RV Camping Planner
          </button>

          <nav
            aria-label="Primary views"
            className="hidden md:flex md:items-center md:gap-5"
          >
            {navItems.map((item) => {
              const active = view === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setView(item.key)}
                  className={`border-b-2 px-1 py-4 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'border-forest text-ink'
                      : 'border-transparent text-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setDark((v) => !v)}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-canvas text-muted hover:bg-subtle hover:text-ink shrink-0 cursor-pointer md:hidden"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              aria-label="Add campground"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-forest px-3 text-xs font-semibold text-forest-ink hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer transition-opacity md:px-3.5 md:text-sm"
            >
              <Plus className="h-4 w-4 md:hidden" />
              <span className="hidden sm:inline">Add campground</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1380px] space-y-4 px-4 pt-4 pb-24 md:px-6 md:py-5 md:pb-8">
        {/* Compact page context + utility actions */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-2xl font-semibold tracking-tight text-ink md:text-[26px]">
              {view === 'find'
                ? 'Find a camping spot'
                : view === 'map'
                ? 'Campground map'
                : view === 'month'
                ? 'Best campgrounds by month'
                : view === 'compare'
                ? 'Compare campgrounds'
                : view === 'saved'
                ? 'Saved & visited'
                : 'Climate matrix'}
            </h1>
            <p className="mt-0.5 text-sm text-muted">
              From Durham, NC · Electric &amp; full-hookup spots within ~5 hours
            </p>
          </div>
          <div className="hidden items-center gap-2 shrink-0 md:flex">
            <button
              type="button"
              onClick={() => exportParksCsv(filteredParks, maxH, minL)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-xs font-medium text-ink hover:bg-subtle whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={() => setDark((v) => !v)}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-muted hover:bg-subtle hover:text-ink shrink-0 cursor-pointer"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Comfort Sliders & Filters */}
        {(view === 'matrix' || view === 'map' || view === 'month') && (
          <section
            aria-label="Climate thresholds and filters"
            className="space-y-3 rounded-xl border border-line bg-surface p-4"
          >
            {/* Row 1: Threshold sliders + search */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <div className="min-w-[210px]">
                  <label
                    htmlFor="ac-limit"
                    className="flex items-center justify-between text-xs text-muted"
                  >
                    <span>AC limit (avg high max)</span>
                    <span className="font-mono font-semibold tabular-nums text-warm">
                      {maxH}°F
                    </span>
                  </label>
                  <input
                    id="ac-limit"
                    type="range"
                    min={75}
                    max={100}
                    step={1}
                    value={maxH}
                    onChange={(e) => setMaxH(Number(e.target.value))}
                    className="range-warm mt-1.5 w-full cursor-pointer"
                  />
                </div>

                <div className="min-w-[210px]">
                  <label
                    htmlFor="heat-limit"
                    className="flex items-center justify-between text-xs text-muted"
                  >
                    <span>Heat limit (avg low min)</span>
                    <span className="font-mono font-semibold tabular-nums text-cool">
                      {minL}°F
                    </span>
                  </label>
                  <input
                    id="heat-limit"
                    type="range"
                    min={20}
                    max={55}
                    step={1}
                    value={minL}
                    onChange={(e) => setMinL(Number(e.target.value))}
                    className="range-cool mt-1.5 w-full cursor-pointer"
                  />
                </div>
              </div>

              <div className="relative w-full lg:max-w-[280px]">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-faint" />
                <input
                  type="search"
                  value={filters.search}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, search: e.target.value }))
                  }
                  placeholder="Search parks, regions, notes..."
                  aria-label="Search campgrounds"
                  className="h-9 w-full rounded-lg border border-line bg-canvas pl-8 pr-3 text-xs text-ink placeholder:text-faint focus:border-ink/40 focus:outline-none"
                />
              </div>
            </div>

            {/* Row 2: Filters */}
            <div className="flex flex-wrap items-center gap-2 border-t border-line-soft pt-3">
              <select
                aria-label="Filter by state"
                value={filters.state}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    state: e.target.value as '' | StateCode,
                  }))
                }
                className="h-8 rounded-md border border-line bg-canvas px-2 text-xs text-ink cursor-pointer"
              >
                <option value="">All states</option>
                <option value="NC">NC</option>
                <option value="VA">VA</option>
                <option value="SC">SC</option>
                <option value="TN">TN</option>
                <option value="WV">WV</option>
                <option value="GA">GA</option>
                <option value="MD">MD</option>
              </select>

              <select
                aria-label="Filter by region"
                value={filters.region}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    region: e.target.value as '' | Region,
                  }))
                }
                className="h-8 rounded-md border border-line bg-canvas px-2 text-xs text-ink cursor-pointer"
              >
                <option value="">All regions</option>
                <option value="Mountains">Mountains</option>
                <option value="Foothills">Foothills</option>
                <option value="Piedmont">Piedmont</option>
                <option value="Coastal Plain">Coastal Plain</option>
                <option value="Coast">Coast</option>
              </select>

              <select
                aria-label="Filter by max drive time"
                value={filters.maxDrive}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    maxDrive: Number(e.target.value),
                  }))
                }
                className="h-8 rounded-md border border-line bg-canvas px-2 text-xs text-ink cursor-pointer"
              >
                <option value={5}>Drive: ≤ 5h</option>
                <option value={1}>≤ 1h</option>
                <option value={1.5}>≤ 1.5h</option>
                <option value={2}>≤ 2h</option>
                <option value={2.5}>≤ 2.5h</option>
                <option value={3}>≤ 3h</option>
                <option value={4}>≤ 4h</option>
                <option value={12}>Any distance</option>
              </select>

              <select
                aria-label="Filter by activity"
                value={filters.activity}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    activity: e.target.value as '' | ActivityKey,
                  }))
                }
                className="h-8 rounded-md border border-line bg-canvas px-2 text-xs text-ink cursor-pointer"
              >
                <option value="">All activities</option>
                {(Object.keys(ACTIVITY_META) as ActivityKey[]).map((key) => (
                  <option key={key} value={key}>
                    {ACTIVITY_META[key].label}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by hookup type"
                value={filters.hookup}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    hookup: e.target.value as FilterState['hookup'],
                  }))
                }
                className="h-8 rounded-md border border-line bg-canvas px-2 text-xs text-ink cursor-pointer"
              >
                <option value="">No hookup</option>
                <option value="ok">Electric + water</option>
                <option value="full">Full hookup</option>
              </select>

              <select
                aria-label="Filter by campground type"
                value={filters.type}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    type: e.target.value as FilterState['type'],
                  }))
                }
                className="h-8 rounded-md border border-line bg-canvas px-2 text-xs text-ink cursor-pointer"
              >
                <option value="">All types</option>
                <option value="state">State &amp; NPS only</option>
                <option value="private">Private + Jellystone</option>
                <option value="jellystone">Jellystone only</option>
              </select>

              <select
                aria-label="Filter by price tier"
                value={filters.price}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    price: e.target.value as '' | PriceTier,
                  }))
                }
                className="h-8 rounded-md border border-line bg-canvas px-2 text-xs text-ink cursor-pointer"
              >
                <option value="">All prices</option>
                <option value="$">$ (State / NPS)</option>
                <option value="$$">$$ (Private)</option>
                <option value="$$$">$$$ (Resort)</option>
              </select>

              <select
                aria-label="Filter by RV length"
                value={filters.rvlen}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    rvlen: Number(e.target.value),
                  }))
                }
                className="h-8 rounded-md border border-line bg-canvas px-2 text-xs text-ink cursor-pointer"
              >
                <option value={0}>Any RV size</option>
                <option value={30}>≤ 30 ft fits</option>
                <option value={35}>≤ 35 ft fits</option>
                <option value={40}>≤ 40 ft fits</option>
              </select>

              <select
                aria-label="Filter by open month"
                value={filters.openInMonth === null ? '' : String(filters.openInMonth)}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    openInMonth: e.target.value === '' ? null : Number(e.target.value),
                  }))
                }
                className="h-8 rounded-md border border-line bg-canvas px-2 text-xs text-ink cursor-pointer"
              >
                <option value="">Open any month</option>
                {MONTHS.map((m, i) => (
                  <option key={m} value={i}>
                    Open in {m}
                  </option>
                ))}
              </select>

              <label className="inline-flex h-8 items-center gap-1.5 px-1.5 text-xs text-muted cursor-pointer whitespace-nowrap">
                <input
                  type="checkbox"
                  checked={filters.hideClosed}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      hideClosed: e.target.checked,
                    }))
                  }
                  className="rounded border-line accent-ink"
                />
                Hide closed
              </label>

              <label
                className="inline-flex h-8 items-center gap-1.5 px-1.5 text-xs text-muted cursor-pointer whitespace-nowrap"
                title={
                  (filters.openInMonth ?? hlMonth) !== null
                    ? `Only show parks ≤ ${maxH}°F high and ≥ ${minL}°F low in ${
                        MONTHS[(filters.openInMonth ?? hlMonth)!]
                      }`
                    : `Only show parks with at least 1 month ≤ ${maxH}°F high and ≥ ${minL}°F low`
                }
              >
                <input
                  type="checkbox"
                  checked={Boolean(filters.withinTemp)}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      withinTemp: e.target.checked,
                    }))
                  }
                  className="rounded border-line accent-ink"
                />
                Within {maxH}°/{minL}°
                {(filters.openInMonth ?? hlMonth) !== null
                  ? ` (${MONTHS[(filters.openInMonth ?? hlMonth)!]})`
                  : ''}
              </label>

              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="ml-auto inline-flex h-8 items-center gap-1 rounded-md border border-line px-2.5 text-xs font-medium text-muted hover:bg-subtle hover:text-ink whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset ({activeFilterCount})
                </button>
              )}
            </div>

            {/* Quiet inline summary line */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line-soft pt-2.5 text-xs text-muted">
              <span>
                <span className="font-mono font-semibold tabular-nums text-ink">
                  {stats.count}
                </span>{' '}
                campgrounds shown
              </span>
              <span aria-hidden="true" className="text-line">·</span>
              <span>
                Avg{' '}
                <span className="font-mono font-semibold tabular-nums text-ink">
                  {stats.avgGood}
                </span>{' '}
                comfortable months
              </span>
              <span aria-hidden="true" className="text-line">·</span>
              <span>
                <span className="font-mono font-semibold tabular-nums text-ink">
                  {idealNowCount}
                </span>{' '}
                ideal in {MONTHS[new Date().getMonth()]}
              </span>
              {stats.topPark && (
                <>
                  <span aria-hidden="true" className="text-line">·</span>
                  <span>
                    Longest season:{' '}
                    <button
                      type="button"
                      onClick={() => handleInspectPark(stats.topPark!.id)}
                      className="font-medium text-ink underline decoration-line underline-offset-2 hover:decoration-ink cursor-pointer"
                    >
                      {stats.topPark.name}
                    </button>{' '}
                    <span className="font-mono tabular-nums text-faint">
                      ({countGoodMonths(stats.topPark, maxH, minL)} mo, {formatDrive(stats.topPark.drive)})
                    </span>
                  </span>
                </>
              )}
            </div>
          </section>
        )}

        {/* Active View */}
        {view === 'find' && (
          <FindSpotView
            allParks={allParks}
            query={tripQuery}
            onQueryChange={setTripQuery}
            rigPresets={rigPresets}
            onSaveRigPreset={handleSaveRigPreset}
            onDeleteRigPreset={handleDeleteRigPreset}
            maxH={maxH}
            minL={minL}
            onMaxHChange={setMaxH}
            onMinLChange={setMinL}
            userMeta={userMeta}
            onToggleFavorite={handleToggleFavorite}
            onInspectPark={handleInspectPark}
            onViewOnMap={handleViewOnMap}
            dark={dark}
          />
        )}

        {view === 'matrix' && (
          <MatrixView
            parks={filteredParks}
            allParksCount={allParks.length}
            maxH={maxH}
            minL={minL}
            tempMode={tempMode}
            onTempModeChange={setTempMode}
            hlMonth={hlMonth}
            onHlMonthChange={setHlMonth}
            selectedId={selectedId}
            onSelectPark={setSelectedId}
            sortBy={filters.sortBy}
            sortDir={filters.sortDir}
            onSortChange={handleSortHeader}
            userMeta={userMeta}
            compareIds={compareIds}
            onToggleFavorite={handleToggleFavorite}
            onToggleVisited={handleToggleVisited}
            onSaveNote={handleSaveNote}
            onToggleCompare={handleToggleCompare}
            onViewOnMap={handleViewOnMap}
            onDeleteCustom={handleDeleteCustomPark}
            onResetFilters={handleResetFilters}
            dark={dark}
            defaultCheckIn={tripQuery.mode === 'dates' ? tripQuery.checkIn : undefined}
            defaultNights={tripQuery.mode === 'dates' ? tripQuery.nights : 2}
            defaultMinRvLength={
              rigPresets.find((r) => r.id === tripQuery.activeRigId)?.maxLengthFt || 0
            }
            defaultHookupPref={
              rigPresets.find((r) => r.id === tripQuery.activeRigId)?.hookupPref || ''
            }
          />
        )}

        {view === 'map' && (
          <MapView
            parks={filteredParks}
            maxH={maxH}
            minL={minL}
            monthIndex={mapMonth}
            onMonthChange={setMapMonth}
            focusParkId={mapFocusId}
            onFocusParkChange={setMapFocusId}
            userMeta={userMeta}
            onToggleFavorite={handleToggleFavorite}
            onInspectPark={handleInspectPark}
            dark={dark}
          />
        )}

        {view === 'month' && (
          <MonthFinderView
            parks={filteredParks}
            monthIndex={finderMonth}
            onMonthChange={setFinderMonth}
            maxH={maxH}
            minL={minL}
            userMeta={userMeta}
            onToggleFavorite={handleToggleFavorite}
            onInspectPark={handleInspectPark}
          />
        )}

        {view === 'compare' && (
          <CompareView
            allParks={allParks}
            compareIds={compareIds}
            maxH={maxH}
            minL={minL}
            dark={dark}
            onRemoveCompare={(id) =>
              setCompareIds((prev) => prev.filter((item) => item !== id))
            }
            onAddCompare={handleToggleCompare}
            onClearCompare={() => setCompareIds([])}
          />
        )}

        {view === 'saved' && (
          <SavedView
            allParks={allParks}
            userMeta={userMeta}
            maxH={maxH}
            minL={minL}
            onToggleFavorite={handleToggleFavorite}
            onToggleVisited={handleToggleVisited}
            onDeleteCustom={handleDeleteCustomPark}
            onInspectPark={handleInspectPark}
            onOpenAddModal={() => setShowAddModal(true)}
          />
        )}

        {/* Quiet Data Notes Footer */}
        <footer className="border-t border-line-soft pt-4 pb-6 text-[11px] leading-relaxed text-faint">
          <p>
            Climate normals: NOAA 1991–2020 station data across all parks in NC, VA, SC, TN, WV, GA, and MD · State Parks link to official state portals, federal campgrounds link to Recreation.gov, and private parks can be searched via Google Maps with automatic NOAA weather matching.
          </p>
          <p className="mt-1">
            Verify western NC mountain campground status before booking — Hurricane Helene (Sept 2024) recovery is ongoing.
          </p>
        </footer>
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 backdrop-blur md:hidden"
      >
        <div className="grid h-16 grid-cols-5 items-stretch">
          {mobileNavItems.map(({ key, label, icon: Icon, badge }) => {
            const active = view === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setView(key)}
                className={`relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium cursor-pointer transition-colors ${
                  active ? 'text-forest' : 'text-muted'
                }`}
              >
                <div className="relative">
                  <Icon className="h-5 w-5" />
                  {typeof badge === 'number' && badge > 0 && (
                    <span className="absolute -right-2 -top-1 min-w-[16px] rounded-full bg-forest px-1 text-center text-[10px] font-semibold leading-4 text-forest-ink tabular-nums">
                      {badge}
                    </span>
                  )}
                </div>
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {showAddModal && (
        <AddParkModal
          existingParks={allParks}
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddCustomPark}
        />
      )}
    </div>
  );
}

export default App;
