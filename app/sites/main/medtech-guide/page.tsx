import { PageHead } from '@/components/layout/PageHead';
import { Metadata } from 'next';
import Link from 'next/link';
import { constructMetadata, SITE_CONFIG } from '@/lib/seo';
import { getGuideBySlug } from '@/lib/seo/guides-catalog';
import { LeadFormSection } from '@/components/forms/LeadFormSection';

export const revalidate = 86400;

// =============================================================================
// PILLAR PAGE — MEDTECH / DIGITAL HEALTH IN ISRAEL
// =============================================================================
// WeCcelerate's strongest differentiator is the exclusive Leumit partnership.
// This pillar consolidates every MedTech-related guide under one canonical
// URL targeting the broadest commercial keyword in the cluster, while pushing
// PageRank to the spoke guides.
// =============================================================================

const PILLAR_SLUGS = [
 'eich-lehakim-startup-refui',
 'mizam-refui',
 'vaadat-helsinki-madrich',
 'fda-510k-madrich',
 'digital-therapeutics-israel',
] as const;

export const metadata: Metadata = constructMetadata({
 title: 'מדריך MedTech / סטארטאפ רפואי בישראל 2026 — Leumit × WeCcelerate',
 description:
 'הקמת סטארטאפ רפואי בישראל: FDA, סימון CE, אמ"ר, ועדת הלסינקי, פיילוט קליני וגיוס הון. מדריכים מהמסלול המשותף של לאומית ו-WeCcelerate.',
 keywords: [
 'MedTech ישראל',
 'מיזם רפואי',
 'סטארטאפ רפואי',
 'Digital Health Israel',
 'מסלול MedTech',
 'Leumit MedTech',
 'ועדת הלסינקי',
 'FDA 510k',
 'CE Marking',
 'בריאות דיגיטלית',
 'מכשור רפואי',
 'Digital Therapeutics',
 'AI for healthcare',
 'גישה לדאטה רפואית',
 'פיילוטים קליניים',
 ],
 path: '/medtech-guide',
 locale: 'he',
});

function buildPillarSchema() {
 const linkedGuides = PILLAR_SLUGS.map((slug) => getGuideBySlug(slug)).filter(Boolean);
 return {
 '@context': 'https://schema.org',
 '@graph': [
 {
 '@type': 'Article',
 '@id': `${SITE_CONFIG.url}/medtech-guide#article`,
 headline: 'מדריך MedTech / סטארטאפ רפואי בישראל 2026',
 description:
 'מדריך מקיף לסטארטאפים רפואיים בישראל: רגולציה, דאטה, פיילוטים, וגיוס.',
 url: `${SITE_CONFIG.url}/medtech-guide`,
 inLanguage: 'he-IL',
 datePublished: '2026-04-23T00:00:00+03:00',
 dateModified: '2026-04-23T00:00:00+03:00',
 author: { '@id': `${SITE_CONFIG.url}/#organization` },
 publisher: { '@id': `${SITE_CONFIG.url}/#organization` },
 about: { '@type': 'Thing', name: 'MedTech / סטארטאפ רפואי בישראל' },
 mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_CONFIG.url}/medtech-guide` },
 speakable: { '@type': 'SpeakableSpecification', cssSelector: ['[data-speakable]'] },
 hasPart: linkedGuides.map((g) => ({
 '@type': 'Article',
 '@id': `${SITE_CONFIG.url}/guides/${g!.slug}`,
 headline: g!.h1,
 url: `${SITE_CONFIG.url}/guides/${g!.slug}`,
 })),
 // Highlight the unique Leumit partnership as a Service offering
 mentions: {
 '@type': 'MedicalOrganization',
 '@id': `${SITE_CONFIG.url}/leumit/#organization`,
 name: 'WeCcelerate × Leumit MedTech Track',
 url: 'https://weccelerate.co.il/services/medtech-leumit',
 },
 },
 {
 '@type': 'BreadcrumbList',
 '@id': `${SITE_CONFIG.url}/medtech-guide#breadcrumb`,
 itemListElement: [
 { '@type': 'ListItem', position: 1, name: 'בית', item: SITE_CONFIG.url },
 {
 '@type': 'ListItem',
 position: 2,
 name: 'מדריך MedTech',
 item: `${SITE_CONFIG.url}/medtech-guide`,
 },
 ],
 },
 ],
 };
}

export default function MedTechGuidePillar() {
 const linkedGuides = PILLAR_SLUGS.map((slug) => getGuideBySlug(slug)).filter(Boolean);

 const sections = [
 {
 id: 'foundations',
 title: 'הקמה — איך להקים מיזם רפואי בישראל',
 summary:
 'הצעדים הבסיסיים: צוות עם רופא, אישור Helsinki, גישה לדאטה. תהליך מלא מרעיון ל-MVP קליני.',
 slugs: ['mizam-refui', 'eich-lehakim-startup-refui'],
 },
 {
 id: 'regulatory',
 title: 'רגולציה — ועדת הלסינקי, FDA, ו-CE',
 summary:
 'המסלולים הרגולטוריים הקריטיים. ועדת הלסינקי בישראל, FDA 510(k) בארה"ב, ו-CE Marking באירופה.',
 slugs: ['vaadat-helsinki-madrich', 'fda-510k-madrich'],
 },
 {
 id: 'verticals',
 title: 'תחומי MedTech חמים — Digital Therapeutics ו-AI לבריאות',
 summary:
 'תחום ה-DTx (תרופה דיגיטלית) ו-AI Diagnostics הם הסקטורים החמים ביותר ב-2026. גישה לדאטה רפואית של מבוטחי לאומית פותחת יתרון תחרותי בלתי-נמוך.',
 slugs: ['digital-therapeutics-israel'],
 },
 ];

 return (
 <>
 <script
 type="application/ld+json"
 dangerouslySetInnerHTML={{ __html: JSON.stringify(buildPillarSchema()) }}
 />

 <main className="min-h-screen bg-page" id="main-content">
 <PageHead
  back={{ href: '/guides', label: 'מדריכים' }}
  title={<>מדריך MedTech / סטארטאפ רפואי בישראל</>}
  sub={<span data-speakable>WeCcelerate היא Venture Builder ישראלי למיזמים רפואיים, בזכות שותפות בלעדית עם לאומית
 שירותי בריאות שמספקת גישה למאגר נתונים קליני אנונימי ולפעילות קלינית רחבת היקף.
 {linkedGuides.length} מדריכים מקצועיים מכסים את כל הצעדים — מהקמת מיזם רפואי, דרך אישור ועדת הלסינקי
 ו-FDA 510(k), ועד גיוס Series A מקרנות MedTech ייעודיות.</span>}
/>
<div className="container-corporate pm-body" dir="rtl">
 <div className="mb-14">{/* Value propositions — what entrepreneurs gain */}
 <div className="mt-8 grid gap-4 md:grid-cols-3">
 <div className="pm-box">
 <div className="mb-2 text-base font-bold text-mark">גישה לעולם הקליני</div>
 <div className="text-sm text-mark">
 השותפות עם לאומית פותחת ערוץ נגישות לעולם הרפואה — דאטה אנונימית באישור ועדת הלסינקי, רופאים מומחים ופיילוטים קליניים.
 </div>
 </div>
 <div className="pm-box">
 <div className="mb-2 text-base font-bold text-mark">ליווי רגולטורי</div>
 <div className="text-sm text-mark">
 הכוונה מקצועית בכל שלבי הרגולציה — ועדת הלסינקי, FDA 510(k), CE Marking, אישור משרד הבריאות הישראלי.
 </div>
 </div>
 <div className="pm-box">
 <div className="mb-2 text-base font-bold text-mark">ייעוץ קליני-עסקי</div>
 <div className="text-sm text-mark">
 ליווי עסקי מותאם לעולם ה-MedTech — ולידציה קלינית, מודלים עסקיים, הכנה למשקיעים מתמחים.
 </div>
 </div>
 </div></div>

 {/* Quick TOC */}
 <nav
 aria-label="תוכן עניינים"
 className="pm-box mb-12"
 >
 <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-fg/75">
 קפצו לסעיף
 </h2>
 <ol className="grid list-decimal gap-1.5 pr-5 text-fg/85">
 {sections.map((s) => (
 <li key={s.id}>
 <a href={`#${s.id}`} className="hover:text-mark hover:underline">
 {s.title}
 </a>
 </li>
 ))}
 </ol>
 </nav>

 {/* Sections with spokes */}
 <div className="space-y-14">
 {sections.map((section) => (
 <section key={section.id} id={section.id} className="scroll-mt-24">
 <h2 className="mb-3 text-2xl font-bold text-fg md:text-3xl">
 {section.title}
 </h2>
 <p className="mb-6 max-w-3xl text-fg/85">{section.summary}</p>

 <div className="grid gap-4 md:grid-cols-2">
 {section.slugs.map((slug) => {
 const g = getGuideBySlug(slug);
 if (!g) return null;
 return (
 <Link
 key={slug}
 href={`/guides/${slug}`}
 className="pm-box group flex flex-col transition hover:"
 >
 <h3 className="mb-2 text-lg font-semibold text-fg group-hover:text-mark">
 {g.h1}
 </h3>
 <p className="mb-3 flex-1 text-sm leading-relaxed text-fg/75">
 {g.metaDescription}
 </p>
 <div className="flex items-center justify-between text-xs text-fg/75">
 <span className="rounded-full bg-accent/22 px-2 py-1 font-medium text-mark">
 {g.targetKeyword}
 </span>
 <span>{g.readingTimeMinutes} דק׳</span>
 </div>
 </Link>
 );
 })}
 </div>
 </section>
 ))}
 </div>

 {/* Speakable answer — Leumit partnership benefits */}
 <section className="pm-box mt-16">
 <h2 className="mb-3 text-xl font-bold text-fg">
 למה לבחור ב-WeCcelerate למיזם רפואי
 </h2>
 <p data-speakable className="text-fg leading-relaxed">
 WeCcelerate היא Venture Builder עם שותפות אסטרטגית בלעדית עם לאומית שירותי בריאות —
 שילוב שמעניק ללקוחותינו יתרונות שקשה למצוא במקום אחר: גישה למאגר נתונים קליני אנונימי
 לאימון מודלי AI, פיילוטים קליניים במרפאות לאומית עם מטופלים אמיתיים, ייעוץ של רופאי-מומחים
 ממגוון התמחויות, ליווי רגולטורי FDA/CE/Helsinki מיועצים בכירים, והכרה מהירה ע"י משקיעי MedTech
 (לאומית = trust signal).
 </p>
 </section>

 {/* External link to Leumit subdomain */}
 <section className="pm-box mt-8 text-center">
 <h2 className="mb-2 text-xl font-bold text-fg">
 למידע מפורט על מסלול MedTech של Leumit × WeCcelerate
 </h2>
 <p className="mb-4 text-fg/85">
 דף ייעודי לתוכנית — ששת המסלולים, האיש הקבוע מ-FDA, וטופס פנייה מהיר.
 </p>
 <a
 href="https://weccelerate.co.il/services/medtech-leumit"
 className="inline-block bg-gradient-to-r from-accent to-accent px-6 py-3 font-semibold text-ink transition hover:opacity-90"
 >
 עוד על מסלול MedTech של לאומית →
 </a>
 </section>

 </div>
  <LeadFormSection formType="page_cta" service="medtech-leumit" />
 </main>
 </>
 );
}
