/**
 * The English homepage, served at /?lang=en.
 * The Hebrew homepage is app/pomo-home (see middleware.ts).
 */

import { Metadata } from 'next';
import { EnHome } from './EnHome';

// SEO
import { constructMetadata } from '@/lib/seo/metadata';
import { HOME_DESCRIPTION, HOME_TITLE } from '@/lib/pomo-home/meta';

// =============================================================================
// PAGE METADATA
// =============================================================================

export const metadata: Metadata = constructMetadata({
  // Hebrew category phrase first: on 30.11.2026 both StartPlan and TARGO led their home <title>
  // with "חברת ייעוץ לסטארטאפים" while ours was brand + English only, and we had no page-1
  // result for "ליווי סטארטאפים" / "ייעוץ לסטארטאפים". Brand, Hebrew name and "Venture Builder"
  // stay in the title: the home page held #2 for "venture builder ישראל" on the same day.
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  siteKey: 'main',
  path: '/',
  keywords: [
    // Brand & core identity
    'Venture Builder Israel',
    'וויסלרייט',
    'WeCcelerate',
    'Weccelerate',
    'We Accelerate',
    // Primary commercial Hebrew keywords (guides target these for ranking)
    'סטארטאפ',
    'סטארט אפ',
    'סטרטאפ',
    'סטארטאפים',
    // "מיזם" cluster — Hebrew-native term for "venture", structurally aligned
    // with WeCcelerate's identity as a "בונה מיזמים" (Venture Builder).
    'מיזם',
    'מיזמים',
    'בונה מיזמים',
    'הקמת מיזם',
    'איך להקים מיזם',
    'מה זה מיזם',
    'מיזם טכנולוגי',
    'מיזם רפואי',
    'מיזם הזנק',
    'חברת הזנק',
    'ליווי מיזמים',
    'מימון למיזם',
    // יזמות / יזם variations
    'יזם',
    'יזמים',
    'יזמות',
    'ליווי יזמים',
    'רעיון לסטארטאפ',
    'איך להקים סטארטאפ',
    'האצת סטארטאפים',
    'הקמת סטארטאפ',
    'סטארטאפ בישראל',
    // Product / development
    'פיתוח MVP',
    'בניית MVP',
    'פיתוח אפליקציה',
    'פיתוח מוצר',
    'CTO as a Service',
    'שכירת CTO',
    'פיתוח תוכנה לסטארטאפ',
    // Fundraising
    'גיוס משקיעים',
    'גיוס הון',
    'Pitch Deck',
    'פיץ׳ דק',
    'תוכנית עסקית',
    'הכנה למשקיעים',
    // MedTech
    'סטארטאפ רפואי',
    'MedTech ישראל',
    'HealthTech',
    'Digital Health',
    'ועדת הלסינקי',
    'FDA 510k',
    'CE marking',
    // Ecosystem
    'Innovation Hub Tel Aviv',
    'חממה טכנולוגית',
    'Venture Capital Israel',
    'השקעה בסטארטאפים',
  ],
});

export default function MainHomePage() {
  return <EnHome />;
}
