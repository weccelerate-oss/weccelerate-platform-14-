/**
 * English-language guide renderer: /en/guides/[slug]
 *
 * Mirror of the Hebrew guide renderer at `app/sites/main/guides/[slug]/page.tsx`,
 * but with:
 *   - locale: 'en'
 *   - dir="ltr"
 *   - hreflang cross-link back to the Hebrew sibling (via `hebrewSlug`)
 *   - English copy throughout (UI labels, JSON-LD `inLanguage`, CTA)
 *
 * Catalog: `lib/seo/guides-catalog-en.ts` (5 top guides translated).
 */

import { PageHead } from '@/components/layout/PageHead';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { GuideFigure } from '@/components/seo/GuideFigure';
import { GuideText } from '@/components/seo/GuideText';
import { plainInlinePaths } from '@/lib/seo/inline-paths';
import { GuideSources } from '@/components/seo/GuideSources';
import { guideCitations, guideImageObjects } from '@/lib/seo/guide-schema';
import { constructMetadata, SITE_CONFIG } from '@/lib/seo';
import {
  GUIDES_EN,
  GUIDE_CATEGORIES_EN,
  getGuideBySlugEn,
  getRelatedGuidesEn,
  type GuideEn,
} from '@/lib/seo/guides-catalog-en';

export const revalidate = 86400;

type Params = { slug: string };

// =============================================================================
// STATIC PARAMS + METADATA
// =============================================================================

export function generateStaticParams() {
  return GUIDES_EN.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlugEn(slug);

  if (!guide) {
    return constructMetadata({
      title: 'Guide Not Found',
      path: `/en/guides/${slug}`,
      noIndex: true,
      locale: 'en',
    });
  }

  // hreflang alternates: English canonical + Hebrew sibling + x-default=Hebrew.
  // constructMetadata builds languages[] automatically from SUPPORTED_LANGUAGES,
  // but we override here to point EN explicitly at /en/... and HE at /guides/...
  const canonical = `${SITE_CONFIG.url}/en/guides/${guide.slug}`;
  const hebrewUrl = `${SITE_CONFIG.url}/guides/${guide.hebrewSlug}`;

  return {
    ...constructMetadata({
      title: guide.metaTitle,
      description: guide.metaDescription,
      path: `/en/guides/${guide.slug}`,
      locale: 'en',
      type: 'article',
      publishedTime: `${guide.lastUpdated}T00:00:00+03:00`,
      modifiedTime: `${guide.lastUpdated}T00:00:00+03:00`,
      keywords: [guide.targetKeyword, ...guide.relatedKeywords],
      image: `${SITE_CONFIG.url}/og?slug=${encodeURIComponent(guide.slug)}&locale=en`,
    }),
    alternates: {
      canonical,
      languages: {
        en: canonical,
        'en-US': canonical,
        'en-IL': canonical,
        he: hebrewUrl,
        'he-IL': hebrewUrl,
        'x-default': hebrewUrl,
      },
    },
  };
}

// =============================================================================
// JSON-LD BUILDERS
// =============================================================================

function buildArticleSchema(guide: GuideEn) {
  const url = `${SITE_CONFIG.url}/en/guides/${guide.slug}`;
  const hebrewUrl = `${SITE_CONFIG.url}/guides/${guide.hebrewSlug}`;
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
    inLanguage: 'en',
    datePublished: `${guide.lastUpdated}T00:00:00+03:00`,
    dateModified: `${guide.lastUpdated}T00:00:00+03:00`,
    author: {
      '@id': `${SITE_CONFIG.url}/#organization`,
      '@type': 'Organization',
      name: 'WeCcelerate',
    },
    publisher: {
      '@id': `${SITE_CONFIG.url}/#organization`,
      '@type': 'Organization',
      name: 'WeCcelerate',
      logo: { '@type': 'ImageObject', url: `${SITE_CONFIG.url}/logo.png` },
    },
    keywords: [guide.targetKeyword, ...guide.relatedKeywords].join(', '),
    timeRequired: `PT${guide.readingTimeMinutes}M`,
    image: images.length
      ? images
      : { '@type': 'ImageObject', url: `${SITE_CONFIG.url}/logo.png`, width: 512, height: 512 },
    ...(citation.length && { citation }),
    isAccessibleForFree: true,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['[data-speakable]'],
    },
    about: {
      '@type': 'Thing',
      name: guide.targetKeyword,
    },
    // Explicit cross-language link to the Hebrew sibling
    workTranslation: {
      '@type': 'Article',
      '@id': `${hebrewUrl}#article`,
      inLanguage: 'he-IL',
      url: hebrewUrl,
    },
  };
}

function buildFaqSchema(guide: GuideEn) {
  const url = `${SITE_CONFIG.url}/en/guides/${guide.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    inLanguage: 'en',
    mainEntity: guide.faqs.map((faq, i) => ({
      '@type': 'Question',
      '@id': `${url}#faq-${i + 1}`,
      position: i + 1,
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: plainInlinePaths(faq.a),
        inLanguage: 'en',
        author: { '@id': `${SITE_CONFIG.url}/#organization` },
      },
    })),
  };
}

function buildHowToSchema(guide: GuideEn) {
  if (!guide.howToSteps || guide.howToSteps.length === 0) return null;
  const url = `${SITE_CONFIG.url}/en/guides/${guide.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `${url}#howto`,
    name: guide.h1,
    description: guide.speakableAnswer,
    inLanguage: 'en',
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

function buildBreadcrumbSchema(guide: GuideEn) {
  const url = `${SITE_CONFIG.url}/en/guides/${guide.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_CONFIG.url}/en/guides` },
      {
        '@type': 'ListItem',
        position: 3,
        name: guide.targetKeyword,
        item: url,
      },
    ],
  };
}

// =============================================================================
// PAGE
// =============================================================================

export default async function GuideDetailPageEn({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const guide = getGuideBySlugEn(slug);

  if (!guide) notFound();

  const relatedGuides = getRelatedGuidesEn(guide);
  const category = GUIDE_CATEGORIES_EN[guide.category];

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
      >
        <PageHead
  back={{ href: '/en/guides', label: 'Guides' }}
  title={guide.h1}
  sub={<span data-speakable>{guide.speakableAnswer}</span>}
  meta={<>
              <span>{category.en}</span>
              <span>{guide.readingTimeMinutes} min read</span>
              <time dateTime={guide.lastUpdated}>
                Updated {new Date(`${guide.lastUpdated}T00:00:00`).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
              </time>
            </>}
/>
<div className="container-corporate pm-body pm-with-toc" dir="ltr" lang="en">
          <nav aria-label="Table of Contents" className="pm-toc">
            <details>
              <summary>On this page</summary>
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
                    Step-by-step
                  </a>
                </li>
              )}
              <li>
                <a href="#faq">
                  FAQ
                </a>
              </li>
              {guide.sources?.length ? (
                <li>
                  <a href="#sources">
                    Sources
                  </a>
                </li>
              ) : null}
            </ol>
            </details>
          </nav>

          <div className="pm-text">
            {guide.sections.map((section, i) => (
              <section key={i} id={`section-${i + 1}`} className="pm-sec">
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
              <h2>Step-by-step</h2>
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
            <h2>Frequently Asked Questions</h2>
            <div className="mt-5">
              {guide.faqs.map((faq, i) => (
                <details key={i} className="pm-qa">
                  <summary>{faq.q}</summary>
                  <div><GuideText text={faq.a} /></div>
                </details>
              ))}
            </div>
          </section>

          <GuideSources sources={guide.sources} locale="en" />

          {/* The service this guide leads to; the gold band below the article books the call */}
          <p className="pm-sec">
            <Link href={guide.ctaServicePath} className="pm-btn">{guide.ctaLabel}</Link>
          </p>

          {/* Related guides */}
          {relatedGuides.length > 0 && (
            <section className="pm-sec">
              <h2>Related Guides</h2>
              <ul className="mt-6">
                {relatedGuides.map((g) => (
                  <li key={g.slug} className="border-t-2 border-fg">
                    <Link href={`/en/guides/${g.slug}`} className="pm-row">
                      <span><b>{g.h1}</b><small>{GUIDE_CATEGORIES_EN[g.category].en}</small></span>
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
