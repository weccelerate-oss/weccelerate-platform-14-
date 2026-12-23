'use client';

/**
 * Hebrew homepage, "כל מיזם מתחיל בשרבוט".
 *
 * The visitor draws an idea; the same drawing (one SVG <symbol>) then shows up on
 * a business plan, a product box, posters and an event screen as they scroll.
 * The markup is static and server-rendered. All motion and drawing is wired up
 * once, in sketch-engine.ts, which also owns every DOM change inside .sk.
 */

import { memo, useEffect, useRef, type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import localFont from 'next/font/local';
import { Frank_Ruhl_Libre, IBM_Plex_Sans_Hebrew } from 'next/font/google';
import { LeadForm } from '@/components/forms/LeadForm';
import { startSketch } from './sketch-engine';
import './sketch-home.css';

const serif = Frank_Ruhl_Libre({ subsets: ['hebrew', 'latin'], weight: ['500', '800'], variable: '--sk-serif', display: 'swap', preload: false });
const sans = IBM_Plex_Sans_Hebrew({ subsets: ['hebrew', 'latin'], weight: ['400', '600'], variable: '--sk-sans', display: 'swap', preload: false });
const hand = localFont({ src: './fonts/gveret-levin-hebrew.woff2', weight: '400', variable: '--sk-hand', display: 'swap', preload: false });

export interface SketchQuote {
  id: string;
  quote: string;
  by: string;
}

const Doodle = () => (
  <svg viewBox="0 0 400 400" aria-hidden="true"><use href="#sk-doodle" /></svg>
);

/** `children` = the existing homepage sections, shown between the game and the quotes. */
export const SketchHome = memo(function SketchHome({ quotes, picker, children }: { quotes: SketchQuote[]; picker: ReactNode; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => (root.current ? startSketch(root.current) : undefined), []);

  return (
    <div ref={root} className={`sk-root ${serif.variable} ${sans.variable} ${hand.variable}`}>
      <div className="sk">
        <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true"><symbol id="sk-doodle" viewBox="0 0 400 400" /></svg>

        <section className="film" id="sk-film"><div className="pin">
          <div className="v" id="sk-v">
            <picture>
              <source media="(max-aspect-ratio:1/1)" srcSet="/images/home/film-tall.webp" />
              {/* eslint-disable-next-line @next/next/no-img-element -- art-directed still under the film */}
              <img src="/images/home/film-wide.webp" fetchPriority="high" alt="רעיונות של יזמים הופכים לשרטוט, למוצר ולהצגה על במה, עם צוות WeCcelerate" />
            </picture>
            <video id="sk-reel" autoPlay loop muted playsInline preload="auto" aria-hidden="true">
              <source src="/videos/film-tall.mp4" type="video/mp4" media="(max-aspect-ratio:1/1)" />
              <source src="/videos/film-wide.mp4" type="video/mp4" />
            </video>
            <button type="button" id="sk-stop">עצירה</button>
            <p className="cap hand" id="sk-cap" aria-hidden="true" />
          </div>
          <div className="wrap strip">
            <h1 data-speakable>כל מיזם מתחיל בשרבוט <small>ליווי סטארטאפים ויזמים, מהרעיון ועד המשקיעים</small></h1>
            <p data-speakable>WeCcelerate (וויסלרייט) מלווה יזמים מהרעיון הראשון: תוכנית עסקית, פיתוח מוצר, שיווק והכנה למפגש עם משקיעים.</p>
            <a className="btn" href="#sk-draw">ציירו את שלכם</a>
          </div>
        </div></section>

        <section className="hero" id="sk-draw"><div className="wrap">
          <div>
            <h2>עכשיו תורכם לצייר</h2>
            <p className="lead">ציירו כאן את הרעיון שלכם, וגללו לראות לאן הוא יכול להתפתח.</p>
            <label className="namer">איך קוראים לזה?<input id="sk-name" maxLength={22} autoComplete="off" defaultValue="קפה מעופף" /></label>
            <a className="btn" href="#sk-plan">קחו את הרעיון קדימה</a>
          </div>
          <div className="pad">
            <div className="sheet" id="sk-sheet" role="img" aria-label="דף לציור הרעיון שלכם"><Doodle />
              <p className="hint hand">הדף שלכם. פשוט תתחילו לצייר</p></div>
            <div className="tools">
              <button type="button" className="pen" data-pen="blue" style={{ '--c': 'var(--blue)' } as React.CSSProperties} aria-label="עט כחול" aria-pressed="true" />
              <button type="button" className="pen" data-pen="coral" style={{ '--c': 'var(--coral)' } as React.CSSProperties} aria-label="עט אדום" aria-pressed="false" />
              <button type="button" className="pen" data-pen="ink" style={{ '--c': 'var(--ink)' } as React.CSSProperties} aria-label="עט כהה" aria-pressed="false" />
              <span className="sp" />
              <button type="button" className="line" id="sk-undo">צעד אחורה</button><button type="button" className="line" id="sk-clear">דף חדש</button>
            </div>
            <div className="shy"><span>לא מציירים? קחו שרבוט מוכן:</span><button type="button" data-s="cup">קפה מעופף</button><button type="button" data-s="phone">אפליקציה שמחה</button><button type="button" data-s="heart">לב חכם</button></div>
          </div>
        </div></section>

        <div className="pile" id="sk-pile"><i className="mark" id="sk-plan" />
          <div className="stage" id="sk-stage"><div id="sk-blot" aria-hidden="true" />
            <svg id="sk-ink" viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true">
              <path id="sk-ink1" stroke="var(--blue)" d="M-250 120 L2100 -40 L-150 420 L2100 260 L-150 720 L2100 560 L-150 1020 L2100 860 L-150 1260 L2150 1160" />
              <path id="sk-ink2" stroke="var(--coral)" d="M2150 100 L-180 -20 L2100 400 L-150 280 L2100 700 L-150 580 L2100 1000 L-150 880 L2100 1240 L-250 1180" />
            </svg>
            <svg id="sk-fly" viewBox="0 0 400 400" aria-hidden="true"><use href="#sk-doodle" /></svg>

            <section className="scene plan"><div className="wrap">
              <div><h2>קודם בודקים שיש לזה מקום בעולם</h2><p>מי צריך את זה, מי כבר ניסה, ואיך זה הופך לעסק. בסוף יש ביד תוכנית עסקית שאפשר לעבוד לפיה ולהראות למשקיעים.</p><Link className="more" href="/services/business-consulting">ייעוץ עסקי לסטארטאפים</Link></div>
              <div className="doc"><Doodle /><b data-name /><span>תוכנית עסקית</span><ul><li>השוק</li><li>המתחרים</li><li>המודל העסקי</li><li>הצוות</li><li>אבני דרך</li><li>תחזית פיננסית</li></ul></div>
            </div></section>

            <section className="scene build"><div className="wrap">
              <div><h2>אחר כך זה מפסיק להיות ציור</h2><p>אפיון, עיצוב, אב-טיפוס ופיתוח. מוצר שמחזיקים ביד או אפליקציה שפותחים בטלפון.</p>
                <div className="pick"><button type="button" className="line" id="sk-asBox" aria-pressed="true">מוצר</button><button type="button" className="line" id="sk-asPhone" aria-pressed="false">אפליקציה</button></div>
                <Link className="more" id="sk-buildLink" href="/services/physical-product">פיתוח מוצר, מהרעיון לייצור</Link><Link className="more" id="sk-appLink" hidden href="/services/digital-product">פיתוח אפליקציה ומוצר דיגיטלי</Link></div>
              <div className="bench" id="sk-bench"><div className="box" id="sk-box" />
                <div className="phone" id="sk-phone" hidden><Doodle /><b data-name /><span>מתחילים</span></div>
                <small>סובבו אותי</small></div>
            </div></section>

            <section className="scene tell"><div className="wrap">
              <div><h2>ואז מספרים על זה לכולם</h2><p>שם, מסר ונראות שאנשים זוכרים, ואז פרסום, רשתות ויחסי ציבור. הכול אצל אותו צוות.</p><Link className="more" href="/services/marketing">שיווק ויח&quot;צ לסטארטאפים</Link></div>
              <div className="wall" id="sk-wall" aria-hidden="true" />
            </div></section>

            <section className="scene pitch">
              <svg id="sk-hall" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="הציור שלכם על המסך באירוע של WeCcelerate">
                <defs><filter id="sk-soft"><feGaussianBlur stdDeviation="7" /></filter></defs>
                <image href="/images/home/stage.jpg" width="1600" height="900" />
                <path d="M600 45 980 70 980 328 672 328 672 235 600 150Z" fill="#f4f5fc" filter="url(#sk-soft)" />
                <g transform="matrix(1 .05 0 1 0 0)"><svg x="715" y="20" width="215" height="215" viewBox="0 0 400 400"><use href="#sk-doodle" /></svg>
                  <text id="sk-scr" x="822" y="276" textAnchor="middle" fontWeight="800" fontSize="36" fill="#10182b" /></g>
              </svg>
              <div className="wrap"><h2>ובסוף עומדים מול משקיעים</h2><p>מתרגלים את ההצגה, מתכוננים לשאלות הקשות ומחברים אתכם לאנשים הרלוונטיים.</p><a className="btn" href="#lead-form">בואו נדבר על שלי</a></div>
            </section>
          </div>
        </div>
      </div>

      {picker}

      <div className="sk">
        <section className="game" id="sk-game"><div className="wrap">
          {/* eslint-disable-next-line @next/next/no-img-element -- src is swapped by the game */}
          <div className="lens" id="sk-lens"><img id="sk-gimg" src="/images/home/g1.jpg" loading="lazy" alt="תקריב של מוצר לניחוש" /></div>
          <div><h2>נחשו מה זה</h2><p className="sub">גם אלה התחילו כרעיון של מישהו. ליווינו את כולם.</p>
            <div className="opts" id="sk-opts" /><div className="ans" id="sk-ans" aria-live="polite" /></div>
        </div></section>

        <section className="us" id="sk-us"><div className="ph" id="sk-ph"><Image src="/images/home/group.jpg" width={1800} height={1004} sizes="100vw" alt="צוות WeCcelerate" /></div>
          <div className="wrap"><h2>ז&apos;קט לפגישה, ג&apos;ינס לעבודה</h2><div><p>אנשי עסקים, מוצר ושיווק שעובדים יחד על כל מיזם. רציניים לגבי העבודה שלכם, קלילים בכל השאר.</p><p className="hand">הקפה עלינו. הרעיון עליכם.</p><Link className="more" href="/team">להכיר את הצוות</Link></div></div></section>
      </div>

      {children}

      <div className="sk">
        {quotes.length > 0 && (
          <section className="say" aria-label="יזמים מספרים"><div className="wrap" id="sk-say">
            {quotes.map((q, i) => (
              <blockquote key={q.id} hidden={i > 0}>{q.quote.split(' ').map((w, j) => <span key={j}>{w} </span>)}</blockquote>
            ))}
            <div className="who">
              {quotes.map((q, i) => <button type="button" key={q.id} className="line" aria-pressed={i === 0}>{q.by}</button>)}
            </div>
          </div></section>
        )}

        <section className="end" id="lead-form"><div className="wrap">
          <div><h2>השרבוט מוכן. נשאר רק להכיר</h2><p className="lead">השאירו פרטים, ונחזור אליכם לשיחת היכרות על <b data-name />.</p></div>
          <div className="card" id="sk-form"><div className="clip" aria-hidden="true"><Doodle /></div>
            <LeadForm formType="home_cta" /></div>
        </div></section>
      </div>
    </div>
  );
});
