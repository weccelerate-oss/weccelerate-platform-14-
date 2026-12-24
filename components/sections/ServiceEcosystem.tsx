'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Target, Box, Code2, HeartPulse, Megaphone, ArrowLeft, ArrowRight } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { servicesHe, servicesEn, type Service } from '@/lib/services-data';
import { useLanguage } from '@/lib/i18n';

// =============================================================================
// ICON MAP
// =============================================================================

const iconMap: Record<string, React.ElementType> = {
  'business-consulting': Target,
  'physical-product': Box,
  'digital-product': Code2,
  'marketing': Megaphone,
  'medtech-leumit': HeartPulse,
};

// =============================================================================
// SERVICE CARD
// =============================================================================

function ServiceCard({ service }: { service: Service }) {
  const { t, dir } = useLanguage();
  const Icon = iconMap[service.id] || Target;
  const DirArrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <Link
      href={`/services/${service.id}`}
      className="group flex h-full flex-col max-sm:flex-row max-sm:items-center rounded-sm border-[1.5px] border-fg/20 bg-page transition-colors hover:border-fg"
    >
      <span className="relative block aspect-[16/10] overflow-hidden max-sm:aspect-square max-sm:w-24 max-sm:shrink-0">
        <Image
          src={service.imageSrc}
          alt={`${service.title} — WeCcelerate`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          sizes="(max-width: 640px) 96px, (max-width: 1024px) 50vw, 33vw"
        />
        {service.isPremium && (
          <span className="absolute top-0 end-0 max-sm:hidden bg-mark px-4 py-2 text-sm font-semibold text-page">
            {t('services.ecosystem.leumit')}
          </span>
        )}
      </span>
      <span className="flex flex-1 flex-col px-4 py-2 sm:p-7">
        <span className="flex items-center gap-3 sm:mb-3">
          <span className="flex max-sm:hidden h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-accent text-ink">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </span>
          <h3 className="text-lg leading-snug sm:text-xl font-bold">{service.title}</h3>
        </span>
        <span className="flex-1 leading-relaxed text-fg/75 max-sm:hidden">{service.shortDescription}</span>
        <span className="mt-1 sm:mt-5 inline-flex items-center gap-2 font-semibold text-mark">
          {t('services.ecosystem.discover')}
          <DirArrow className="h-4 w-4" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}

// =============================================================================
// SERVICE ECOSYSTEM — Main exported section
// =============================================================================

export function ServiceEcosystem() {
  const { t, lang } = useLanguage();
  const servicesList = lang === 'he' ? servicesHe : servicesEn;

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-page via-panel to-page" />

      <div className="container-corporate relative z-10">
        {/* Section Header */}
        <ScrollReveal variant="blur">
          <div className="text-center mb-8 sm:mb-20">
            <p className="text-mark text-sm font-semibold mb-4">
              {t('services.ecosystem.tag')}
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-fg tracking-tight">
              {t('services.ecosystem.title')}
            </h2>
            <p className="text-fg/65 text-lg mt-4 max-w-xl mx-auto">
              {t('services.ecosystem.subtitle')}
            </p>
          </div>
        </ScrollReveal>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {servicesList.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
