'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

/** "/" sends visitors to /pt/ or /en/: their saved choice first, then the browser language. */
export default function RootRedirect() {
  const router = useRouter();

  useEffect(() => {
    let lang = 'en';
    try {
      const saved = localStorage.getItem('lang');
      if (saved === 'en' || saved === 'pt') lang = saved;
      else if (navigator.language.toLowerCase().startsWith('pt')) lang = 'pt';
    } catch {
      /* storage blocked: use English */
    }
    router.replace(`/${lang}/`);
  }, [router]);

  return (
    <p>
      <Link href="/en/">English</Link> · <Link href="/pt/">Português</Link>
    </p>
  );
}
