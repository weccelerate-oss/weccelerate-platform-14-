'use client';

import { PageHead } from '@/components/layout/PageHead';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import {
  FAQ_CATALOG,
  FAQ_INTENTS,
  type FaqIntent,
} from '@/lib/seo/faq-catalog';

export default function FaqContent() {
  const { t, lang, dir } = useLanguage();

  const grouped = (Object.keys(FAQ_INTENTS) as FaqIntent[]).map((intent) => ({
    intent,
    label: FAQ_INTENTS[intent],
    items: FAQ_CATALOG.filter((f) => f.intent === intent),
  }));

  return (
    <main
      className="min-h-screen bg-page text-fg font-heebo"
      id="main-content"
    >
      {/* Hero band */}
      <PageHead
  back={{ href: '/', label: t('faq.breadcrumb.home') }}
  title={t('faq.hero.title')}
  sub={t('faq.hero.intro')}
  speak
/>

      <div className="container-corporate py-12 md:py-16">
        <nav aria-label="FAQ sections" className="mb-14 flex flex-wrap gap-2.5">
          {grouped.map(({ intent, label }) => (
            <a key={intent} href={`#${intent}`} className="pm-chip">{label[lang]}</a>
          ))}
        </nav>

        <div className="space-y-14">
          {grouped.map(({ intent, label, items }) => (
            <section key={intent} id={intent} className="scroll-mt-24">
              <h2 className="mb-5">{label[lang]}</h2>
              <div className="max-w-[46rem]">
                {items.map((faq) => (
                  <details key={faq.id} id={faq.id}
                    className="pm-qa">
<summary>{faq.question[lang]}</summary>
<div><FaqAnswer text={faq.answer[lang]} lang={lang} /></div>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

/** Answers point to guides by path; show a readable link instead of the raw path. */
function FaqAnswer({ text, lang }: { text: string; lang: 'he' | 'en' }) {
  return (
    <>
      {text.split(/(?<![\w.])(\/guides\/[a-z0-9-]+)/g).map((part, i) =>
        i % 2 ? (
          <Link key={i} href={part} className="pm-link">
            {lang === 'he' ? 'המלא' : 'the full guide'}
          </Link>
        ) : (
          part
        ),
      )}
    </>
  );
}
