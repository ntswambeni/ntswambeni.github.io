import type { Metadata, Viewport } from 'next';
import { GoogleAnalytics } from '@next/third-parties/google';
import { Libre_Baskerville } from 'next/font/google';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { Reveal } from '@/components/Reveal';
import { SideNav } from '@/components/SideNav';
import { TrackClicks } from '@/components/TrackClicks';
import { GA_ID } from '@/lib/analytics';
import { ThemeScript } from '@/components/ThemeScript';
import { Splash } from '@/components/Splash';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { locales } from '@/data/content';
import { getLocale } from '@/lib/i18n';
import '../globals.css';

/**
 * M PLUS 1p (SIL OFL 1.1), self-hosted with only its Latin subset: the Google
 * version ships hundreds of Japanese slices that turned into ~360 requests.
 */
const sans = localFont({
  src: [
    { path: '../fonts/MPLUS1p-400-latin.woff2', weight: '400' },
    { path: '../fonts/MPLUS1p-500-latin.woff2', weight: '500' },
    { path: '../fonts/MPLUS1p-700-latin.woff2', weight: '700' },
    { path: '../fonts/MPLUS1p-800-latin.woff2', weight: '800' },
  ],
  variable: '--font-sans',
  display: 'swap',
});
const serif = Libre_Baskerville({ subsets: ['latin'], weight: '400', variable: '--font-serif', display: 'swap' });
/** Digital Numbers by Stephan Ahlf (SIL Open Font License 1.1), used for the word "BIT". */
const digital = localFont({ src: '../fonts/DigitalNumbers-Regular.woff', variable: '--font-digital', display: 'swap' });
/** M PLUS Rounded 1c ExtraBold (SIL OFL 1.1), Latin subset only, for the "TSWAMBENI" wordmark. */
const rounded = localFont({
  src: '../fonts/MPLUSRounded1c-800-latin.woff2',
  weight: '800',
  variable: '--font-rounded',
  display: 'swap',
});

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((lang) => ({ lang }));

type Props = { children: ReactNode; params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, t } = getLocale((await params).lang);
  return {
    title: { default: t.meta.title, template: `%s · Felizardo Massimbe` },
    description: t.meta.description,
    alternates: { languages: { en: '/en/', pt: '/pt/' } },
    openGraph: { title: t.meta.title, description: t.meta.description, type: 'website', locale: lang === 'pt' ? 'pt_PT' : 'en_GB' },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b1220' },
  ],
};

export default async function LangLayout({ children, params }: Props) {
  const { lang, t } = getLocale((await params).lang);
  return (
    <html lang={lang === 'pt' ? 'pt-PT' : 'en'} className={`${sans.variable} ${serif.variable} ${digital.variable} ${rounded.variable}`} suppressHydrationWarning>
      <head>
        <ThemeScript />
        {/* Without JavaScript the loading screen could never hide, so don't show it at all. */}
        <noscript>
          <style>{'.splash{display:none}'}</style>
        </noscript>
      </head>
      <body>
        <Splash label={t.loading} />
        <a className="skip-link" href="#main">{t.skip}</a>
        <SideNav lang={lang} t={t} />
        <main id="main" tabIndex={-1}>{children}</main>
        <WhatsAppButton lang={lang} t={t} />
        <Reveal />
        <TrackClicks />
      </body>
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  );
}
