export type StateCode = 'NC' | 'VA' | 'SC' | 'TN' | 'WV' | 'GA';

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
  campflareFacilityId?: string;
  ridbFacilityId?: string;
  bookingUrl?: string;
  lat?: number;
  lng?: number;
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

export interface RigProfile {
  id: string;
  name: string;
  maxLengthFt: number; // 0 = any length
  hookupPref: '' | 'full' | 'ok';
  priceLimit: '' | PriceTier;
  isCustom?: boolean;
}

export interface TripQuery {
  mode: 'dates' | 'month';
  checkIn: string; // YYYY-MM-DD
  nights: number; // 1-14
  month: number; // 0-11
  activities: ActivityKey[];
  maxDrive: number;
  activeRigId: string;
  hideClosed: boolean;
}

export type BookingSystem =
  | 'nc_sp'
  | 'va_sp'
  | 'sc_sp'
  | 'tn_sp'
  | 'wv_sp'
  | 'ga_sp'
  | 'nps'
  | 'private'
  | 'jellystone';

export interface BookingInfo {
  system: BookingSystem;
  label: string;
  url: string;
  campflareSupported: boolean;
  isSearchFallback: boolean;
}

export interface ParkAvailabilityResult {
  parkId: number;
  status:
    | 'available'
    | 'full'
    | 'unsupported_private'
    | 'needs_mapping'
    | 'unconfigured'
    | 'error';
  openSites?: number;
  note?: string;
}

export interface AvailabilityApiStatus {
  configured: boolean;
  baseUrlReady: boolean;
  provider: 'campflare';
}

export interface RidbStatus {
  configured: boolean;
}

export interface RidbFacilitySummary {
  facilityId: string;
  name: string;
  state: StateCode;
  lat: number;
  lng: number;
  milesFromDurham: number;
  estDriveHours: number;
  description: string;
  phone?: string;
  bookingUrl: string;
  reservable: boolean;
}

export interface RidbCampsiteSummary {
  facilityId: string;
  totalSampled: number;
  hasElectric: boolean;
  hasFullHookup: boolean;
  electricSites: number;
  maxRvLength: number;
  activities: ActivityKey[];
}

export interface ClimateNormalsResult {
  stationId: string;
  stationLabel: string;
  distanceMiles: number;
  milesFromDurham: number;
  estDriveHours: number;
  temps: [number, number][];
}
