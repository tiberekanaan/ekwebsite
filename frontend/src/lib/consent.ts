import consentConfig from '@/config/consent.config';
import type { ConsentPreferences } from '@/lib/consent.types';

type ConsentCategories = Record<string, boolean>;

/** Categories the visitor has chosen, or null while they have not decided. */
export function readConsent(): ConsentCategories | null {
  try {
    const raw = localStorage.getItem(consentConfig.storageKey);
    if (raw) {
      const stored = JSON.parse(raw) as ConsentPreferences;
      if (stored.version === consentConfig.version) return stored.categories;
    }
  } catch {
    // Storage blocked or unreadable: fall through to this page's state.
  }
  const state = (window as Window & { __consentState?: { decided: boolean; categories: ConsentCategories } })
    .__consentState;
  return state?.decided ? state.categories : null;
}

export function hasConsent(category: string): boolean {
  return readConsent()?.[category] === true;
}

/** Expire the cookies set by Google Analytics and the Meta Pixel. */
export function clearTrackingCookies(): void {
  const names = document.cookie
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((name) => /^(_ga|_gid|_gat|_gcl|_fbp$|_fbc$)/.test(name));
  const labels = location.hostname.split('.');
  const domains = labels.map((_, i) => `; domain=${labels.slice(i).join('.')}`);
  for (const name of names) {
    for (const domain of ['', ...domains]) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
}
