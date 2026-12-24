'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Cpu,
  Rocket,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

// =============================================================================
// TECH DEVELOPMENT PAGE CONTENT — Client wrapper for i18n
// =============================================================================

export function TechDevContent() {
  const { t, dir } = useLanguage();
  const DirArrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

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
      <section className="relative bg-page py-20 md:py-28">
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-fg/15 to-transparent" />
        <div className="container-corporate">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-fg/65">
              <li>
                <Link href="/" className="hover:text-fg transition-colors">
                  {t('tech.breadcrumb.home')}
                </Link>
              </li>
              <li>
                <span className="mx-2">/</span>
              </li>
              <li className="text-mark">{t('tech.breadcrumb.current')}</li>
            </ol>
          </nav>

          <h1 className="heading-display text-fg mb-6">
            {t('tech.hero.title1')}
            <br />
            <span className="text-mark">{t('tech.hero.title2')}</span>
          </h1>
          <p className="text-xl text-fg/75 max-w-2xl leading-relaxed">
            {t('tech.hero.text')}
          </p>
        </div>
      </section>

      {/* Tech Partner Differentiator */}
      <section
        className="section-padding bg-page border-b border-fg/15"
        aria-labelledby="differentiator-heading"
      >
        <div className="container-corporate">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-semibold text-mark">
                {t('tech.diff.tag')}
              </span>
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

            <aside className="bg-panel p-8">
              <h3 className="text-sm font-semibold text-fg/65 mb-6">
                {t('tech.diff.aside.title')}
              </h3>
              <div className="space-y-4">
                {comparisonRows.map((row) => (
                  <div key={row.shop} className="grid grid-cols-2 gap-4 text-sm">
                    <div className="bg-fg/[0.03] p-3 text-fg/65 line-through">
                      {row.shop}
                    </div>
                    <div className="bg-accent/22 p-3 text-fg font-medium">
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
            <article className="bg-fg/[0.03] border border-fg/15 p-8 hover:border-mark/40 transition-colors">
              <div className="w-12 h-12 bg-accent/22 flex items-center justify-center mb-6">
                <Rocket className="w-6 h-6 text-mark" />
              </div>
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
            <article className="bg-fg/[0.03] border border-fg/15 p-8 hover:border-mark/40 transition-colors">
              <div className="w-12 h-12 bg-accent/22 flex items-center justify-center mb-6">
                <Cpu className="w-6 h-6 text-mark" />
              </div>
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
            <article className="bg-fg/[0.03] border border-fg/15 p-8 hover:border-mark/40 transition-colors">
              <div className="w-12 h-12 bg-accent/22 flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6 text-mark" />
              </div>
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

      {/* CTA */}
      <section className="section-padding bg-page text-center">
        <div className="container-corporate">
          <h2 className="heading-1 text-fg mb-6">{t('tech.cta.title')}</h2>
          <p className="body-large text-fg/65 max-w-xl mx-auto mb-10">
            {t('tech.cta.text')}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-accent to-accent text-ink px-8 py-4 font-semibold hover:scale-[1.03] transition-transform"
          >
            {t('tech.cta.button')}
            <DirArrow className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
