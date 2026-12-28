'use client';

/**
 * ContactContent — Client wrapper for the Contact page.
 * All UI text uses useLanguage() / t() for i18n.
 */

import { PageHead } from '@/components/layout/PageHead';
import { Suspense } from 'react';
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
      <PageHead
  back={{ href: '/', label: t('contact.breadcrumb.home') }}
  title={<>{t('contact.hero.title1')} <br />{t('contact.hero.title2')}</>}
  sub={t('contact.hero.text')}
  speak
/>

      {/* Form first: it is the point of the page. */}
      <section className="pm-body">
        <div className="container-corporate grid gap-14 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-24 items-start">
          <div>
            <h2>{t('lead.offer.title')}</h2>
            <p className="mt-3 mb-8 text-lg">{t('lead.offer.sub')}</p>
            <Suspense fallback={<div className="py-12">{t('contact.form.loading')}</div>}>
              <ContactForm />
            </Suspense>
          </div>

          <aside>
            <h2 className="mb-6">{t('contact.details.title')}</h2>
            <dl className="pm-facts one">
              <div>
                <dt>{t('contact.info.phone')}</dt>
                <dd>
                  <TrackedLink trackAction="click.phone" trackMeta={{ location: 'contact-page' }} href="tel:+972555647538" className="pm-link">
                    <span dir="ltr">055-564-7538</span>
                  </TrackedLink>
                </dd>
              </div>
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  <button type="button" onClick={() => openWhatsAppGate({ location: 'contact-page' })} className="pm-link">
                    {t('contact.details.whatsapp')}
                  </button>
                </dd>
              </div>
              <div>
                <dt>{t('contact.info.email')}</dt>
                <dd>
                  <TrackedLink trackAction="click.email" trackMeta={{ location: 'contact-page' }} href="mailto:info@weccelerate.co.il" className="pm-link">
                    info@weccelerate.co.il
                  </TrackedLink>
                </dd>
              </div>
              <div>
                <dt>{t('contact.details.office')}</dt>
                <dd>
                  <p className="mb-3">{t('contact.info.addressValue')}</p>
                  <NavigationButtons variant="dark" size="md" />
                </dd>
              </div>
              <div>
                <dt>{t('contact.hours.title')}</dt>
                <dd>{t('contact.hours.weekdays')}<br />{t('contact.hours.weekend')}</dd>
              </div>
            </dl>
            <LocationMap variant="dark" height="240px" className="mt-2 rounded-[18px]" />
          </aside>
        </div>
      </section>
    </main>
  );
}
