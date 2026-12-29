'use client';

/**
 * PressContent — /press page (fully i18n, RTL/LTR aware).
 *
 * All visible copy resolves through useLanguage()/t('press.*'). Per-mention
 * titles and excerpts are keyed by the stable PressMention `id`; dates, URLs,
 * and outlet names remain data from lib/seo/press-catalog.ts.
 */

import { PageHead } from '@/components/layout/PageHead';
import Image from 'next/image';
import { Mail } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import {
  PRESS_MENTIONS,
  PRESS_CATEGORIES,
  OUTLET_METADATA,
  sortPressDescending,
  type PressCategory,
} from '@/lib/seo/press-catalog';

export default function PressContent() {
  const { t, lang } = useLanguage();

  // Catalog entries added without a translation key show their own text, not the key.
  const tr = (key: string, fallback: string) => {
    const value = t(key);
    return value === key ? fallback : value;
  };

  const mentions = sortPressDescending(PRESS_MENTIONS);

  const grouped = (Object.keys(PRESS_CATEGORIES) as PressCategory[])
    .map((cat) => ({
      category: cat,
      items: mentions.filter((m) => m.category === cat),
    }))
    .filter((g) => g.items.length > 0);

  const hasPress = mentions.length > 0;

  const dateLocale = lang === 'he' ? 'he-IL' : 'en-US';

  return (
    <main
      className="min-h-screen bg-page text-fg font-heebo"
      id="main-content"
    >
      {/* Hero band */}
      <PageHead
  back={{ href: '/', label: t('press.breadcrumb.home') }}
  title={<>WeCcelerate {t('press.hero.titleSuffix')}</>}
  sub={t('press.hero.lead')}
  speak
/>

      <div className="container-corporate py-12 md:py-16">
        {!hasPress && (
          <div className="pm-box text-center">
            <p className="text-base md:text-lg text-fg/85">{t('press.empty')}</p>
          </div>
        )}

        <div className="space-y-14">
          {grouped.map(({ category, items }) => (
            <section key={category} id={category} className="scroll-mt-24">
              <div className="mb-6 flex items-end justify-between gap-4 border-b border-fg/15 pb-3">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                  {t(`press.category.${category}`)}
                </h2>
              </div>
              <ul className="space-y-4">
                {items.map((mention) => {
                  const outlet = OUTLET_METADATA[mention.outlet];
                  const outletName =
                    lang === 'he'
                      ? outlet?.nameHe ?? outlet?.name ?? mention.outlet
                      : outlet?.name ?? mention.outlet;
                  // A year-only date ('2022') is shown as the year, not as 1 January.
                  const dateFormatted = mention.date.length === 4 ? mention.date : new Date(mention.date).toLocaleDateString(dateLocale, {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  });
                  const content = (
                    <article className="pm-box transition-all md:flex md:items-start md:gap-5">
                      {mention.image && (
                        <div className="relative mb-4 aspect-[900/520] w-full flex-shrink-0 overflow-hidden rounded-sm border border-fg/15 bg-white md:mb-0 md:w-64">
                          <Image
                            src={mention.image}
                            alt={`${outletName}: ${tr(`press.item.${mention.id}.title`, mention.title)}`}
                            fill
                            sizes="(min-width: 768px) 256px, 100vw"
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                      <div className="mb-2 flex items-center gap-3 text-xs text-fg/65">
                        <span className="font-semibold text-mark">
                          {outletName}
                        </span>
                        <span>·</span>
                        <time dateTime={mention.date}>{dateFormatted}</time>
                      </div>
                      <h3 className="mb-2 text-lg font-semibold text-fg">
                        {tr(`press.item.${mention.id}.title`, mention.title)}
                      </h3>
                      {mention.excerpt && (
                        <p className="text-sm leading-relaxed text-fg/75">
                          {tr(`press.item.${mention.id}.excerpt`, mention.excerpt ?? '')}
                        </p>
                      )}
                      </div>
                    </article>
                  );

                  return (
                    <li key={mention.id}>
                      {mention.url ? (
                        <a href={mention.url} target="_blank" rel="noopener noreferrer">
                          {content}
                        </a>
                      ) : (
                        content
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>

        <section className="pm-box mt-16 relative overflow-hidden text-center">
          <div className="relative z-10">
<h2 className="mb-3 text-2xl md:text-3xl font-bold">{t('press.cta.title')}</h2>
            <p className="mb-6 text-base md:text-lg text-fg/85 max-w-2xl">
              {t('press.cta.text')}
            </p>
            <a
              href="mailto:info@weccelerate.co.il?subject=Press%20Inquiry"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-accent to-accent text-ink px-7 py-3.5 text-base font-bold rounded-sm shadow-lg shadow-transparent hover:shadow-xl hover:shadow-transparent transition-all"
            >
              <Mail className="w-5 h-5" />
              info@weccelerate.co.il
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
