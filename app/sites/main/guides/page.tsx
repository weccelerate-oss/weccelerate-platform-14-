import { PageHead } from '@/components/layout/PageHead';
import { Metadata } from 'next';
import Link from 'next/link';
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
        <PageHead
  back={{ href: '/', label: 'בית' }}
  title={<>מדריכי סטארטאפ מלאים של WeCcelerate</>}
  sub={<>
              WeCcelerate היא Venture Builder ישראלי. {GUIDES.length} מדריכים מקצועיים
              מכסים את כל מה שיזם ישראלי צריך לדעת — מרעיון לסטארטאפ, דרך בניית MVP וגיוס משקיעים,
              ועד אישורי FDA ו-CE למוצרים רפואיים. מעודכן ל-2026.
            </>}
  speak
/>

        <div className="container-corporate pm-body">
          <div className="space-y-16">
            {grouped.map(({ category, label, guides }) => (
              <section key={category} id={category} className="scroll-mt-24">
                <h2>{label.he}</h2>
                <p className="mt-2 mb-6 text-lg">{label.description}</p>

                <div className="pm-rows">
                  {guides.map((g) => (
                    <div key={g.slug}>
                      <Link href={`/guides/${g.slug}`} className="pm-row">
                        <div><h3>{g.h1}</h3><p>{g.metaDescription}</p><small>{g.targetKeyword}, {g.readingTimeMinutes} דקות קריאה</small></div>
                      </Link>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {agentGuides.length > 0 && (
            <section id="new-articles" className="mt-16 scroll-mt-24">
              <h2>מאמרים חדשים</h2>
                <p className="mt-2 mb-6 text-lg">
                    תוכן מקצועי שמתעדכן באופן שוטף — תשובות לשאלות שיזמים באמת שואלים.
                  </p>

              <div className="pm-rows">
                {agentGuides.map((g) => (
                  <div key={g.slug}>
                      <Link href={`/guides/${g.slug}`} className="pm-row">
                        <div><h3>{g.titleHe}</h3><p>{g.metaDescription}</p><small>{g.category}{g.publishedAt && `, ${new Date(g.publishedAt).toLocaleDateString('he-IL')}`}</small></div>
                      </Link>
                    </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  );
}
