'use client';

/**
 * Lead form inside a guide, matched to what the guide is about.
 *
 * Every guide belongs to a category (startup-basics, fundraising, ...).
 * The category decides which service the lead is tagged with and what the
 * form says, so a reader of a fundraising guide is asked about their raise,
 * not offered a generic "contact us". Two placements:
 *   - `mid`: a slim card after the second section that opens the WhatsApp
 *     gate. The inline mid form produced no leads in a month while the gate
 *     turned about half of its openings into leads (2026-10-11), so the
 *     mid-article ask is now one tap into the gate.
 *   - `end`: the full card that replaces the old text link at the bottom
 * No numbers or promises in the copy, by owner decision (2026-09-10).
 */

import Link from 'next/link';
import { LeadForm } from '@/components/forms/LeadForm';
import { openWhatsAppGate, type WhatsAppNeed } from '@/lib/leads/whatsapp-gate';

interface GuideCta {
  service: string;
  need: WhatsAppNeed;
  servicePath: string;
  heading: string;
  sub: string;
  midHeading: string;
}

const BY_CATEGORY: Record<string, GuideCta> = {
  'startup-basics': {
    need: 'idea',
    service: 'business-consulting',
    servicePath: '/services/business-consulting',
    heading: 'רוצים לדבר על הרעיון שלכם?',
    sub: 'שיחת היכרות עם יועץ. נבין יחד מה השלב, מה חסר ומה הצעד הבא.',
    midHeading: 'יש לכם רעיון בשלב הזה? דברו איתנו',
  },
  fundraising: {
    need: 'funding',
    service: 'investors',
    servicePath: '/services/investors',
    heading: 'מתכוננים לגיוס?',
    sub: 'שיחת היכרות על המצגת, המודל והמשקיעים שמתאימים לשלב שלכם.',
    midHeading: 'רוצים חוות דעת על הגיוס שלכם?',
  },
  'product-development': {
    need: 'product',
    service: 'digital-product',
    servicePath: '/services/digital-product',
    heading: 'צריכים לבנות את המוצר?',
    sub: 'שיחת היכרות על ה-MVP, הטכנולוגיה והצוות שמתאימים לרעיון.',
    midHeading: 'רוצים לדבר על המוצר שלכם?',
  },
  medtech: {
    need: 'medtech',
    service: 'medtech-leumit',
    servicePath: '/services/medtech-leumit',
    heading: 'מיזם רפואי? יש לנו מסלול ייעודי',
    sub: 'שיחת היכרות על המסלול עם לאומית שירותי בריאות, הרגולציה והפיילוט.',
    midHeading: 'מיזם רפואי? דברו איתנו על המסלול',
  },
  regulatory: {
    need: 'medtech',
    service: 'medtech-leumit',
    servicePath: '/services/medtech-leumit',
    heading: 'צריכים ליווי ברגולציה?',
    sub: 'שיחת היכרות על הדרך הרגולטורית שמתאימה למוצר שלכם.',
    midHeading: 'שאלה על רגולציה? דברו איתנו',
  },
  comparison: {
    need: 'idea',
    service: 'business-consulting',
    servicePath: '/services/business-consulting',
    heading: 'לא בטוחים מה מתאים לכם?',
    sub: 'שיחת היכרות. נעזור לכם להבין איזה מסלול נכון למיזם.',
    midHeading: 'רוצים עזרה בבחירה?',
  },
};

const DEFAULT: GuideCta = BY_CATEGORY['startup-basics'];

export function guideCta(category: string | null | undefined): GuideCta {
  return (category && BY_CATEGORY[category]) || DEFAULT;
}

interface GuideLeadFormProps {
  category: string | null | undefined;
  placement: 'mid' | 'end';
  /** The guide's own CTA label, when the catalog has one. */
  ctaLabel?: string;
  /** The guide's own service path, when the catalog has one. */
  ctaServicePath?: string;
}

export function GuideLeadForm({ category, placement, ctaLabel, ctaServicePath }: GuideLeadFormProps) {
  const cta = guideCta(category);
  const servicePath = ctaServicePath || cta.servicePath;

  if (placement === 'mid') {
    return (
      <aside aria-label="דברו עם יועץ" className="pm-panel mb-16">
        <p className="pm-disp text-2xl">{cta.midHeading}</p>
        <p>{cta.sub}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <button
            type="button"
            onClick={() => openWhatsAppGate({ location: 'guide-mid', need: cta.need, service: cta.service })}
            className="pm-btn"
          >
            דברו עם יועץ בוואטסאפ
          </button>
          <a href="#lead-form" className="pm-link">או השאירו פרטים ונחזור אליכם</a>
        </div>
      </aside>
    );
  }

  return (
    <section id="lead-form" className="pm-panel gold pm-sec">
      <LeadForm
        formType="guide_inline"
        service={cta.service}
        heading={ctaLabel || cta.heading}
        subheading={cta.sub}
      />
      <p className="mt-5"><Link href={servicePath} className="font-semibold underline underline-offset-4">עוד על השירות</Link></p>
    </section>
  );
}
