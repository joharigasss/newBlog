import { FLAGS } from './site';

declare global {
  interface Window {
    gfaTrack?: (event: string, props?: Record<string, unknown>) => void;
  }
}

export function initAnalytics() {
  window.gfaTrack = (event, props = {}) => {
    if (!FLAGS.ANALYTICS_ENABLED) {
      if (import.meta.env.DEV) {
        console.debug('[analytics]', event, props);
      }
      return;
    }
    // Placeholder: wire GA4/gtag here when ANALYTICS_ENABLED is true.
    // Preserve UTM params from landing URL when sending page_view.
  };

  document.addEventListener('click', (e) => {
    const t = e.target as HTMLElement | null;
    const a = t?.closest?.('a') as HTMLAnchorElement | null;
    if (!a) return;
    const href = a.href;
    if (!href) return;
    const isOutbound =
      a.hostname && a.hostname !== window.location.hostname;
    const isAffiliate =
      /rakuten\.co\.jp|amazon\.co\.jp|amzn\.to|a\.r10\.to/i.test(href);
    if (isOutbound || isAffiliate) {
      window.gfaTrack?.('outbound_click', {
        href,
        affiliate: isAffiliate,
        text: a.textContent?.trim()?.slice(0, 80),
      });
    }
  });
}
