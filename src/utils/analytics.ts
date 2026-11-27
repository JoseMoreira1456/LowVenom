import { CookieConsent } from '../types';

export type AnalyticsEventName =
  | 'view_item'
  | 'add_to_cart'
  | 'begin_checkout'
  | 'purchase'
  | 'newsletter_signup';

interface AnalyticsPayload {
  [key: string]: string | number | boolean | undefined;
}

const CONSENT_STORAGE_KEY = 'lowvenom_cookie_consent_v1';

export function getStoredConsent(): CookieConsent {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as CookieConsent;
    }
  } catch {
    // Ignorar erros de storage em modo restrito
  }
  return {
    decided: false,
    essential: true,
    analytics: false,
    marketing: false,
    updatedAt: '',
  };
}

export function saveConsent(consent: CookieConsent): void {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consent));
  } catch {
    // Ignorar erros de storage
  }
}

/**
 * Envia eventos de analytics apenas após consentimento explícito RGPD (analytics: true).
 * Preparado para ligar a GA4 / Plausible / Shopify Analytics.
 */
export function trackEvent(eventName: AnalyticsEventName, payload: AnalyticsPayload = {}): void {
  const consent = getStoredConsent();
  if (!consent.decided || !consent.analytics) {
    return;
  }

  // Ligação para dataLayer / GTM / GA4 quando configurado em produção
  const win = window as unknown as { dataLayer?: Record<string, unknown>[] };
  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push({
      event: eventName,
      ...payload,
      timestamp: new Date().toISOString(),
    });
  }
}
