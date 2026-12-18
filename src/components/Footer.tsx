import { profile } from '@/data/content';
import type { Dictionary } from '@/data/ui';
import { GithubIcon } from './Icons';
import { LogoMark } from './Logo';

/**
 * Desktop: watermark logo · copyright · GitHub icon in one row.
 * Mobile: the two icons side by side on top, the copyright centred below.
 */
export function Footer({ t }: { t: Dictionary }) {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        {/* the main logo in a single colour, faint like a watermark */}
        <LogoMark size={56} className="footer__mark" />
        <p className="footer__copy">
          © {new Date().getFullYear()} · {t.footer.built} {profile.name}
        </p>
        <a
          className="footer__github"
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          title="GitHub"
          data-track="social_click"
          data-track-network="github"
          data-track-location="footer"
        >
          <GithubIcon width={24} height={24} />
        </a>
      </div>
    </footer>
  );
}
