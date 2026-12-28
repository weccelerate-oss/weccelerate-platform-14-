'use client';

/**
 * Full-width section that wraps <LeadForm /> with the service pitch on one
 * side. Dropped into the homepage CTA and the bottom of each service page so
 * the highest-intent pages carry a form instead of only a link to /contact.
 */

import { LeadForm } from '@/components/forms/LeadForm';
import { useLanguage } from '@/lib/i18n';

interface LeadFormSectionProps {
  formType: string;
  service?: string | null;
  /** Section heading (left column). Defaults to a generic pitch. */
  title?: string;
  text?: string;
  /** Three short proof points shown under the text. */
  bullets?: string[];
  id?: string;
}

export function LeadFormSection({ formType, service, title, text, bullets, id = 'lead-form' }: LeadFormSectionProps) {
  const { t } = useLanguage();
  const points = bullets ?? [t('lead.section.b1'), t('lead.section.b2'), t('lead.section.b3')];

  return (
    <section id={id} className="pm-lead scroll-mt-24">
      <div className="container-corporate">
        <div>
          <h2>{title ?? t('lead.section.title')}</h2>
          <p className="mt-5 max-w-xl text-xl leading-relaxed">{text ?? t('lead.section.text')}</p>
          <ul className="mt-6 text-lg">
            {points.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
        <div className="pm-lead-form">
          <LeadForm formType={formType} service={service} />
        </div>
      </div>
    </section>
  );
}
