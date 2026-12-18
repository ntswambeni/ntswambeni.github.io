import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Felizardo Massimbe — Senior Frontend Engineer',
  robots: { index: false },
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/**
 * Sends "/" to "/pt/" or "/en/" before anything is painted: the saved choice
 * first, then the browser language. Runs in <head>, so the visitor never sees
 * this page, only a blank screen in the loading-screen colour.
 */
const redirectScript = `(function(){var l='en';try{var s=localStorage.getItem('lang');if(s==='en'||s==='pt'){l=s}else if((navigator.language||'').toLowerCase().indexOf('pt')===0){l='pt'}}catch(e){}location.replace(${JSON.stringify(basePath)}+'/'+l+'/'+location.hash)})()`;

/** Same colours as the loading screen of the site, so the hand-over is seamless. */
const blankStyle = `html,body{margin:0;height:100%;background:#fbfaf7}@media (prefers-color-scheme:dark){html,body{background:#0d1424}}`;

/** Minimal shell for the language redirect at "/". */
export default function RootRedirectLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <style dangerouslySetInnerHTML={{ __html: blankStyle }} />
        <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
