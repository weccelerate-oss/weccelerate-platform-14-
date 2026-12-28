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
// BUSINESS CONSULTING CONTENT — Client wrapper for i18n
// =============================================================================

export default function BusinessConsultingContent() {
 const { t, dir } = useLanguage();

 return (
 <main id="main-content">
 {/* ================================================================= */}
 {/* HERO SECTION */}
 {/* ================================================================= */}
 <PageHead
  back={{ href: '/services', label: t('service.breadcrumb.services') }}
  title={<>{t('service.consulting.title.line1')} {t('service.consulting.title.line2')}</>}
  sub={t('service.consulting.subtitle')}
>
<Link href="/contact?service=business-consulting&source=service-page" className="pm-btn">{t('service.consulting.cta.hero')}</Link>
</PageHead>

 {/* ================================================================= */}
 {/* INTERACTIVE TIMELINE SECTION */}
 {/* ================================================================= */}
 <ProductJourney
     serviceId="business-consulting"
     processHeading={t('service.consulting.timeline.heading')}
     processSteps={[
     { title: t('service.consulting.step1.title'), text: t('service.consulting.step1.text') },
     { title: t('service.consulting.step2.title'), text: t('service.consulting.step2.text') },
     { title: t('service.consulting.step3.title'), text: t('service.consulting.step3.text') },
     { title: t('service.consulting.step4.title'), text: t('service.consulting.step4.text') },
     { title: t('service.consulting.step5.title'), text: t('service.consulting.step5.text') },
     { title: t('service.consulting.step6.title'), text: t('service.consulting.step6.text') },
     { title: t('service.consulting.step7.title'), text: t('service.consulting.step7.text') },
     ]}
    />

 {/* ================================================================= */}
 {/* CASE STUDIES — real ventures from this service */}
 {/* ================================================================= */}
 <ServiceCaseStudies serviceId="business-consulting" />

 <ServiceTestimonials />
 <ServiceFaq items={SERVICE_FAQS['business-consulting']} />
 <LeadFormSection formType="service" service="business-consulting" />
 </main>
 );
}
