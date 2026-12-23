import type { SavedCampflareAlert } from '../types/park';

const ALERTS_STORAGE_KEY = 'rv-camp-planner-alerts-v1';

export function loadSavedAlerts(): SavedCampflareAlert[] {
  try {
    const raw = window.localStorage.getItem(ALERTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSavedAlerts(alerts: SavedCampflareAlert[]): void {
  try {
    window.localStorage.setItem(ALERTS_STORAGE_KEY, JSON.stringify(alerts));
  } catch {
    // Ignore storage quota errors
  }
}

export function upsertSavedAlert(alert: SavedCampflareAlert): SavedCampflareAlert[] {
  const existing = loadSavedAlerts().filter((a) => a.id !== alert.id);
  const next = [alert, ...existing].slice(0, 50);
  saveSavedAlerts(next);
  return next;
}

export function updateSavedAlert(
  id: string,
  patch: Partial<SavedCampflareAlert>
): SavedCampflareAlert[] {
  const next = loadSavedAlerts().map((a) => (a.id === id ? { ...a, ...patch } : a));
  saveSavedAlerts(next);
  return next;
}

export function removeSavedAlert(id: string): SavedCampflareAlert[] {
  const next = loadSavedAlerts().filter((a) => a.id !== id);
  saveSavedAlerts(next);
  return next;
}
