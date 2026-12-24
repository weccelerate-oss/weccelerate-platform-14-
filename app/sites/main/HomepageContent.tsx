'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
} from 'lucide-react';

import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { StagePicker } from '@/components/sections/StagePicker';
import { ServiceEcosystem } from '@/components/sections/ServiceEcosystem';
import { VideoShowcase } from './VideoShowcase';
import { EventsShowcase } from './EventsShowcase';
import { SketchHome } from './SketchHome';
import { useLanguage } from '@/lib/i18n';

// =============================================================================
// TYPES
// =============================================================================

interface NewsItem {
  id: string;
  title: string;
  link?: string;
  urgencyLevel: string;
  createdAt: string;
  excerpt?: string;
  isPinned?: boolean;
  imageUrl?: string;
  source?: string;
}

interface EventItem {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  date: Date;
  time: string | null;
  city: string | null;
  category: string | null;
  imageUrl?: string | null;
}

interface VideoItem {
  id: string;
  title: string;
  description?: string;
  category: string;
  videoUrl: string;
  thumbnail?: string;
  duration?: number;
  speaker?: string;
  views?: number;
}

interface StoryItem {
  id: string;
  companyName: string;
  quote: string;
  quoteEn?: string;
  personName: string;
  personNameEn?: string;
  personRole?: string;
  personRoleEn?: string;
  personImage?: string;
  industry?: string;
  industryEn?: string;
  metrics?:
    | Array<{ label: string; labelEn?: string; value: string; valueEn?: string }>
    | { items: Array<{ label: string; labelEn?: string; value: string; valueEn?: string }> };
}

interface HomepageContentProps {
  news: NewsItem[];
  events: EventItem[];
  videos: VideoItem[];
  stories: StoryItem[];
}

// =============================================================================
// PARTNERS DATA
// =============================================================================

const partnersLogos = [
  { name: 'Leumit WeCcelerate', logo: '/images/logos/leumit-weccelerate-logo.png' },
  { name: 'Leumit Health Services', logo: '/images/logos/leumit-logo.png' },
  { name: 'Herzog Fox Neeman', logo: '/images/logos/herzog-logo.png' },
  { name: 'Israel Innovation Authority', logo: '/images/logos/harashut-logo.png' },
  { name: 'Jerusalem Development Authority', logo: '/images/logos/jerusalem-development-authority.png' },
  { name: 'Har Hotzvim', logo: '/images/logos/har-hozvim-logo.png' },
];

// =============================================================================
// ALUMNI / PORTFOLIO DATA
// Ventures that grew with WeCcelerate and are now established in their industry.
// Logos are normalized into uniform-height tiles; each tile links to the site.
// =============================================================================

// `imgH` is tuned per logo so that visually different shapes (tall shields,
// long wordmarks, square app icons) read at a balanced optical size inside the
// shared white plate. This hand-tuning is what makes the wall feel "uniform".
const alumniCompanies = [
  {
    name: 'BlueHawkEye',
    logo: '/images/portfolio/bluehawkeye.png',
    url: 'https://www.bluehawkeye.com/',
    category: 'ביטחון וסייבר',
    categoryEn: 'Defense & Security',
    imgH: 'h-12 sm:h-16', // square shield → tall
  },
  {
    name: 'Symbiosis',
    logo: '/images/portfolio/symbiosis.svg',
    url: 'https://symbiosis-cm.com/',
    category: 'הלת׳-טק וביו-טק',
    categoryEn: 'HealthTech & BioTech',
    imgH: 'h-7 sm:h-9', // wide single-line wordmark
  },
  {
    name: 'Nikita',
    logo: '/images/portfolio/nikita.png',
    url: 'https://nikita.green/',
    category: 'גרין-טק',
    categoryEn: 'GreenTech',
    imgH: 'h-6 sm:h-8', // very wide wordmark
  },
  {
    name: 'Job2Day',
    logo: '/images/portfolio/job2day.png',
    url: 'https://job2day.co.il/',
    category: 'HR-טק',
    categoryEn: 'HRTech',
    imgH: 'h-6 sm:h-8', // very wide wordmark
  },
  {
    name: '4Model',
    logo: '/images/portfolio/4model.png',
    url: 'https://4model.co.il/en/',
    category: 'נדל״ן-טק',
    categoryEn: 'PropTech',
    imgH: 'h-11 sm:h-14', // two-line lockup
  },
  {
    name: 'Ububl',
    logo: '/images/portfolio/ububl.svg',
    url: 'https://ububl.co.il/',
    category: 'טכנולוגיית צרכן',
    categoryEn: 'Consumer Tech',
    imgH: 'h-9 sm:h-12', // compact wordmark
  },
  {
    name: 'Paytag',
    logo: '/images/portfolio/paytag.png',
    url: 'https://www.calcalistech.com/ctechnews/article/5i583v2fg',
    category: 'קמעונאות-טק',
    categoryEn: 'Retail Tech',
    imgH: 'h-7 sm:h-9', // tight-cropped wordmark
  },
  {
    name: 'SafarWay',
    logo: '/images/portfolio/safarway.webp',
    url: 'https://play.google.com/store/apps/details?id=com.safarway.app',
    category: 'תיירות-טק',
    categoryEn: 'Travel Tech',
    imgH: 'h-12 sm:h-14', // square app icon
  },
  {
    name: 'Inhalimed',
    logo: '/images/portfolio/inhalimed.png',
    url: 'https://www.inhalimed.com/',
    category: 'מד-טק',
    categoryEn: 'MedTech',
    imgH: 'h-11 sm:h-14', // wordmark + particle graphic
  },
];

// =============================================================================
// MAIN COMPONENT
// =============================================================================

/** Short quotes that talk about the people, not about results. Shown verbatim. */
function sketchQuotes(stories: StoryItem[], lang: 'he' | 'en') {
  const en = lang === 'en';
  return stories
    .filter((s) => s.quote.length < 260 && !/\d|השקעה|גיוס|לקוחות משלמים/.test(s.quote))
    .filter((s) => !en || s.quoteEn)
    .slice(0, 4)
    .map((s) => ({ id: s.id, quote: ((en && s.quoteEn) || s.quote).trim(), by: (en ? [s.personNameEn ?? s.personName, s.personRoleEn] : [s.personName, s.personRole]).filter(Boolean).join(', ') }));
}

export function HomepageContent({ news, events, videos, stories }: HomepageContentProps) {
  const { lang } = useLanguage();
  return (
    <main id="main-content">
      <SketchHome key={lang} lang={lang} quotes={sketchQuotes(stories, lang)} picker={<StagePicker />}>
        {/* the class names set the order on phones; sk-later sections are for larger screens (sketch-home.css) */}
        <div className="sk-services"><ServiceEcosystem /></div>
        <div className="sk-partners"><PartnersSection /></div>
        <div className="sk-later"><VideosSection videos={videos} /></div>
        <div className="sk-alumni"><AlumniSection /></div>
        <div className="sk-later"><PressSection articles={news} /><NewsSection events={events} /></div>
      </SketchHome>
    </main>
  );
}

// =============================================================================
// PARTNERS
// =============================================================================

function PartnersSection() {
  const { t } = useLanguage();

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      {/* Dark background matching the logo images */}
      <div className="absolute inset-0 bg-page" />

      {/* Subtle top/bottom gold accent lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-fg/15 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-fg/15 to-transparent" />

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-accent/12 rounded-full blur-[150px] pointer-events-none" />

      <div className="container-corporate relative z-10">
        <ScrollReveal variant="blur">
          {/* Section heading */}
          <p className="text-center text-mark text-xs sm:text-sm font-semibold mb-14">
            {t('sections.partners')}
          </p>

          {/* Logo grid — responsive: 2 cols mobile, 3 cols tablet, 6 cols desktop */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 max-w-6xl mx-auto">
            {partnersLogos.map((partner, i) => (
              <div
                key={partner.name}
                className="group relative flex items-center justify-center rounded-sm overflow-hidden cursor-default transition-all duration-300 ease-in-out hover:scale-[1.05]"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {/* Hover glow effect */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-sm"
                  style={{
                    boxShadow: 'inset 0 0 30px rgba(255,196,46,0.08), 0 0 40px rgba(255,196,46,0.06)',
                  }}
                />

                {/* Logo image — dark bg blends seamlessly */}
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={280}
                  height={160}
                  className="relative w-full h-auto object-contain rounded-sm brightness-90 group-hover:brightness-110 transition-all duration-300 ease-in-out"
                />
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// =============================================================================
// VIDEOS SECTION
// =============================================================================

function VideosSection({ videos }: { videos: VideoItem[] }) {
  const { t } = useLanguage();

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-page via-panel to-page" />
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-accent/12 rounded-full blur-[150px] pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-600/[0.04] rounded-full blur-[120px] pointer-events-none" aria-hidden="true" />

      <div className="container-corporate relative z-10">
        <ScrollReveal variant="right">
          <div className="mb-14 sm:mb-16">
            <p className="text-mark text-sm font-semibold mb-4">
              {t('sections.videos.tag')}
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-fg tracking-tight">
              {t('sections.videos.title')}
            </h2>
          </div>
        </ScrollReveal>
        <ScrollReveal variant="scale">
          <VideoShowcase videos={videos} />
        </ScrollReveal>
      </div>
    </section>
  );
}

// =============================================================================
// ALUMNI / PORTFOLIO — companies that grew with us
// =============================================================================

function AlumniSection() {
  const { t, lang } = useLanguage();

  return (
    <section className="relative py-20 sm:py-32 overflow-hidden">
      {/* Background — same deep navy family as neighbouring sections */}
      <div className="absolute inset-0 bg-gradient-to-b from-page via-panel to-page" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-fg/15 to-transparent" />
      {/* Ambient gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-accent/12 rounded-full blur-[160px] pointer-events-none" aria-hidden="true" />

      <div className="container-corporate relative z-10">
        <ScrollReveal variant="blur">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-mark text-xs sm:text-sm font-semibold mb-3 sm:mb-4">
              {t('sections.portfolio.tag')}
            </p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-fg tracking-tight mb-4 sm:mb-5 px-2">
              {t('sections.portfolio.title')}
            </h2>
            <p className="text-sm sm:text-lg text-fg/75 max-w-2xl mx-auto leading-relaxed px-2">
              {t('sections.portfolio.subtitle')}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5 max-w-5xl mx-auto [&>*:last-child]:max-sm:col-span-2">
          {alumniCompanies.map((company, i) => {
            const category = lang === 'en' ? company.categoryEn : company.category;
            return (
              <ScrollReveal key={company.name} delay={i * 60} variant="scale">
                <a
                  href={company.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${company.name} — ${t('sections.portfolio.visit')}`}
                  style={{ ['--sheen-delay' as string]: `${i * 0.45}s` } as React.CSSProperties}
                  className="alumni-card group relative flex h-full flex-col gap-3 sm:gap-4 rounded-sm border border-fg/15 bg-fg/[0.03] p-3 sm:p-5 transition-all duration-500 hover:-translate-y-1.5 hover:border-mark/50 hover:bg-fg/[0.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-mark/60"
                >
                  {/* Logo plate — uniform white chip; soft gold glow blooms on hover */}
                  <div className="relative">
                    <div
                      className="absolute -inset-2 rounded-sm opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 pointer-events-none"
                      style={{ background: 'none' }}
                      aria-hidden="true"
                    />
                    <div className="alumni-plate relative flex h-[4.5rem] sm:h-24 w-full items-center justify-center rounded-sm bg-white px-3 sm:px-4 ring-1 ring-black/[0.04] shadow-sm overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={company.logo}
                        alt={`${company.name} logo`}
                        loading="lazy"
                        className={`${company.imgH} w-auto max-w-[90%] object-contain transition-transform duration-500 group-hover:scale-[1.06]`}
                      />
                    </div>
                  </div>

                  {/* Company name + category + hover arrow */}
                  <div className="flex items-center justify-between gap-2 px-0.5">
                    <div className="min-w-0">
                      <p className="truncate text-fg font-bold text-sm sm:text-base leading-tight group-hover:text-mark transition-colors duration-300" dir="ltr">
                        {company.name}
                      </p>
                      <span className="mt-1 inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-medium text-mark">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent/100 flex-shrink-0" aria-hidden="true" />
                        <span className="truncate">{category}</span>
                      </span>
                    </div>
                    <span
                      className="flex-shrink-0 text-fg/65 transition-all duration-300 opacity-60 sm:opacity-0 group-hover:opacity-100 group-hover:text-mark rtl:rotate-[-90deg]"
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                  </div>

                  {/* Bottom gold underline on hover */}
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-fg/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />
                </a>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// PRESS COVERAGE
// =============================================================================

function PressSection({ articles }: { articles: NewsItem[] }) {
  const { t, lang, dir } = useLanguage();
  const pressArticles = articles.filter(a => a.imageUrl && a.link);
  const [showAll, setShowAll] = useState(false);
  const INITIAL_COUNT = 3;

  if (pressArticles.length === 0) return null;

  const visibleArticles = showAll ? pressArticles : pressArticles.slice(0, INITIAL_COUNT);
  const hasMore = pressArticles.length > INITIAL_COUNT;

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString(lang === 'he' ? 'he-IL' : 'en-US', { year: 'numeric', month: 'short' });
  };

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-page via-panel to-page" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-fg/15 to-transparent" />

      <div className="container-corporate relative z-10">
        <ScrollReveal variant="right">
          <div className="mb-12 sm:mb-16">
            <p className="text-mark text-sm font-semibold mb-4">
              {t('sections.press.tag')}
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-fg tracking-tight">
              {t('sections.press.title')}
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleArticles.map((article, idx) => (
            <ScrollReveal key={article.id} delay={idx * 80} variant="scale">
              <a href={article.link} target="_blank" rel="noopener noreferrer" className="group block h-full">
                <div className="relative h-full rounded-sm border border-fg/15 overflow-hidden bg-fg/[0.03] hover:bg-fg/[0.03] hover:border-fg/15 transition-all duration-500">
                  <div className="relative aspect-[16/9] overflow-hidden bg-page">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-page via-transparent to-transparent opacity-60" />
                    {article.source && (
                      <div className="absolute top-3 end-3">
                        <span className="inline-flex items-center gap-1.5 bg-black/60 backdrop-blur-sm border border-white/10 text-white/90 text-xs font-medium px-3 py-1.5 rounded-full">
                          {article.source}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-5 sm:p-6">
                    <p className="text-fg/65 text-xs font-medium mb-2">{formatDate(article.createdAt)}</p>
                    <h3 className="text-fg font-bold text-base sm:text-lg leading-snug mb-3 line-clamp-2 group-hover:text-mark transition-colors duration-300">
                      {article.title}
                    </h3>
                    {article.excerpt && (
                      <p className="text-fg/75 text-sm leading-relaxed line-clamp-2 mb-4">{article.excerpt}</p>
                    )}
                    <span className="inline-flex items-center gap-1.5 text-mark text-sm font-semibold group-hover:text-mark transition-colors">
                      {t('sections.press.readMore')}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-fg/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>

        {hasMore && !showAll && (
          <div className="text-center mt-10">
            <button
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 border border-fg/30 text-fg/85 px-8 py-3 font-medium hover:bg-fg/[0.04] hover:border-fg/30 transition-all rounded-sm"
            >
              {t('sections.press.showMore')}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

// =============================================================================
// NEWS / EVENTS
// =============================================================================

function NewsSection({ events }: { events: EventItem[] }) {
  const { t, dir } = useLanguage();
  const DirArrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-page to-panel" />
      <div className="container-corporate relative z-10">
        <ScrollReveal variant="right">
          <div className="flex items-end justify-between mb-12 sm:mb-16">
            <div>
              <p className="text-mark text-sm font-semibold mb-4">
                {t('sections.events.tag')}
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-fg tracking-tight">
                {t('sections.events.title')}
              </h2>
            </div>
            <Link
              href="/events"
              className="hidden md:inline-flex items-center gap-2 text-mark text-sm font-semibold hover:text-mark transition-colors group"
            >
              {t('sections.events.all')}
              <DirArrow className={`w-4 h-4 transition-transform ${dir === 'rtl' ? 'group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'}`} />
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="scale">
          <EventsShowcase events={events} />
        </ScrollReveal>

        <div className="md:hidden text-center mt-8">
          <Link href="/events" className="inline-flex items-center gap-2 text-mark font-semibold text-sm">
            {t('sections.events.allMobile')}
            <DirArrow className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

