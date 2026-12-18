'use client';

import { useEffect, useState } from 'react';
import { LogoMark } from './Logo';

/** Shown at least this long, so a fast load doesn't just flicker. */
const MIN_MS = 700;
/** Never block the page longer than this, even if a font or image hangs. */
const MAX_MS = 4000;

/**
 * Loading screen: the main logo spinning in the centre of the page.
 *
 * It is part of the server-rendered HTML, so it shows from the very first
 * paint, and hides once the page has loaded (window "load" + web fonts).
 * Next's loading.js can't do this: it doesn't run in a static export.
 *
 * Switching language swaps the root layout and mounts this component again;
 * `hasLoaded` keeps it from showing a second time in the same visit.
 */
let hasLoaded = false;

export function Splash({ label }: { label: string }) {
  const [state, setState] = useState<'visible' | 'leaving' | 'gone'>(hasLoaded ? 'gone' : 'visible');

  useEffect(() => {
    if (hasLoaded) return;
    const started = performance.now();
    let done = false;

    const hide = () => {
      if (done) return;
      done = true;
      hasLoaded = true;
      const wait = Math.max(0, MIN_MS - (performance.now() - started));
      window.setTimeout(() => {
        setState('leaving');
        window.setTimeout(() => setState('gone'), 500); // matches the CSS fade
      }, wait);
    };

    const pageLoaded = new Promise<void>((resolve) => {
      if (document.readyState === 'complete') resolve();
      else window.addEventListener('load', () => resolve(), { once: true });
    });
    Promise.all([pageLoaded, document.fonts?.ready]).then(hide, hide);
    const safety = window.setTimeout(hide, MAX_MS);
    return () => window.clearTimeout(safety);
  }, []);

  if (state === 'gone') return null;

  return (
    <div
      className="splash"
      data-state={state}
      role="status"
      aria-live="polite"
      aria-label={label}
      aria-hidden={state === 'leaving'}
    >
      <span className="splash__spin">
        <LogoMark size={88} className="splash__logo" />
      </span>
    </div>
  );
}
