'use client';

/**
 * Distraction-free landing page for paid campaigns:
 *   hero + form above the fold → proof (quotes) → FAQ → form again.
 * No navbar, one action. Every form tags the lead `landing_paid` + service,
 * so the dashboard and Pipedrive show which campaign page converted.
 */

import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, Phone } from 'lucide-react';
import { LeadForm } from '@/components/forms/LeadForm';
import { ServiceTestimonials } from '@/components/services/ServiceTestimonials';
import { ServiceFaq } from '@/components/services/ServiceFaq';
import { SERVICE_FAQS } from '@/lib/services-faqs';
import type { LandingPage } from '@/lib/landing-pages';

export function LandingContent({ page }: { page: LandingPage }) {
  return (
    <main id="main-content" className="min-h-screen bg-page text-fg" dir="rtl">
      {/* Slim header: logo + phone, nothing else */}
      <header className="border-b border-fg/15">
        <div className="container-corporate flex items-center justify-between py-4">
          <Link href="/" aria-label="WeCcelerate" className="flex items-center gap-2">
            <Image
              src="/images/logos/weccelerate-logo-ink.png"
              alt="WeCcelerate"
              width={320}
              height={96}
              priority
              className="h-16 w-auto object-contain"
              style={{
                maskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
                WebkitMaskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
              }}
            />
          </Link>
          <a href="tel:+972555647538" className="inline-flex items-center gap-2 text-sm text-fg/85 hover:text-fg" dir="ltr">
            <Phone className="w-4 h-4" aria-hidden="true" />
            055-564-7538
          </a>
        </div>
      </header>

      {/* Hero + form */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(700px_400px_at_80%_0%,rgba(255,196,46,0.14),transparent_70%)]" aria-hidden="true" />
        <div className="container-corporate relative z-10 py-12 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6">
            <p className="text-mark text-sm font-semibold mb-4">{page.eyebrow}</p>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-black leading-[1.12] tracking-tight whitespace-pre-line text-balance mb-5">
              {page.headline}
            </h1>
            <p className="text-fg/85 text-lg leading-relaxed max-w-xl mb-8">{page.sub}</p>
            <ul className="space-y-3 mb-8">
              {page.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-fg/85">
                  <CheckCircle2 className="w-5 h-5 text-mark mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <p className="text-fg/65 text-sm">בשותפות עם לאומית שירותי בריאות · מוכר על ידי רשות החדשנות · תל אביב וירושלים</p>
          </div>
          <div className="lg:col-span-6">
            <div id="lead-form" className="scroll-mt-24 rounded-sm border border-mark/30 bg-panel p-6 sm:p-8 shadow-2xl shadow-ink/10">
              <LeadForm formType="landing_paid" service={page.service} heading={page.formHeading} subheading={page.formSub} />
            </div>
          </div>
        </div>
      </section>

      <ServiceTestimonials />
      <ServiceFaq items={SERVICE_FAQS[page.faqKey] ?? []} />

      {/* Second form for readers who scrolled */}
      <section className="relative py-16 sm:py-20">
        <div className="absolute inset-0 bg-page" />
        <div className="container-corporate relative z-10 max-w-2xl">
          <div className="rounded-sm border border-mark/30 bg-panel p-6 sm:p-8">
            <LeadForm formType="landing_paid" service={page.service} heading={page.formHeading} subheading={page.formSub} />
          </div>
        </div>
      </section>

      <footer className="border-t border-fg/15 py-6 text-center text-xs text-fg/65">
        <p>וויסלרייט בע״מ · הרכבת 58, תל אביב · <Link href="/privacy" className="hover:text-fg/85">מדיניות פרטיות</Link></p>
      </footer>
    </main>
  );
}
