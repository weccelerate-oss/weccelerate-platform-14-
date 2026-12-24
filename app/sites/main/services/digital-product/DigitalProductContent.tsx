'use client';

import Link from 'next/link';
import Image from 'next/image';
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
 const DirArrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

 return (
 <main id="main-content">
 {/* ================================================================= */}
 {/* HERO SECTION */}
 {/* ================================================================= */}
 <section className="on-dark relative py-16 md:py-24 overflow-hidden min-h-[400px] flex items-center">
 {/* Background Image */}
 <Image
 src="/images/hero/hero-digital.jpg"
 alt="Digital Product Development"
 fill
 className="object-cover z-0"
 priority
 quality={85}
 />

 {/* Dark overlay for text readability */}
 <div className="absolute inset-0 z-[1] bg-page/80" />

 {/* Gold accent line */}
 <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-fg/15 to-transparent z-[2]" />

 <div className="container-corporate relative z-10">
 {/* Breadcrumb */}
 <nav aria-label="Breadcrumb" className="mb-10">
 <ol className="flex items-center gap-2 text-sm text-fg/65">
 <li>
 <Link href="/" className="hover:text-fg/85 transition-colors">
 {t('service.breadcrumb.home')}
 </Link>
 </li>
 <li><DirArrow className="w-3 h-3 inline mx-1" /></li>
 <li>
 <Link href="/services" className="hover:text-fg/85 transition-colors">
 {t('service.breadcrumb.services')}
 </Link>
 </li>
 <li><DirArrow className="w-3 h-3 inline mx-1" /></li>
 <li className="text-mark font-medium">
 {t('service.digital.title')}
 </li>
 </ol>
 </nav>

 {/* Content — Centered */}
 <div className="max-w-3xl mx-auto text-center">
 <span className="inline-block text-mark text-sm font-bold mb-6">
 {t('service.digital.tag')}
 </span>

 <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-fg tracking-tight mb-6 leading-[1.15]">
 {t('service.digital.title.line1')}
 <br />
 <span className="text-mark">
 {t('service.digital.title.line2')}
 </span>
 </h1>

 <p className="text-xl text-fg/75 leading-relaxed mb-10 max-w-xl mx-auto">
 {t('service.digital.subtitle')}
 </p>

 <Link
 href="/contact?service=digital-product&source=service-page"
 className="inline-flex items-center gap-3 bg-gradient-to-r from-accent to-accent text-ink px-10 py-4 text-lg font-bold hover:scale-[1.03] transition-all duration-300 rounded-sm shadow-lg shadow-transparent"
 >
 {t('service.digital.cta.hero')}
 <DirArrow className="w-5 h-5" />
 </Link>
 </div>
 </div>
 </section>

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

 {/* ================================================================= */}
 {/* CTA SECTION */}
 {/* ================================================================= */}
 <section className="relative py-24 sm:py-32 overflow-hidden">
 <div className="absolute inset-0 bg-page" />

 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-accent/12 rounded-full blur-[150px] pointer-events-none" />

 <div className="container-corporate relative z-10 text-center">
 <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-fg mb-5 tracking-tight">
 {t('service.digital.cta.ready')}
 </h2>
 <p className="text-fg/65 text-lg mb-12 max-w-lg mx-auto leading-relaxed">
 {t('service.digital.cta.text')}
 </p>

 <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
 <Link
 href="/contact?service=digital-product&source=service-cta"
 className="inline-flex items-center gap-3 bg-gradient-to-r from-accent to-accent text-ink px-10 py-4 text-lg font-bold hover:scale-[1.03] transition-all duration-300 rounded-sm shadow-lg shadow-transparent"
 >
 {t('service.digital.cta.talk')}
 <DirArrow className="w-5 h-5" />
 </Link>
 <Link
 href="/services"
 className="inline-flex items-center gap-2 border border-fg/30 text-fg/85 px-8 py-4 font-medium hover:bg-fg/[0.04] hover:border-fg/30 transition-all rounded-sm"
 >
 {dir === 'rtl' ? 'כל השירותים' : 'All Services'}
 </Link>
 </div>
 </div>
 </section>
 </main>
 );
}
