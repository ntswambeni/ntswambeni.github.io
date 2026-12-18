'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { projects, type Locale } from '@/data/content';
import type { Dictionary } from '@/data/ui';
import { href } from '@/lib/i18n';
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from './Icons';
import { LogoMark } from './Logo';
import { SectionHead } from './SectionHead';
import { TechIcon } from './TechIcon';

/** Swipeable project carousel with dots, as in the Portfolio screen of the design. */
export function Portfolio({ lang, t }: { lang: Locale; t: Dictionary }) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  // The active dot follows the first card snapped at the start of the track,
  // or the last one once the track is scrolled to the end.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const items = Array.from(el.children) as HTMLElement[];
        if (el.scrollWidth <= el.clientWidth) return setIndex(0);
        if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) return setIndex(items.length - 1);
        const start = el.scrollLeft + items[0].offsetLeft;
        let best = 0;
        items.forEach((item, i) => {
          if (Math.abs(item.offsetLeft - start) < Math.abs(items[best].offsetLeft - start)) best = i;
        });
        setIndex(best);
      });
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    const item = items[Math.max(0, Math.min(items.length - 1, i))];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: item.offsetLeft - items[0].offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <section id="portfolio" className="panel panel--tint" aria-labelledby="portfolio-title">
      <div className="container portfolio__head">
        <SectionHead n={4} id="portfolio-title" title={t.portfolio.title} intro={t.portfolio.intro} />
        <div className="carousel__arrows">
          <button type="button" className="icon-btn icon-btn--outline" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label={t.portfolio.prev}>
            <ChevronLeftIcon />
          </button>
          <button type="button" className="icon-btn icon-btn--outline" onClick={() => goTo(index + 1)} disabled={index === projects.length - 1} aria-label={t.portfolio.next}>
            <ChevronRightIcon />
          </button>
        </div>
      </div>

      <ul ref={track} className="carousel reveal" aria-label={t.portfolio.title}>
        {projects.map((p, i) => (
          <li key={p.slug} className="carousel__item" aria-label={`${i + 1} / ${projects.length}`}>
            <Link className="project-card" href={href(lang, `/projects/${p.slug}`)} data-track="project_details_click" data-track-project={p.slug}>
              <span className="project-card__title">{p.title[lang]}</span>
              <span className="project-card__art" aria-hidden="true">
                <LogoMark size={120} className="project-card__mark" />
                <span className="project-card__tools">
                  {p.tools.slice(0, 4).map((tool) => <TechIcon key={tool} name={tool} size={22} />)}
                </span>
              </span>
              <span className="project-card__summary">{p.summary[lang]}</span>
              <span className="project-card__foot">
                <span className="muted">@{p.client}</span>
                <span className="project-card__more">{t.portfolio.details} <ArrowRightIcon width={16} height={16} /></span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="dots">
        {projects.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            className="dot"
            aria-current={i === index ? 'true' : undefined}
            aria-label={`${t.portfolio.goTo} ${i + 1}: ${p.title[lang]}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </section>
  );
}
