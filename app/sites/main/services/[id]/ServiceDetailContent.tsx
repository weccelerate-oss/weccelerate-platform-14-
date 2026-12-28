'use client';

import { PageHead } from '@/components/layout/PageHead';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Target, Box, Code2, HeartPulse, TrendingUp, Handshake } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { servicesHe, servicesEn, type Service } from '@/lib/services-data';
import ServiceFullSections from '@/components/services/ServiceFullSections';
import ServiceCaseStudies from '@/components/services/ServiceCaseStudies';
import { LeadFormSection } from '@/components/forms/LeadFormSection';
import { ServiceFaq } from '@/components/services/ServiceFaq';
import { SERVICE_FAQS } from '@/lib/services-faqs';


// =============================================================================
// ICON MAP
// =============================================================================

const iconMap: Record<string, React.ElementType> = {
  'business-consulting': Target,
  'physical-product': Box,
  'digital-product': Code2,
  'medtech-leumit': HeartPulse,
  'investors': TrendingUp,
  'investor-preparation': Handshake,
};

// =============================================================================
// SERVICE DETAIL CONTENT — Client component for i18n
// =============================================================================

export function ServiceDetailContent({ serviceId }: { serviceId: string }) {
  const { t, dir, lang } = useLanguage();

  const servicesList = lang === 'he' ? servicesHe : servicesEn;
  const service = servicesList.find((s) => s.id === serviceId);

  // Fallback to Hebrew if not found in English
  const fallback = servicesHe.find((s) => s.id === serviceId);
  const svc: Service | undefined = service || fallback;

  if (!svc) return null;

  const isPremium = svc.isPremium;

  return (
    <main id="main-content">
      {/* ================================================================= */}
      {/* HERO SECTION — with background image                              */}
      {/* ================================================================= */}
      <PageHead
  back={{ href: '/services', label: t('service.breadcrumb.services') }}
  title={svc.title}
  sub={svc.fullContent.intro}
  meta={isPremium && t('service.detail.leumitPartnership')}
>
<Link href={`/contact?service=${serviceId}&source=service-page`} className="pm-btn">{t('service.detail.talk')}</Link>
</PageHead>

      {/* ================================================================= */}
      {/* FULL SECTIONS — Bento grid with images                           */}
      {/* ================================================================= */}
      <ServiceFullSections serviceId={serviceId} />

      {/* ================================================================= */}
      {/* CASE STUDIES — real ventures from this service */}
      {/* ================================================================= */}
      <ServiceCaseStudies serviceId={serviceId} />

      {/* FAQ is Hebrew-only content; the matching FAQPage JSON-LD is emitted
          by page.tsx from the same SERVICE_FAQS entry. */}
      {lang === 'he' && <ServiceFaq items={SERVICE_FAQS[serviceId] ?? []} />}
      <LeadFormSection formType="service" service={serviceId} />
    </main>
  );
}
