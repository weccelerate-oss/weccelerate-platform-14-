'use client';

import { PageHead } from '@/components/layout/PageHead';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

export function InvestorsContent() {
  const { t, dir } = useLanguage();
  const DirArrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <main id="main-content">
      {/* Hero */}
      <PageHead
  back={{ href: '/', label: t('investors.breadcrumb.home') }}
  title={<>{t('investors.hero.title1')} <br />{t('investors.hero.title2')}</>}
  sub={t('investors.hero.text')}
  speak
/>

      {/* Services */}
      <section className="section-padding bg-page" aria-labelledby="funding-heading">
        <div className="container-corporate">
          <h2 id="funding-heading" data-speakable className="heading-1 text-fg mb-12">
            {t('investors.process.title')}
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Pitch Deck */}
            <article className="pm-card overflow-hidden group">
              <div className="relative w-full h-48 overflow-hidden">
                <Image
                  src="/images/investors-pitch-deck.png"
                  alt={t('investors.pitchDeck.title')}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />

              </div>
              <div className="p-8">
                <h3 className="heading-3 text-fg mb-3">{t('investors.pitchDeck.title')}</h3>
                <p className="text-fg/75 mb-4">
                  {t('investors.pitchDeck.text')}
                </p>
                <ul className="space-y-2 text-sm text-fg/65">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {t('investors.pitchDeck.item1')}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {t('investors.pitchDeck.item2')}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {t('investors.pitchDeck.item3')}
                  </li>
                </ul>
              </div>
            </article>

            {/* Investor Matching */}
            <article className="pm-card overflow-hidden group">
              <div className="relative w-full h-48 overflow-hidden">
                <Image
                  src="/images/investors-matching.png"
                  alt={t('investors.matching.title')}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />

              </div>
              <div className="p-8">
                <h3 className="heading-3 text-fg mb-3">{t('investors.matching.title')}</h3>
                <p className="text-fg/75 mb-4">
                  {t('investors.matching.text')}
                </p>
                <ul className="space-y-2 text-sm text-fg/65">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {t('investors.matching.item1')}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {t('investors.matching.item2')}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {t('investors.matching.item3')}
                  </li>
                </ul>
              </div>
            </article>

            {/* Fundraising Strategy */}
            <article className="pm-card overflow-hidden group">
              <div className="relative w-full h-48 overflow-hidden">
                <Image
                  src="/images/investors-strategy.png"
                  alt={t('investors.strategy.title')}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />

              </div>
              <div className="p-8">
                <h3 className="heading-3 text-fg mb-3">{t('investors.strategy.title')}</h3>
                <p className="text-fg/75 mb-4">
                  {t('investors.strategy.text')}
                </p>
                <ul className="space-y-2 text-sm text-fg/65">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {t('investors.strategy.item1')}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {t('investors.strategy.item2')}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {t('investors.strategy.item3')}
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Investor Network Stats */}
      <section className="on-dark relative section-padding overflow-hidden" aria-labelledby="network-heading">
        <Image
          src="/images/investors-network.png"
          alt=""
          fill
          className="object-cover z-0"
        />
        <div className="absolute inset-0 bg-page/80 z-[1]" />
        <div className="container-corporate relative z-10 text-center">
          <h2 id="network-heading" className="heading-1 text-fg mb-6">
            {t('investors.network.title')}
          </h2>
          <p className="max-w-2xl text-lg text-fg/85">{t('investors.network.text')}</p>
        </div>
      </section>

      {/* Firefly — the group's investment fund (Maor, 2026-12-01) */}
      <section className="section-padding bg-panel" aria-labelledby="firefly-heading">
        <div className="container-corporate max-w-3xl">
<h2 id="firefly-heading" className="heading-2 text-fg mb-4">
            {t('investors.firefly.title')}
          </h2>
          <p className="text-lg text-fg/85 leading-relaxed mb-6">{t('investors.firefly.text')}</p>
          <a
            href="https://firefly-tec.com/"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 font-semibold text-mark hover:text-mark"
          >
            {t('investors.firefly.link')}
            <DirArrow className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      </main>
  );
}
