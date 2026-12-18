import { notFound } from 'next/navigation';
import { isLocale, type Locale } from '@/data/content';
import { dictionaries } from '@/data/ui';

/** Validates the [lang] route param and returns the locale and its UI strings. */
export function getLocale(lang: string) {
  if (!isLocale(lang)) notFound();
  return { lang, t: dictionaries[lang as Locale] };
}

/** Builds an in-page or route href for a locale, e.g. href('pt', '#about'). */
export const href = (lang: Locale, path = '') => (path.startsWith('#') ? `/${lang}/${path}` : `/${lang}${path}`);
