'use client';

/**
 * /thanks — the page every delivered lead lands on.
 *
 * Its URL is the conversion goal for GA4, Google Ads and Meta, so it must
 * only be reachable after a real submission (forms redirect here; direct
 * visits are harmless but noindex). Content: what happens next, three
 * guides to read meanwhile, and a direct line for anything urgent.
 */

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { PageHead } from '@/components/layout/PageHead';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { useLanguage } from '@/lib/i18n';
import { WHATSAPP_PHONE } from '@/lib/leads/whatsapp-gate';

/** Slugs from lib/seo/guides-catalog.ts. English readers get the guides hub. */
const GUIDES: Array<{ slug: string; he: string; en: string }> = [
  { slug: 'eich-lehakim-startup', he: 'איך מקימים סטארטאפ: המדריך המלא', en: 'How to start a startup: the full guide' },
  { slug: 'pitch-deck-startup', he: 'איך בונים מצגת משקיעים שמגייסת', en: 'Building a pitch deck that raises' },
  { slug: 'eich-bonim-mvp', he: 'MVP: מה לבנות קודם ומה לדחות', en: 'MVP: what to build first' },
];

export default function ThanksContent() {
  const { t, lang } = useLanguage();
  const params = useSearchParams();
  const from = params.get('from') || '';
  const isWhatsApp = from === 'whatsapp_gate';

  return (
    <main id="main-content">
      <PageHead
        back={{ href: '/', label: t('thanks.back') }}
        title={t('thanks.title')}
        sub={isWhatsApp ? t('thanks.sub.whatsapp') : t('thanks.sub')}
      />
      <div className="pm-body">
        <div className="container-corporate pm-text">
          <ol className="pm-nums">
            {[t('thanks.step1'), t('thanks.step2'), t('thanks.step3')].map((step) => <li key={step}>{step}</li>)}
          </ol>
          <p>
            {t('thanks.urgent')}:{' '}
            <TrackedLink trackAction="click.phone" trackMeta={{ location: 'thanks' }} href="tel:+972555647538" className="pm-link">
              <span dir="ltr">055-564-7538</span>
            </TrackedLink>
            {', '}
            <TrackedLink
              trackAction="click.whatsapp"
              trackMeta={{ location: 'thanks', gate: 'bypass-after-lead' }}
              href={`https://wa.me/${WHATSAPP_PHONE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="pm-link"
            >
              WhatsApp
            </TrackedLink>
          </p>
          <h2 className="!mt-16">{t('thanks.meanwhile')}</h2>
          <ul>
            {GUIDES.map((g) => (
              <li key={g.slug} className="border-t-2 border-fg">
                <Link href={lang === 'en' ? '/en/guides' : `/guides/${g.slug}`} className="pm-row">
                  <span><b>{lang === 'en' ? g.en : g.he}</b></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
