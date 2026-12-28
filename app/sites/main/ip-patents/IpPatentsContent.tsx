'use client';

import { PageHead } from '@/components/layout/PageHead';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

// =============================================================================
// IP & PATENTS PAGE CONTENT — Client wrapper for i18n
// =============================================================================

export function IpPatentsContent() {
  const { t, dir } = useLanguage();

  return (
    <main id="main-content" dir={dir}>
      {/* Hero */}
      <PageHead
  back={{ href: '/', label: t('ip.breadcrumb.home') }}
  title={<>{t('ip.hero.title1')} <br />{t('ip.hero.title2')}</>}
  sub={t('ip.hero.text')}
/>

      {/* Services */}
      <section className="section-padding bg-page" aria-labelledby="ip-services-heading">
        <div className="container-corporate">
          <h2 id="ip-services-heading" className="heading-1 text-fg mb-12">
            {t('ip.services.title')}
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Patent Registration */}
            <article className="pm-box">
              <h3 className="heading-3 text-fg mb-3">{t('ip.patents.title')}</h3>
              <p className="text-fg/75 mb-4">
                {t('ip.patents.text')}
              </p>
              <ul className="space-y-2 text-sm text-fg/65">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  {t('ip.patents.item1')}
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  {t('ip.patents.item2')}
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  {t('ip.patents.item3')}
                </li>
              </ul>
            </article>

            {/* Prototyping */}
            <article className="pm-box">
              <h3 className="heading-3 text-fg mb-3">{t('ip.prototyping.title')}</h3>
              <p className="text-fg/75 mb-4">
                {t('ip.prototyping.text')}
              </p>
              <ul className="space-y-2 text-sm text-fg/65">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  {t('ip.prototyping.item1')}
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  {t('ip.prototyping.item2')}
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  {t('ip.prototyping.item3')}
                </li>
              </ul>
            </article>

            {/* IP Strategy */}
            <article className="pm-box">
              <h3 className="heading-3 text-fg mb-3">{t('ip.strategy.title')}</h3>
              <p className="text-fg/75 mb-4">
                {t('ip.strategy.text')}
              </p>
              <ul className="space-y-2 text-sm text-fg/65">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  {t('ip.strategy.item1')}
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  {t('ip.strategy.item2')}
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  {t('ip.strategy.item3')}
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      </main>
  );
}
