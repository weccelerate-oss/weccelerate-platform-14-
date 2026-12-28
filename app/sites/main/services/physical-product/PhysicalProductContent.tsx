'use client';

import { PageHead } from '@/components/layout/PageHead';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import ProductJourney from '@/components/services/ProductJourney';
import ServiceCaseStudies from '@/components/services/ServiceCaseStudies';
import ProductGallery from './ProductGallery';
import { LeadFormSection } from '@/components/forms/LeadFormSection';
import { ServiceFaq } from '@/components/services/ServiceFaq';
import { SERVICE_FAQS } from '@/lib/services-faqs';
import { ServiceTestimonials } from '@/components/services/ServiceTestimonials';


// =============================================================================
// PHYSICAL PRODUCT CONTENT — Client wrapper for i18n
// =============================================================================

export default function PhysicalProductContent() {
 const { t, dir } = useLanguage();

 return (
 <main id="main-content">
 {/* ================================================================= */}
 {/* HERO SECTION */}
 {/* ================================================================= */}
 <PageHead
  back={{ href: '/services', label: t('service.breadcrumb.services') }}
  title={<>{t('service.physical.title.line1')} {t('service.physical.title.line2')}</>}
  sub={t('service.physical.subtitle')}
>
<Link href="/contact?service=physical-product&source=service-page" className="pm-btn">{t('service.physical.cta.hero')}</Link>
</PageHead>

 {/* ================================================================= */}
 {/* INTERACTIVE CAD PANEL */}
 {/* ================================================================= */}
 <ProductJourney
     serviceId="physical-product"
     processHeading={t('service.physical.timeline.heading')}
     processSteps={[
     { title: t('service.physical.step1.title'), text: t('service.physical.step1.text') },
     { title: t('service.physical.step2.title'), text: t('service.physical.step2.text') },
     { title: t('service.physical.step3.title'), text: t('service.physical.step3.text') },
     { title: t('service.physical.step4.title'), text: t('service.physical.step4.text') },
     { title: t('service.physical.step5.title'), text: t('service.physical.step5.text') },
     ]}
    />

 {/* ================================================================= */}
 {/* CASE STUDIES — real ventures from this service */}
 {/* ================================================================= */}
 <ServiceCaseStudies serviceId="physical-product" />

 {/* ================================================================= */}
 {/* PRODUCTS IN DEVELOPMENT + CONFERENCES */}
 {/* ================================================================= */}
 <ProductGallery />

 <ServiceTestimonials />
 <ServiceFaq items={SERVICE_FAQS['physical-product']} />
 <LeadFormSection formType="service" service="physical-product" />
 </main>
 );
}
