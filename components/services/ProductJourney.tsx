'use client';

import Image from 'next/image';
import { useLanguage } from '@/lib/i18n';
import CaseVideo from '@/components/services/CaseVideo';
import { getProductJourney } from '@/lib/product-journeys-data';

interface ProcessStep {
  title: string;
  text: string;
}

interface ProductJourneyProps {
  serviceId: string;
  /** The service's own process copy, kept alongside the real-product journey */
  processSteps?: ProcessStep[];
  processHeading?: string;
}

export default function ProductJourney({
  serviceId,
  processSteps,
  processHeading,
}: ProductJourneyProps) {
  const { lang } = useLanguage();
  const isHe = lang === 'he';

  const journey = getProductJourney(serviceId);
  if (!journey) return null;

  return (
    <section className="pm-body">
      <div className="container-corporate">
        <h2>{isHe ? `${journey.name}, שלב אחרי שלב` : `${journey.name}, step by step`}</h2>
        <p className="mt-3 text-lg">{isHe ? journey.tagline : journey.taglineEn}</p>

        <div className="mt-10">
          {journey.stages.map((stage) => {
            const title = isHe ? stage.title : stage.titleEn;
            return (
              <div key={stage.label} className="pm-stage">
                {stage.videoId ? (
                  <CaseVideo videoId={stage.videoId} title={title} />
                ) : stage.image && (
                  <figure>
                    {stage.image.startsWith('/') ? (
                      <div className="relative aspect-[4/3]">
                        <Image
                          src={stage.image}
                          alt={title}
                          fill
                          sizes="(max-width: 860px) 100vw, 50vw"
                          className={stage.fit === 'contain' ? 'object-contain !bg-white' : 'object-cover'}
                        />
                      </div>
                    ) : (
                      // Press images live on newsroom CDNs, outside next/image's allowed hosts
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={stage.image} alt={title} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                    )}
                    {stage.credit && <figcaption className="mt-2 text-[15px] text-[#555]">{stage.credit}</figcaption>}
                  </figure>
                )}
                <div>
                  <h3>{title}</h3>
                  <p className="text-lg leading-relaxed">{isHe ? stage.text : stage.textEn}</p>
                  {stage.metric && (
                    <p className="mt-3 text-lg font-semibold">
                      <span dir="ltr">{stage.metric}</span> {isHe ? stage.metricLabel : stage.metricLabelEn}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {processSteps && processSteps.length > 0 && (
          <div className="mt-20">
            <h2 className="mb-8">{processHeading || (isHe ? 'התהליך המלא' : 'The full process')}</h2>
            <div className="pm-facts">
              {processSteps.map((step) => (
                <div key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
