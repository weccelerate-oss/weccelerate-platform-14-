'use client';

import { PageHead } from '@/components/layout/PageHead';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import ProductJourney from '@/components/services/ProductJourney';
import ServiceCaseStudies from '@/components/services/ServiceCaseStudies';
import { LeadFormSection } from '@/components/forms/LeadFormSection';
import { ServiceFaq } from '@/components/services/ServiceFaq';
import { SERVICE_FAQS } from '@/lib/services-faqs';
import { ServiceTestimonials } from '@/components/services/ServiceTestimonials';


// =============================================================================
// MEDTECH CONTENT — Client wrapper for i18n
// =============================================================================

export default function MedTechContent() {
 const { t, dir } = useLanguage();

 return (
 <main id="main-content">
 {/* ================================================================= */}
 {/* PREMIUM HERO */}
 {/* ================================================================= */}
 <PageHead
  back={{ href: '/services', label: t('service.breadcrumb.services') }}
  title={<>{t('service.medtech.title.line1')} {t('service.medtech.title.medtech')} {t('service.medtech.title.line2')}</>}
  sub={t('service.medtech.subtitle')}
  meta={t('service.medtech.partnership')}
>
<div className="flex flex-wrap gap-3">
 <Link href="/contact?service=medtech-leumit&source=service-hero" className="pm-btn">{t('service.medtech.cta.hero')}</Link>
 <Link href="/medtech" className="pm-btn line">{t('service.medtech.cta.moreInfo')}</Link>
 </div>
</PageHead>

 {/* ================================================================= */}
 {/* BIO-SCAN INTERACTIVE PANEL */}
 {/* ================================================================= */}
 <ProductJourney
     serviceId="medtech-leumit"
     processHeading={t('service.medtech.timeline.heading')}
     processSteps={[
     { title: t('service.medtech.step1.title'), text: t('service.medtech.step1.text') },
     { title: t('service.medtech.step2.title'), text: t('service.medtech.step2.text') },
     { title: t('service.medtech.step3.title'), text: t('service.medtech.step3.text') },
     ]}
    />

 {/* ================================================================= */}
 {/* CASE STUDIES — real ventures from this service */}
 {/* ================================================================= */}
 <ServiceCaseStudies serviceId="medtech-leumit" />

 <ServiceTestimonials />
 <ServiceFaq items={SERVICE_FAQS['medtech-leumit']} />
 <LeadFormSection formType="service" service="medtech-leumit" />
 </main>
 );
}
