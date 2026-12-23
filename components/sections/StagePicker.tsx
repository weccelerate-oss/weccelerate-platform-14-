'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

/**
 * "Where are you now?" The homepage talks to visitors in the sentences they
 * actually say (and type into Google / ChatGPT) and sends each to its guide.
 */
const LINES = {
  he: [
    ['יש לי רעיון', 'עוד אין מוצר, חברה או צוות', '/guides/mi-yachol-laazor-li-im-rayon'],
    ['יש לי רעיון לאפליקציה', 'מה בודקים לפני שמפתחים', '/guides/rayon-le-applicatzia'],
    ['יש לי המצאה או פטנט', 'איך שומרים עליה ומה עושים איתה', '/guides/yesh-li-hamtzaa'],
    ['יש לי מיזם ואני צריך ליווי', 'איזה ליווי מתאים לשלב שלכם', '/guides/livui-mizmim'],
    ['אני מחפש משקיע', 'למי פונים ומה מכינים קודם', '/guides/mechapes-mashkia'],
    ['יש לי מיזם רפואי', 'רגולציה, פיילוט ומשקיעים', '/guides/rayon-le-machshir-refui'],
  ],
  en: [
    ['I have an idea', 'No product, company or team yet', '/en/guides/how-to-start-a-startup-israel'],
    ['I want to build an app', 'What to plan before development', '/en/guides/app-development-cost-israel'],
    ['I need a first version', 'How to scope and build an MVP', '/en/guides/how-to-build-mvp'],
    ['I am looking for an investor', 'Who to approach and what to prepare', '/en/guides/raise-funding-israel'],
    ['I have a medical venture', 'Regulation, pilots and investors', '/en/guides/medtech-startup-israel'],
  ],
} as const;

export function StagePicker() {
  const { t, lang, dir } = useLanguage();
  const Arrow = dir === 'rtl' ? ArrowLeft : ArrowRight;
  return (
    <section aria-labelledby="stage-title" className="bg-[#c8a951] text-[#070b1e]">
      <div className="container-corporate grid gap-10 py-16 sm:py-20 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <h2 id="stage-title" className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            {t('stage.title')}
          </h2>
          <p className="mt-5 max-w-sm text-lg">{t('stage.subtitle')}</p>
          <Link
            href={lang === 'en' ? '/en/guides' : '/guides'}
            className="mt-6 inline-block font-semibold underline underline-offset-4 hover:no-underline"
          >
            {t('stage.all')}
          </Link>
        </div>
        <ul className="border-t border-[#070b1e]/30">
          {LINES[lang].map(([line, hint, href]) => (
            <li key={href} className="border-b border-[#070b1e]/30">
              <Link
                href={href}
                className="group flex items-center justify-between gap-6 px-2 py-5 transition-colors hover:bg-[#070b1e] hover:text-[#e8d48b] focus-visible:bg-[#070b1e] focus-visible:text-[#e8d48b]"
              >
                <span className="sm:flex sm:flex-1 sm:items-baseline sm:justify-between sm:gap-6">
                  <span className="block text-xl font-bold sm:text-2xl">{line}</span>
                  <span className="mt-1 block text-base sm:mt-0">{hint}</span>
                </span>
                <Arrow
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-x-1 ltr:group-hover:translate-x-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
