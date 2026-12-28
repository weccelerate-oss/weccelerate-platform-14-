'use client';

import { PageHead } from '@/components/layout/PageHead';
import {
  ArrowLeft,
  ArrowRight,
        CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

// =============================================================================
// TECH DEVELOPMENT PAGE CONTENT — Client wrapper for i18n
// =============================================================================

export function TechDevContent() {
  const { t, dir } = useLanguage();

  const diffItems = [
    t('tech.diff.item1'),
    t('tech.diff.item2'),
    t('tech.diff.item3'),
    t('tech.diff.item4'),
  ];

  const comparisonRows = [
    { shop: t('tech.diff.shop1'), partner: t('tech.diff.partner1') },
    { shop: t('tech.diff.shop2'), partner: t('tech.diff.partner2') },
    { shop: t('tech.diff.shop3'), partner: t('tech.diff.partner3') },
    { shop: t('tech.diff.shop4'), partner: t('tech.diff.partner4') },
  ];

  return (
    <main id="main-content" dir={dir}>
      {/* Hero */}
      <PageHead
  back={{ href: '/', label: t('tech.breadcrumb.home') }}
  title={<>{t('tech.hero.title1')} <br />{t('tech.hero.title2')}</>}
  sub={t('tech.hero.text')}
/>

      {/* Tech Partner Differentiator */}
      <section
        className="section-padding bg-page border-b border-fg/15"
        aria-labelledby="differentiator-heading"
      >
        <div className="container-corporate">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
<h2 id="differentiator-heading" className="heading-1 text-fg mt-3 mb-6">
                {t('tech.diff.title')}
              </h2>
              <p className="body-large text-fg/75 mb-8">
                {t('tech.diff.text')}
              </p>
              <ul className="space-y-4">
                {diffItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-fg/85">
                    <CheckCircle2 className="w-5 h-5 text-mark mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <aside>
              <h3 className="mb-4">
                {t('tech.diff.aside.title')}
              </h3>
              <div>
                {comparisonRows.map((row) => (
                  <div key={row.shop} className="pm-box grid grid-cols-2 gap-6">
                    <div className="text-fg/65">
                      {row.shop}
                    </div>
                    <div className="font-semibold">
                      {row.partner}
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-panel" aria-labelledby="services-heading">
        <div className="container-corporate">
          <h2 id="services-heading" className="heading-1 text-fg mb-12">
            {t('tech.services.title')}
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* MVP Development */}
            <article className="pm-box transition-colors">
              <h3 className="heading-3 text-fg mb-3">{t('tech.mvp.title')}</h3>
              <p className="text-fg/75 mb-4">
                {t('tech.mvp.text')}
              </p>
              <ul className="space-y-2 text-sm text-fg/65">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  {t('tech.mvp.item1')}
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  {t('tech.mvp.item2')}
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  {t('tech.mvp.item3')}
                </li>
              </ul>
            </article>

            {/* CTO as a Service */}
            <article className="pm-box transition-colors">
              <h3 className="heading-3 text-fg mb-3">{t('tech.cto.title')}</h3>
              <p className="text-fg/75 mb-4">
                {t('tech.cto.text')}
              </p>
              <ul className="space-y-2 text-sm text-fg/65">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  {t('tech.cto.item1')}
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  {t('tech.cto.item2')}
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  {t('tech.cto.item3')}
                </li>
              </ul>
            </article>

            {/* Post-MVP Scaling */}
            <article className="pm-box transition-colors">
              <h3 className="heading-3 text-fg mb-3">{t('tech.scaling.title')}</h3>
              <p className="text-fg/75 mb-4">
                {t('tech.scaling.text')}
              </p>
              <ul className="space-y-2 text-sm text-fg/65">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  {t('tech.scaling.item1')}
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  {t('tech.scaling.item2')}
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  {t('tech.scaling.item3')}
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      </main>
  );
}
