import { profile } from '@/data/content';
import type { Dictionary } from '@/data/ui';
import { LogoMark } from './Logo';

/**
 * Desktop: watermark logo on the left, copyright in the middle.
 * Mobile: watermark logo on top, copyright centred below.
 * The name links to LinkedIn but is styled like the rest of the text.
 */
export function Footer({ t }: { t: Dictionary }) {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        {/* the main logo in a single colour, faint like a watermark */}
        <LogoMark size={56} className="footer__mark" />
        <p className="footer__copy">
          © {new Date().getFullYear()} · {t.footer.built}{' '}
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            data-track="social_click"
            data-track-network="linkedin"
            data-track-location="footer"
          >
            {profile.name}
          </a>
        </p>
      </div>
    </footer>
  );
}
