import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { constructMetadata, SITE_CONFIG } from '@/lib/seo';
import {
  GUIDES,
  GUIDE_CATEGORIES,
  type GuideCategory,
} from '@/lib/seo/guides-catalog';
import { prisma } from '@/lib/db';
import { MERGED_GUIDE_SLUGS } from '@/lib/seo/guide-redirects';

export const revalidate = 86400;

interface AgentGuide {
  slug: string;
  titleHe: string;
  metaDescription: string;
  category: string;
  publishedAt: Date | null;
  wordCount: number | null;
}

/**
 * David's agent-written guides. This listing is what gives them internal
 * links — without it every generated article is an orphan page no crawler
 * discovers. Safe against a missing table (pre-migration deploys).
 */
async function getAgentGuides(): Promise<AgentGuide[]> {
  try {
    return await prisma.generatedGuide.findMany({
      where: { status: 'published', slug: { notIn: MERGED_GUIDE_SLUGS } },
      orderBy: { publishedAt: 'desc' },
      select: {
        slug: true,
        titleHe: true,
        metaDescription: true,
        category: true,
        publishedAt: true,
        wordCount: true,
      },
    });
  } catch {
    return [];
  }
}

export const metadata: Metadata = constructMetadata({
  title: 'מדריכי סטארטאפ מלאים | WeCcelerate — כל מה שצריך לדעת לפני שמקימים',
  description:
    `${GUIDES.length} מדריכים מקצועיים ליזמים ישראלים: איך להקים סטארטאפ, לבנות MVP, לגייס משקיעים, לעבור ועדת הלסינקי ו-FDA. הכל במקום אחד, מעודכן ל-2026.`,
  keywords: [
    'מדריכי סטארטאפ',
    'איך להקים סטארטאפ',
    'MVP מדריך',
    'גיוס הון מדריך',
    'מדריך רגולציה רפואית',
    'Venture Builder',
    'WeCcelerate',
  ],
  path: '/guides',
  locale: 'he',
});

function buildCollectionPageSchema(agentGuides: AgentGuide[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE_CONFIG.url}/guides#collection`,
    name: 'מדריכי סטארטאפ מלאים של WeCcelerate',
    description:
      `${GUIDES.length} מדריכים מעשיים ליזמים בישראל: הקמת סטארטאפ, פיתוח מוצר, גיוס הון, MedTech ורגולציה.`,
    url: `${SITE_CONFIG.url}/guides`,
    inLanguage: 'he-IL',
    isPartOf: { '@id': `${SITE_CONFIG.url}/#website` },
    publisher: { '@id': `${SITE_CONFIG.url}/#organization` },
    hasPart: [
      ...GUIDES.map((g) => ({
        '@type': 'Article',
        '@id': `${SITE_CONFIG.url}/guides/${g.slug}`,
        headline: g.h1,
        description: g.metaDescription,
        url: `${SITE_CONFIG.url}/guides/${g.slug}`,
        keywords: [g.targetKeyword, ...g.relatedKeywords].join(', '),
        datePublished: g.lastUpdated,
        dateModified: g.lastUpdated,
        timeRequired: `PT${g.readingTimeMinutes}M`,
      })),
      ...agentGuides.map((g) => ({
        '@type': 'Article',
        '@id': `${SITE_CONFIG.url}/guides/${g.slug}`,
        headline: g.titleHe,
        description: g.metaDescription,
        url: `${SITE_CONFIG.url}/guides/${g.slug}`,
        ...(g.publishedAt ? { datePublished: g.publishedAt.toISOString().slice(0, 10) } : {}),
      })),
    ],
  };
}

export default async function GuidesHubPage() {
  const agentGuides = await getAgentGuides();
  const schema = buildCollectionPageSchema(agentGuides);

  const grouped = (Object.keys(GUIDE_CATEGORIES) as GuideCategory[]).map((cat) => ({
    category: cat,
    label: GUIDE_CATEGORIES[cat],
    guides: GUIDES.filter((g) => g.category === cat),
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <main
        className="min-h-screen bg-page text-fg font-heebo"
        id="main-content"
        dir="rtl"
      >
        {/* Hero band */}
        <section className="relative overflow-hidden border-b border-fg/15 pt-28 pb-14 md:pt-36 md:pb-20">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'none',
            }}
          />
          <div className="container mx-auto px-4 relative z-10 max-w-6xl">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-fg/65">
              <Link href="/" className="hover:text-fg/85 transition-colors">בית</Link>
              <span className="mx-2">›</span>
              <span aria-current="page" className="text-fg/85">מדריכים</span>
            </nav>

            <p className="text-mark text-xs font-bold mb-4">
              מאגר מדריכים · WeCcelerate
            </p>
            <h1 className="mb-5 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
              מדריכי סטארטאפ מלאים{' '}
              <span className="text-mark">
                של WeCcelerate
              </span>
            </h1>
            <p
              data-speakable
              className="max-w-3xl text-base md:text-lg leading-relaxed text-fg/75"
            >
              WeCcelerate היא Venture Builder ומאיץ סטארטאפים בישראל. {GUIDES.length} מדריכים מקצועיים
              מכסים את כל מה שיזם ישראלי צריך לדעת — מרעיון לסטארטאפ, דרך בניית MVP וגיוס משקיעים,
              ועד אישורי FDA ו-CE למוצרים רפואיים. מעודכן ל-2026.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12 md:py-16 max-w-6xl">
          <div className="space-y-16">
            {grouped.map(({ category, label, guides }) => (
              <section key={category} id={category} className="scroll-mt-24">
                <div className="mb-8 flex items-end justify-between gap-4 border-b border-fg/15 pb-4">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{label.he}</h2>
                    <p className="mt-2 text-fg/75">{label.description}</p>
                  </div>
                  <div className="hidden md:block h-px w-24 self-end bg-gradient-to-l from-accent to-transparent" />
                </div>

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {guides.map((g) => (
                    <Link
                      key={g.slug}
                      href={`/guides/${g.slug}`}
                      className="group flex flex-col rounded-sm border border-fg/15 bg-gradient-to-b from-fg/[0.03] to-transparent p-5 transition-all duration-300 hover:border-mark/40 hover:from-accent/13"
                    >
                      <h3 className="mb-2 text-lg font-semibold text-fg group-hover:text-fg transition-colors">
                        {g.h1}
                      </h3>
                      <p className="mb-4 flex-1 text-sm leading-relaxed text-fg/75">
                        {g.metaDescription}
                      </p>
                      <div className="flex items-center justify-between text-xs text-fg/65">
                        <span className="rounded-full bg-accent/22 border border-mark/30 px-2.5 py-1 font-medium text-mark">
                          {g.targetKeyword}
                        </span>
                        <span>{g.readingTimeMinutes} דק׳ קריאה</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {agentGuides.length > 0 && (
            <section id="new-articles" className="mt-16 scroll-mt-24">
              <div className="mb-8 flex items-end justify-between gap-4 border-b border-fg/15 pb-4">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight">מאמרים חדשים</h2>
                  <p className="mt-2 text-fg/75">
                    תוכן מקצועי שמתעדכן באופן שוטף — תשובות לשאלות שיזמים באמת שואלים.
                  </p>
                </div>
                <div className="hidden md:block h-px w-24 self-end bg-gradient-to-l from-accent to-transparent" />
              </div>

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {agentGuides.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guides/${g.slug}`}
                    className="group flex flex-col rounded-sm border border-fg/15 bg-gradient-to-b from-fg/[0.03] to-transparent p-5 transition-all duration-300 hover:border-mark/40 hover:from-accent/13"
                  >
                    <h3 className="mb-2 text-lg font-semibold text-fg group-hover:text-fg transition-colors">
                      {g.titleHe}
                    </h3>
                    <p className="mb-4 flex-1 text-sm leading-relaxed text-fg/75">
                      {g.metaDescription}
                    </p>
                    <div className="flex items-center justify-between text-xs text-fg/65">
                      <span className="rounded-full bg-accent/22 border border-mark/30 px-2.5 py-1 font-medium text-mark">
                        {g.category}
                      </span>
                      {g.publishedAt && (
                        <span>{new Date(g.publishedAt).toLocaleDateString('he-IL')}</span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section className="mt-16 relative overflow-hidden rounded-sm border border-mark/30 bg-gradient-to-br from-accent/18 via-transparent to-accent/12 p-10 text-center">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'none',
              }}
            />
            <div className="relative z-10">
              <p className="text-mark text-xs font-bold mb-3">
                ליווי אישי
              </p>
              <h2 className="mb-3 text-2xl md:text-3xl font-bold">רוצים ליווי אישי?</h2>
              <p className="mb-6 text-base md:text-lg text-fg/85 max-w-2xl mx-auto">
                מדריכים מצוינים, אבל ליווי של Venture Builder עוקף שנתיים של טעויות.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-accent to-accent text-ink px-7 py-3.5 text-base font-bold rounded-sm shadow-lg shadow-transparent hover:shadow-xl hover:shadow-transparent transition-all"
              >
                שיחת הכרות
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
