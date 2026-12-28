'use client';

import { PageHead } from '@/components/layout/PageHead';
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
    <main className="min-h-screen bg-page" id="main-content">
      <PageHead
  back={{ href: '/', label: t('comparisons.breadcrumb.home') }}
  title={t('comparisons.hero.title')}
  sub={<span data-speakable>{t('comparisons.hero.intro').replace('{count}', String(COMPETITORS.length))}</span>}
/>
<div className="container-corporate pm-body">
        

        {/* WeCcelerate at a glance */}
        <section className="pm-box mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="text-xl font-bold">
              WeCcelerate
            </span>
            <span className="text-sm text-mark">{t('comparisons.glance.badge')}</span>
          </div>
          <dl className="grid gap-4 md:grid-cols-2">
            {HEAD_TO_HEAD_FIELDS.map((field) => (
              <div key={field}>
                <dt className="text-xs font-semibold uppercase tracking-wide text-mark">
                  {t(`comparisons.field.${field}`)}
                </dt>
                <dd className="mt-1 text-fg">{t(`comparisons.weccelerate.${field}`)}</dd>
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
              className="pm-box scroll-mt-24"
            >
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-2xl font-bold text-fg">
                  WeCcelerate vs <span className="text-fg/85">{c.name}</span>
                </h2>
                {c.url && (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-fg/75 hover:text-mark"
                  >
                    {t('comparisons.card.officialSite')}
                  </a>
                )}
              </div>

              <p className="mb-5 leading-relaxed text-fg/85">{t(`comparisons.${c.id}.what`)}</p>

              <dl className="mb-5 grid gap-3 md:grid-cols-3">
                <div>
                  <dt className="text-xs font-semibold uppercase text-fg/75">{t('comparisons.card.equity')}</dt>
                  <dd className="mt-0.5 text-fg">{t(`comparisons.${c.id}.equity`)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase text-fg/75">{t('comparisons.card.duration')}</dt>
                  <dd className="mt-0.5 text-fg">{t(`comparisons.${c.id}.duration`)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase text-fg/75">{t('comparisons.card.type')}</dt>
                  <dd className="mt-0.5 text-fg">
                    {t(`comparisons.type.${c.type}`)}
                  </dd>
                </div>
              </dl>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="pm-box">
                  <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-fg/85">
                    {t('comparisons.card.theirStrength')}
                  </h3>
                  <p className="text-sm text-fg/85">{t(`comparisons.${c.id}.strength`)}</p>
                </div>
                <div className="pm-box">
                  <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-mark">
                    {t('comparisons.card.weccelerateStrength')}
                  </h3>
                  <p className="text-sm text-fg">{t(`comparisons.${c.id}.advantage`)}</p>
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* Decision helper */}
        <section className="pm-box mt-16 text-fg">
          <h2 className="mb-4 text-2xl font-bold">{t('comparisons.decision.title')}</h2>
          <ul className="space-y-3 text-fg/85">
            <li>
              <strong className="text-fg">{t('comparisons.decision.noTeam.q')}</strong> → {t('comparisons.decision.noTeam.a')}
            </li>
            <li>
              <strong className="text-fg">{t('comparisons.decision.cyber.q')}</strong> → {t('comparisons.decision.cyber.a')}
            </li>
            <li>
              <strong className="text-fg">{t('comparisons.decision.b2b.q')}</strong> → {t('comparisons.decision.b2b.a')}
            </li>
            <li>
              <strong className="text-fg">{t('comparisons.decision.medical.q')}</strong> → {t('comparisons.decision.medical.a')}
            </li>
            <li>
              <strong className="text-fg">{t('comparisons.decision.undecided.q')}</strong> → {t('comparisons.decision.undecided.a')}
            </li>
          </ul>
        </section>

        <section id="lead-form" className="pm-panel gold mt-12 scroll-mt-24">
          <div className="pm-lead-form mx-auto max-w-xl">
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
