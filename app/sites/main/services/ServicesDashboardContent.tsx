'use client';

import { PageHead } from '@/components/layout/PageHead';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/lib/i18n';
import { servicesHe, servicesEn, Service } from '@/lib/services-data';

// =============================================================================
// SERVICES DASHBOARD CONTENT
// =============================================================================

export default function ServicesDashboardContent() {
  const { t, lang } = useLanguage();
  const services = lang === 'he' ? servicesHe : servicesEn;

  return (
    <main id="main-content">
      {/* ================================================================= */}
      {/* HERO SECTION                                                      */}
      {/* ================================================================= */}
      <PageHead
  back={{ href: '/', label: t('services.breadcrumb.home') }}
  title={t('services.hero.title')}
  sub={t('services.hero.subtitle')}
  speak
/>

      <section className="pm-body">
        <div className="container-corporate">
          {services.map((service) => (
            <ServiceRow key={service.id} service={service} />
          ))}
        </div>
      </section>
    </main>
  );
}

function ServiceRow({ service }: { service: Service }) {
  const { t } = useLanguage();
  return (
    <section className="pm-stage">
      <div className="relative aspect-[4/3]">
        <Image src={service.imageSrc} alt={service.title} fill className="object-cover" sizes="(max-width: 860px) 100vw, 50vw" />
      </div>
      <div className="pm-text">
        <h2>{service.title}</h2>
        {service.isPremium && <p className="font-semibold">{t('services.card.premium')}</p>}
        <p>{service.shortDescription}</p>
        <details className="pm-qa">
          <summary>{t('services.card.included')}</summary>
          <ul className="pm-dots">
            {service.fullContent.sections.map((section) => (
              <li key={section.title}><strong>{section.title}</strong>: {section.text}</li>
            ))}
          </ul>
        </details>
        <p><Link href={`/services/${service.id}`} className="pm-link">{t('services.card.viewFull')}</Link></p>
      </div>
    </section>
  );
}
