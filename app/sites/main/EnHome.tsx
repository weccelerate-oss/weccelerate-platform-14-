import Image from 'next/image';
import Link from 'next/link';
import { LeadFormSection } from '@/components/forms/LeadFormSection';
import { PersonCard } from '@/components/layout/PersonCard';
import { verifiedReviews } from '@/lib/verified-reviews';

/**
 * The English homepage (/?lang=en). The Hebrew one is the agency's own document
 * (app/pomo-home); this is the same story and look, built from the parts of the
 * inner pages. Claims are translations of the Hebrew homepage, nothing added.
 */

const PROOF = [
  ['Exit', 'Sign.mt, a venture we worked with, was acquired by Nagish in 2025.'],
  ['On the shelf', 'BUBL, which we worked with from the idea stage, is sold in Israel and abroad.'],
  ['Funding', 'PayTag raised money from private investors. We worked with it from the idea stage, and today we are partners in it.'],
  ['Leumit', 'The health fund that set up a joint company with us for medical ventures, in 2022.'],
] as const;

const STEPS = [
  { title: 'First, check the world has room for it', text: 'Who needs it, who has already tried, and how it becomes a business.', have: ['Market research', 'Business plan', 'Financial plan', 'Executive summary'], links: [['Business consulting for startups', '/services/business-consulting']] },
  { title: 'Then it stops being a drawing', text: 'A product you hold in your hand, or an app you open on your phone.', have: ['Specification', 'Renderings', 'Prototype', 'Product file for manufacturing'], links: [['Physical product', '/services/physical-product'], ['Digital product', '/services/digital-product']] },
  { title: 'Then you tell everyone about it', text: 'A name and a message people remember, then advertising, social media and PR.', have: ['Logo and brand book', 'Marketing plan', 'Live campaigns'], links: [['Marketing and PR for startups', '/services/marketing']] },
  { title: 'Facing investors', text: 'We ask you what an investor will ask, until you have an answer. Then we introduce you to investors.', have: ['Investor deck', 'Elevator pitch', 'Answers to investors’ questions'], links: [['Getting ready for investors', '/services/investors']] },
];

const VENTURES = [
  ['BlueHawkEye', 'p-bluehawkeye.webp', 'Defense and security', 'https://www.bluehawkeye.com/'],
  ['Symbiosis', 'p-symbiosis.svg', 'Health and biotech', 'https://symbiosis-cm.com/'],
  ['Nikita', 'p-nikita.webp', 'Green technology', 'https://nikita.green/'],
  ['Job2Day', 'p-job2day.webp', 'Human resources', 'https://job2day.co.il/'],
  ['4Model', 'p-4model.webp', 'Engineering and manufacturing', 'https://4model.co.il/en/'],
  ['BUBL', 'p-ububl.svg', 'Consumer products', 'https://ububl.co.il/'],
  ['PayTag', 'p-paytag.webp', 'Retail', 'https://www.calcalistech.com/ctechnews/article/5i583v2fg'],
  ['SafarWay', 'p-safarway.webp', 'Travel', 'https://play.google.com/store/apps/details?id=com.safarway.app'],
  ['Inhalimed', 'p-inhalimed.webp', 'Medical technology', 'https://www.inhalimed.com/'],
];

const START = [
  ['I have an idea', 'No product, company or team yet', '/en/guides/how-to-start-a-startup-israel'],
  ['I want to build an app', 'What to plan before development', '/en/guides/app-development-cost-israel'],
  ['I need a first version', 'How to scope and build an MVP', '/en/guides/how-to-build-mvp'],
  ['I am looking for an investor', 'Who to approach and what to prepare', '/en/guides/raise-funding-israel'],
  ['I have a medical venture', 'Regulation, pilots and investors', '/en/guides/medtech-startup-israel'],
  ['All the guides', 'Everything we have written in English', '/en/guides'],
];

const PARTNERS = [
  ['Ido Sabag', 'CTO', '/pomo/img/t/ido.webp', 'Mechanical engineer. Leads development from specification to mass production.'],
  ['Alon Pinhas', 'CEO and founder', '/pomo/img/t/alon.webp', 'Accountant. Carried out valuations for Intel companies in Israel.'],
  ['Avraham Hinoch', 'CMO', '/pomo/img/t/avraham.webp', 'Engineer by training. In charge of the ventures’ branding and go-to-market.'],
];

export function EnHome() {
  return (
    <main id="main-content" dir="ltr" lang="en">
      <header className="pm-head on-dark">
        <div className="container-corporate">
          <div className="pm-head-t">
            <h1 data-speakable>Got a startup idea? We’ll help you turn it into a business</h1>
            <p className="pm-sub" data-speakable>
              WeCcelerate is an Israeli Venture Builder. One team works with you on the business plan, the product and the
              marketing, and gets you ready to meet investors. First we check whether there is a market for the idea.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#lead-form" className="pm-btn">Book an intro call</a>
              <a href="#start" className="pm-btn line">Where do I start?</a>
            </div>
            <p>Not every idea becomes a business, and we don’t promise funding. Everything is put in writing before we start.</p>
          </div>
        </div>
      </header>

      <section className="section-padding" aria-labelledby="proof-title">
        <div className="container-corporate">
          <h2 id="proof-title" className="mb-8">Before you tell us your idea, here is what has already happened</h2>
          <ul className="pm-facts four">
            {PROOF.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="partners-title">
        <div className="container-corporate">
          <h2 id="partners-title" className="mb-8">The partners</h2>
          <ul className="pm-people">
            {PARTNERS.map(([name, role, image, text]) => <PersonCard key={name} name={name} role={role} image={image} text={text} />)}
          </ul>
          <p className="mt-8"><Link href="/team" className="pm-link">Meet the whole team</Link></p>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="steps-title">
        <div className="container-corporate">
          <h2 id="steps-title" className="mb-8">It all starts with a scribble. From there we build, step by step</h2>
          <ol className="pm-facts four">
            {STEPS.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <p className="mt-4 font-semibold">What you have at the end</p>
                <ul className="pm-dots">{s.have.map((h) => <li key={h}>{h}</li>)}</ul>
                <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  {s.links.map(([label, href]) => <Link key={href} href={href} className="pm-link">{label}</Link>)}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="ventures-title">
        <div className="container-corporate">
          <h2 id="ventures-title" className="mb-8">Some of the ventures we worked with</h2>
          <ul className="pm-rows">
            {VENTURES.map(([name, logo, field, url]) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noopener noreferrer" className="pm-row items-center">
                  <Image src={`/pomo/img/${logo}`} alt="" width={150} height={64} unoptimized className="pm-logo" />
                  <span><b>{name}</b><small>{field}</small></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="start" className="section-padding pm-sec" aria-labelledby="start-title">
        <div className="container-corporate">
          <h2 id="start-title" className="mb-8">Where are you now?</h2>
          <ul className="pm-rows">
            {START.map(([title, text, href]) => (
              <li key={href}><Link href={href} className="pm-row"><span><b>{title}</b><small>{text}</small></span></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="reviews-title">
        <div className="container-corporate">
          <h2 id="reviews-title" className="mb-8">What founders wrote about us on Google</h2>
          <ul className="pm-facts four">
            {verifiedReviews.map((r) => (
              <li key={r.id}>
                <figure>
                  <blockquote className="text-lg leading-relaxed">{r.quoteEn}</blockquote>
                  <figcaption className="mt-4 font-semibold">{r.nameEn}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="medtech-title">
        <div className="container-corporate">
          <h2 id="medtech-title" className="mb-5">A medical venture? There is a health fund beside you</h2>
          <p className="max-w-[46rem] text-xl leading-relaxed">
            Expert physicians, regulatory guidance and the possibility of a pilot, with a company we set up together with
            Leumit Health Services in 2022.
          </p>
          <p className="mt-6"><Link href="/medtech" className="pm-link">The MedTech track</Link></p>
        </div>
      </section>

      <LeadFormSection formType="home_cta" />
    </main>
  );
}
