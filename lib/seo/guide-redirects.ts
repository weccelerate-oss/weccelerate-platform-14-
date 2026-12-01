/**
 * Generated guides merged into a stronger guide on the same search intent.
 *
 * Why: Search Console (10.10–28.11.2026) showed several of our own guides
 * splitting the same queries — e.g. eight pages received impressions for
 * "ייעוץ לסטארטאפים" and the best of them sat at position 14. Each entry
 * below was a page that ranked for the SAME queries as its target, lower,
 * and won no query of its own. Pages with a distinct intent (price, a city,
 * "for a new business", web vs mobile...) were deliberately left alone.
 *
 * What this does: a permanent redirect (next.config.ts) and removal from the
 * sitemap, the guides hub, llms.txt and related-guide lists. The database
 * rows are NOT deleted or unpublished — deleting an entry here restores the
 * page exactly as it was.
 *
 * Keys and values are paths. Do not chain: a target must not itself be a key.
 */
export const MERGED_GUIDES: Record<string, string> = {
  // "ייעוץ עסקי לסטארטאפים" / "ייעוץ לסטארטאפים" — target ranked 8.3, #5 live on 30.11.2026.
  '/guides/business-consulting-in-israel-the-complete-2026-guide': '/guides/business-consulting-for-startups-in-israel-2026',
  '/guides/business-consulting-in-tel-aviv-how-to-choose-the-right-advisor-in-2026': '/guides/business-consulting-for-startups-in-israel-2026',
  '/guides/marketing-business-consulting-in-israel-2026-buyers-guide': '/guides/business-consulting-for-startups-in-israel-2026',
  '/guides/recommended-business-consulting-in-israel-2026': '/guides/business-consulting-for-startups-in-israel-2026',
  '/guides/business-advisory-and-ongoing-guidance-in-israel-2026-selection-guide': '/guides/business-consulting-for-startups-in-israel-2026',

  // "תוכנית עסקית לסטארטאפ" — target ranked 7.3, #2 live.
  '/guides/startup-business-plan-in-israel-vendor-selection-guide-2026': '/guides/tochnit-iskit-startup',

  // General "how to write a business plan" — three near-identical pages with almost no impressions.
  '/guides/business-plan-guide-for-israeli-entrepreneurs-2026': '/guides/how-to-build-a-business-plan-in-israel-2026',
  '/guides/what-is-a-business-plan-2026-guide': '/guides/how-to-build-a-business-plan-in-israel-2026',
  '/guides/professional-business-plan-in-israel-vendor-selection-guide-2026': '/guides/how-to-build-a-business-plan-in-israel-2026',

  // App development cost — same price queries, target ranked 16 vs 39.
  '/guides/how-much-does-app-development-cost-2026-vendor-comparison-guide': '/guides/kama-ole-lefateach-applicatzia',

  // "פיתוח רעיון למוצר" / "מרעיון למוצר" — ranked 39–64; the new first-person guide owns that intent.
  '/guides/product-development-in-israel-the-complete-2026-guide': '/guides/yesh-li-rayon-le-mutzar',

  // "מחקר שוק לסטארטאפ" — target ranked 4 vs 30.
  '/guides/how-to-conduct-market-research-for-bootstrapped-founders-2026-guide': '/guides/market-research-for-startups-the-complete-2026-guide',

  // "גיוס כספים לסטארט אפ" — the pillar ranked 6.6 vs 36.
  '/guides/fundraising-for-startups-in-israel-the-complete-2026-guide': '/funding-guide',

  // Investor deck.
  '/guides/investor-pitch-deck-provider-selection-guide-2026': '/guides/pitch-deck-startup',

  // "מה זה סטארטאפ" — target ranked 5; the merged page ranked for unrelated queries only.
  '/guides/what-is-a-startup-complete-guide-for-israeli-entrepreneurs-2026': '/guides/mah-ze-startup',

  // "הקמת חברת סטארטאפ" / "איך מקימים סטארטאפ" — target ranked 5, #3 live.
  '/guides/startup-in-israel-2026-the-complete-guide': '/guides/how-to-establish-a-startup-company-in-israel-2026-guide',

  // "ועדת הלסינקי" — target has 936 impressions and 14 clicks vs 222 and 4.
  '/guides/how-to-pass-the-helsinki-committee-in-israel-who-can-help': '/guides/vaadat-helsinki-madrich',

  // "הסכם מייסדים" — the one exception to the "lower page folds into higher" rule.
  // Both sat far from page 1 (position 32 vs 42, 11 vs 8 clicks in 50 days) on identical
  // queries. The target is the hand-written guide whose legal statements were checked
  // against sources in the 10.2026 overhaul; the merged page is machine-generated,
  // unreviewed, and padded with template FAQs. On a legal topic the reviewed page stays.
  '/guides/founders-agreement-for-israeli-startups-2026': '/guides/heskem-meyasdim',
};

/** Slugs (no `/guides/` prefix) of merged guides — use to filter listings. */
export const MERGED_GUIDE_SLUGS: string[] = Object.keys(MERGED_GUIDES).map((p) => p.replace(/^\/guides\//, ''));
