'use client';

import Image from 'next/image';
import { useLanguage } from '@/lib/i18n';
import CaseVideo from '@/components/services/CaseVideo';
import { getCaseStudies, getPressItems, type CaseStudy } from '@/lib/case-studies-data';
import { getProductJourney } from '@/lib/product-journeys-data';

interface ServiceCaseStudiesProps {
  serviceId: string;
}

// =============================================================================
// ONE VENTURE
// =============================================================================

function Case({ caseStudy }: { caseStudy: CaseStudy }) {
  const { lang } = useLanguage();
  const isHe = lang === 'he';
  const highlight = isHe ? caseStudy.highlight : caseStudy.highlightEn;

  return (
    <article className="mt-14">
      {Boolean(caseStudy.videoId || caseStudy.images?.length) && (
        <div className="pm-gal mb-6">
          {caseStudy.videoId && <CaseVideo videoId={caseStudy.videoId} title={caseStudy.name} aspect="aspect-[4/3]" />}
          {caseStudy.images?.map((src, i) => (
            <div key={src} className="relative aspect-[4/3]">
              {src.startsWith('/') ? (
                <Image src={src} alt={`${caseStudy.name} ${i + 1}`} fill sizes="(max-width: 860px) 50vw, 33vw" className="object-cover" />
              ) : (
                // Press photography stays on the newsroom's own CDN
                // eslint-disable-next-line @next/next/no-img-element
                <img src={src} alt={`${caseStudy.name} ${i + 1}`} loading="lazy" className="h-full w-full object-cover" />
              )}
            </div>
          ))}
        </div>
      )}
      <div className="pm-text">
        <h3>{caseStudy.name}</h3>
        <h4 className="!mt-2 text-lg">{isHe ? caseStudy.title : caseStudy.titleEn}</h4>
        <p>{isHe ? caseStudy.description : caseStudy.descriptionEn}</p>
        <p>{isHe ? caseStudy.process : caseStudy.processEn}</p>
        {caseStudy.metrics?.map((metric) => (
          <p key={metric.value + metric.label} className="font-semibold">
            <span dir="ltr">{metric.value}</span> {isHe ? metric.label : metric.labelEn}
          </p>
        ))}
        {highlight && <p><strong>{isHe ? 'התוצאה:' : 'The result:'}</strong> {highlight}</p>}
        {caseStudy.links && caseStudy.links.length > 0 && (
          <p className="flex flex-wrap gap-x-7 gap-y-3">
            {caseStudy.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="pm-link">
                {isHe ? link.label : link.labelEn}
              </a>
            ))}
          </p>
        )}
      </div>
    </article>
  );
}

// =============================================================================
// SERVICE CASE STUDIES — real ventures, shown inside the service page
// =============================================================================

export default function ServiceCaseStudies({ serviceId }: ServiceCaseStudiesProps) {
  const { lang } = useLanguage();
  const isHe = lang === 'he';

  // The ProductJourney above already walks one venture through this service in
  // full. Showing it again as a card would just repeat the same story.
  const journey = getProductJourney(serviceId);
  const cases = getCaseStudies(serviceId).filter((c) => c.id !== journey?.caseId);

  // Likewise, an article already used inside the journey shouldn't reappear below.
  const journeyUrls = new Set(
    (journey?.stages ?? []).flatMap((stage) => (stage.image ? [stage.image] : []))
  );
  const press = getPressItems(serviceId).filter((item) => !journeyUrls.has(item.image));

  if (cases.length === 0 && press.length === 0) return null;

  return (
    <section className="section-padding">
      <div className="container-corporate">
        <h2>{isHe ? 'דוגמאות מהשטח' : 'Proof from the field'}</h2>
        <p className="mt-3 text-lg">
          {isHe
            ? 'מיזמים אמיתיים שליווינו בשירות הזה: מה עשינו, ולאן זה הגיע.'
            : 'Real ventures we accompanied through this service: what we did, and where it landed.'}
        </p>
        {cases.map((caseStudy) => <Case key={caseStudy.id} caseStudy={caseStudy} />)}

        {press.length > 0 && (
          <div className="mt-20">
            <h2 className="mb-8">{isHe ? 'יזמים בכותרות' : 'Founders in the headlines'}</h2>
            <ul className="pm-rows">
              {press.map((item) => (
                <li key={item.url}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="pm-row">
                    {/* Press thumbnails live on newsroom CDNs: plain img keeps them config-free */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt="" loading="lazy" />
                    <span>
                      <b>{isHe ? item.title : item.titleEn}</b>
                      <small>{item.source}</small>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
