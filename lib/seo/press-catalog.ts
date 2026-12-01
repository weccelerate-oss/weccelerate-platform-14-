/**
 * Press Mentions Catalog — External media coverage of WeCcelerate.
 *
 * Each entry feeds:
 * 1. The /press page (E-E-A-T signals for Google + AI engines)
 * 2. Organization schema (memberOf, awards, subjectOf)
 * 3. llms-full.txt citation anchors
 *
 * To add a new press mention: append an entry. Sort by date descending.
 * If the outlet is not yet in `OUTLET_METADATA`, add it there.
 *
 * IMPORTANT: only include links that are still live. Dead links hurt SEO.
 * For Hebrew outlets keep titles in Hebrew; for English outlets in English.
 */

export type PressCategory =
  | 'profile' // Feature article about WeCcelerate
  | 'interview' // Interview with founders/team
  | 'opinion' // Bylined opinion article by WeCcelerate
  | 'announcement' // News announcement (funding, partnership, launch)
  | 'mention' // Brief mention in a broader article
  | 'podcast' // Podcast appearance
  | 'video' // TV / YouTube appearance
  | 'award'; // Recognition or award

export interface PressMention {
  id: string;
  date: string; // ISO: YYYY-MM-DD
  title: string;
  outlet: string; // Must match a key in OUTLET_METADATA
  category: PressCategory;
  url?: string; // Public URL if available
  /** Clipping of the article around the sentence that names us, under /images/press/. */
  image?: string;
  excerpt?: string; // 1-2 sentence quote or summary
  language: 'he' | 'en';
  /** If true, the mention is a strong authority signal (major outlet / long feature). */
  featured?: boolean;
}

/**
 * Metadata per outlet — logos, authority scores, links.
 * `authority` is 1-10 scale, helps prioritize display and Organization schema.
 */
export interface OutletMeta {
  name: string;
  nameHe?: string;
  url: string;
  logo?: string; // Path under /images/press/ if we have a local copy
  authority: number; // 1-10
  sameAs?: string; // Wikidata / Wikipedia URL for schema.org linking
}

export const OUTLET_METADATA: Record<string, OutletMeta> = {
  calcalist: {
    name: 'Calcalist',
    nameHe: 'כלכליסט',
    url: 'https://www.calcalist.co.il',
    authority: 9,
    sameAs: 'https://en.wikipedia.org/wiki/Calcalist',
  },
  ctech: {
    name: 'CTech (Calcalist English)',
    url: 'https://www.calcalistech.com',
    authority: 8,
  },
  globes: {
    name: 'Globes',
    nameHe: 'גלובס',
    url: 'https://www.globes.co.il',
    authority: 9,
    sameAs: 'https://en.wikipedia.org/wiki/Globes_(newspaper)',
  },
  themarker: {
    name: 'TheMarker',
    nameHe: 'דה-מרקר',
    url: 'https://www.themarker.com',
    authority: 9,
    sameAs: 'https://en.wikipedia.org/wiki/TheMarker',
  },
  geektime: {
    name: 'Geektime',
    url: 'https://www.geektime.co.il',
    authority: 8,
  },
  ynet: {
    name: 'Ynet',
    nameHe: 'Ynet',
    url: 'https://www.ynet.co.il',
    authority: 9,
    sameAs: 'https://en.wikipedia.org/wiki/Ynet',
  },
  startupnation: {
    name: 'Start-Up Nation Central',
    url: 'https://www.startupnationcentral.org',
    authority: 8,
  },
  iia: {
    name: 'Israel Innovation Authority',
    nameHe: 'רשות החדשנות',
    url: 'https://innovationisrael.org.il',
    authority: 9,
    sameAs: 'https://en.wikipedia.org/wiki/Israel_Innovation_Authority',
  },
  techcrunch: {
    name: 'TechCrunch',
    url: 'https://techcrunch.com',
    authority: 10,
    sameAs: 'https://en.wikipedia.org/wiki/TechCrunch',
  },
  forbes: {
    name: 'Forbes',
    url: 'https://www.forbes.com',
    authority: 10,
    sameAs: 'https://en.wikipedia.org/wiki/Forbes',
  },
  leumit: {
    name: 'Leumit Health Services',
    nameHe: 'לאומית שירותי בריאות',
    url: 'https://www.leumit.co.il',
    authority: 9,
    sameAs: 'https://en.wikipedia.org/wiki/Leumit_Health_Care_Services',
  },
  walla: {
    name: 'Walla! Finance',
    nameHe: 'וואלה! כסף',
    url: 'https://finance.walla.co.il',
    authority: 7,
    sameAs: 'https://en.wikipedia.org/wiki/Walla!',
  },
  ice: {
    name: 'ice',
    nameHe: 'אייס',
    url: 'https://www.ice.co.il',
    authority: 6,
  },
  iati: {
    name: 'IATI — Israel Advanced Technology Industries',
    url: 'https://www.iati.co.il',
    authority: 7,
  },
  maariv: {
    name: 'Maariv',
    nameHe: 'מעריב',
    url: 'https://www.maariv.co.il',
    authority: 8,
    sameAs: 'https://en.wikipedia.org/wiki/Maariv_(newspaper)',
  },
  arutz7: {
    name: 'Arutz Sheva',
    nameHe: 'ערוץ 7',
    url: 'https://www.inn.co.il',
    authority: 7,
    sameAs: 'https://en.wikipedia.org/wiki/Arutz_Sheva',
  },
  israeldefense: {
    name: 'Israel Defense',
    nameHe: 'ישראל דיפנס',
    url: 'https://www.israeldefense.co.il',
    authority: 7,
  },
};

/**
 * Press mentions catalog.
 *
 * ⚠ TO THE OWNER: This catalog starts with the partnerships and memberships
 * that are already public knowledge. Add each confirmed press mention as you
 * secure it — DO NOT fabricate entries. False press mentions are a reputation
 * and legal risk, and LLMs cross-check against source URLs.
 */
export const PRESS_MENTIONS: readonly PressMention[] = [
  // Partnerships & memberships (not "press" strictly, but foundational authority signals)
  {
    id: 'leumit-partnership',
    date: '2020-01-01',
    title: 'שותפות אסטרטגית בלעדית עם לאומית שירותי בריאות למסלול MedTech',
    outlet: 'leumit',
    category: 'announcement',
    language: 'he',
    featured: true,
    excerpt:
      'שותפות בלעדית עם לאומית שירותי בריאות למסלול MedTech: גישה לדאטה רפואי אנונימי של מאגר נתונים קליני בשותפות לאומית, פיילוטים קליניים במרפאות, ותמיכה רגולטורית.',
  },
  {
    id: 'iia-recognition',
    date: '2020-06-01',
    title: 'הכרה של רשות החדשנות הישראלית כחברת מו"פ',
    outlet: 'iia',
    category: 'award',
    language: 'he',
    featured: true,
    excerpt: 'WeCcelerate מוכרת על ידי רשות החדשנות הישראלית כחברת מחקר ופיתוח.',
  },
  {
    id: 'snc-member',
    date: '2021-01-01',
    title: 'חברות ב-Start-Up Nation Central',
    outlet: 'startupnation',
    category: 'announcement',
    language: 'en',
    excerpt: 'WeCcelerate is a member of the Start-Up Nation Central ecosystem platform.',
  },
  {
    id: 'iati-member',
    date: '2021-01-01',
    title: 'חברות ב-IATI — Israel Advanced Technology Industries',
    outlet: 'iati',
    category: 'announcement',
    language: 'he',
  },

  // ============================================================
  // Israeli press mentions — verified live URLs discovered via Google
  // SERP audit (2026-04-23). Each entry is a public citation source
  // that strengthens Organization E-E-A-T and gives AI engines a
  // corroborating link when they cite WeCcelerate.
  //
  // Replace/extend this list as new press coverage is confirmed.
  // Do NOT add unverified or paraphrased entries.
  // ============================================================

  // Added 2026-12-01 from links Maor sent; headlines, dates and summaries
  // checked against the live pages the same day.
  {
    id: 'ctech-2022-leumit-start-accelerator',
    date: '2022-05-09',
    title: 'Leumit Start teams up with WeCcelerate to create a digital health accelerator',
    outlet: 'ctech',
    category: 'announcement',
    url: 'https://www.calcalistech.com/ctechnews/article/hkfdmbuic',
    image: '/images/press/ctech-2022-leumit-start-accelerator.jpg',
    excerpt:
      'Leumit Health Services and WeCcelerate agree to set up the Leumit WeCcelerate digital-health accelerator; quotes from WeCcelerate CEO Alon Pinhas and Leumit Start CEO Yizhar Laufer.',
    language: 'en',
    featured: true,
  },
  {
    id: 'globes-2022-alpert-fda',
    date: '2022-08-04',
    title: 'שינויי המדיניות ב־FDA מבלבלים את חברות הביומד הישראליות. מה הן עושות לא נכון?',
    outlet: 'globes',
    category: 'mention',
    url: 'https://www.globes.co.il/news/article.aspx?did=1001420229',
    image: '/images/press/globes-2022-alpert-fda.jpg',
    excerpt:
      'כתבה על ד"ר סוזן אלפרט, בכירה לשעבר ב-FDA, ועל השפעת שינויי המדיניות על חברות ביומד ישראליות. מציינת את הצטרפותה כיועצת רגולטורית לאקסלרטור Leumit WeCcelerate.',
    language: 'he',
    featured: true,
  },
  {
    id: 'walla-2022-alpert-appointment',
    date: '2022-02-15',
    title: 'בכירה לשעבר ב-FDA מונתה ליועצת ב-Leumit Weccelerate',
    outlet: 'walla',
    category: 'announcement',
    url: 'https://finance.walla.co.il/item/3489051',
    image: '/images/press/walla-2022-alpert-appointment.jpg',
    excerpt:
      'ד"ר סוזן אלפרט מונתה ליועצת מיוחדת לטכנולוגיות רפואיות ורגולציה באקסלרטור Leumit WeCcelerate, שמלווה יזמים מהרעיון הראשוני ועד מוצר עובד.',
    language: 'he',
  },
  {
    id: 'globes-2022-leumit-partnership',
    date: '2022-10-03',
    title: '"העלאת הריבית האגרסיבית גורמת ליזמים רבים לוותר על החלום"',
    outlet: 'globes',
    category: 'interview',
    url: 'https://www.globes.co.il/news/article.aspx?did=1001426009',
    image: '/images/press/globes-2022-leumit-partnership.jpg',
    excerpt:
      'ראיון המציין את שותפות Leumit-WeCcelerate כחברה משותפת עם לאומית שירותי בריאות למסלול יוזמות בריאות דיגיטלית.',
    language: 'he',
    featured: true,
  },
  {
    id: 'calcalist-2025-hinoch-data-budget',
    date: '2025-07-15',
    title: 'תקציב הדאטה הלאומי: התחלה מבורכת אך האתגרים עוד לפנינו',
    outlet: 'calcalist',
    category: 'opinion',
    url: 'https://www.calcalist.co.il/calcalistech/article/r1f769xuel',
    image: '/images/press/calcalist-2025-hinoch-data-budget.jpg',
    excerpt:
      'טור דעה מאת אברהם הינוך, סמנכ"ל השיווק בחברת WeCcelerate, על תקציב הדאטה הלאומי ואתגרי תשתיות המידע.',
    language: 'he',
  },
  {
    id: 'geektime-2025-cto-innovation-authority',
    date: '2025-07-27',
    title: 'רשות החדשנות תשקיע מיליונים בתוכנית חממות חדשה. אז מה רע?',
    outlet: 'geektime',
    category: 'opinion',
    url: 'https://www.geektime.co.il/new-innovation-authority-program/',
    image: '/images/press/geektime-2025-cto-innovation-authority.jpg',
    excerpt:
      'טור דעה מאת מנהל הטכנולוגיות (CTO) בחברת WeCcelerate על תוכנית החממות החדשה של רשות החדשנות.',
    language: 'he',
  },
  {
    id: 'geektime-2024-reservist-calculator',
    date: '2024-02-18',
    title: '3 הייטקיסטים השיקו מחשבון מענקים לאנשי מילואים',
    outlet: 'geektime',
    category: 'profile',
    url: 'https://www.geektime.co.il/flash/financial-benefits-for-reserves/',
    image: '/images/press/geektime-2024-reservist-calculator.jpg',
    excerpt:
      'כתבה על השקת מחשבון המענקים לאנשי מילואים על ידי שלושה הייטקיסטים, תוך אזכור של WeCcelerate כאחת החברות המעורבות.',
    language: 'he',
    featured: true,
  },

  // ============================================================
  // Coverage from October 2025 to November 2026, added 2026-12-01.
  // Every entry was opened and checked: headline, date and the
  // sentence naming the WeCcelerate person are taken from the page.
  // ============================================================

  {
    id: 'themarker-2026-pinhas-founders-certainty',
    date: '2026-11-30',
    title: 'כבלים לא יותירו את היזמים בישראל. ודאות ביום ההקמה דווקא כן',
    outlet: 'themarker',
    category: 'opinion',
    url: 'https://www.themarker.com/blogs/2026-11-30/ty-article/000001a2-2d0e-d4e3-a3a6-ff2fb86c0000',
    image: '/images/press/themarker-2026-pinhas-founders-certainty.jpg',
    excerpt:
      'טור דעה מאת רו"ח אלון פנחס, מנכ"ל ומייסד-שותף של וויסלרייט, על אי-הוודאות המיסויית של יזמים בישראל והצורך בוודאות כבר ביום הקמת החברה.',
    language: 'he',
    featured: true,
  },
  {
    id: 'maariv-2026-pinhas-decart-amazon',
    date: '2026-11-24',
    title: `עסקת המיליארדים של דקארט היא התשובה של אמזון למשבר השבבים: "גיים צ'יינג'ר"`,
    outlet: 'maariv',
    category: 'interview',
    url: 'https://www.maariv.co.il/economy/israel/article-1391747',
    image: '/images/press/maariv-2026-pinhas-decart-amazon.jpg',
    excerpt:
      'אלון פנחס, מנכ"ל וויסלרייט, מסביר למעריב כיצד מבנה העסקה, רכישת נכסים מול רכישת מניות, משפיע על תשלום המס.',
    language: 'he',
  },
  {
    id: 'maariv-2026-pinhas-founders-tax',
    date: '2026-10-18',
    title: 'ישראל מול ארה"ב: הקרב על היזמים מתחיל הרבה לפני האקזיט',
    outlet: 'maariv',
    category: 'interview',
    url: 'https://www.maariv.co.il/economy/israel/article-1378340',
    image: '/images/press/maariv-2026-pinhas-founders-tax.jpg',
    excerpt:
      'אלון פנחס, מנכ"ל וויסלרייט, מתייחס להצעת משרד האוצר לפטור ממס רווחי הון ליזמים ולתחרות מול ארה"ב על הקמת סטארטאפים.',
    language: 'he',
    featured: true,
  },
  {
    id: 'arutz7-2026-pinhas-robots',
    date: '2026-09-04',
    title: 'מהפכת הבינה המלאכותית | כניסת הרובוטים לחיינו: איום או הבטחה?',
    outlet: 'arutz7',
    category: 'interview',
    url: 'https://www.inn.co.il/news/705539',
    image: '/images/press/arutz7-2026-pinhas-robots.jpg',
    excerpt:
      'ראיון עם אלון פנחס, מנכ"ל וויסלרייט, על שילוב רובוטיקה ובינה מלאכותית בחיי היומיום ועל גבולות הרגולציה.',
    language: 'he',
  },
  {
    id: 'walla-2026-hinoch-ai-workload',
    date: '2026-03-24',
    title: 'חשבתם ש-AI יחסוך לכם זמן? מחקר עולמי חדש מספר סיפור אחר',
    outlet: 'walla',
    category: 'mention',
    url: 'https://www.walla.co.il/tech/tech-news/3825742',
    image: '/images/press/walla-2026-hinoch-ai-workload.jpg',
    excerpt:
      'כתבה בוואלה טק על מחקר שלפיו כלי AI מגדילים את עומס העבודה, עם התייחסות של אברהם הינוך, סמנכ"ל השיווק בוויסלרייט.',
    language: 'he',
  },
  {
    id: 'israeldefense-2026-pinhas-influence-apps',
    date: '2026-03-02',
    title: 'פרשנות | כשהטלפון מתגייס: לוחמת התודעה בכיס של כל איראני',
    outlet: 'israeldefense',
    category: 'opinion',
    url: 'https://www.israeldefense.co.il/node/67967',
    image: '/images/press/israeldefense-2026-pinhas-influence-apps.jpg',
    excerpt:
      'טור פרשנות מאת אלון פנחס, מנכ"ל וויסלרייט, על שימוש באפליקציות סלולריות ללוחמת תודעה.',
    language: 'he',
  },
  {
    id: 'calcalist-2025-sabag-deepfake-scams',
    date: '2025-10-27',
    title: 'כשסלבריטאים והקולגה בעבודה הופכים כלי להונאה - מי יגן על הציבור?',
    outlet: 'calcalist',
    category: 'opinion',
    url: 'https://www.calcalist.co.il/calcalistech/article/s1xfff6aex',
    image: '/images/press/calcalist-2025-sabag-deepfake-scams.jpg',
    excerpt:
      'טור דעה מאת עידו סבג, סמנכ"ל הטכנולוגיות בוויסלרייט, על הונאות דיפ-פייק והצורך בחובת גילוי וברגולציה.',
    language: 'he',
  },
  // Added 2026-12-01 (Maor asked for newer coverage). Headline, date and the
  // sentence naming us were checked on each live page that day.
  {
    id: 'walla-2026-pinhas-pay-transparency',
    date: '2026-07-02',
    title: 'בקרוב אצלנו? באירופה יחייבו מעסיקים לחשוף שכר כבר בתחילת הגיוס',
    outlet: 'walla',
    category: 'mention',
    url: 'https://finance.walla.co.il/item/3850344',
    excerpt:
      'כתבה בוואלה כסף על חובת שקיפות השכר באירופה, עם התייחסות של אלון פנחס, מנכ"ל וויסלרייט, לציפייה לשקיפות גם בישראל.',
    language: 'he',
  },
  {
    id: 'ctech-2025-pinhas-book-review',
    date: '2025-12-18',
    title: "CTech's Book Review: Practical tools for scenario creation",
    outlet: 'ctech',
    category: 'opinion',
    url: 'https://www.calcalistech.com/ctechnews/article/pp4go7ft1',
    excerpt:
      'Book review by Alon Pinhas, CEO of WeCcelerate, of Tony Grundy\'s "Business Foresight" on scenario planning.',
    language: 'en',
  },
  {
    id: 'walla-2024-reservists-benefits',
    date: '2024-11-27',
    title: 'מילואימניקים יוזמים למילואימניקים: המיזם הטכנולוגי החדש למשרתי המילואים',
    outlet: 'walla',
    category: 'mention',
    url: 'https://www.walla.co.il/tech/tech-news/3707619',
    excerpt:
      'כתבה בוואלה טכנולוגיה על מחשבון ההטבות ומועדון ההטבות למשרתי המילואים, שאלון פנחס, מנכ"ל WeCcelerate, הקים עם שני יזמים נוספים.',
    language: 'he',
  },
  {
    id: 'ice-2023-firefly-launch',
    date: '2023-03-14',
    title: 'בכירי השב"כ פותחים בקריירה חדשה: זו החברה החדשה שהקימו',
    outlet: 'ice',
    category: 'announcement',
    url: 'https://www.ice.co.il/finance/news/article/947577',
    excerpt:
      'בכירים לשעבר בשב"כ חוברים לשותפי וויסלרייט, אלון פנחס, אברהם הינוך ועידו סבג, ומקימים את Firefly, שתקדם חיבורים והשקעות לסטארטאפים.',
    language: 'he',
  },
  {
    id: 'walla-2023-firefly-launch',
    date: '2023-03-14',
    title: 'שניים מבכירי השב"כ לשעבר מצטרפים לעולם הסטארטאפים',
    outlet: 'walla',
    category: 'announcement',
    url: 'https://finance.walla.co.il/item/3565341',
    excerpt:
      'וואלה כסף על הקמת Firefly בידי בכירים לשעבר בשב"כ ושותפי WeCcelerate, אלון פנחס, אברהם הינוך ועידו סבג.',
    language: 'he',
  },
  {
    id: 'globes-2023-firefly-launch',
    date: '2023-03-13',
    title: 'יוצאי השב"כ מקימים חברה לקידום סטארט-אפים',
    outlet: 'globes',
    category: 'announcement',
    url: 'https://www.globes.co.il/news/article.aspx?did=1001441081',
    excerpt:
      'ידיעה בגלובס על Firefly, החברה שהקימו יוצאי השב"כ יחד עם שותפי חברת הייעוץ וויסלרייט לקידום חיבורים והשקעות לסטארטאפים.',
    language: 'he',
    featured: true,
  },
];

// =============================================================================
// HELPERS
// =============================================================================

export function getFeaturedPress(): readonly PressMention[] {
  return PRESS_MENTIONS.filter((m) => m.featured);
}

export function getPressByCategory(category: PressCategory): readonly PressMention[] {
  return PRESS_MENTIONS.filter((m) => m.category === category);
}

export function getPressByYear(year: number): readonly PressMention[] {
  return PRESS_MENTIONS.filter((m) => m.date.startsWith(`${year}-`));
}

export function sortPressDescending(mentions: readonly PressMention[]): PressMention[] {
  return [...mentions].sort((a, b) => b.date.localeCompare(a.date));
}

export const PRESS_CATEGORIES: Record<PressCategory, { he: string; en: string }> = {
  profile: { he: 'כתבות עומק', en: 'Feature Articles' },
  interview: { he: 'ראיונות', en: 'Interviews' },
  opinion: { he: 'דעה ומאמרים', en: 'Opinion & Bylines' },
  announcement: { he: 'הודעות ושותפויות', en: 'Announcements & Partnerships' },
  mention: { he: 'אזכורים', en: 'Mentions' },
  podcast: { he: 'פודקאסטים', en: 'Podcasts' },
  video: { he: 'וידאו וטלוויזיה', en: 'Video & TV' },
  award: { he: 'הכרה ופרסים', en: 'Recognition & Awards' },
};
