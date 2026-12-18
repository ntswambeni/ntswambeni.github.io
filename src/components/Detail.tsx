import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Dictionary } from '@/data/ui';
import { Footer } from './Footer';
import { ChevronLeftIcon } from './Icons';
import { TechIcon } from './TechIcon';

type Props = {
  t: Dictionary;
  backHref: string;
  barLabel: string;
  title: string;
  subtitle: string;
  intro?: string;
  points: string[];
  tools: string[];
  children?: ReactNode;
};

/** Detail screen from the design: grey back bar, title, @company, bullets and a tools box. */
export function Detail({ t, backHref, barLabel, title, subtitle, intro, points, tools, children }: Props) {
  return (
    <article className="detail">
      <div className="subbar">
        <div className="container subbar__inner">
          <Link href={backHref} className="subbar__back">
            <ChevronLeftIcon width={28} height={28} />
            <span className="sr-only">{t.detail.back}</span>
          </Link>
          <p className="subbar__label">{barLabel}</p>
        </div>
      </div>

      <div className="container container--narrow detail__body">
        <h1 className="detail__title">{title}</h1>
        <p className="detail__subtitle">{subtitle}</p>
        {intro && <p className="detail__intro">{intro}</p>}

        <ul className="bullets">
          {points.map((p) => <li key={p.slice(0, 32)}>{p}</li>)}
        </ul>

        {children}

        <h2 className="section__title section__title--sm">{t.detail.tools}</h2>
        <ul className="box tool-box">
          {tools.map((name) => (
            <li key={name} className="tool tool--stack">
              <TechIcon name={name} size={40} />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </div>
      <Footer t={t} />
    </article>
  );
}
