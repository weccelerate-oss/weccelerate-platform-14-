'use client';

import Image from 'next/image';
import { useLanguage } from '@/lib/i18n';
import { servicesHe, servicesEn } from '@/lib/services-data';

interface ServiceFullSectionsProps {
  serviceId: string;
}

export default function ServiceFullSections({ serviceId }: ServiceFullSectionsProps) {
  const { lang } = useLanguage();
  const services = lang === 'he' ? servicesHe : servicesEn;
  const service = services.find((s) => s.id === serviceId);

  if (!service) return null;

  const { sections } = service.fullContent;
  const hasImages = sections.some((s) => s.image);

  return (
    <section className="section-padding">
      <div className="container-corporate">
        <h2 className="mb-8">{lang === 'he' ? 'מה כולל השירות?' : 'What does the service include?'}</h2>
        {hasImages ? sections.map((section) => (
          <div key={section.title} className="pm-stage">
            {section.image && (
              <div className="relative aspect-[4/3]">
                <Image src={section.image} alt={section.title} fill className="object-cover" sizes="(max-width: 860px) 100vw, 50vw" />
              </div>
            )}
            <div>
              <h3>{section.title}</h3>
              <p className="text-lg">{section.text}</p>
            </div>
          </div>
        )) : (
          <div className="pm-facts">
            {sections.map((section) => (
              <div key={section.title}>
                <h3>{section.title}</h3>
                <p>{section.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
