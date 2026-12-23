import { GUIDES } from './guides-catalog';
import { GUIDES_EN } from './guides-catalog-en';

/**
 * Guide copy refers to other pages by plain path ("/guides/<slug>", "/services/<id>").
 * Readers and answer engines should see the page's name, so paths are resolved here,
 * both for the rendered link and for the plain text that goes into JSON-LD.
 * Server only: it pulls in the full guide catalogs.
 */
const PATH =
  /(?<![\w.:/])(\/(?:en\/)?guides\/[a-z0-9-]+|\/services\/[a-z0-9-]+|\/(?:ip-patents|funding-guide|medtech-guide|accelerator|glossary|comparisons|contact|faq)(?![\w/-]))/g;

const PAGES: Record<string, [he: string, en: string]> = {
  '/services/business-consulting': ['ייעוץ עסקי לסטארטאפים', 'Business consulting'],
  '/services/physical-product': ['פיתוח מוצר פיזי', 'Physical product development'],
  '/services/digital-product': ['פיתוח אפליקציות ומוצר דיגיטלי', 'Digital product development'],
  '/services/marketing': ['שיווק, פרסום ויח"צ', 'Marketing and PR'],
  '/services/medtech-leumit': ['מסלול MedTech עם לאומית', 'MedTech track with Leumit'],
  '/services/investors': ['למשקיעים', 'For investors'],
  '/services/investor-preparation': ['הכנה למשקיעים', 'Investor preparation'],
  '/ip-patents': ['פטנטים וקניין רוחני', 'Patents and IP'],
  '/funding-guide': ['מדריכי גיוס ההון', 'Fundraising guides'],
  '/medtech-guide': ['מדריכי המיזם הרפואי', 'MedTech guides'],
  '/accelerator': ['האקסלרטור', 'The accelerator'],
  '/glossary': ['מילון המונחים', 'Glossary'],
  '/comparisons': ['ההשוואות', 'Comparisons'],
  '/contact': ['צור קשר', 'Contact'],
  '/faq': ['שאלות נפוצות', 'FAQ'],
};

const label = (h1: string) => h1.split(/[:?]/)[0].trim();
const names = new Map<string, string>([
  ...GUIDES.map((g) => [`/guides/${g.slug}`, label(g.h1)] as const),
  ...GUIDES_EN.map((g) => [`/en/guides/${g.slug}`, label(g.h1)] as const),
]);

export function splitInlinePaths(text: string): { text: string; href?: string }[] {
  const he = /[\u0590-\u05ff]/.test(text);
  return text.split(PATH).flatMap((part, i) => {
    if (i % 2 === 0) return part ? [{ text: part }] : [];
    return [{ href: part, text: names.get(part) ?? PAGES[part]?.[he ? 0 : 1] ?? part }];
  });
}

export function plainInlinePaths(text: string): string {
  return splitInlinePaths(text)
    .map((p) => p.text)
    .join('');
}
