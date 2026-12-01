'use client';

/**
 * TeamContent — Client wrapper for the Team page.
 * All UI text uses useLanguage() / t() for i18n.
 */

import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/lib/i18n';
import {
  ArrowLeft,
  ArrowRight,
  Linkedin,
  Award,
  Star,
  Youtube,
  Briefcase,
} from 'lucide-react';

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

/** Stand-in for a missing photo: the first letter on the brand gradient. */
function Monogram({ name }: { name: string }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#111b3c] via-[#0d1321] to-[#070b1e]"
    >
      <span className="text-6xl font-bold text-[#c8a951]/70 select-none">{name.trim().charAt(0)}</span>
    </div>
  );
}

// FOMO (פומו) is the group's marketing subsidiary — Maor, 2026-12-01.
// Role/description come from i18n (roleKey/textKey) so they translate.
const ecosystemPartners: { name: string; nameEn: string; role?: string; description?: string; roleKey?: string; textKey?: string; url?: string; logo?: string; /** Padding inside the logo plate; tall or square marks need less than wide wordmarks. */ logoPad?: string }[] = [
  {
    name: 'FOMO (פומו)',
    nameEn: 'FOMO',
    roleKey: 'team.partner.fomo.role',
    textKey: 'team.partner.fomo.text',
    url: 'https://fomo7.co.il/',
    logo: '/images/partners/fomo.webp',
    logoPad: 'p-2.5',
  },
  {
    name: 'Firefly',
    nameEn: 'Firefly',
    roleKey: 'team.partner.firefly.role',
    textKey: 'team.partner.firefly.text',
    url: 'https://firefly-tec.com/',
    logo: '/images/partners/firefly.png',
    logoPad: 'p-3',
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
    logoPad: 'p-4',
    role: '\u05D9\u05D9\u05E2\u05D5\u05E5 \u05DE\u05E9\u05E4\u05D8\u05D9',
    description: '\u05DC\u05D9\u05D5\u05D5\u05D9 \u05DE\u05E9\u05E4\u05D8\u05D9 \u2014 \u05D4\u05E1\u05DB\u05DE\u05D9 \u05D4\u05E9\u05E7\u05E2\u05D4, IP \u05D5\u05E8\u05D2\u05D5\u05DC\u05E6\u05D9\u05D4.',
  },
  {
    name: '\u05D2\u05D5\u05E8\u05E0\u05D9\u05E6\u05E7\u05D9',
    nameEn: 'Gornitzky & Co.',
    url: 'https://www.gornitzky.co.il/',
    logo: '/images/partners/gornitzky.png',
    role: '\u05D9\u05D9\u05E2\u05D5\u05E5 \u05DE\u05E9\u05E4\u05D8\u05D9',
    description: '\u05D9\u05D9\u05E2\u05D5\u05E5 \u05DE\u05E9\u05E4\u05D8\u05D9 \u05D1\u05EA\u05D7\u05D5\u05DE\u05D9 \u05D8\u05DB\u05E0\u05D5\u05DC\u05D5\u05D2\u05D9\u05D4 \u05D5\u05D4\u05E1\u05DB\u05DE\u05D9\u05DD \u05DE\u05E1\u05D7\u05E8\u05D9\u05D9\u05DD.',
  },
  {
    name: '\u05D0\u05E4\u05E8\u05D9\u05E7\u05D4 \u05D9\u05E9\u05E8\u05D0\u05DC',
    nameEn: 'Africa Israel',
    url: 'https://res.afi-g.com/',
    logo: '/images/partners/africa-israel.png',
    role: '\u05E9\u05D5\u05EA\u05E3 \u05E2\u05E1\u05E7\u05D9',
    description: '\u05EA\u05E9\u05EA\u05D9\u05D5\u05EA, \u05E0\u05D3\u05DC"\u05DF \u05D5\u05E4\u05D9\u05EA\u05D5\u05D7 \u05E2\u05E1\u05E7\u05D9 \u05DC\u05E1\u05D8\u05D0\u05E8\u05D8\u05D0\u05E4\u05D9\u05DD.',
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
  const { t, dir } = useLanguage();
  const DirArrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <main id="main-content">
      {/* Hero */}
      <section className="relative bg-[#070b1e] py-20 md:py-28">
        <div className="absolute bottom-0 start-0 end-0 h-px bg-gradient-to-r from-transparent via-[#c8a951]/30 to-transparent" />
        <div className="container-corporate">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-white/40">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  {t('team.breadcrumb.home')}
                </Link>
              </li>
              <li>
                <span className="mx-2">/</span>
              </li>
              <li className="bg-gradient-to-r from-[#c8a951] to-[#e8d48b] bg-clip-text text-transparent">
                {t('team.breadcrumb.current')}
              </li>
            </ol>
          </nav>

          <h1 className="heading-display text-white mb-6">
            {t('team.hero.title1')}
            <br />
            <span className="bg-gradient-to-r from-[#c8a951] to-[#e8d48b] bg-clip-text text-transparent">
              {t('team.hero.title2')}
            </span>
          </h1>
          <p className="text-xl text-white/60 max-w-2xl leading-relaxed">
            {t('team.hero.text')}
          </p>
        </div>
      </section>

      {/* Alon Pinhas -- Founder Spotlight */}
      <section className="section-padding bg-[#070b1e] border-b border-white/[0.06]" aria-labelledby="founder-heading">
        <div className="container-corporate">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Star className="w-6 h-6 text-[#c8a951]" />
                <span className="text-sm font-semibold text-[#c8a951] uppercase tracking-wider">
                  {t('team.founder.tag')}
                </span>
              </div>
              <h2 id="founder-heading" className="heading-1 text-white mb-6">
                {t('team.founder.name')}
              </h2>
              <p className="body-large text-white/60 mb-6">
                {t('team.founder.bio')}
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {['Venture Building', 'MedTech', 'AI & IP Strategy', 'Startup Mentoring'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-[#c8a951]/10 text-[#c8a951] px-3 py-1.5 font-medium"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
              <a
                href="https://www.youtube.com/@WeCcelerate.Ltd1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-white/[0.05] border border-white/[0.06] text-white px-6 py-3 font-semibold hover:bg-white/[0.08] transition-colors"
              >
                <Youtube className="w-5 h-5 text-red-500" />
                {t('team.founder.watchContent')}
              </a>
            </div>

            <div className="relative">
              <div className="relative aspect-[3/4] max-w-sm mx-auto bg-white/[0.05] overflow-hidden">
                <Image
                  src="/images/team/alon-pinhas.jpg"
                  alt={`${t('team.founder.name')} — ${t('team.founder.tag')}`}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-4 -end-4 bg-gradient-to-r from-[#c8a951] to-[#e8d48b] px-6 py-3">
                <p className="text-sm font-bold text-[#070b1e]">{t('team.founder.tag')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advisory Board */}
      <section className="section-padding bg-[#0d1321]" aria-labelledby="advisory-heading">
        <div className="container-corporate">
          <div className="flex items-center gap-3 mb-2">
            <Award className="w-6 h-6 text-[#c8a951]" />
            <span className="text-sm font-semibold text-[#c8a951] uppercase tracking-wider">
              {t('team.advisory.tag')}
            </span>
          </div>
          <h2 id="advisory-heading" className="heading-1 text-white mb-4">
            {t('team.advisory.title')}
          </h2>
          <p className="body-large text-white/60 max-w-2xl mb-12">
            {t('team.advisory.text')}
          </p>
          <Link
            href="/services/medtech-leumit"
            className="inline-flex items-center gap-2 -mt-8 mb-12 text-sm font-semibold text-[#e8d48b] hover:text-[#c8a951]"
          >
            {t('team.advisory.link')}
            <DirArrow className="w-4 h-4" aria-hidden="true" />
          </Link>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {advisoryBoard.map((member) => (
              <article
                key={member.id}
                className="group"
                itemScope
                itemType="https://schema.org/Person"
              >
                <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-white/[0.05]">
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                      itemProp="image"
                    />
                  ) : (
                    <Monogram name={member.name} />
                  )}
                  {member.linkedin && (
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070b1e]/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 start-4 end-4">
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                          aria-label={`LinkedIn - ${member.name}`}
                        >
                          <Linkedin className="w-5 h-5 text-white" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-white" itemProp="name">
                  {member.name}
                </h3>
                <p className="text-sm text-[#c8a951] font-medium mb-2" itemProp="jobTitle">
                  {member.role}
                </p>
                <p className="text-sm text-white/60" itemProp="description">
                  {member.bio}
                </p>
                {member.credentials && (
                  <ul className="flex flex-wrap gap-2 mt-3">
                    {member.credentials.map((c) => (
                      <li key={c} className="text-xs bg-white/[0.05] text-white/50 px-2 py-1">
                        {c}
                      </li>
                    ))}
                  </ul>
                )}
                <meta itemProp="alternateName" content={member.nameEn} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Group Companies — FOMO and Firefly (Maor, 2026-12-01) */}
      <section className="section-padding bg-[#070b1e]" aria-labelledby="group-heading">
        <div className="container-corporate">
          <span className="text-sm font-semibold text-[#c8a951] uppercase tracking-wider">
            {t('team.group.tag')}
          </span>
          <h2 id="group-heading" className="heading-1 text-white mt-2 mb-4">
            {t('team.group.title')}
          </h2>
          <p className="body-large text-white/60 max-w-2xl mb-12">{t('team.group.text')}</p>

          <div className="space-y-10">
            {groupCompanies.map((co) => (
              <article
                key={co.key}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 md:p-10"
              >
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
                  <div className="max-w-2xl">
                    <h3 className="text-2xl font-bold text-white mb-3">{t(`team.group.${co.key}.title`)}</h3>
                    <p className="text-white/65 leading-relaxed">{t(`team.group.${co.key}.text`)}</p>
                  </div>
                  <a
                    href={co.url}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-2 shrink-0 font-semibold text-[#e8d48b] hover:text-[#c8a951]"
                  >
                    {t(`team.group.${co.key}.link`)}
                    <DirArrow className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
                <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
                  {co.people.map((p) => (
                    <li key={p.nameEn} className="text-center">
                      <div className="relative aspect-square w-full max-w-[150px] mx-auto mb-3 overflow-hidden rounded-full border border-white/10">
                        <Image src={p.image} alt={p.name} fill sizes="150px" className="object-cover" />
                      </div>
                      <p className="text-sm font-semibold text-white">{p.name}</p>
                      <p className="text-xs text-white/50 mt-1 leading-snug">{t(p.roleKey)}</p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Partners & Ecosystem */}
      <section className="section-padding bg-[#0d1321]" aria-labelledby="partners-heading">
        <div className="container-corporate">
          <div className="flex items-center gap-3 mb-2">
            <Briefcase className="w-6 h-6 text-[#c8a951]" />
            <span className="text-sm font-semibold text-[#c8a951] uppercase tracking-wider">
              {t('team.partners.tag')}
            </span>
          </div>
          <h2 id="partners-heading" className="heading-1 text-white mb-4">
            {t('team.partners.title')}
          </h2>
          <p className="body-large text-white/60 max-w-2xl mb-12">
            {t('team.partners.text')}
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ecosystemPartners.map((partner) => (
              <article
                key={partner.nameEn}
                className="border border-white/[0.06] bg-white/[0.03] p-8 hover:border-[#c8a951]/40 transition-colors"
              >
                {partner.logo && (
                  <div className="relative mb-6 h-28 w-full overflow-hidden bg-white">
                    <Image
                      src={partner.logo}
                      alt={`${partner.nameEn} logo`}
                      fill
                      sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 90vw"
                      className={`object-contain ${partner.logoPad ?? 'px-10 py-7'}`}
                    />
                  </div>
                )}
                <h3 className="text-lg font-semibold text-white mb-1">
                  {partner.url ? (
                    <a href={partner.url} target="_blank" rel="noopener" className="hover:text-[#e8d48b] transition-colors">
                      {partner.name}
                    </a>
                  ) : (
                    partner.name
                  )}
                </h3>
                <p className="text-xs font-medium text-[#c8a951] uppercase tracking-wider mb-3">
                  {partner.roleKey ? t(partner.roleKey) : partner.role}
                </p>
                <p className="text-sm text-white/60">{partner.textKey ? t(partner.textKey) : partner.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-[#050810] text-center">
        <div className="container-corporate">
          <h2 className="heading-1 text-white mb-6">{t('team.cta.title')}</h2>
          <p className="body-large text-white/40 max-w-xl mx-auto mb-10">
            {t('team.cta.text')}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#c8a951] to-[#e8d48b] text-[#070b1e] px-8 py-4 font-semibold hover:opacity-90 transition-colors"
          >
            {t('team.cta.contact')}
            <DirArrow className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
