export type StateCode = 'NC' | 'VA' | 'SC';

export type Region =
  | 'Mountains'
  | 'Foothills'
  | 'Piedmont'
  | 'Coastal Plain'
  | 'Coast';

export type HookupType = 'full' | 'elec' | 'lim';

export type ParkCategory = 'state' | 'nps' | 'private' | 'jellystone';

export type PriceTier = '$' | '$$' | '$$$';

export type ActivityKey =
  | 'hike'
  | 'swim'
  | 'fish'
  | 'kayak'
  | 'boat'
  | 'bike'
  | 'beach'
  | 'bird'
  | 'waterfall'
  | 'horse'
  | 'trout';

export type ComfortLevel =
  | 'veryHot'
  | 'hot'
  | 'ideal'
  | 'marginal'
  | 'cold'
  | 'veryCold';

export interface MonthlyTemp {
  high: number;
  low: number;
}

export interface Park {
  id: number;
  name: string;
  state: StateCode;
  region: Region;
  drive: number;
  hookup: HookupType;
  type?: ParkCategory;
  season: 'year' | [number, number];
  price: PriceTier;
  rvmax: number;
  t: [number, number][];
  acts: ActivityKey[];
  notes: string;
  isHome?: boolean;
  isCustom?: boolean;
}

export interface UserParkMeta {
  favorite?: boolean;
  visited?: boolean;
  personalNote?: string;
}

export interface FilterState {
  search: string;
  state: '' | StateCode;
  region: '' | Region;
  maxDrive: number;
  activity: '' | ActivityKey;
  hookup: '' | 'full' | 'ok';
  type: '' | 'state' | 'private' | 'jellystone';
  rvlen: number;
  price: '' | PriceTier;
  openInMonth: number | null;
  hideClosed: boolean;
  sortBy: 'season' | 'drive' | 'name' | 'julyHigh' | 'janLow';
  sortDir: 'asc' | 'desc';
}
