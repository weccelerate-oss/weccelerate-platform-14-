'use client';

import { PageHead } from '@/components/layout/PageHead';
import { useLanguage } from '@/lib/i18n';
import { TermsContent as TermsBody } from './terms-content';

// =============================================================================
// TERMS PAGE CONTENT — Client wrapper for i18n
// =============================================================================

export function TermsContent() {
  const { t, dir } = useLanguage();

  return (
    <main id="main-content" dir={dir}>
      {/* Hero Section */}
      <PageHead
  back={{ href: '/', label: t('terms.breadcrumb.home') }}
  title={<>{t('terms.hero.title1')} {t('terms.hero.title2')}</>}
  titleId="terms-hero-heading"
  meta={t('terms.hero.updated')}
/>

      {/* Terms Content */}
      <section className="section-padding bg-page">
        <div className="container-corporate">
          <div className="max-w-[800px] mx-auto">
            <TermsBody />
          </div>
        </div>
      </section>
    </main>
  );
}
