/**
 * English guides hub: /en/guides
 *
 * Simplified mirror of the Hebrew hub at /guides. Shows the 5 translated
 * guides grouped by category, with hreflang link back to the Hebrew hub.
 */

import { PageHead } from '@/components/layout/PageHead';
import { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata, SITE_CONFIG } from '@/lib/seo';
import {
  GUIDES_EN,
  GUIDE_CATEGORIES_EN,
  type GuideCategoryEn,
} from '@/lib/seo/guides-catalog-en';

export const revalidate = 86400;

export const metadata: Metadata = {
  ...constructMetadata({
    title: 'WeCcelerate Startup Guides (English) — MedTech, Fundraising, Regulation',
    description: `${GUIDES_EN.length} in-depth guides for Israeli founders (English): MedTech, Helsinki Committee, FDA 510(k), fundraising, Venture Builder. Updated 2026.`,
    keywords: [
      'Israeli startup guides',
      'MedTech Israel guide',
      'FDA 510k Israeli startup',
      'Helsinki Committee Israel',
      'fundraising Israel',
      'Venture Builder guide',
    ],
    path: '/en/guides',
    locale: 'en',
  }),
  alternates: {
    canonical: `${SITE_CONFIG.url}/en/guides`,
    languages: {
      en: `${SITE_CONFIG.url}/en/guides`,
      he: `${SITE_CONFIG.url}/guides`,
      'he-IL': `${SITE_CONFIG.url}/guides`,
      'x-default': `${SITE_CONFIG.url}/guides`,
    },
  },
};

function buildCollectionPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE_CONFIG.url}/en/guides#collection`,
    name: 'WeCcelerate Startup Guides — English',
    description: `${GUIDES_EN.length} practical guides for Israeli founders (English)`,
    url: `${SITE_CONFIG.url}/en/guides`,
    inLanguage: 'en',
    isPartOf: { '@id': `${SITE_CONFIG.url}/#website` },
    publisher: { '@id': `${SITE_CONFIG.url}/#organization` },
    hasPart: GUIDES_EN.map((g) => ({
      '@type': 'Article',
      '@id': `${SITE_CONFIG.url}/en/guides/${g.slug}`,
      headline: g.h1,
      description: g.metaDescription,
      url: `${SITE_CONFIG.url}/en/guides/${g.slug}`,
      inLanguage: 'en',
      keywords: [g.targetKeyword, ...g.relatedKeywords].join(', '),
      datePublished: g.lastUpdated,
      dateModified: g.lastUpdated,
      timeRequired: `PT${g.readingTimeMinutes}M`,
    })),
  };
}

export default function GuidesHubPageEn() {
  const categories = (Object.keys(GUIDE_CATEGORIES_EN) as GuideCategoryEn[])
    .map((cat) => ({
      category: cat,
      label: GUIDE_CATEGORIES_EN[cat],
      guides: GUIDES_EN.filter((g) => g.category === cat),
    }))
    .filter((c) => c.guides.length > 0);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildCollectionPageSchema()) }}
      />

      <main
        className="min-h-screen bg-page text-fg font-heebo"
        id="main-content"
        dir="ltr"
      >
        <PageHead
  back={{ href: '/', label: 'Home' }}
  title={<>WeCcelerate Startup Guides</>}
  sub={<span data-speakable>{GUIDES_EN.length} in-depth guides for founders building startups in Israel —
              MedTech regulation, Helsinki Committee, FDA 510(k), fundraising, and the
              Venture Builder model. Written by the WeCcelerate team, updated for 2026.</span>}
/>
<div className="container-corporate pm-body" lang="en">
          

          <div className="space-y-12">
            {categories.map(({ category, label, guides }) => (
              <section key={category}>
                <h2 className="mb-2 text-2xl font-bold text-fg">{label.en}</h2>
                <p className="mb-5 text-fg/75">{label.description}</p>
                <ul className="space-y-3">
                  {guides.map((g) => (
                    <li key={g.slug}>
                      <Link
                        href={`/en/guides/${g.slug}`}
                        className="pm-box group block transition-all duration-300"
                      >
                        <div className="mb-2 text-xs text-fg/65">
                          {g.readingTimeMinutes} min read · Updated {g.lastUpdated}
                        </div>
                        <h3 className="mb-1 text-lg font-semibold text-fg group-hover:text-fg transition-colors">{g.h1}</h3>
                        <p className="text-sm text-fg/75">{g.metaDescription}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
