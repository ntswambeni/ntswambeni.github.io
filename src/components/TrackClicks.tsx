'use client';

import { useEffect } from 'react';
import { GA_ID, track, type TrackParams } from '@/lib/analytics';

/** trackJobSlug → job_slug */
const toParamName = (key: string) =>
  key
    .slice('track'.length)
    .replace(/^[A-Z]/, (c) => c.toLowerCase())
    .replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);

/**
 * Sends a GA4 event for every click on an element with `data-track="event_name"`.
 * Extra `data-track-*` attributes become event parameters, e.g.
 * `<a data-track="cv_download" data-track-location="about">` →
 * event "cv_download" with { location: "about" }.
 *
 * One listener for the whole page, so server components only need attributes.
 */
export function TrackClicks() {
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('[data-track]');
      if (!el?.dataset.track) return;
      const params: TrackParams = {};
      for (const [key, value] of Object.entries(el.dataset)) {
        if (key.startsWith('track') && key !== 'track') params[toParamName(key)] = value;
      }
      // Page and site links only: mailto:, tel: and wa.me links carry an email or phone
      // number, and Google Analytics does not allow personal data.
      const href = el instanceof HTMLAnchorElement ? el.getAttribute('href') ?? '' : '';
      if (href && !href.startsWith('#') && !/^(mailto:|tel:|https:\/\/wa\.me)/.test(href)) {
        params.link_url = href.split('?')[0];
      }
      track(el.dataset.track, params);
    };
    // capture phase: runs before links navigate away
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);
  return null;
}
