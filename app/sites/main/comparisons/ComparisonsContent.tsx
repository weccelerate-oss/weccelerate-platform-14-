'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';
import { LeadForm } from '@/components/forms/LeadForm';

// =============================================================================
// COMPARISONS PAGE CONTENT — client component (i18n)
// =============================================================================

interface Competitor {
  id: string;
  name: string;
  type: 'accelerator' | 'incubator' | 'community' | 'venture-builder';
  url?: string;
}

const COMPETITORS: Competitor[] = [
  {
    id: '8200-eisp',
    name: '8200 EISP',
    type: 'accelerator',
    url: 'https://www.startau.tau.ac.il/programs/8200-entrepreneurship-and-innovation-support-program',
  },
  {
    id: 'the-junction',
    name: 'The Junction (F2 Capital)',
    type: 'accelerator',
    url: 'https://www.thejunction.tech',
  },
  {
    id: 'masschallenge-israel',
    name: 'MassChallenge Israel',
    type: 'accelerator',
    url: 'https://masschallenge.org/programs/israel',
  },
  {
    id: 'google-startups',
    name: 'Google for Startups Campus Tel Aviv',
    type: 'community',
    url: 'https://startup.google.com/campus/tel-aviv',
  },
  {
    id: 'techstars-tel-aviv',
    name: 'Techstars Tel Aviv',
    type: 'accelerator',
    url: 'https://www.techstars.com/accelerators/tel-aviv',
  },
  {
    id: 'pitango-first',
    name: 'Pitango First',
    type: 'accelerator',
    url: 'https://www.pitango.com',
  },
];

// Head-to-head field keys (label + WeCcelerate value share the same suffix).
const HEAD_TO_HEAD_FIELDS = [
  'model',
  'equity',
  'duration',
  'focus',
  'medicalData',
  'operationalTeam',
  'investorNetwork',
  'relationshipAfter',
] as const;

export default function ComparisonsContent() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-[#070b1e]" id="main-content">
      <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/50">
          <Link href="/" className="hover:text-[#c8a951]">{t('comparisons.breadcrumb.home')}</Link>
          <span className="mx-2">›</span>
          <span aria-current="page" className="text-white">{t('comparisons.breadcrumb.current')}</span>
        </nav>

        <header className="mb-10">
          <h1 className="mb-4 text-3xl font-bold text-white md:text-5xl">
            {t('comparisons.hero.title')}
          </h1>
          <p data-speakable className="max-w-3xl text-lg leading-relaxed text-white/70">
            {t('comparisons.hero.intro').replace('{count}', String(COMPETITORS.length))}
          </p>
        </header>

        {/* WeCcelerate at a glance */}
        <section className="mb-12 border-2 border-[#c8a951]/30 bg-[#c8a951]/10 p-6 md:p-8">
          <div className="mb-4 flex items-center gap-3">
            <span className="rounded-full bg-gradient-to-r from-[#c8a951] to-[#e8d48b] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#070b1e]">
              WeCcelerate
            </span>
            <span className="text-sm text-[#e8d48b]">{t('comparisons.glance.badge')}</span>
          </div>
          <dl className="grid gap-4 md:grid-cols-2">
            {HEAD_TO_HEAD_FIELDS.map((field) => (
              <div key={field}>
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#c8a951]">
                  {t(`comparisons.field.${field}`)}
                </dt>
                <dd className="mt-1 text-white">{t(`comparisons.weccelerate.${field}`)}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Competitor sections */}
        <div className="space-y-10">
          {COMPETITORS.map((c) => (
            <section
              key={c.id}
              id={c.id}
              className="scroll-mt-24 border border-white/[0.06] bg-white/[0.03] p-6"
            >
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-2xl font-bold text-white">
                  WeCcelerate vs <span className="text-white/70">{c.name}</span>
                </h2>
                {c.url && (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-white/50 hover:text-[#c8a951]"
                  >
                    {t('comparisons.card.officialSite')}
                  </a>
                )}
              </div>

              <p className="mb-5 leading-relaxed text-white/70">{t(`comparisons.${c.id}.what`)}</p>

              <dl className="mb-5 grid gap-3 border border-white/[0.06] bg-white/[0.05] p-4 text-sm md:grid-cols-3">
                <div>
                  <dt className="text-xs font-semibold uppercase text-white/50">{t('comparisons.card.equity')}</dt>
                  <dd className="mt-0.5 text-white">{t(`comparisons.${c.id}.equity`)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase text-white/50">{t('comparisons.card.duration')}</dt>
                  <dd className="mt-0.5 text-white">{t(`comparisons.${c.id}.duration`)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase text-white/50">{t('comparisons.card.type')}</dt>
                  <dd className="mt-0.5 text-white">
                    {t(`comparisons.type.${c.type}`)}
                  </dd>
                </div>
              </dl>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="border border-white/[0.06] p-4">
                  <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-white/70">
                    {t('comparisons.card.theirStrength')}
                  </h3>
                  <p className="text-sm text-white/70">{t(`comparisons.${c.id}.strength`)}</p>
                </div>
                <div className="border border-[#c8a951]/30 bg-[#c8a951]/10 p-4">
                  <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-[#c8a951]">
                    {t('comparisons.card.weccelerateStrength')}
                  </h3>
                  <p className="text-sm text-white">{t(`comparisons.${c.id}.advantage`)}</p>
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* Decision helper */}
        <section className="mt-16 border border-white/[0.06] bg-[#0d1321] p-8 text-white">
          <h2 className="mb-4 text-2xl font-bold">{t('comparisons.decision.title')}</h2>
          <ul className="space-y-3 text-white/70">
            <li>
              <strong className="text-white">{t('comparisons.decision.noTeam.q')}</strong> → {t('comparisons.decision.noTeam.a')}
            </li>
            <li>
              <strong className="text-white">{t('comparisons.decision.cyber.q')}</strong> → {t('comparisons.decision.cyber.a')}
            </li>
            <li>
              <strong className="text-white">{t('comparisons.decision.b2b.q')}</strong> → {t('comparisons.decision.b2b.a')}
            </li>
            <li>
              <strong className="text-white">{t('comparisons.decision.medical.q')}</strong> → {t('comparisons.decision.medical.a')}
            </li>
            <li>
              <strong className="text-white">{t('comparisons.decision.undecided.q')}</strong> → {t('comparisons.decision.undecided.a')}
            </li>
          </ul>
        </section>

        <section id="lead-form" className="mt-12 bg-[#0d1321] p-6 md:p-10 scroll-mt-24">
          <div className="mx-auto max-w-xl">
            <LeadForm
              formType="comparison"
              service="business-consulting"
              heading={t('comparisons.cta.title')}
              subheading={t('comparisons.cta.text')}
            />
          </div>
        </section>
      </div>
    </main>
  );
}
