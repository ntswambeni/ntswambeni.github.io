import { profile } from '@/data/content';
import type { Dictionary } from '@/data/ui';
import { LogoMark } from './Logo';

export function Footer({ t }: { t: Dictionary }) {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        {/* the main logo in a single colour, faint like a watermark */}
        <LogoMark size={56} className="footer__mark" />
        <p>
          © {new Date().getFullYear()} · {t.footer.built} {profile.name}
        </p>
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </footer>
  );
}
