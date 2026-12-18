import { siWhatsapp } from 'simple-icons';
import { profile, type Locale } from '@/data/content';
import type { Dictionary } from '@/data/ui';

/**
 * Floating WhatsApp button (bottom-right). Opens a chat with profile.whatsapp,
 * with a short greeting already typed in the visitor's language.
 * Hidden when profile.whatsapp is empty.
 */
export function WhatsAppButton({ lang, t }: { lang: Locale; t: Dictionary }) {
  const number = profile.whatsapp.replace(/\D/g, ''); // wa.me wants digits only, with country code
  if (!number) return null;
  const href = `https://wa.me/${number}?text=${encodeURIComponent(t.whatsapp.message)}`;

  return (
    <a
      className="whatsapp"
      data-track="whatsapp_click"
      data-track-location="floating_button"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={t.whatsapp.label}
      title={t.whatsapp.label}
      lang={lang === 'pt' ? 'pt-PT' : 'en'}
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
        <path d={siWhatsapp.path} />
      </svg>
    </a>
  );
}
