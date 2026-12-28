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
// MARKETING CONTENT — Client wrapper for i18n
// =============================================================================

export default function MarketingContent() {
 const { t, dir } = useLanguage();
 const DirArrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

 return (
 <main id="main-content">
 {/* ================================================================= */}
 {/* HERO SECTION — with background image + fade-in (1.5s) */}
 {/* ================================================================= */}
 <PageHead
  back={{ href: '/services', label: t('service.breadcrumb.services') }}
  title={<>{t('service.marketing.title.line1')} {t('service.marketing.title.line2')}</>}
  sub={t('service.marketing.subtitle')}
>
<Link href="/contact?service=marketing&source=service-page" className="pm-btn">{t('service.marketing.cta.hero')}</Link>
</PageHead>

 {/* ================================================================= */}
 {/* INTERACTIVE TIMELINE SECTION */}
 {/* ================================================================= */}
 <ProductJourney
     serviceId="marketing"
     processHeading={t('service.marketing.timeline.heading')}
     processSteps={[
     { title: t('service.marketing.step4.title'), text: t('service.marketing.step4.text') },
     { title: t('service.marketing.step1.title'), text: t('service.marketing.step1.text') },
     { title: t('service.marketing.step2.title'), text: t('service.marketing.step2.text') },
     { title: t('service.marketing.step3.title'), text: t('service.marketing.step3.text') },
     ]}
    />

 {/* ================================================================= */}
 {/* FOMO — the group's marketing subsidiary (Maor, 2026-12-01) */}
 {/* ================================================================= */}
 <section className="section-padding bg-panel" aria-labelledby="fomo-heading">
  <div className="container-corporate max-w-3xl">
<h2 id="fomo-heading" className="text-2xl md:text-3xl font-bold text-fg mb-4">
    {t('service.marketing.fomo.title')}
   </h2>
   <p className="text-fg/85 leading-relaxed mb-6">{t('service.marketing.fomo.text')}</p>
   <a
    href="https://fomo7.co.il/"
    target="_blank"
    rel="noopener"
    className="inline-flex items-center gap-2 text-mark hover:text-mark font-semibold"
   >
    {t('service.marketing.fomo.link')}
    <DirArrow className="w-4 h-4" aria-hidden="true" />
   </a>
  </div>
 </section>

 {/* ================================================================= */}
 {/* CASE STUDIES — real ventures from this service */}
 {/* ================================================================= */}
 <ServiceCaseStudies serviceId="marketing" />

 <ServiceTestimonials />
 <ServiceFaq items={SERVICE_FAQS['marketing']} />
 <LeadFormSection formType="service" service="marketing" />
 </main>
 );
}
