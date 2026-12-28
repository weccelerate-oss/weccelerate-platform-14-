'use client';

/**
 * Homepage, proof first: what we do, ventures we worked with, founders on video, the four steps, the form.
 * Copy rules: no promised results and no figures. Quotes come from lib/verified-reviews.ts only.
 */

import { useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Play } from 'lucide-react';
import { LeadForm } from '@/components/forms/LeadForm';
import './founder-home.css';

type Lang = 'he' | 'en';
type Two = [he: string, en: string];

export interface HomeQuote { id: string; quote: string; by: string }

const VENTURES: { name: string; img: string; fit?: 'contain'; what: Two; did: Two; href: string; link: Two }[] = [
  {
    name: 'PayTag', img: '/images/cases/paytag-station.jpg',
    what: ['עמדת תשלום עצמית לחנויות אופנה', 'Self-checkout for fashion stores'],
    did: ['תוכנית עסקית, עזרה בכתיבת הפטנט ופיתוח האפליקציה', 'Business plan, help writing the patent, app development'],
    href: 'https://www.calcalistech.com/ctechnews/article/5i583v2fg', link: ['הכתבה ב-CTech', 'Read on CTech'],
  },
  {
    name: 'Job2Day', img: '/images/cases/job2day-founder.jpg',
    what: ['המורה שהקים אפליקציה לעבודות מזדמנות', 'The teacher who built an app for gig work'],
    did: ['חומרים עסקיים, פיתוח האפליקציה, יחסי ציבור ושיווק', 'Business materials, app development, PR and marketing'],
    href: 'https://www.mako.co.il/nexter-news/Article-a9c18474cb62e91026.htm', link: ['הכתבה ב-mako', 'Read on mako (Hebrew)'],
  },
  {
    name: 'BUBL', img: '/images/cases/bubl-bag.png', fit: 'contain',
    what: ['אבקת קצף לשירותים', 'A foaming powder for the bathroom'],
    did: ['פיתוח המוצר, פיילוט בישראל והקמת פס ייצור', 'Product development, a pilot in Israel and a production line'],
    href: 'https://www.ynet.co.il/economy/article/rkcqz63dkg', link: ['הכתבה ב-ynet', 'Read on ynet (Hebrew)'],
  },
  {
    name: 'KNOTIX', img: '/images/home/g1b.jpg',
    what: ['גגון מתקפל שמתאים לכל רכב', 'A folding roof rack that fits any car'],
    did: ['ליווי מהרעיון, תוכנית עסקית ופיתוח המוצר', 'Support from the idea, business plan and product development'],
    href: 'https://www.kickstarter.com/projects/gilad91/knotix-the-universal-adventure-roof-rack', link: ['הקמפיין ב-Kickstarter', 'See it on Kickstarter'],
  },
];

/** Founders on our own YouTube channel, talking about the process. */
const FOUNDERS: { id: string; name: Two }[] = [
  { id: 'npcROfJT5Hg', name: ['רותם לוי', 'Rotem Levy'] },
  { id: 'hor3lGSiJms', name: ['אריאל סנה, ARINE', 'Ariel Sneh, ARINE'] },
  { id: 'UfuAEtxuq4w', name: ['אליעד ביטון, Green House', 'Eliad Biton, Green House'] },
  { id: 'A0mXfsyHMXM', name: ['גיא שחם', 'Guy Shaham'] },
  { id: 'mzGEjLbTWV4', name: ['איסלאם זחאלקה', 'Islam Zahalka'] },
];

const STEPS: { title: Two; text: Two; gets: Two[]; links: { href: string; label: Two }[] }[] = [
  {
    title: ['בודקים את הרעיון', 'Check the idea'],
    text: ['מי צריך את זה, מי כבר ניסה, ואיך זה יכול להפוך לעסק.', 'Who needs it, who has tried, and how it could become a business.'],
    gets: [['מחקר שוק', 'Market research'], ['תוכנית עסקית', 'Business plan'], ['תחזית פיננסית', 'Financial forecast']],
    links: [{ href: '/services/business-consulting', label: ['ייעוץ עסקי לסטארטאפים', 'Startup business consulting'] }],
  },
  {
    title: ['בונים מוצר', 'Build the product'],
    text: ['מוצר שמחזיקים ביד, או אפליקציה שפותחים בטלפון.', 'Something you hold in your hand, or an app you open on your phone.'],
    gets: [['אפיון', 'Specification'], ['עיצוב', 'Design'], ['אב-טיפוס', 'Prototype']],
    links: [{ href: '/services/physical-product', label: ['פיתוח מוצר פיזי', 'Physical products'] }, { href: '/services/digital-product', label: ['פיתוח אפליקציה', 'Apps and digital'] }],
  },
  {
    title: ['מספרים עליו', 'Tell people about it'],
    text: ['שם ומסר ברורים, ואז פרסום, רשתות ויחסי ציבור.', 'A clear name and message, then advertising, social media and PR.'],
    gets: [['מיתוג', 'Branding'], ['תוכנית שיווק', 'Marketing plan'], ['קמפיינים', 'Campaigns']],
    links: [{ href: '/services/marketing', label: ['שיווק ויח"צ לסטארטאפים', 'Startup marketing and PR'] }],
  },
  {
    title: ['מתכוננים למשקיעים', 'Get ready for investors'],
    text: ['מתרגלים את ההצגה ואת השאלות הקשות, ומכירים לכם אנשים רלוונטיים.', 'We rehearse the pitch and the hard questions, and introduce you to relevant people.'],
    gets: [['מצגת משקיעים', 'Investor deck'], ['סימולציות', 'Practice meetings'], ['היכרויות', 'Introductions']],
    links: [{ href: '/services/investor-preparation', label: ['הכנה למשקיעים', 'Investor preparation'] }],
  },
];

function FounderVideos({ lang }: { lang: Lang }) {
  const i = lang === 'en' ? 1 : 0;
  const [now, setNow] = useState(FOUNDERS[0]);
  const [playing, setPlaying] = useState(false);
  const label = (f: (typeof FOUNDERS)[number]) => (lang === 'en' ? `Play video: ${f.name[1]}` : `הפעלת סרטון: ${f.name[0]}`);
  const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  return (
    <div className="fh-videos">
      <div className="fh-player">
        {playing ? (
          <iframe key={now.id} src={`https://www.youtube-nocookie.com/embed/${now.id}?autoplay=1&rel=0`} title={now.name[i]} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={label(now)}>
            <Image src={thumb(now.id)} alt="" fill sizes="(max-width: 900px) 100vw, 860px" />
            <span className="fh-play"><Play aria-hidden="true" /></span>
          </button>
        )}
      </div>
      <ul>
        {FOUNDERS.map((f) => (
          <li key={f.id}>
            <button type="button" aria-label={label(f)} aria-current={f.id === now.id} onClick={() => { setNow(f); setPlaying(true); }}>
              <span className="fh-thumb"><Image src={thumb(f.id)} alt="" fill sizes="160px" /></span>
              <span>{f.name[i]}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FounderHome({ lang, quotes, picker, partners, more }: { lang: Lang; quotes: HomeQuote[]; picker: ReactNode; partners: ReactNode; more: ReactNode }) {
  const i = lang === 'en' ? 1 : 0;
  const L = (he: string, en: string) => (i ? en : he);
  return (
    <div className="fh">
      <section className="fh-hero">
        <div className="fh-say">
          <h1 data-speakable>
            <span>{L('יש לכם רעיון?', 'Got an idea?')}</span>{' '}
            {L('בואו נבדוק מה אפשר לבנות ממנו', 'Let’s see what it can become')}
          </h1>
          <p className="fh-sub" data-speakable>{L('ליווי סטארטאפים ויזמים, מהרעיון ועד המשקיעים', 'Startup and founder support, from the idea to the investors')}</p>
          <p data-speakable>{L('WeCcelerate (וויסלרייט) היא Venture Builder ישראלי: תוכנית עסקית, פיתוח מוצר, שיווק והכנה למשקיעים, גם ברפואה ובבריאות דיגיטלית.', 'WeCcelerate is an Israeli Venture Builder: business plan, product development, marketing and investor preparation, in health and medicine too.')}</p>
          <div className="fh-go">
            <a className="fh-btn" href="#lead-form">{L('קבעו שיחת היכרות', 'Book an intro call')}</a>
            <a className="fh-link" href="#ventures">{L('ראו מיזמים שליווינו', 'See ventures we worked with')}</a>
          </div>
        </div>
        <div className="fh-photo">
          <Image src="/images/home/group.jpg" fill priority sizes="(max-width: 900px) 100vw, 90vw" alt={L('צוות WeCcelerate', 'The WeCcelerate team')} />
        </div>
      </section>

      <section className="fh-sec" id="ventures"><div className="fh-wrap">
        <h2>{L('גם אלה התחילו כרעיון', 'These started as ideas too')}</h2>
        <ul className="fh-ventures">
          {VENTURES.map((v) => (
            <li key={v.name}>
              <div className={v.fit ? 'fh-pic fh-contain' : 'fh-pic'}><Image src={v.img} alt={v.what[i]} fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 300px" /></div>
              <h3 dir="ltr">{v.name}</h3>
              <p className="fh-what">{v.what[i]}</p>
              <p><b>{L('מה עשינו: ', 'What we did: ')}</b>{v.did[i]}</p>
              <a className="fh-link" href={v.href} target="_blank" rel="noopener noreferrer">{v.link[i]}</a>
            </li>
          ))}
        </ul>
        <p className="fh-exit">{L('ליווינו גם את Sign.mt, תרגום לשפת סימנים בעזרת AI, שנרכשה על ידי Nagish. ', 'We also worked with Sign.mt, AI sign-language translation, acquired by Nagish. ')}<a className="fh-link" href="https://www.calcalistech.com/ctechnews/article/ulk1mr595" target="_blank" rel="noopener noreferrer">{L('הכתבה ב-CTech', 'Read on CTech')}</a></p>
      </div></section>

      <section className="fh-sec fh-ink on-dark"><div className="fh-wrap">
        <h2>{L('היזמים מספרים על התהליך', 'Founders on the process')}</h2>
        <FounderVideos lang={lang} />
        <Link className="fh-link" href="/videos">{L('לכל הסרטונים', 'All videos')}</Link>
      </div></section>

      <section className="fh-sec"><div className="fh-wrap">
        <h2>{L('איך זה עובד', 'How it works')}</h2>
        <p className="fh-lead">{L('ארבעה שלבים. אפשר להתחיל מכל אחד מהם, לפי המקום שבו אתם נמצאים.', 'Four steps. Start at whichever one fits where you are.')}</p>
        <ol className="fh-steps">
          {STEPS.map((s) => (
            <li key={s.title[1]}>
              <h3>{s.title[i]}</h3>
              <p>{s.text[i]}</p>
              <ul>{s.gets.map((g) => <li key={g[1]}>{g[i]}</li>)}</ul>
              <div className="fh-more">{s.links.map((l) => <Link key={l.href} className="fh-link" href={l.href}>{l.label[i]}</Link>)}</div>
            </li>
          ))}
        </ol>
        <p className="fh-med"><b>{L('מיזם רפואי? ', 'A medical venture? ')}</b>{L('יש לנו מסלול נפרד עם לאומית. ', 'We run a separate track with Leumit. ')}<Link className="fh-link" href="/services/medtech-leumit">{L('למסלול MedTech', 'The MedTech track')}</Link></p>
      </div></section>

      {picker}
      {partners}

      <section className="fh-sec fh-quotes"><div className="fh-wrap">
        <h2>{L('מה כתבו עלינו בגוגל', 'What people wrote on Google')}</h2>
        <div>{quotes.map((q) => <figure key={q.id}><blockquote>{q.quote}</blockquote><figcaption>{q.by}</figcaption></figure>)}</div>
      </div></section>

      {more}

      <section className="fh-sec fh-end" id="lead-form"><div className="fh-wrap">
        <div>
          <h2>{L('ספרו לנו על הרעיון', 'Tell us about your idea')}</h2>
          <p className="fh-lead">{L('השאירו שם וטלפון, ונחזור אליכם לשיחת היכרות.', 'Leave your name and phone, and we’ll call you back for an intro call.')}</p>
          <Link className="fh-link" href="/team">{L('מי ידבר איתכם? הכירו את הצוות', 'Who will you talk to? Meet the team')}</Link>
        </div>
        <div className="fh-card on-dark"><LeadForm formType="home_cta" /></div>
      </div></section>
    </div>
  );
}
