import { useEffect, useState } from 'react';
import { Bell, BellRing, Check, Loader2, RefreshCw, Trash2, X } from 'lucide-react';
import type { Park, SavedCampflareAlert } from '../types/park';
import {
  loadSavedAlerts,
  removeSavedAlert,
  updateSavedAlert,
  upsertSavedAlert,
} from '../utils/alerts';

interface CampflareAlertModalProps {
  park?: Park | null;
  defaultCheckIn: string;
  defaultNights: number;
  defaultMinRvLength?: number;
  onClose: () => void;
  onAlertsChange?: (alerts: SavedCampflareAlert[]) => void;
}

export function CampflareAlertModal({
  park,
  defaultCheckIn,
  defaultNights,
  defaultMinRvLength = 0,
  onClose,
  onAlertsChange,
}: CampflareAlertModalProps) {
  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [nights, setNights] = useState(defaultNights);
  const [minRvLength, setMinRvLength] = useState(
    defaultMinRvLength > 0 ? String(defaultMinRvLength) : ''
  );
  const [webhookUrl, setWebhookUrl] = useState('');
  const [emailNote, setEmailNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [savedAlerts, setSavedAlerts] = useState<SavedCampflareAlert[]>(() =>
    loadSavedAlerts()
  );
  const [busyAlertId, setBusyAlertId] = useState<string | null>(null);

  useEffect(() => {
    setCheckIn(defaultCheckIn);
    setNights(defaultNights);
    setMinRvLength(defaultMinRvLength > 0 ? String(defaultMinRvLength) : '');
  }, [park?.id, defaultCheckIn, defaultNights, defaultMinRvLength]);

  const syncAlerts = (next: SavedCampflareAlert[]) => {
    setSavedAlerts(next);
    onAlertsChange?.(next);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!park || submitting) return;
    setSubmitting(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const rvNum = Number(minRvLength);
      const res = await fetch('/api/availability/alerts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          park: {
            id: park.id,
            name: park.name,
            state: park.state,
            lat: park.lat,
            lng: park.lng,
            ridbFacilityId: park.ridbFacilityId,
            campflareSupported: true,
            campflareFacilityId: park.campflareFacilityId,
          },
          checkIn,
          nights,
          minRvLength: Number.isFinite(rvNum) && rvNum > 0 ? rvNum : undefined,
          webhookOverrideUrl: webhookUrl.trim() || undefined,
          emailNote: emailNote.trim() || undefined,
        }),
      });
      const data = (await res.json()) as {
        id?: string;
        status?: string;
        campgroundId?: string;
        checkIn?: string;
        nights?: number;
        minRvLength?: number;
        createdAt?: string;
        notifications?: SavedCampflareAlert['notifications'];
        error?: string;
      };
      if (!res.ok || !data.id) {
        setErrorMsg(
          data.error ||
            'Could not create the Campflare alert. Check your Campflare webhook settings and try again.'
        );
        return;
      }

      const created: SavedCampflareAlert = {
        id: data.id,
        parkId: park.id,
        parkName: park.name,
        campgroundId: data.campgroundId || park.campflareFacilityId || '',
        checkIn: data.checkIn || checkIn,
        nights: data.nights || nights,
        minRvLength: data.minRvLength,
        status: data.status || 'active',
        createdAt: data.createdAt || new Date().toISOString(),
        emailNote: emailNote.trim() || undefined,
        notifications: Array.isArray(data.notifications) ? data.notifications : [],
      };
      const next = upsertSavedAlert(created);
      syncAlerts(next);
      setSuccessMsg(`Alert created for ${park.name} (${checkIn}, ${nights}n).`);
    } catch {
      setErrorMsg('Unable to reach the alert endpoint right now.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRefreshAlert = async (alert: SavedCampflareAlert) => {
    setBusyAlertId(alert.id);
    setErrorMsg('');
    try {
      const res = await fetch(`/api/availability/alerts/${encodeURIComponent(alert.id)}`);
      const data = (await res.json()) as {
        status?: string;
        notifications?: SavedCampflareAlert['notifications'];
        error?: string;
      };
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not refresh alert status.');
        return;
      }
      const next = updateSavedAlert(alert.id, {
        status: data.status || alert.status,
        notifications: Array.isArray(data.notifications) ? data.notifications : alert.notifications,
      });
      syncAlerts(next);
    } catch {
      setErrorMsg('Unable to refresh alert status right now.');
    } finally {
      setBusyAlertId(null);
    }
  };

  const handleCancelAlert = async (alert: SavedCampflareAlert) => {
    setBusyAlertId(alert.id);
    setErrorMsg('');
    try {
      const res = await fetch(
        `/api/availability/alerts/${encodeURIComponent(alert.id)}/cancel`,
        { method: 'POST' }
      );
      if (res.ok) {
        const next = removeSavedAlert(alert.id);
        syncAlerts(next);
      } else {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setErrorMsg(data.error || 'Could not cancel this alert on Campflare.');
      }
    } catch {
      setErrorMsg('Unable to reach Campflare to cancel this alert.');
    } finally {
      setBusyAlertId(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cf-alert-title"
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-line bg-surface p-5 md:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-line-soft pb-3">
          <div>
            <h2
              id="cf-alert-title"
              className="flex items-center gap-2 font-display text-lg font-semibold text-ink"
            >
              <BellRing className="h-4.5 w-4.5 text-forest" />
              {park ? `Set alert for ${park.name}` : 'Campflare availability alerts'}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Campflare&apos;s API delivers alerts via webhook (not direct email). Alerts are saved here for live status checks—add an optional Zapier, Make, ntfy, or Discord webhook URL to forward openings to your email or phone.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close alerts dialog"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line text-muted hover:bg-subtle hover:text-ink cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {park && (
          <form onSubmit={(e) => void handleCreate(e)} className="mt-4 space-y-3.5">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div>
                <label htmlFor="alert-checkin" className="block text-xs font-medium text-ink">
                  Check-in
                </label>
                <input
                  id="alert-checkin"
                  type="date"
                  required
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="mt-1 h-9 w-full rounded-lg border border-line bg-canvas px-2.5 font-mono text-xs text-ink"
                />
              </div>
              <div>
                <label htmlFor="alert-nights" className="block text-xs font-medium text-ink">
                  Nights
                </label>
                <select
                  id="alert-nights"
                  value={nights}
                  onChange={(e) => setNights(Number(e.target.value))}
                  className="mt-1 h-9 w-full rounded-lg border border-line bg-canvas px-2 text-xs text-ink"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 10, 14].map((n) => (
                    <option key={n} value={n}>
                      {n} night{n === 1 ? '' : 's'}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label htmlFor="alert-rvlen" className="block text-xs font-medium text-ink">
                  Min RV (ft)
                </label>
                <input
                  id="alert-rvlen"
                  type="number"
                  min={0}
                  max={80}
                  placeholder="Optional"
                  value={minRvLength}
                  onChange={(e) => setMinRvLength(e.target.value)}
                  className="mt-1 h-9 w-full rounded-lg border border-line bg-canvas px-2.5 font-mono text-xs text-ink"
                />
              </div>
            </div>

            <div>
              <label htmlFor="alert-webhook" className="block text-xs font-medium text-ink">
                Email-forwarding webhook URL{' '}
                <span className="font-normal text-faint">(optional)</span>
              </label>
              <input
                id="alert-webhook"
                type="url"
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                placeholder="https://hooks.zapier.com/... or https://ntfy.sh/..."
                className="mt-1 h-9 w-full rounded-lg border border-line bg-canvas px-3 text-xs text-ink placeholder:text-faint"
              />
            </div>

            <div>
              <label htmlFor="alert-note" className="block text-xs font-medium text-ink">
                Label / email note{' '}
                <span className="font-normal text-faint">(optional metadata)</span>
              </label>
              <input
                id="alert-note"
                type="text"
                maxLength={100}
                value={emailNote}
                onChange={(e) => setEmailNote(e.target.value)}
                placeholder="e.g., Family weekend — send to my email"
                className="mt-1 h-9 w-full rounded-lg border border-line bg-canvas px-3 text-xs text-ink placeholder:text-faint"
              />
            </div>

            {errorMsg && (
              <p className="rounded-lg bg-red-500/10 px-3 py-2 text-xs font-medium text-red-700 dark:text-red-300">
                {errorMsg}
              </p>
            )}
            {successMsg && (
              <p className="flex items-center gap-1.5 rounded-lg bg-forest/10 px-3 py-2 text-xs font-medium text-forest">
                <Check className="h-3.5 w-3.5 shrink-0" />
                {successMsg}
              </p>
            )}

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="h-9 rounded-lg border border-line px-3.5 text-xs font-medium text-muted hover:bg-subtle hover:text-ink cursor-pointer"
              >
                Close
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-forest px-4 text-xs font-semibold text-forest-ink hover:opacity-90 disabled:opacity-50 cursor-pointer"
              >
                {submitting ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Bell className="h-3.5 w-3.5" />
                )}
                Start Campflare alert
              </button>
            </div>
          </form>
        )}

        {!park && errorMsg && (
          <p className="mt-3 rounded-lg bg-red-500/10 px-3 py-2 text-xs font-medium text-red-700 dark:text-red-300">
            {errorMsg}
          </p>
        )}

        {/* Saved Alerts List */}
        <div className={park ? 'mt-5 border-t border-line-soft pt-4' : 'mt-4'}>
          <h3 className="text-xs font-semibold text-ink">
            Your active alerts ({savedAlerts.length})
          </h3>
          {savedAlerts.length === 0 ? (
            <p className="mt-2 text-xs text-muted">
              No saved alerts yet. When a campground shows no openings, click{' '}
              <strong>Set alert</strong> on that park to watch it on Campflare.
            </p>
          ) : (
            <div className="mt-2.5 space-y-2">
              {savedAlerts.map((alert) => {
                const busy = busyAlertId === alert.id;
                const latestNote = alert.notifications?.[0];
                return (
                  <div
                    key={alert.id}
                    className="rounded-lg border border-line bg-canvas p-3 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-ink">{alert.parkName}</p>
                        <p className="mt-0.5 text-muted tabular-nums">
                          {alert.checkIn} · {alert.nights}n
                          {alert.minRvLength ? ` · ≥${alert.minRvLength} ft` : ''} ·{' '}
                          <span className="capitalize font-medium text-forest">{alert.status}</span>
                        </p>
                        {alert.emailNote && (
                          <p className="mt-0.5 text-[11px] text-faint">{alert.emailNote}</p>
                        )}
                        {latestNote && (
                          <p className="mt-1 rounded bg-forest/10 px-2 py-1 text-[11px] font-medium text-forest">
                            {latestNote.message ||
                              `${latestNote.availableCount ?? ''} opening(s) reported`}
                          </p>
                        )}
                      </div>
                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => void handleRefreshAlert(alert)}
                          title="Check alert status"
                          aria-label={`Refresh alert for ${alert.parkName}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-line bg-surface text-muted hover:text-ink disabled:opacity-50 cursor-pointer"
                        >
                          {busy ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <RefreshCw className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => void handleCancelAlert(alert)}
                          title="Cancel alert"
                          aria-label={`Cancel alert for ${alert.parkName}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-red-600/30 bg-surface text-red-700 hover:bg-red-500/10 disabled:opacity-50 dark:text-red-400 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
