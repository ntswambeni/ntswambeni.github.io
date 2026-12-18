import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Detail } from '@/components/Detail';
import { experience, findJob, locales } from '@/data/content';
import { getLocale, href } from '@/lib/i18n';

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () =>
  locales.flatMap((lang) => experience.map((job) => ({ lang, slug: job.slug })));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const job = findJob(slug);
  if (!job) return {};
  const { lang: l } = getLocale(lang);
  return { title: `${job.role[l]} @ ${job.company}`, description: job.summary?.[l] ?? job.points[0][l] };
}

export default async function JobPage({ params }: Props) {
  const p = await params;
  const { lang, t } = getLocale(p.lang);
  const job = findJob(p.slug);
  if (!job) notFound();

  return (
    <Detail
      t={t}
      backHref={href(lang, '#experience')}
      barLabel={job.period[lang]}
      title={job.role[lang]}
      subtitle={`@${job.company} · ${job.location[lang]}`}
      intro={job.summary?.[lang]}
      points={job.points.map((pt) => pt[lang])}
      tools={job.tools}
    />
  );
}
