import Link from 'next/link';
import { certifications, education, experience, type Locale } from '@/data/content';
import type { Dictionary } from '@/data/ui';
import { href } from '@/lib/i18n';
import { ArrowRightIcon } from './Icons';
import { SectionHead } from './SectionHead';

export function Experience({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <section id="experience" className="panel panel--tint" aria-labelledby="experience-title">
      <div className="container">
        <SectionHead n={2} id="experience-title" title={t.experience.title} />
      </div>
      <div className="container experience">
        <div>
          <ol className="jobs">
            {experience.map((job, i) => (
              <li key={job.slug} className="reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                <Link className="job-card" href={href(lang, `/experience/${job.slug}`)} data-track="job_details_click" data-track-job={job.slug}>
                  <span className="job-card__role">{job.role[lang]}</span>
                  <span className="job-card__period">{job.period[lang]}</span>
                  <span className="job-card__company">@{job.company}</span>
                  <span className="job-card__more">
                    {t.experience.details}
                    <ArrowRightIcon width={14} height={14} />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>

        <div className="experience__side">
          <div className="reveal">
            <h3 className="sub-title">{t.experience.education}</h3>
            <div className="job-card job-card--static">
              <span className="job-card__role">{education.degree[lang]}</span>
              <span className="job-card__period">{education.year}</span>
              <span className="job-card__company">@{education.short}</span>
              <span className="job-card__school">{education.school}</span>
            </div>
          </div>

          <div className="reveal">
            <h3 className="sub-title">{t.experience.certifications}</h3>
            <ul className="box cert-list">
              {certifications.map((c) => (
                <li key={c.title}>
                  {c.url ? (
                    <a className="cert-link" href={c.url} target="_blank" rel="noreferrer" data-track="certification_click" data-track-certification={c.title}>
                      {c.title} <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <strong>{c.title}</strong>
                  )}
                  <span className="muted">{c.issuer}{c.year ? ` · ${c.year}` : ''}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
