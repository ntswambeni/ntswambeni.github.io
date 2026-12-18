import Link from 'next/link';
import { profile, type Locale } from '@/data/content';
import type { Dictionary } from '@/data/ui';
import { href } from '@/lib/i18n';
import { ArrowRightIcon, DownloadIcon, PinIcon } from './Icons';
import { SectionHead } from './SectionHead';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export function About({ lang, t }: { lang: Locale; t: Dictionary }) {
  const hobbies = profile.hobbies[lang];
  const current = profile.current;

  return (
    <section id="about" className="panel" aria-labelledby="about-title">
      <div className="container about">
        <div className="about__main">
          <SectionHead n={1} id="about-title" title={t.about.title} />

          <p className="about__name reveal">
            {t.about.iam} <strong>{profile.fullName}</strong>
            <span className="about__role">{profile.role[lang]}</span>
          </p>

          <p className="about__lead reveal">{profile.intro[lang]}</p>
          {profile.about[lang].map((p) => (
            <p key={p.slice(0, 20)} className="about__text reveal">{p}</p>
          ))}

          <div className="about__actions reveal">
            {profile.cv && (
              <a className="btn btn--primary" href={`${basePath}/${profile.cv}`} download data-track="cv_download" data-track-location="about">
                <DownloadIcon width={18} height={18} /> {t.about.ctaCv}
              </a>
            )}
            <Link className="btn btn--ghost" href={href(lang, '#contacts')} data-track="contact_cta_click" data-track-location="about">
              {t.about.ctaContact} <ArrowRightIcon width={18} height={18} />
            </Link>
          </div>
        </div>

        <aside className="about__side">
          <div className="now-card reveal">
            <span className="now-card__status">
              <span className="now-card__dot" /> {t.about.available}
            </span>
            <span className="now-card__label">{t.about.now}</span>
            <strong>{current.role[lang]} @ {current.company}</strong>
            <span className="muted">{current.note[lang]}</span>
            <span className="muted now-card__place"><PinIcon width={16} height={16} /> {profile.location[lang]}</span>
          </div>

          <div className="reveal">
            <h3 className="sub-title">{t.about.workWith}</h3>
            <ul className="box box--list">
              {profile.workWith[lang].map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>

          {hobbies.length > 0 && (
            <div className="reveal">
              <h3 className="sub-title">{t.about.hobbies}</h3>
              <ul className="box box--list">
                {hobbies.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          )}

          <div className="reveal">
            <h3 className="sub-title">{t.about.languages}</h3>
            <ul className="box box--list">
              {profile.languages.map((l) => (
                <li key={l.name.en} className="spread">
                  <span>{l.name[lang]}</span>
                  <span className="muted">{l.level[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
