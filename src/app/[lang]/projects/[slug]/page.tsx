import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Detail } from '@/components/Detail';
import { findJob, findProject, locales, projects } from '@/data/content';
import { getLocale, href } from '@/lib/i18n';

type Props = { params: Promise<{ lang: string; slug: string }> };

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const dynamicParams = false;
export const generateStaticParams = () =>
  locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = findProject(slug);
  if (!project) return {};
  const { lang: l } = getLocale(lang);
  return { title: project.title[l], description: project.summary[l] };
}

export default async function ProjectPage({ params }: Props) {
  const p = await params;
  const { lang, t } = getLocale(p.lang);
  const project = findProject(p.slug);
  if (!project) notFound();
  const job = findJob(project.job);

  return (
    <Detail
      t={t}
      backHref={href(lang, '#portfolio')}
      barLabel={project.title[lang]}
      title={project.title[lang]}
      subtitle={`@${project.client}`}
      intro={project.summary[lang]}
      points={project.points.map((pt) => pt[lang])}
      tools={project.tools}
    >
      {project.screenshots.length > 0 && (
        <>
          <h2 className="section__title section__title--sm">{t.detail.screenshots}</h2>
          <ul className="box shots">
            {project.screenshots.map((src, i) => (
              <li key={src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${basePath}/${src}`} alt={`${project.title[lang]} — ${i + 1}`} loading="lazy" />
              </li>
            ))}
          </ul>
        </>
      )}
      {job && (
        <p className="detail__related">
          {t.detail.related}{' '}
          <Link href={href(lang, `/experience/${job.slug}`)}>{job.company}</Link>
        </p>
      )}
    </Detail>
  );
}
