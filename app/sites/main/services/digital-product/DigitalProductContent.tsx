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
// DIGITAL PRODUCT CONTENT — Client wrapper for i18n
// =============================================================================

export default function DigitalProductContent() {
 const { t, dir } = useLanguage();

 return (
 <main id="main-content">
 {/* ================================================================= */}
 {/* HERO SECTION */}
 {/* ================================================================= */}
 <PageHead
  back={{ href: '/services', label: t('service.breadcrumb.services') }}
  title={<>{t('service.digital.title.line1')} {t('service.digital.title.line2')}</>}
  sub={t('service.digital.subtitle')}
>
<Link href="/contact?service=digital-product&source=service-page" className="pm-btn">{t('service.digital.cta.hero')}</Link>
</PageHead>

 {/* ================================================================= */}
 {/* STICKY SCROLL SECTION */}
 {/* ================================================================= */}
 <ProductJourney
     serviceId="digital-product"
     processHeading={t('service.digital.timeline.heading')}
     processSteps={[
     { title: t('service.digital.step1.title'), text: t('service.digital.step1.text') },
     { title: t('service.digital.step2.title'), text: t('service.digital.step2.text') },
     { title: t('service.digital.step3.title'), text: t('service.digital.step3.text') },
     { title: t('service.digital.step4.title'), text: t('service.digital.step4.text') },
     ]}
    />

 {/* ================================================================= */}
 {/* CASE STUDIES — real ventures from this service */}
 {/* ================================================================= */}
 <ServiceCaseStudies serviceId="digital-product" />

 <ServiceTestimonials />
 <ServiceFaq items={SERVICE_FAQS['digital-product']} />
 <LeadFormSection formType="service" service="digital-product" />
 </main>
 );
}
