'use client';

/**
 * Distraction-free landing page for paid campaigns:
 *   hero + form above the fold → proof (quotes) → FAQ → form again.
 * No navbar, one action. Every form tags the lead `landing_paid` + service,
 * so the dashboard and Pipedrive show which campaign page converted.
 */

import Image from 'next/image';
import Link from 'next/link';
import { Phone } from 'lucide-react';
import { LeadForm } from '@/components/forms/LeadForm';
import { ServiceTestimonials } from '@/components/services/ServiceTestimonials';
import { ServiceFaq } from '@/components/services/ServiceFaq';
import { SERVICE_FAQS } from '@/lib/services-faqs';
import type { LandingPage } from '@/lib/landing-pages';

export function LandingContent({ page }: { page: LandingPage }) {
  return (
    <main id="main-content" className="min-h-screen bg-page text-fg" dir="rtl">
      {/* Slim header: logo + phone, nothing else */}
      <header className="pm-top on-dark">
        <div className="container-corporate justify-between">
          <Link href="/" aria-label="WeCcelerate" className="logo">
            <Image src="/pomo/img/logo-white.webp" alt="WeCcelerate" width={320} height={96} priority unoptimized />
          </Link>
          <a href="tel:+972555647538" className="inline-flex min-h-11 items-center gap-2" dir="ltr">
            <Phone className="w-4 h-4" aria-hidden="true" />
            055-564-7538
          </a>
        </div>
      </header>

      {/* Hero + form */}
      <section className="pm-head on-dark">
        <div className="container-corporate grid! items-center gap-10 py-10 sm:py-16 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="mb-5 whitespace-pre-line text-balance">{page.headline}</h1>
            <p className="pm-sub mb-6">{page.sub}</p>
            <ul className="pm-dots mb-8">
              {page.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
            <p className="text-fg/65 text-sm">בשותפות עם לאומית שירותי בריאות · מוכר על ידי רשות החדשנות · תל אביב וירושלים</p>
          </div>
          <div id="lead-form" className="pm-lead-form scroll-mt-24">
            <LeadForm formType="landing_paid" service={page.service} heading={page.formHeading} subheading={page.formSub} />
          </div>
        </div>
      </section>

      <ServiceTestimonials />
      <ServiceFaq items={SERVICE_FAQS[page.faqKey] ?? []} />

      {/* Second form for readers who scrolled */}
      <section className="pm-cta">
        <div className="container-corporate">
          <div className="pm-lead-form mx-auto w-full max-w-xl">
            <LeadForm formType="landing_paid" service={page.service} heading={page.formHeading} subheading={page.formSub} />
          </div>
        </div>
      </section>

      <footer className="on-dark bg-page py-6 text-center text-sm text-fg">
        <p>וויסלרייט בע״מ · הרכבת 58, תל אביב · <Link href="/privacy" className="underline underline-offset-4">מדיניות פרטיות</Link></p>
      </footer>
    </main>
  );
}
