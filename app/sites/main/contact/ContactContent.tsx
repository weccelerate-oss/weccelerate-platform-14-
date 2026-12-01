'use client';

/**
 * ContactContent — Client wrapper for the Contact page.
 * All UI text uses useLanguage() / t() for i18n.
 */

import { Suspense } from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { ContactForm } from './ContactForm';
import { NavigationButtons, LocationMap } from '@/components/ui/NavigationButtons';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { openWhatsAppGate } from '@/lib/leads/whatsapp-gate';

export default function ContactContent() {
  const { t } = useLanguage();

  return (
    <main id="main-content">
      {/* Hero */}
      <section className="relative bg-[#070b1e] pt-14 pb-12 md:pt-20 md:pb-14">
        <div className="container-corporate">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-white/40">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  {t('contact.breadcrumb.home')}
                </Link>
              </li>
              <li>
                <span className="mx-2">/</span>
              </li>
              <li className="bg-gradient-to-r from-[#c8a951] to-[#e8d48b] bg-clip-text text-transparent">
                {t('contact.breadcrumb.current')}
              </li>
            </ol>
          </nav>

          <h1 data-speakable className="heading-display text-white mb-6">
            {t('contact.hero.title1')}
            <br />
            <span className="bg-gradient-to-r from-[#c8a951] to-[#e8d48b] bg-clip-text text-transparent">
              {t('contact.hero.title2')}
            </span>
          </h1>
          <p data-speakable className="text-xl text-white/60 max-w-2xl leading-relaxed">
            {t('contact.hero.text')}
          </p>
        </div>
      </section>

      {/* Contact Content — form first (it is the point of the page), one
          details card beside it. Redesigned 2026-12-01: the old layout had
          seven separate boxes and read as cluttered. */}
      <section className="pb-20 md:pb-28 bg-[#070b1e]">
        <div className="container-corporate">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Contact Form */}
            <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 md:p-10">
              <h2 className="text-2xl font-bold text-white">{t('lead.offer.title')}</h2>
              <p className="text-white/55 mt-2 mb-8 leading-relaxed">{t('lead.offer.sub')}</p>
              <Suspense fallback={<div className="py-12 text-center text-white/40">{t('contact.form.loading')}</div>}>
                <ContactForm />
              </Suspense>
            </div>

            {/* Contact details */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 md:p-8">
                <h2 className="text-lg font-semibold text-white mb-6">{t('contact.details.title')}</h2>
                <ul className="divide-y divide-white/[0.06]">
                  <li className="pb-5">
                    <TrackedLink
                      trackAction="click.phone"
                      trackMeta={{ location: 'contact-page' }}
                      href="tel:+972555647538"
                      className="flex items-center gap-4 group"
                    >
                      <span className="w-11 h-11 rounded-xl bg-white/[0.05] group-hover:bg-[#c8a951] flex items-center justify-center flex-shrink-0 transition-colors">
                        <Phone className="w-5 h-5 text-white/60 group-hover:text-[#070b1e] transition-colors" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-sm text-white/45">{t('contact.info.phone')}</span>
                        <span className="block font-medium text-white" dir="ltr">055-564-7538</span>
                      </span>
                    </TrackedLink>
                  </li>
                  <li className="py-5">
                    <button
                      type="button"
                      onClick={() => openWhatsAppGate({ location: 'contact-page' })}
                      className="flex items-center gap-4 group text-start"
                    >
                      <span className="w-11 h-11 rounded-xl bg-emerald-500/10 group-hover:bg-emerald-500 flex items-center justify-center flex-shrink-0 transition-colors">
                        <MessageCircle className="w-5 h-5 text-emerald-400 group-hover:text-white transition-colors" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-sm text-white/45">WhatsApp</span>
                        <span className="block font-medium text-emerald-400">{t('contact.details.whatsapp')}</span>
                      </span>
                    </button>
                  </li>
                  <li className="py-5">
                    <TrackedLink
                      trackAction="click.email"
                      trackMeta={{ location: 'contact-page' }}
                      href="mailto:info@weccelerate.co.il"
                      className="flex items-center gap-4 group"
                    >
                      <span className="w-11 h-11 rounded-xl bg-white/[0.05] group-hover:bg-[#c8a951] flex items-center justify-center flex-shrink-0 transition-colors">
                        <Mail className="w-5 h-5 text-white/60 group-hover:text-[#070b1e] transition-colors" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-sm text-white/45">{t('contact.info.email')}</span>
                        <span className="block font-medium text-white">info@weccelerate.co.il</span>
                      </span>
                    </TrackedLink>
                  </li>
                  <li className="py-5">
                    <div className="flex items-start gap-4">
                      <span className="w-11 h-11 rounded-xl bg-white/[0.05] flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-white/60" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm text-white/45">{t('contact.details.office')}</p>
                        <p className="font-medium text-white mb-3">{t('contact.info.addressValue')}</p>
                        <NavigationButtons variant="dark" size="md" />
                      </div>
                    </div>
                  </li>
                  <li className="pt-5">
                    <div className="flex items-start gap-4">
                      <span className="w-11 h-11 rounded-xl bg-white/[0.05] flex items-center justify-center flex-shrink-0">
                        <Clock className="w-5 h-5 text-white/60" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm text-white/45">{t('contact.hours.title')}</p>
                        <p className="font-medium text-white">{t('contact.hours.weekdays')}</p>
                        <p className="text-sm text-white/45">{t('contact.hours.weekend')}</p>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>

              <LocationMap variant="dark" height="220px" className="rounded-2xl" />
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
