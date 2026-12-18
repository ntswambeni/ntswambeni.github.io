import { sendGAEvent } from '@next/third-parties/google';

/**
 * Google Analytics 4 measurement ID (G-XXXXXXXXXX). Read at build time from
 * NEXT_PUBLIC_GA_ID: .env.local locally, the GA_MEASUREMENT_ID repository
 * variable in the GitHub Actions workflow. Empty = analytics off.
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? '';

export type TrackParams = Record<string, string | number | undefined>;

/** Sends a GA4 event. Does nothing when analytics is off or on the server. */
export function track(event: string, params: TrackParams = {}) {
  if (!GA_ID || typeof window === 'undefined') return;
  const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== ''));
  sendGAEvent('event', event, clean);
}
