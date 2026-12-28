'use client';

/**
 * TeamContent — Client wrapper for the Team page.
 * All UI text uses useLanguage() / t() for i18n.
 */

import { PersonCard } from '@/components/layout/PersonCard';
import { PageHead } from '@/components/layout/PageHead';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/lib/i18n';

// =============================================================================
// TEAM DATA
// =============================================================================

interface TeamMember {
  id: string;
  name: string;
  nameEn: string;
  role: string;
  roleEn: string;
  bio: string;
  /** Omit until a real photo is in public/images/team — a monogram is shown instead. */
  image?: string;
  linkedin?: string;
  credentials?: string[];
}

// Names and titles as given by Maor on 2026-12-01. Yizhar Laufer's title at
// Leumit Start and Dr. Alpert's FDA background are also on record in CTech
// (09.05.2022), Globes (04.08.2022) and Walla (15.02.2022) — see press-catalog.
const advisoryBoard: TeamMember[] = [
  {
    id: 'izhar-laufer',
    name: 'יזהר לאופר',
    nameEn: 'Yizhar Laufer',
    role: 'מנהל החדשנות של לאומית',
    roleEn: 'Head of Innovation, Leumit',
    bio: 'Leumit Start, יחידת החדשנות של לאומית שירותי בריאות',
    image: '/images/team/izhar-laufer.webp',
    credentials: ['ועדה מייעצת'],
  },
  {
    id: 'avidan-shor',
    name: 'רו"ח אבידן שור',
    nameEn: 'Avidan Shor',
    role: 'מנכ"ל חברות הבת',
    roleEn: 'CEO of Subsidiaries',
    bio: 'לאומית שירותי בריאות',
    image: '/images/team/avidan-shor.webp',
    credentials: ['ועדה מייעצת'],
  },
  {
    id: 'amit-eshel',
    name: 'עמית אשל',
    nameEn: 'Amit Eshel',
    role: 'מנהל פרויקטי חדשנות',
    roleEn: 'Innovation Projects Manager',
    bio: 'Leumit Start, לאומית שירותי בריאות',
    image: '/images/team/amit-eshel.webp',
    credentials: ['ועדה מייעצת'],
  },
  {
    id: 'susan-alpert',
    name: 'ד"ר סוזן אלפרט',
    nameEn: 'Dr. Susan Alpert',
    role: 'יועצת FDA בכירה',
    roleEn: 'Senior FDA Advisor',
    bio: 'בכירה לשעבר ב-FDA, יועצת לטכנולוגיות רפואיות ורגולציה',
    image: '/images/team/susan-alpert.webp',
    credentials: ['ועדה מייעצת'],
  },
];

// FOMO (פומו) is the group's marketing subsidiary — Maor, 2026-12-01.
// Role/description come from i18n (roleKey/textKey) so they translate.
const ecosystemPartners: { name: string; nameEn: string; role?: string; description?: string; roleKey?: string; textKey?: string; url?: string; logo?: string; }[] = [
  {
    name: 'FOMO (פומו)',
    nameEn: 'FOMO',
    roleKey: 'team.partner.fomo.role',
    textKey: 'team.partner.fomo.text',
    url: 'https://fomo7.co.il/',
    logo: '/images/partners/fomo.webp',
  },
  {
    name: 'Firefly',
    nameEn: 'Firefly',
    roleKey: 'team.partner.firefly.role',
    textKey: 'team.partner.firefly.text',
    url: 'https://firefly-tec.com/',
    logo: '/images/partners/firefly.png',
  },
  {
    name: '\u05DC\u05D0\u05D5\u05DE\u05D9\u05EA \u05E9\u05D9\u05E8\u05D5\u05EA\u05D9 \u05D1\u05E8\u05D9\u05D0\u05D5\u05EA',
    nameEn: 'Leumit Health Care',
    url: 'https://www.leumit.co.il/',
    logo: '/images/partners/leumit.png',
    role: '\u05E9\u05D5\u05EA\u05E3 \u05D0\u05E1\u05D8\u05E8\u05D8\u05D2\u05D9',
    description: '\u05D2\u05D9\u05E9\u05D4 \u05DC\u05D3\u05D0\u05D8\u05D4 \u05E8\u05E4\u05D5\u05D0\u05D9, \u05E4\u05D9\u05D9\u05DC\u05D5\u05D8\u05D9\u05DD \u05E7\u05DC\u05D9\u05E0\u05D9\u05D9\u05DD \u05D5\u05D4\u05DB\u05D5\u05D5\u05E0\u05D4 \u05E8\u05D2\u05D5\u05DC\u05D8\u05D5\u05E8\u05D9\u05EA.',
  },
  {
    name: '\u05D4\u05E8\u05E6\u05D5\u05D2 \u05E4\u05D5\u05E7\u05E1 \u05E0\u05D0\u05DE\u05DF',
    nameEn: 'Herzog Fox & Neeman',
    url: 'https://herzoglaw.co.il/he/',
    logo: '/images/partners/herzog.png',
    role: '\u05D9\u05D9\u05E2\u05D5\u05E5 \u05DE\u05E9\u05E4\u05D8\u05D9',
    description: '\u05DC\u05D9\u05D5\u05D5\u05D9 \u05DE\u05E9\u05E4\u05D8\u05D9 \u2014 \u05D4\u05E1\u05DB\u05DE\u05D9 \u05D4\u05E9\u05E7\u05E2\u05D4, IP \u05D5\u05E8\u05D2\u05D5\u05DC\u05E6\u05D9\u05D4.',
  },
];

// Group companies (Maor, 2026-12-01). Photos and titles from fomo7.co.il/team
// and firefly-tec.com, cropped to squares around the face.
const groupCompanies = [
  {
    key: 'fomo',
    url: 'https://fomo7.co.il/',
    people: [
      { name: 'יקיר עמר', nameEn: 'Yakir Amar', roleKey: 'team.group.fomo.yakir', image: '/images/group/fomo-yakir-amar.webp' },
      { name: 'זוהר כהן', nameEn: 'Zohar Cohen', roleKey: 'team.group.fomo.zohar', image: '/images/group/fomo-zohar-cohen.webp' },
      { name: 'מתי סיבר', nameEn: 'Mati Siber', roleKey: 'team.group.fomo.mati', image: '/images/group/fomo-mati-siber.webp' },
      { name: 'נועה שלו', nameEn: 'Noa Shalev', roleKey: 'team.group.fomo.noa', image: '/images/group/fomo-noa-shalev.webp' },
      { name: 'דיויד מיכאלי', nameEn: 'David Michaeli', roleKey: 'team.group.fomo.david', image: '/images/group/fomo-david-michaeli.webp' },
      { name: 'שחר רינה יעקובי שמיס', nameEn: 'Shahar Rina Yakobi Shamis', roleKey: 'team.group.fomo.shahar', image: '/images/group/fomo-shahar-yakobi.webp' },
    ],
  },
  {
    key: 'firefly',
    url: 'https://firefly-tec.com/',
    people: [
      { name: 'ששי אליה', nameEn: 'Sasi Elya', roleKey: 'team.group.ff.sasi', image: '/images/group/ff-sasi-elya.webp' },
      { name: 'אלי יזרלביץ', nameEn: 'Eli Izralevitch', roleKey: 'team.group.ff.eli', image: '/images/group/ff-eli-izralevitch.webp' },
      { name: 'אמיר שאול', nameEn: 'Amir Shaul', roleKey: 'team.group.ff.amir', image: '/images/group/ff-amir-shaul.webp' },
    ],
  },
] as const;

// =============================================================================
// PAGE CONTENT
// =============================================================================

export default function TeamContent() {
  const { t } = useLanguage();

  return (
    <main id="main-content">
      {/* Hero */}
      <PageHead
  back={{ href: '/', label: t('team.breadcrumb.home') }}
  title={<>{t('team.hero.title1')} <br />{t('team.hero.title2')}</>}
  sub={t('team.hero.text')}
/>

      <div className="pm-body">
        <div className="container-corporate">
          <section className="pm-stage" aria-labelledby="founder-heading">
            <Image src="/pomo/img/t/alon.webp" alt={t('team.founder.name')} width={620} height={620} className="pm-gold w-full max-w-[460px] h-auto !rounded-none !rounded-bl-[72px]" priority />
            <div className="pm-text">
              <h2 id="founder-heading">{t('team.founder.name')}</h2>
              <p className="!mt-2 font-semibold">{t('team.founder.tag')}</p>
              <p>{t('team.founder.bio')}</p>
              <p>
                <a href="https://www.youtube.com/@WeCcelerate.Ltd1" target="_blank" rel="noopener noreferrer" className="pm-link">
                  {t('team.founder.watchContent')}
                </a>
              </p>
            </div>
          </section>

          <section aria-labelledby="advisory-heading" className="mt-24">
            <h2 id="advisory-heading">{t('team.advisory.title')}</h2>
            <p className="mt-3 max-w-2xl text-lg">{t('team.advisory.text')}</p>
            <p className="mt-4"><Link href="/services/medtech-leumit" className="pm-link">{t('team.advisory.link')}</Link></p>
            <ul className="pm-people mt-8">
              {advisoryBoard.map((m) => (
                <PersonCard key={m.id} name={m.name} role={m.role} image={m.image!} text={m.bio}>
                  <meta itemProp="alternateName" content={m.nameEn} />
                </PersonCard>
              ))}
            </ul>
          </section>

          {/* Group companies: FOMO and Firefly (Maor, 2026-12-01) */}
          <section aria-labelledby="group-heading" className="mt-24">
            <h2 id="group-heading">{t('team.group.title')}</h2>
            <p className="mt-3 max-w-2xl text-lg">{t('team.group.text')}</p>
            {groupCompanies.map((co) => (
              <article key={co.key} className="mt-10 border-t-2 border-fg pt-6">
                <h3>{t(`team.group.${co.key}.title`)}</h3>
                <p className="mt-2 max-w-3xl">{t(`team.group.${co.key}.text`)}</p>
                <p className="mt-3"><a href={co.url} target="_blank" rel="noopener" className="pm-link">{t(`team.group.${co.key}.link`)}</a></p>
                <ul className="pm-people small mt-8">
                  {co.people.map((m) => <PersonCard key={m.nameEn} small name={m.name} role={t(m.roleKey)} image={m.image} />)}
                </ul>
              </article>
            ))}
          </section>

          <section aria-labelledby="partners-heading" className="mt-24">
            <h2 id="partners-heading">{t('team.partners.title')}</h2>
            <p className="mt-3 mb-8 max-w-2xl text-lg">{t('team.partners.text')}</p>
            <div className="pm-facts">
              {ecosystemPartners.map((partner) => (
                <article key={partner.nameEn}>
                  {partner.logo && (
                    <div className="relative mb-4 h-24 w-full max-w-[260px]">
                      <Image src={partner.logo} alt={`${partner.nameEn} logo`} fill sizes="260px" className="object-contain object-right" />
                    </div>
                  )}
                  <h3>
                    {partner.url ? <a href={partner.url} target="_blank" rel="noopener">{partner.name}</a> : partner.name}
                  </h3>
                  <p className="font-semibold">{partner.roleKey ? t(partner.roleKey) : partner.role}</p>
                  <p>{partner.textKey ? t(partner.textKey) : partner.description}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
