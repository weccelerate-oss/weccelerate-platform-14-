import { PageHead } from '@/components/layout/PageHead';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { constructMetadata, SITE_CONFIG } from '@/lib/seo';
import {
  GUIDES,
  GUIDE_CATEGORIES,
  getGuideBySlug,
  getRelatedGuides,
  type Guide,
} from '@/lib/seo/guides-catalog';
import { getEnSlugFromHebrew } from '@/lib/seo/guides-catalog-en';
import { prisma } from '@/lib/db';
import { renderGeneratedGuide } from './generated-guide-view';
import { GuideFigure } from '@/components/seo/GuideFigure';
import { GuideText } from '@/components/seo/GuideText';
import { plainInlinePaths } from '@/lib/seo/inline-paths';
import { GuideSources } from '@/components/seo/GuideSources';
import { guideCitations, guideImageObjects } from '@/lib/seo/guide-schema';
import { GuideLeadForm } from '@/components/forms/GuideLeadForm';
import { NewsletterBox } from '@/components/forms/NewsletterBox';

export const revalidate = 86400;
export const dynamicParams = true;

type Params = { slug: string };

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

async function findGeneratedGuide(slug: string) {
  try {
    return await prisma.generatedGuide.findUnique({
      where: { slug },
    });
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    const gen = await findGeneratedGuide(slug);
    if (gen && gen.status === 'published') {
      return constructMetadata({
        // Static guides carry the brand in metaTitle; add it here too when it fits.
        title: gen.titleHe.includes('WeCcelerate') || gen.titleHe.length > 48 ? gen.titleHe : `${gen.titleHe} | WeCcelerate`,
        description: gen.metaDescription,
        path: `/guides/${slug}`,
        locale: 'he',
        type: 'article',
        publishedTime: gen.publishedAt?.toISOString() ?? gen.createdAt.toISOString(),
        modifiedTime: gen.updatedAt.toISOString(),
        image: `${SITE_CONFIG.url}/og?slug=${encodeURIComponent(slug)}&locale=he`,
      });
    }
    return constructMetadata({
      title: 'מדריך לא נמצא',
      path: `/guides/${slug}`,
      noIndex: true,
    });
  }

  const base = constructMetadata({
    title: guide.metaTitle,
    description: guide.metaDescription,
    path: `/guides/${guide.slug}`,
    locale: 'he',
    type: 'article',
    publishedTime: `${guide.lastUpdated}T00:00:00+03:00`,
    modifiedTime: `${guide.lastUpdated}T00:00:00+03:00`,
    keywords: [guide.targetKeyword, ...guide.relatedKeywords],
    image: `${SITE_CONFIG.url}/og?slug=${encodeURIComponent(guide.slug)}&locale=he`,
  });

  const enSlug = getEnSlugFromHebrew(guide.slug);
  if (!enSlug) return base;

  const hebrewUrl = `${SITE_CONFIG.url}/guides/${guide.slug}`;
  const englishUrl = `${SITE_CONFIG.url}/en/guides/${enSlug}`;
  return {
    ...base,
    alternates: {
      canonical: hebrewUrl,
      languages: {
        he: hebrewUrl,
        'he-IL': hebrewUrl,
        en: englishUrl,
        'en-US': englishUrl,
        'en-IL': englishUrl,
        'x-default': hebrewUrl,
      },
    },
  };
}

function buildArticleSchema(guide: Guide) {
  const url = `${SITE_CONFIG.url}/guides/${guide.slug}`;
  const images = guideImageObjects(guide.sections, SITE_CONFIG.url);
  const citation = guideCitations(guide.sources, guide.sections);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: guide.h1,
    alternativeHeadline: guide.targetKeyword,
    description: guide.metaDescription,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    inLanguage: 'he-IL',
    datePublished: `${guide.lastUpdated}T00:00:00+03:00`,
    dateModified: `${guide.lastUpdated}T00:00:00+03:00`,
    author: { '@id': `${SITE_CONFIG.url}/#organization`, '@type': 'Organization', name: 'WeCcelerate' },
    publisher: {
      '@id': `${SITE_CONFIG.url}/#organization`,
      '@type': 'Organization',
      name: 'WeCcelerate',
      logo: { '@type': 'ImageObject', url: `${SITE_CONFIG.url}/logo.png` },
    },
    keywords: [guide.targetKeyword, ...guide.relatedKeywords].join(', '),
    wordCount: guide.sections.reduce(
      (sum, s) => sum + s.paragraphs.join(' ').split(/\s+/).length + (s.list?.join(' ').split(/\s+/).length ?? 0),
      0,
    ),
    timeRequired: `PT${guide.readingTimeMinutes}M`,
    image: images.length
      ? images
      : { '@type': 'ImageObject', url: `${SITE_CONFIG.url}/logo.png`, width: 512, height: 512 },
    ...(citation.length && { citation }),
    isAccessibleForFree: true,
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['[data-speakable]'] },
    about: { '@type': 'Thing', name: guide.targetKeyword },
  };
}

function buildFaqSchema(guide: Guide) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_CONFIG.url}/guides/${guide.slug}#faq`,
    inLanguage: 'he-IL',
    mainEntity: guide.faqs.map((faq, i) => ({
      '@type': 'Question',
      '@id': `${SITE_CONFIG.url}/guides/${guide.slug}#faq-${i + 1}`,
      position: i + 1,
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: plainInlinePaths(faq.a),
        inLanguage: 'he-IL',
        author: { '@id': `${SITE_CONFIG.url}/#organization` },
      },
    })),
  };
}

function buildHowToSchema(guide: Guide) {
  if (!guide.howToSteps || guide.howToSteps.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `${SITE_CONFIG.url}/guides/${guide.slug}#howto`,
    name: guide.h1,
    description: guide.speakableAnswer,
    inLanguage: 'he-IL',
    totalTime: `PT${guide.readingTimeMinutes * 60}M`,
    step: guide.howToSteps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.name,
      text: s.text,
      ...(s.url && { url: s.url }),
    })),
  };
}

function buildBreadcrumbSchema(guide: Guide) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${SITE_CONFIG.url}/guides/${guide.slug}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'בית', item: SITE_CONFIG.url },
      { '@type': 'ListItem', position: 2, name: 'מדריכים', item: `${SITE_CONFIG.url}/guides` },
      {
        '@type': 'ListItem',
        position: 3,
        name: guide.targetKeyword,
        item: `${SITE_CONFIG.url}/guides/${guide.slug}`,
      },
    ],
  };
}

export default async function GuideDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    const gen = await findGeneratedGuide(slug);
    if (gen && gen.status === 'published') {
      return renderGeneratedGuide(gen);
    }
    notFound();
  }

  const relatedGuides = getRelatedGuides(guide);
  const category = GUIDE_CATEGORIES[guide.category];

  const schemas: Array<Record<string, unknown>> = [
    buildArticleSchema(guide),
    buildFaqSchema(guide),
    buildBreadcrumbSchema(guide),
  ];
  const howTo = buildHowToSchema(guide);
  if (howTo) schemas.push(howTo);

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <article
        className="min-h-screen bg-page text-fg font-heebo"
        id="main-content"
        dir="rtl"
      >
        {/* Hero band */}
        <PageHead
  back={{ href: '/guides', label: 'מדריכים' }}
  title={guide.h1}
  sub={<span data-speakable>{guide.speakableAnswer}</span>}
  meta={<>
              <span>{category.he}</span>
              <span>{guide.readingTimeMinutes} דקות קריאה</span>
              <time dateTime={guide.lastUpdated}>
                עודכן {new Date(`${guide.lastUpdated}T00:00:00`).toLocaleDateString('he-IL', { day: 'numeric', month: 'long', year: 'numeric' })}
              </time>
            </>}
/>

        <div className="container-corporate pm-body pm-with-toc">
          <nav aria-label="תוכן עניינים" className="pm-toc">
            <details>
              <summary>בעמוד הזה</summary>
              <ol>
              {guide.sections.map((s, i) => (
                <li key={i}>
                  <a href={`#section-${i + 1}`}>
                    {s.heading}
                  </a>
                </li>
              ))}
              {guide.howToSteps && (
                <li>
                  <a href="#howto">
                    שלבים מעשיים
                  </a>
                </li>
              )}
              <li>
                <a href="#faq">
                  שאלות נפוצות
                </a>
              </li>
              {guide.sources?.length ? (
                <li>
                  <a href="#sources">
                    מקורות
                  </a>
                </li>
              ) : null}
            </ol>
            </details>
          </nav>

          <div className="pm-text">
            {guide.sections.map((section, i) => (
              <section key={i} id={`section-${i + 1}`} className="pm-sec">
                {i === 2 && <GuideLeadForm category={guide.category} placement="mid" />}
                <h2>{section.heading}</h2>
                  {section.paragraphs.map((p, j) => (
                    <p key={j}><GuideText text={p} /></p>
                  ))}
                  {section.list && (
                    <ul className="pm-dots">
                      {section.list.map((item, j) => (
                        <li key={j}><GuideText text={item} /></li>
                      ))}
                    </ul>
                  )}
                  {section.figure && <GuideFigure figure={section.figure} />}
              </section>
            ))}

          {/* HowTo steps */}
          {guide.howToSteps && (
            <section id="howto" className="pm-sec">
              <h2>שלבים מעשיים</h2>
              <ol className="pm-nums">
                {guide.howToSteps.map((step, i) => (
                  <li key={i}>
                    <h3>{step.name}</h3>
                    <p>{step.text}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* FAQ */}
          <section id="faq" className="pm-sec">
            <h2>שאלות נפוצות</h2>
            <div className="mt-5">
              {guide.faqs.map((faq, i) => (
                <details key={i} className="pm-qa">
                  <summary>{faq.q}</summary>
                  <div><GuideText text={faq.a} /></div>
                </details>
              ))}
            </div>
          </section>

          <GuideSources sources={guide.sources} locale="he" />

          {/* CTA */}
          <GuideLeadForm
            category={guide.category}
            placement="end"
            ctaLabel={guide.ctaLabel}
            ctaServicePath={guide.ctaServicePath}
          />

          <NewsletterBox />

          {/* Related guides */}
          {relatedGuides.length > 0 && (
            <section className="pm-sec">
              <h2>מדריכים קשורים</h2>
              <ul className="mt-6">
                {relatedGuides.map((g) => (
                  <li key={g.slug} className="border-t-2 border-fg">
                    <Link href={`/guides/${g.slug}`} className="pm-row">
                      <span><b>{g.h1}</b><small>{GUIDE_CATEGORIES[g.category].he}</small></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          </div>
        </div>
      </article>
    </>
  );
}
