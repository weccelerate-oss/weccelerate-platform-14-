'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/lib/i18n';

/** Pages that already end in a form, or have their own next step. */
const SKIP = /^\/(contact|thanks|privacy|terms|accessibility)?$/;

/** The gold band above the footer. */
export function CtaBand() {
  const { lang } = useLanguage();
  const path = (usePathname() || '').replace(/^\/sites\/[^/]+/, '').replace(/(.)\/$/, '$1') || '/';
  if (SKIP.test(path)) return null;
  const service = path.match(/^\/services\/([\w-]+)$/)?.[1];
  const en = lang === 'en' || path.startsWith('/en');
  return (
    <section className="pm-cta" dir={en ? 'ltr' : 'rtl'}>
      <div className="container-corporate">
        <h2>{en ? 'Tell us what you already have' : 'ספרו לנו מה כבר יש לכם'}</h2>
        <Link href={service ? `/contact?service=${service}&source=service-page` : '/contact'} className="pm-btn">
          {en ? 'Book an intro call' : 'קבעו שיחת היכרות'}
        </Link>
      </div>
    </section>
  );
}
