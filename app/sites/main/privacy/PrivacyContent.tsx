'use client';

import { PageHead } from '@/components/layout/PageHead';
import { useLanguage } from '@/lib/i18n';
import { PrivacyBody } from './privacy-content';

// =============================================================================
// PRIVACY PAGE CONTENT — Client wrapper for i18n
// =============================================================================

export function PrivacyContent() {
  const { t, dir } = useLanguage();

  return (
    <main id="main-content" dir={dir}>
      {/* Hero Section */}
      <PageHead
  back={{ href: '/', label: t('terms.breadcrumb.home') }}
  title={dir === 'rtl' ? 'מדיניות פרטיות' : 'Privacy Policy'}
  titleId="privacy-hero-heading"
  meta={dir === 'rtl' ? 'עדכון אחרון: פברואר 2026' : 'Last Updated: February 2026'}
/>

      {/* Privacy Content */}
      <section className="section-padding bg-page">
        <div className="container-corporate">
          <div className="max-w-[800px] mx-auto">
            <PrivacyBody />
          </div>
        </div>
      </section>
    </main>
  );
}
