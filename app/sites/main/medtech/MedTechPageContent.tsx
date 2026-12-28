'use client';

import { PageHead } from '@/components/layout/PageHead';
import { ArrowLeft, ArrowRight, Shield } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

// =============================================================================
// MEDTECH PAGE CONTENT — Client wrapper for i18n
// =============================================================================

export function MedTechPageContent() {
  const { t, dir } = useLanguage();

  return (
    <main id="main-content" dir={dir}>
      {/* Hero */}
      <PageHead
  back={{ href: '/', label: t('medtech.breadcrumb.home') }}
  title={<>{t('medtech.hero.title1')} <br />{t('medtech.hero.title2')}</>}
  sub={t('medtech.hero.text')}
  speak
/>

      {/* Leumit Partnership */}
      <section
        className="section-padding bg-page border-b border-fg/15"
        aria-labelledby="leumit-heading"
      >
        <div className="container-corporate">
          <div className="max-w-3xl">
<h2 id="leumit-heading" data-speakable className="heading-1 text-fg mt-3 mb-6">
              {t('medtech.partnership.title')}
            </h2>
            <p data-speakable className="body-large text-fg/75 mb-6">
              {t('medtech.partnership.text')}
            </p>
            <ul className="space-y-3">
              {[
                t('medtech.partnership.item1'),
                t('medtech.partnership.item2'),
                t('medtech.partnership.item3'),
                t('medtech.partnership.item4'),
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-fg/85">
                  <Shield className="w-5 h-5 text-good flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* MedTech Differentiators — 4 Value Props */}
      <section className="section-padding bg-panel" aria-labelledby="differentiators-heading">
        <div className="container-corporate">
<h2 id="differentiators-heading" className="heading-1 text-fg mt-3 mb-4">
            {t('medtech.diff.title')}
          </h2>
          <p className="body-large text-fg/75 max-w-3xl mb-12">
            {t('medtech.diff.text')}
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* 1. Access to Medical Data */}
            <article className="pm-box transition-colors">
              <h3 className="heading-3 text-fg mb-3">{t('medtech.diff.data.title')}</h3>
              <p className="text-sm text-fg/75 mb-4">
                {t('medtech.diff.data.text')}
              </p>
              <p className="text-xs font-semibold text-mark uppercase">
                {t('medtech.diff.data.label')}
              </p>
            </article>

            {/* 2. Clinical Trials Management */}
            <article className="pm-box transition-colors">
              <h3 className="heading-3 text-fg mb-3">{t('medtech.diff.trials.title')}</h3>
              <p className="text-sm text-fg/75 mb-4">
                {t('medtech.diff.trials.text')}
              </p>
              <p className="text-xs font-semibold text-mark uppercase">
                {t('medtech.diff.trials.label')}
              </p>
            </article>

            {/* 3. Market Research & Early-Stage Consulting */}
            <article className="pm-box transition-colors">
              <h3 className="heading-3 text-fg mb-3">{t('medtech.diff.helsinki.title')}</h3>
              <p className="text-sm text-fg/75 mb-4">
                {t('medtech.diff.helsinki.text')}
              </p>
              <p className="text-xs font-semibold text-mark uppercase">
                {t('medtech.diff.helsinki.label')}
              </p>
            </article>

            {/* 4. Digital Health Innovation */}
            <article className="pm-box transition-colors">
              <h3 className="heading-3 text-fg mb-3">{t('medtech.diff.digital.title')}</h3>
              <p className="text-sm text-fg/75 mb-4">
                {t('medtech.diff.digital.text')}
              </p>
              <p className="text-xs font-semibold text-mark uppercase">
                {t('medtech.diff.digital.label')}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Regulatory Support */}
      <section className="section-padding bg-page" aria-labelledby="regulatory-heading">
        <div className="container-corporate">
          <h2 id="regulatory-heading" className="heading-1 text-fg mb-4">
            {t('medtech.regulatory.title')}
          </h2>
          <p className="body-large text-fg/75 max-w-3xl mb-12">
            {t('medtech.regulatory.text')}
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <article className="pm-box">
              <h3 className="heading-3 text-fg mb-3">{t('medtech.regulatory.helsinki.title')}</h3>
              <p className="text-fg/75">
                {t('medtech.regulatory.helsinki.text')}
              </p>
            </article>

            <article className="pm-box">
              <h3 className="heading-3 text-fg mb-3">{t('medtech.regulatory.pilots.title')}</h3>
              <p className="text-fg/75">
                {t('medtech.regulatory.pilots.text')}
              </p>
            </article>

            <article className="pm-box">
              <h3 className="heading-3 text-fg mb-3">{t('medtech.regulatory.fda.title')}</h3>
              <p className="text-fg/75">
                {t('medtech.regulatory.fda.text')}
              </p>
            </article>
          </div>
        </div>
      </section>

      </main>
  );
}
