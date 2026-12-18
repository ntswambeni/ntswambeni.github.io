import { profile } from '@/data/content';
import type { Dictionary } from '@/data/ui';
import { Wordmark } from './Logo';

/** First screen: just the greeting, the wordmark and the scroll hint. */
export function Hero({ t }: { t: Dictionary }) {
  return (
    <section id="home" className="panel hero grain">
      <h1 className="container hero__inner">
        <span className="hero__greeting">
          <span className="hero__hello">{t.hero.hello}</span>
          <span className="hero__lead">
            {t.hero.lead[0]} <span className="bit">{t.hero.bit}</span> {t.hero.lead[1]}
          </span>
        </span>
        <Wordmark text={profile.brand} />
      </h1>

      <a className="scroll-hint" href="#about" aria-label={t.hero.scroll} data-track="scroll_hint_click">
        <span className="scroll-hint__mouse"><span /></span>
      </a>
    </section>
  );
}
