'use client';

import Link from 'next/link';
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
      <section
        className="relative py-20 md:py-28 bg-page"
        aria-labelledby="terms-hero-heading"
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-l from-page via-page/95 to-panel/90" />

        {/* Gold accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-fg/15 to-transparent" />

        {/* Content */}
        <div className="relative z-10 container-corporate w-full">
          <div className="max-w-3xl">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex items-center gap-2 text-sm text-fg/65">
                <li>
                  <Link href="/" className="hover:text-fg transition-colors">
                    {t('terms.breadcrumb.home')}
                  </Link>
                </li>
                <li><span className="mx-2">/</span></li>
                <li className="text-mark">{t('terms.breadcrumb.current')}</li>
              </ol>
            </nav>

            <h1
              id="terms-hero-heading"
              className="heading-display text-fg mb-6"
            >
              {t('terms.hero.title1')}
              <br />
              <span className="text-mark">
                {t('terms.hero.title2')}
              </span>
            </h1>

            <p className="text-lg text-fg/75 leading-relaxed max-w-2xl">
              {t('terms.hero.updated')}
            </p>
          </div>
        </div>
      </section>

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
