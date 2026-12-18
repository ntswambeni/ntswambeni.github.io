import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { Experience } from '@/components/Experience';
import { Hero } from '@/components/Hero';
import { Portfolio } from '@/components/Portfolio';
import { SnapScroll } from '@/components/SnapScroll';
import { Tools } from '@/components/Tools';
import { features } from '@/data/content';
import { getLocale } from '@/lib/i18n';

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, t } = getLocale((await params).lang);
  return (
    <>
      <SnapScroll />
      <Hero t={t} />
      <About lang={lang} t={t} />
      <Experience lang={lang} t={t} />
      <Tools lang={lang} t={t} />
      {features.portfolio && <Portfolio lang={lang} t={t} />}
      <Contact lang={lang} t={t} />
    </>
  );
}
