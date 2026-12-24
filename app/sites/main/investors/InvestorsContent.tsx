'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, TrendingUp, Presentation, Handshake } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

export function InvestorsContent() {
  const { t, dir } = useLanguage();
  const DirArrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <main id="main-content">
      {/* Hero */}
      <section className="on-dark relative bg-page py-20 md:py-28 overflow-hidden">
        <Image
          src="/images/investors-hero.png"
          alt=""
          fill
          className="object-cover z-0"
          priority
        />
        <div className="absolute inset-0 bg-page/75 z-[1]" />
        <div className="absolute bottom-0 start-0 end-0 h-px bg-gradient-to-r from-transparent via-fg/15 to-transparent z-[2]" />
        <div className="container-corporate relative z-10">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-fg/65">
              <li>
                <Link href="/" className="hover:text-fg transition-colors">
                  {t('investors.breadcrumb.home')}
                </Link>
              </li>
              <li>
                <span className="mx-2">/</span>
              </li>
              <li className="text-mark">{t('investors.breadcrumb.current')}</li>
            </ol>
          </nav>

          <h1 data-speakable className="heading-display text-fg mb-6">
            {t('investors.hero.title1')}
            <br />
            <span className="text-mark">{t('investors.hero.title2')}</span>
          </h1>
          <p data-speakable className="text-xl text-fg/75 max-w-2xl leading-relaxed">
            {t('investors.hero.text')}
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-page" aria-labelledby="funding-heading">
        <div className="container-corporate">
          <h2 id="funding-heading" data-speakable className="heading-1 text-fg mb-12">
            {t('investors.process.title')}
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Pitch Deck */}
            <article className="bg-fg/[0.03] border border-fg/15 overflow-hidden group">
              <div className="relative w-full h-48 overflow-hidden">
                <Image
                  src="/images/investors-pitch-deck.png"
                  alt={t('investors.pitchDeck.title')}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-accent/22 flex items-center justify-center mb-6">
                  <Presentation className="w-6 h-6 text-mark" />
                </div>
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
            <article className="bg-fg/[0.03] border border-fg/15 overflow-hidden group">
              <div className="relative w-full h-48 overflow-hidden">
                <Image
                  src="/images/investors-matching.png"
                  alt={t('investors.matching.title')}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-accent/22 flex items-center justify-center mb-6">
                  <Handshake className="w-6 h-6 text-mark" />
                </div>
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
            <article className="bg-fg/[0.03] border border-fg/15 overflow-hidden group">
              <div className="relative w-full h-48 overflow-hidden">
                <Image
                  src="/images/investors-strategy.png"
                  alt={t('investors.strategy.title')}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-accent/22 flex items-center justify-center mb-6">
                  <TrendingUp className="w-6 h-6 text-mark" />
                </div>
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
          <p className="mx-auto max-w-2xl text-lg text-fg/85">{t('investors.network.text')}</p>
        </div>
      </section>

      {/* Firefly — the group's investment fund (Maor, 2026-12-01) */}
      <section className="section-padding bg-panel" aria-labelledby="firefly-heading">
        <div className="container-corporate max-w-3xl">
          <p className="text-sm font-semibold text-mark mb-3">
            {t('investors.firefly.tag')}
          </p>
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

      {/* CTA */}
      <section className="relative section-padding overflow-hidden text-center">
        
        <div className="container-corporate relative z-10">
          <h2 className="heading-1 text-fg mb-6">{t('investors.cta.title')}</h2>
          <p className="body-large text-fg/65 max-w-xl mx-auto mb-10">
            {t('investors.cta.text')}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-accent to-accent text-ink px-8 py-4 font-semibold hover:scale-[1.03] transition-transform"
          >
            {t('investors.cta.button')}
            <DirArrow className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
