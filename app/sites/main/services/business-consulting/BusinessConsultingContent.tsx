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
// BUSINESS CONSULTING CONTENT — Client wrapper for i18n
// =============================================================================

export default function BusinessConsultingContent() {
 const { t, dir, lang } = useLanguage();
 const DirArrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

 return (
 <main id="main-content">
 {/* ================================================================= */}
 {/* HERO SECTION */}
 {/* ================================================================= */}
 <section className="on-dark relative py-16 md:py-24 overflow-hidden min-h-[400px] flex items-center">
 {/* Background Image */}
 <Image
 src="/images/hero/hero-physical.jpg"
 alt="Business Consulting & Strategy"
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
 {t('service.consulting.title')}
 </li>
 </ol>
 </nav>

 {/* Content — Centered */}
 <div className="max-w-3xl mx-auto text-center">
 {/* Label */}
 <span className="inline-block text-mark text-sm font-bold mb-6">
 {t('service.consulting.tag')}
 </span>

 {/* Title */}
 <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-fg tracking-tight mb-6 leading-[1.15]">
 {t('service.consulting.title.line1')}
 <br />
 <span className="text-mark">
 {t('service.consulting.title.line2')}
 </span>
 </h1>

 {/* Subtitle */}
 <p className="text-xl text-fg/75 leading-relaxed mb-10 max-w-xl mx-auto">
 {t('service.consulting.subtitle')}
 </p>

 {/* CTA Button */}
 <Link
 href="/contact?service=business-consulting&source=service-page"
 className="inline-flex items-center gap-3 bg-gradient-to-r from-accent to-accent text-ink px-10 py-4 text-lg font-bold hover:scale-[1.03] transition-all duration-300 rounded-sm shadow-lg shadow-transparent"
 >
 {t('service.consulting.cta.hero')}
 <DirArrow className="w-5 h-5" />
 </Link>
 </div>
 </div>
 </section>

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

 {/* ================================================================= */}
 {/* CTA SECTION */}
 {/* ================================================================= */}
 <section className="relative py-24 sm:py-32 overflow-hidden">
 <div className="absolute inset-0 bg-page" />

 {/* Ambient glow */}
 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-accent/12 rounded-full blur-[150px] pointer-events-none" />

 <div className="container-corporate relative z-10 text-center">
 <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-fg mb-5 tracking-tight">
 {t('service.consulting.cta.ready')}
 </h2>
 <p className="text-fg/65 text-lg mb-12 max-w-lg mx-auto leading-relaxed">
 {t('service.consulting.cta.text')}
 </p>

 <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
 <Link
 href="/contact?service=business-consulting&source=service-cta"
 className="inline-flex items-center gap-3 bg-gradient-to-r from-accent to-accent text-ink px-10 py-4 text-lg font-bold hover:scale-[1.03] transition-all duration-300 rounded-sm shadow-lg shadow-transparent"
 >
 {t('service.consulting.cta.talk')}
 <DirArrow className="w-5 h-5" />
 </Link>
 <Link
 href="/services"
 className="inline-flex items-center gap-2 border border-fg/30 text-fg/85 px-8 py-4 font-medium hover:bg-fg/[0.04] hover:border-fg/30 transition-all rounded-sm"
 >
 {lang === 'he' ? 'כל השירותים' : 'All Services'}
 </Link>
 </div>
 </div>
 </section>
 </main>
 );
}
