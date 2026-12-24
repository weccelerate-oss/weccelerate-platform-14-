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
        <header className="relative overflow-hidden border-b border-fg/15 pt-28 pb-12 md:pt-36 md:pb-16">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'none',
            }}
          />
          <div className="container mx-auto px-4 relative z-10 max-w-3xl">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-fg/65">
              <Link href="/" className="hover:text-fg/85 transition-colors">בית</Link>
              <span className="mx-2">›</span>
              <Link href="/guides" className="hover:text-fg/85 transition-colors">מדריכים</Link>
              <span className="mx-2">›</span>
              <span aria-current="page" className="text-fg/85">{guide.targetKeyword}</span>
            </nav>

            <div className="mb-3 flex items-center gap-3 text-xs text-fg/65">
              <span className="rounded-full border border-mark/30 bg-accent/22 px-3 py-1 font-semibold text-mark">
                {category.he}
              </span>
              <span>{guide.readingTimeMinutes} דק׳ קריאה</span>
              <span>·</span>
              <time dateTime={guide.lastUpdated}>
                עודכן {new Date(`${guide.lastUpdated}T00:00:00`).toLocaleDateString('he-IL', { day: 'numeric', month: 'long', year: 'numeric' })}
              </time>
            </div>
            <h1 className="mb-6 text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight">
              {guide.h1}
            </h1>

            {/* Speakable answer */}
            <div className="rounded-sm border border-mark/30 bg-gradient-to-br from-accent/18 via-transparent to-accent/12 p-5">
              <div className="mb-2 text-xs font-bold text-mark">
                תשובה מהירה
              </div>
              <p data-speakable className="text-lg leading-relaxed text-fg">
                {guide.speakableAnswer}
              </p>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-10 md:py-14 max-w-3xl">
          {/* Table of contents */}
          <nav
            aria-label="תוכן עניינים"
            className="mb-10 rounded-sm border border-fg/15 bg-fg/[0.03] p-5"
          >
            <h2 className="mb-3 text-xs font-bold text-mark">
              תוכן עניינים
            </h2>
            <ol className="list-decimal space-y-1.5 pr-5 text-fg/85">
              {guide.sections.map((s, i) => (
                <li key={i}>
                  <a href={`#section-${i + 1}`} className="hover:text-fg transition-colors">
                    {s.heading}
                  </a>
                </li>
              ))}
              {guide.howToSteps && (
                <li>
                  <a href="#howto" className="hover:text-fg transition-colors">
                    שלבים מעשיים
                  </a>
                </li>
              )}
              <li>
                <a href="#faq" className="hover:text-fg transition-colors">
                  שאלות נפוצות
                </a>
              </li>
              {guide.sources?.length ? (
                <li>
                  <a href="#sources" className="hover:text-fg transition-colors">
                    מקורות
                  </a>
                </li>
              ) : null}
            </ol>
          </nav>

          {/* Body */}
          <div className="space-y-12">
            {guide.sections.map((section, i) => (
              <section key={i} id={`section-${i + 1}`} className="scroll-mt-24">
                {i === 2 && <GuideLeadForm category={guide.category} placement="mid" />}
                <h2 className="mb-4 text-2xl md:text-3xl font-bold tracking-tight">{section.heading}</h2>
                <div className="space-y-4 text-fg/85 leading-relaxed">
                  {section.paragraphs.map((p, j) => (
                    <p key={j}><GuideText text={p} /></p>
                  ))}
                  {section.list && (
                    <ul className="list-disc space-y-2 pr-6 marker:text-mark">
                      {section.list.map((item, j) => (
                        <li key={j}><GuideText text={item} /></li>
                      ))}
                    </ul>
                  )}
                  {section.figure && <GuideFigure figure={section.figure} />}
                </div>
              </section>
            ))}
          </div>

          {/* HowTo steps */}
          {guide.howToSteps && (
            <section
              id="howto"
              className="mt-14 scroll-mt-24 rounded-sm border border-fg/15 bg-fg/[0.03] p-7"
            >
              <p className="text-mark text-xs font-bold mb-3">
                Step by step
              </p>
              <h2 className="mb-6 text-2xl md:text-3xl font-bold tracking-tight">שלבים מעשיים</h2>
              <ol className="space-y-5">
                {guide.howToSteps.map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <div
                      aria-hidden="true"
                      className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent font-bold text-ink shadow-lg shadow-transparent"
                    >
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-1 text-lg font-semibold text-fg">{step.name}</h3>
                      <p className="text-fg/85 leading-relaxed">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* FAQ */}
          <section id="faq" className="mt-14 scroll-mt-24">
            <p className="text-mark text-xs font-bold mb-3">
              FAQ
            </p>
            <h2 className="mb-6 text-2xl md:text-3xl font-bold tracking-tight">שאלות נפוצות</h2>
            <div className="space-y-3">
              {guide.faqs.map((faq, i) => (
                <details
                  key={i}
                  className="group rounded-sm border border-fg/15 bg-fg/[0.03] p-5 open:border-mark/30 open:bg-accent/12 transition-colors"
                >
                  <summary className="flex cursor-pointer items-start justify-between gap-3 text-lg font-semibold text-fg [&::-webkit-details-marker]:hidden">
                    <span>{faq.q}</span>
                    <span
                      aria-hidden="true"
                      className="flex-shrink-0 text-mark transition group-open:rotate-180"
                    >
                      ⌄
                    </span>
                  </summary>
                  <div className="mt-3 leading-relaxed text-fg/85"><GuideText text={faq.a} /></div>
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
            <section className="mt-14">
              <p className="text-mark text-xs font-bold mb-3">
                Related reads
              </p>
              <h2 className="mb-5 text-2xl md:text-3xl font-bold tracking-tight">מדריכים קשורים</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {relatedGuides.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guides/${g.slug}`}
                    className="group rounded-sm border border-fg/15 bg-fg/[0.03] p-5 hover:border-mark/30 hover:bg-accent/12 transition-all"
                  >
                    <div className="mb-1 text-xs text-mark font-semibold">
                      {GUIDE_CATEGORIES[g.category].he}
                    </div>
                    <div className="font-semibold text-fg group-hover:text-fg transition-colors">
                      {g.h1}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
