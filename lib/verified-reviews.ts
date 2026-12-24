/**
 * Customer quotes shown on the homepage.
 *
 * Only reviews found on our Google Business Profile, copied word for word
 * (some are excerpts of a longer review).
 * Checked 2026-12-24 against all 43 reviews. Do not add quotes from
 * lib/mock-data.ts or the SuccessStory table: most have no known source.
 */
export interface VerifiedReview {
  id: string;
  quote: string;
  quoteEn: string;
  name: string;
  nameEn: string;
}

export const verifiedReviews: VerifiedReview[] = [
  {
    id: 'google-liraz-cohen-biton',
    quote:
      'ברגישות גדולה מצליחים ללוות מיזמים בדרך להפוך לסטארטאפים מבלי לאבד לרגע את האדם שמאחורי הרעיון. הקשר האישי, היכולת “לתפור חליפה” מדויקת לכל מיזם, והנוכחות המעודדת דווקא ברגעי משבר וחוסר ודאות הם מה שמבדילים אותם מאחרים.',
    quoteEn:
      'With great sensitivity, they guide ventures on their way to becoming startups without ever losing sight of the person behind the idea. The personal connection, the ability to tailor a precise fit for every venture, and the encouraging presence precisely in moments of crisis and uncertainty are what set them apart.',
    name: 'לירז כהן ביטון',
    nameEn: 'Liraz Cohen Biton',
  },
  {
    id: 'google-eshhar-tzur',
    quote: 'ההתנהלות מקצועית מאוד, מדויקת ומשרה ביטחון רב לאורך כל הדרך.',
    quoteEn: 'They work in a very professional, precise way that inspires great confidence all along the way.',
    name: 'אשחר צור',
    nameEn: 'Eshhar Tzur',
  },
  {
    id: 'google-albina-davidov',
    quote: 'הליווי היה אישי, סבלני ומלא ערך, עם תחושה אמיתית שיש על מי לסמוך.',
    quoteEn: 'The guidance was personal, patient and full of value, with a genuine feeling that there is someone to rely on.',
    name: 'אלבינה דוידוב',
    nameEn: 'Albina Davidov',
  },
  {
    id: 'google-yatam-yehuda',
    quote: 'שירות אדיב, כנים, עוזרים בכל דבר שצריך, מלווים באופן צמוד',
    quoteEn: 'Kind service, honest people, they help with anything you need and stay close by your side',
    name: 'יתמ יהודה',
    nameEn: 'Yatam Yehuda',
  },
];
