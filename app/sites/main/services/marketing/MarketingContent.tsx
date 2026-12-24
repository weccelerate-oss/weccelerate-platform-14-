'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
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
 <section className="on-dark relative py-16 md:py-24 overflow-hidden min-h-[400px] flex items-center">
 {/* Background Image */}
 <Image
 src="/images/services/marketing/Hero-Section.png"
 alt="Marketing, Advertising & PR"
 fill
 className="object-cover"
 priority
 quality={90}
 />

 {/* Dark overlay for text readability */}
 <div className="absolute inset-0 bg-page/80" />

 {/* Gold accent line */}
 <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-fg/15 to-transparent" />

 <div className="container-corporate relative z-10">
 {/* Breadcrumb */}
 <motion.nav
 aria-label="Breadcrumb"
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 transition={{ duration: 1, delay: 0.3 }}
 className="mb-10"
 >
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
 {t('service.marketing.title')}
 </li>
 </ol>
 </motion.nav>

 {/* Content — Centered, slow fade-in 1.5s */}
 <div className="max-w-3xl mx-auto text-center">
 {/* Label */}
 <motion.span
 initial={{ opacity: 0, y: 15 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 1.5, ease: 'easeOut' }}
 className="inline-block text-mark text-sm font-bold mb-6"
 >
 {t('service.marketing.tag')}
 </motion.span>

 {/* Title */}
 <motion.h1
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 1.5, ease: 'easeOut', delay: 0.15 }}
 className="text-4xl sm:text-5xl md:text-6xl font-bold text-fg tracking-tight mb-6 leading-[1.15]"
 >
 {t('service.marketing.title.line1')}
 <br />
 <span className="text-mark">
 {t('service.marketing.title.line2')}
 </span>
 </motion.h1>

 {/* Subtitle */}
 <motion.p
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
 className="text-xl text-fg/75 leading-relaxed mb-10 max-w-xl mx-auto"
 >
 {t('service.marketing.subtitle')}
 </motion.p>

 {/* CTA Button */}
 <motion.div
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 1.5, ease: 'easeOut', delay: 0.45 }}
 >
 <Link
 href="/contact?service=marketing&source=service-page"
 className="inline-flex items-center gap-3 bg-gradient-to-r from-accent to-accent text-ink px-10 py-4 text-lg font-bold hover:scale-[1.03] transition-all duration-300 rounded-sm shadow-lg shadow-transparent"
 >
 {t('service.marketing.cta.hero')}
 <DirArrow className="w-5 h-5" />
 </Link>
 </motion.div>
 </div>
 </div>
 </section>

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
 <section className="py-16 md:py-20 bg-panel" aria-labelledby="fomo-heading">
  <div className="container-corporate max-w-3xl">
   <p className="text-sm font-semibold text-mark mb-3">
    {t('service.marketing.fomo.tag')}
   </p>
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

 {/* ================================================================= */}
 {/* CTA SECTION */}
 {/* ================================================================= */}
 <section className="relative py-24 sm:py-32 overflow-hidden">
 <div className="absolute inset-0 bg-page" />

 {/* Ambient glow */}
 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-accent/12 rounded-full blur-[150px] pointer-events-none" />

 <div className="container-corporate relative z-10 text-center">
 <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-fg mb-5 tracking-tight">
 {t('service.marketing.cta.ready')}
 </h2>
 <p className="text-fg/65 text-lg mb-12 max-w-lg mx-auto leading-relaxed">
 {t('service.marketing.cta.text')}
 </p>

 <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
 <Link
 href="/contact?service=marketing&source=service-cta"
 className="inline-flex items-center gap-3 bg-gradient-to-r from-accent to-accent text-ink px-10 py-4 text-lg font-bold hover:scale-[1.03] transition-all duration-300 rounded-sm shadow-lg shadow-transparent"
 >
 {t('service.marketing.cta.talk')}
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
