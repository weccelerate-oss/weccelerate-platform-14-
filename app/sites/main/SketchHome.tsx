'use client';

/**
 * Homepage, "כל מיזם מתחיל בשרבוט" / "Every venture starts with a scribble".
 * Mount with key={lang}: the engine rewrites parts of the DOM, so a language switch needs a fresh tree.
 *
 * The visitor mixes an idea (object + twist + audience); the same drawing (one SVG <symbol>) then shows up on
 * a business plan, a product box, posters and an event screen as they scroll.
 * The markup is static and server-rendered. All motion and drawing is wired up
 * once, in sketch-engine.ts, which also owns every DOM change inside .sk.
 */

import { memo, useEffect, useRef, type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { LeadForm } from '@/components/forms/LeadForm';
import { PHONE, startSketch } from './sketch-engine';
import './sketch-home.css';


export interface SketchQuote {
  id: string;
  quote: string;
  by: string;
}

const Doodle = () => (
  <svg viewBox="0 0 400 400" aria-hidden="true"><use href="#sk-doodle" /></svg>
);

/** `children` = the existing homepage sections, shown between the game and the quotes. */
export const SketchHome = memo(function SketchHome({ lang, quotes, picker, children }: { lang: 'he' | 'en'; quotes: SketchQuote[]; picker: ReactNode; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  // Phones and desktops get a different story (see sketch-engine), so crossing the breakpoint restarts it.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const phone = window.matchMedia(PHONE);
    let stop = startSketch(el, lang);
    const restart = () => { stop(); stop = startSketch(el, lang); };
    phone.addEventListener('change', restart);
    return () => { phone.removeEventListener('change', restart); stop(); };
  }, [lang]);
  const en = lang === 'en';
  const L = (he: string, english: string) => (en ? english : he);

  return (
    <div ref={root} className="sk-root">
      <div className="sk">
        <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true"><symbol id="sk-doodle" viewBox="0 0 400 400" /></svg>

        <section className="film" id="sk-film"><div className="pin">
          <div className="v" id="sk-v">
            <picture>
              <source media="(max-aspect-ratio:1/1)" srcSet="/images/home/film-tall.webp" />
              {/* eslint-disable-next-line @next/next/no-img-element -- art-directed still under the film */}
              <img src="/images/home/film-wide.webp" fetchPriority="high" alt={L('רעיונות של יזמים הופכים לשרטוט, למוצר ולהצגה על במה, עם צוות WeCcelerate', 'Founders’ ideas turn into a sketch, a product and a pitch on stage, with the WeCcelerate team')} />
            </picture>
            <video id="sk-reel" autoPlay loop muted playsInline preload="auto" aria-hidden="true">
              <source src="/videos/film-tall.mp4" type="video/mp4" media="(max-aspect-ratio:1/1)" />
              <source src="/videos/film-wide.mp4" type="video/mp4" />
            </video>
            <button type="button" id="sk-stop">{L('עצירה', 'Pause')}</button>
            <p className="cap hand" id="sk-cap" aria-hidden="true" />
          </div>
          <div className="wrap strip">
            <h1 data-speakable>{L('כל מיזם מתחיל בשרבוט ', 'Every venture starts with a scribble ')}<small>{L('ליווי סטארטאפים ויזמים, מהרעיון ועד המשקיעים', 'Startup and founder support, from the idea to the investors')}</small></h1>
            <p data-speakable><span className="slim">{L('יש לכם רעיון ולא ברור מאיפה מתחילים? ', 'Got an idea and not sure where to start? ')}</span>{L('WeCcelerate (וויסלרייט) היא Venture Builder ישראלי שמלווה יזמים מהרעיון, גם ברפואה ובבריאות דיגיטלית: תוכנית עסקית, פיתוח מוצר, שיווק והכנה למשקיעים.', 'WeCcelerate is an Israeli Venture Builder working with founders from the first idea, in health and medicine too: business plan, product development, marketing and getting ready to meet investors.')}</p>
            <div className="go"><a className="btn slim" href="#lead-form">{L('השאירו פרטים', 'Leave your details')}</a><a className="btn" href="#sk-draw">{L('ערבבו רעיון', 'Mix an idea')}</a></div>
          </div>
        </div></section>

        <section className="hero" id="sk-draw"><div className="wrap">
          <div>
            <h2>{L('אין רעיון? ערבבו אחד', 'No idea? Mix one')}</h2>
            <p className="lead">{L('לחצו ותקבלו מיזם שעוד לא קיים. ', 'Press the button and get a venture that doesn’t exist yet. ')}<span className="wide">{L('אחר כך גללו, ותראו איך מביאים אותו לעולם.', 'Then scroll to see how it makes its way into the world.')}</span><span className="slim">{L('כאן למטה רואים איך מביאים אותו לעולם.', 'Right below, see how it makes its way into the world.')}</span></p>
            <div className="reels" role="group" aria-label={L('חלקי הרעיון. לחיצה על חלק מחליפה רק אותו', 'Parts of the idea. Pressing a part changes only that part')}>
              {/* English puts the adjective first; the engine finds reels by number, not by place */}
              {(en ? [[1, 'Flying'], [0, 'mug'], [2, 'for grandmas']] : [[0, 'ספל'], [1, 'מעופף'], [2, 'לסבתות']]).map(([n, w]) => (
                <button type="button" key={n} data-reel={n}>{w}</button>
              ))}
            </div>
            <button type="button" className="btn mix" id="sk-mix">{L('ערבבו שוב', 'Mix again')}</button>
            <label className="namer">{L('כבר יש לכם רעיון? כתבו אותו כאן', 'Already have an idea? Write it here')}<input id="sk-name" maxLength={22} autoComplete="off" placeholder={L('שם הרעיון שלי', 'My idea’s name')} /></label>
          </div>
          <div className="pad">
            <div className="sheet" id="sk-sheet" role="img" aria-label={L('שרטוט של הרעיון', 'A sketch of the idea')}><Doodle />
              <p className="hint hand"><b data-name /> <span data-for /></p></div>
            <a className="more" href="#sk-plan">{L('קחו את הרעיון קדימה', 'Take the idea further')}</a>
          </div>
        </div></section>

        <div className="pile" id="sk-pile"><i className="mark" id="sk-plan" />
          {/* phones only: the four steps play by themselves, one tap jumps to a step */}
          <div className="steps" id="sk-steps" role="group" aria-label={L('שלבי הליווי', 'The steps')}>
            {(en ? ['Plan', 'Product', 'Marketing', 'Investors'] : ['תוכנית', 'מוצר', 'שיווק', 'משקיעים']).map((s, i) => (
              <button type="button" key={s} aria-pressed={i === 0}><i />{s}</button>
            ))}
            <button type="button" className="hold" id="sk-hold">{L('עצירה', 'Pause')}</button>
          </div>
          <div className="stage" id="sk-stage"><div id="sk-blot" aria-hidden="true" />
            <svg id="sk-ink" viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true">
              <path id="sk-ink1" stroke="var(--blue)" d="M-250 120 L2100 -40 L-150 420 L2100 260 L-150 720 L2100 560 L-150 1020 L2100 860 L-150 1260 L2150 1160" />
              <path id="sk-ink2" stroke="var(--coral)" d="M2150 100 L-180 -20 L2100 400 L-150 280 L2100 700 L-150 580 L2100 1000 L-150 880 L2100 1240 L-250 1180" />
            </svg>
            <svg id="sk-fly" viewBox="0 0 400 400" aria-hidden="true"><use href="#sk-doodle" /></svg>

            <section className="scene plan on"><div className="wrap">
              <div><h2>{L('קודם בודקים שיש לזה מקום בעולם', 'First, check the world has room for it')}</h2><p>{L('מי צריך את זה, מי כבר ניסה, ואיך זה הופך לעסק. בסוף יש ביד תוכנית עסקית שאפשר לעבוד לפיה ולהראות למשקיעים.', 'Who needs it, who has already tried, and how it becomes a business. You end up with a business plan you can work from and show to investors.')}</p><Link className="more" href="/services/business-consulting">{L('ייעוץ עסקי לסטארטאפים', 'Business consulting for startups')}</Link></div>
              <div className="doc"><Doodle /><b data-name /><span>{L('תוכנית עסקית ', 'Business plan ')}<i data-for /></span><ul><li>{L('השוק', 'Market')}</li><li>{L('המתחרים', 'Competitors')}</li><li>{L('המודל העסקי', 'Business model')}</li><li>{L('הצוות', 'Team')}</li><li>{L('אבני דרך', 'Milestones')}</li><li>{L('תחזית פיננסית', 'Financial forecast')}</li></ul></div>
            </div></section>

            <section className="scene build"><div className="wrap">
              <div><h2>{L('אחר כך זה מפסיק להיות ציור', 'Then it stops being a drawing')}</h2><p>{L('אפיון, עיצוב, אב-טיפוס ופיתוח. מוצר שמחזיקים ביד או אפליקציה שפותחים בטלפון.', 'Specification, design, prototype and development. A product you hold in your hand, or an app you open on your phone.')}</p>
                <div className="pick"><button type="button" className="line" id="sk-asBox" aria-pressed="true">{L('מוצר', 'Product')}</button><button type="button" className="line" id="sk-asPhone" aria-pressed="false">{L('אפליקציה', 'App')}</button></div>
                <Link className="more" id="sk-buildLink" href="/services/physical-product">{L('פיתוח מוצר, מהרעיון לייצור', 'Product development, from idea to production')}</Link><Link className="more" id="sk-appLink" hidden href="/services/digital-product">{L('פיתוח אפליקציה ומוצר דיגיטלי', 'App and digital product development')}</Link></div>
              <div className="bench" id="sk-bench"><div className="box" id="sk-box" />
                <div className="phone" id="sk-phone" hidden><Doodle /><b data-name /><span>{L('מתחילים', 'Start')}</span></div>
                <small>{L('סובבו אותי', 'Spin me')}</small></div>
            </div></section>

            <section className="scene tell"><div className="wrap">
              <div><h2>{L('ואז מספרים על זה לכולם', 'Then you tell everyone about it')}</h2><p>{L('שם, מסר ונראות שאנשים זוכרים, ואז פרסום, רשתות ויחסי ציבור. הכול אצל אותו צוות.', 'A name, a message and a look people remember, then advertising, social media and PR. All from the same team.')}</p><Link className="more" href="/services/marketing">{L('שיווק ויח"צ לסטארטאפים', 'Marketing and PR for startups')}</Link></div>
              <div className="wall" id="sk-wall" aria-hidden="true" />
            </div></section>

            <section className="scene pitch">
              <svg id="sk-hall" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label={L('הציור שלכם על המסך באירוע של WeCcelerate', 'Your drawing on the screen at a WeCcelerate event')}>
                <defs><filter id="sk-soft"><feGaussianBlur stdDeviation="7" /></filter></defs>
                <image href="/images/home/stage.jpg" width="1600" height="900" />
                <path d="M600 45 980 70 980 328 672 328 672 235 600 150Z" fill="#f4f5fc" filter="url(#sk-soft)" />
                <g transform="matrix(1 .05 0 1 0 0)"><svg x="715" y="20" width="215" height="215" viewBox="0 0 400 400"><use href="#sk-doodle" /></svg>
                  <text id="sk-scr" x="822" y="276" textAnchor="middle" fontWeight="800" fontSize="36" fill="#10182b" /></g>
              </svg>
              <div className="wrap"><h2>{L('ובסוף עומדים מול משקיעים', 'And then you face the investors')}</h2><p>{L('מתרגלים את ההצגה, מתכוננים לשאלות הקשות ומחברים אתכם לאנשים הרלוונטיים.', 'We rehearse the pitch, prepare for the hard questions and introduce you to relevant people.')}</p><a className="btn" href="#lead-form">{L('בואו נדבר על שלי', 'Let’s talk about mine')}</a></div>
            </section>
          </div>
        </div>
      </div>

      {picker}

      <div className="sk">
        <section className="game" id="sk-game"><div className="wrap">
          {/* eslint-disable-next-line @next/next/no-img-element -- src is swapped by the game */}
          <div className="lens" id="sk-lens"><img id="sk-gimg" src="/images/home/g1.jpg" loading="lazy" alt={L('תקריב של מוצר לניחוש', 'Close-up of a product to guess')} /></div>
          <div><h2>{L('נחשו מה זה', 'Guess what this is')}</h2><p className="sub">{L('גם אלה התחילו כרעיון של מישהו. ליווינו את כולם.', 'These also started as somebody’s idea. We worked with all of them.')}</p>
            <div className="opts" id="sk-opts" /><div className="ans" id="sk-ans" aria-live="polite" /></div>
        </div></section>

        <section className="us" id="sk-us"><div className="ph" id="sk-ph"><Image src="/images/home/group.jpg" width={1800} height={1004} sizes="100vw" alt={L('צוות WeCcelerate', 'The WeCcelerate team')} /></div>
          <div className="wrap"><h2>{L('ז\'קט לפגישה, ג\'ינס לעבודה', 'Jacket for the meeting, jeans for the work')}</h2><div><p>{L('אנשי עסקים, מוצר ושיווק שעובדים יחד על כל מיזם. רציניים לגבי העבודה שלכם, קלילים בכל השאר.', 'Business, product and marketing people working together on every venture. Serious about your work, easygoing about everything else.')}</p><p className="hand">{L('הקפה עלינו. הרעיון עליכם.', 'Coffee’s on us. The idea’s on you.')}</p><Link className="more" href="/team">{L('להכיר את הצוות', 'Meet the team')}</Link></div></div></section>
      </div>

      {children}

      <div className="sk">
        {quotes.length > 0 && (
          <section className="say" aria-label={L('יזמים מספרים', 'Founders say')}><div className="wrap" id="sk-say">
            {quotes.map((q, i) => (
              <blockquote key={q.id} hidden={i > 0}>{q.quote.split(' ').map((w, j) => <span key={j}>{w} </span>)}</blockquote>
            ))}
            <div className="who">
              {quotes.length === 1 ? <p>{quotes[0].by}</p> : quotes.map((q, i) => <button type="button" key={q.id} className="line" aria-pressed={i === 0}>{q.by}</button>)}
            </div>
          </div></section>
        )}

        <section className="end" id="lead-form"><div className="wrap">
          <div><h2>{L('השרבוט מוכן. נשאר רק להכיר', 'The scribble is ready. Now let’s meet')}</h2><p className="lead">{L('השאירו פרטים, ונחזור אליכם לשיחת היכרות על ', 'Leave your details and we’ll get back to you for an intro call about ')}<b data-name />.</p></div>
          <div className="card on-dark" id="sk-form"><div className="clip" aria-hidden="true"><Doodle /></div>
            <LeadForm formType="home_cta" /></div>
        </div></section>
      </div>
    </div>
  );
});
