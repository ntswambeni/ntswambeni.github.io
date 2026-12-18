'use client';

import { useEffect } from 'react';

/** Applies the saved theme (or the browser preference) before the first paint, so there is no flash. */
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})()`;

let hydrated = false;

/**
 * Inline theme script, rendered into the server HTML so it runs before paint.
 *
 * next/script `beforeInteractive` was tried: in a static export it queues the
 * code until Next's JavaScript loads, which is after the first paint (dark-mode
 * visitors saw a light flash). A plain <script> is right for the first load, but
 * React warns when it creates a <script> element on the client, which happens
 * when the [lang] root layout re-renders on a language switch. So the script is
 * only rendered for the server HTML and its hydration; after that it renders
 * nothing (SideNav re-applies the theme on a language switch).
 */
export function ThemeScript() {
  useEffect(() => {
    hydrated = true;
  }, []);
  if (hydrated) return null;
  return <script dangerouslySetInnerHTML={{ __html: themeScript }} suppressHydrationWarning />;
}
