'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,

  Quote,
  ExternalLink,
} from 'lucide-react';

import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { LiveTicker } from '@/components/ui';
import { StagePicker } from '@/components/sections/StagePicker';
import { ServiceEcosystem } from '@/components/sections/ServiceEcosystem';
import { VideoShowcase } from './VideoShowcase';
import { EventsShowcase } from './EventsShowcase';
import { AutoScrollCarousel } from './AutoScrollCarousel';
import { HeroBackground } from './HeroVideo';
import { SketchHome } from './SketchHome';
import { NavigationButtons, LocationMap } from '@/components/ui/NavigationButtons';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { useLanguage } from '@/lib/i18n';
import { LeadFormSection } from '@/components/forms/LeadFormSection';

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
function sketchQuotes(stories: StoryItem[]) {
  return stories
    .filter((s) => s.quote.length < 260 && !/\d|השקעה|גיוס|לקוחות משלמים/.test(s.quote))
    .slice(0, 4)
    .map((s) => ({ id: s.id, quote: s.quote.trim(), by: [s.personName, s.personRole].filter(Boolean).join(', ') }));
}

export function HomepageContent({ news, events, videos, stories }: HomepageContentProps) {
  const { lang } = useLanguage();
  if (lang === 'he') {
    return (
      <main id="main-content">
        <SketchHome quotes={sketchQuotes(stories)} picker={<StagePicker />}>
          <ServiceEcosystem />
          <PartnersSection />
          <VideosSection videos={videos} />
          <AlumniSection />
          <PressSection articles={news} />
          <NewsSection events={events} />
        </SketchHome>
      </main>
    );
  }

  return (
    <div className="bg-[#070b1e] min-h-screen">
      <LiveTicker updates={news.map((n) => ({ ...n, urgencyLevel: (n.urgencyLevel?.toLowerCase?.() ?? 'normal') as 'normal' | 'important' | 'urgent' | 'breaking' }))} speed={4} pauseOnHover={true} />

      <main id="main-content">
        <HeroSection />
        <StagePicker />
        <ServiceEcosystem />
        <PartnersSection />
        <VideosSection videos={videos} />
        <TestimonialsSection stories={stories} />
        <AlumniSection />
        <PressSection articles={news} />
        <NewsSection events={events} />
        <LeadFormSection formType="home_cta" />
        <CTASection />
      </main>
    </div>
  );
}

// =============================================================================
// HERO SECTION
// =============================================================================

function HeroSection() {
  const { t, dir } = useLanguage();
  const DirArrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      <HeroBackground />

      {/* Light overlay only at top for navbar readability */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0a0e27]/80 to-transparent pointer-events-none z-[2]" aria-hidden="true" />
      {/* Bottom gradient where text sits */}
      <div className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-[#050810] via-[#050810]/90 to-transparent pointer-events-none z-[2]" aria-hidden="true" />
      {/* Extra mobile overlay behind text area for readability */}
      <div className="absolute inset-0 bg-[#050810]/40 md:bg-transparent pointer-events-none z-[2]" aria-hidden="true" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c8a951]/30 to-transparent z-[3]" aria-hidden="true" />

      {/* Spacer — none on mobile (text starts near top), flex on desktop for video */}
      <div className="hidden md:block md:flex-1" />

      {/* Text content — top on mobile, bottom on desktop */}
      <div className="relative z-10 container-corporate w-full pt-16 pb-8 md:pt-8 md:pb-24">
        {/* Mobile: centered. Desktop: right in RTL, left in LTR — away from video center */}
        <div className="max-w-3xl mx-auto text-center md:mx-0 md:me-auto md:text-start md:max-w-lg lg:max-w-xl">
          <div className="hero-fade-in inline-flex items-center gap-3 bg-white/[0.06] backdrop-blur-md border border-white/[0.10] rounded-full px-5 py-2.5 mb-6">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c8a951] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#c8a951]" />
            </span>
            <span className="text-white/70 text-sm font-medium tracking-wide">
              {t('hero.badge')}
            </span>
          </div>

          <h1
            data-speakable
            className="hero-fade-in-delay-1 text-3xl sm:text-4xl md:text-[2.5rem] lg:text-5xl font-bold tracking-tight mb-4 leading-[1.15]"
            style={{ textShadow: '0 2px 24px rgba(0,0,0,0.7)' }}
          >
            <span className="bg-gradient-to-r from-[#e8d48b] to-[#c8a951] bg-clip-text text-transparent" dir="ltr">{t('hero.title1')}</span>
            <br />
            <span className="text-white">{t('hero.title2')}</span>
            <br />
            <span className="text-white/95">{t('hero.title3')}</span>
            <br />
            <span className="text-white/95">{t('hero.title4')}</span>
          </h1>

          <p
            data-speakable
            className="hero-fade-in-delay-2 text-base sm:text-lg md:text-base lg:text-lg text-white/70 mb-8 max-w-xl leading-relaxed"
            style={{ textShadow: '0 1px 12px rgba(0,0,0,0.5)' }}
          >
            {t('hero.subtitle.prefix')}{' '}
            <span className="text-white/85">{t('hero.subtitle.tech')}</span>,{' '}
            <span className="text-white/85">{t('hero.subtitle.capital')}</span>{' '}
            {dir === 'rtl' ? 'ו' : '& '}
            <span className="text-white/85">{t('hero.subtitle.partnerships')}</span>.
          </p>

          <div className="hero-fade-in-delay-3 flex flex-col sm:flex-row gap-4 items-center md:items-start justify-center md:justify-start">
            <Link
              href="/services"
              className="group inline-flex items-center gap-3 bg-gradient-to-r from-[#c8a951] to-[#e8d48b] text-[#070b1e] px-8 py-4 md:px-9 md:py-4 text-base font-bold gold-glow hover:scale-[1.03] transition-all duration-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#c8a951] focus:ring-offset-2 focus:ring-offset-[#050810]"
            >
              {t('hero.cta1')}
              <DirArrow className={`w-5 h-5 transition-transform ${dir === 'rtl' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 hero-fade-in-delay-4 z-10" aria-hidden="true">
        <span className="text-white/25 text-[11px] tracking-[0.25em] uppercase">{t('hero.scroll')}</span>
        <div className="w-px h-8 bg-white/[0.08] relative overflow-hidden rounded-full">
          <div className="absolute inset-0 bg-gradient-to-b from-[#c8a951] to-transparent animate-scroll-line" />
        </div>
      </div>
    </section>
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
      <div className="absolute inset-0 bg-[#0a0a0a]" />

      {/* Subtle top/bottom gold accent lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c8a951]/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c8a951]/20 to-transparent" />

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#c8a951]/[0.03] rounded-full blur-[150px] pointer-events-none" />

      <div className="container-corporate relative z-10">
        <ScrollReveal variant="blur">
          {/* Section heading */}
          <p className="text-center text-[#c8a951]/70 text-xs sm:text-sm font-semibold uppercase tracking-[0.3em] mb-14">
            {t('sections.partners')}
          </p>

          {/* Logo grid — responsive: 2 cols mobile, 3 cols tablet, 6 cols desktop */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 max-w-6xl mx-auto">
            {partnersLogos.map((partner, i) => (
              <div
                key={partner.name}
                className="group relative flex items-center justify-center rounded-xl overflow-hidden cursor-default transition-all duration-300 ease-in-out hover:scale-[1.05]"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {/* Hover glow effect */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl"
                  style={{
                    boxShadow: 'inset 0 0 30px rgba(200,169,81,0.08), 0 0 40px rgba(200,169,81,0.06)',
                  }}
                />

                {/* Logo image — dark bg blends seamlessly */}
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={280}
                  height={160}
                  className="relative w-full h-auto object-contain rounded-xl brightness-90 group-hover:brightness-110 transition-all duration-300 ease-in-out"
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
      <div className="absolute inset-0 bg-gradient-to-b from-[#070b1e] via-[#0d1321] to-[#070b1e]" />
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#c8a951]/[0.03] rounded-full blur-[150px] pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-600/[0.04] rounded-full blur-[120px] pointer-events-none" aria-hidden="true" />

      <div className="container-corporate relative z-10">
        <ScrollReveal variant="right">
          <div className="mb-14 sm:mb-16">
            <p className="text-gold-500 text-sm font-semibold uppercase tracking-[0.2em] mb-4">
              {t('sections.videos.tag')}
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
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
// TESTIMONIALS
// =============================================================================

function TestimonialsSection({ stories }: { stories: StoryItem[] }) {
  const { t, lang } = useLanguage();
  const pick = (he: string | undefined, en: string | undefined) =>
    lang === 'en' && en && en.trim() ? en : he;

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#070b1e] via-[#0a1025] to-[#070b1e]" />
      <div className="container-corporate relative z-10">
        <ScrollReveal variant="left">
          <div className="text-center mb-16">
            <p className="text-gold-500 text-sm font-semibold uppercase tracking-[0.2em] mb-4">
              {t('sections.testimonials.tag')}
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              {t('sections.testimonials.title')}
            </h2>
          </div>
        </ScrollReveal>

        <AutoScrollCarousel speed={30}>
          {stories.map((story) => {
            const metrics = Array.isArray(story.metrics)
              ? story.metrics
              : story.metrics && 'items' in story.metrics
                ? story.metrics.items
                : [];
            const displayName = pick(story.personName, story.personNameEn) ?? '';
            const displayRole = pick(story.personRole, story.personRoleEn);
            const displayIndustry = pick(story.industry, story.industryEn);
            return (
              <div key={story.id} className="glass-card p-8 w-[300px] sm:w-[400px] flex-shrink-0 snap-center">
                <Quote className="w-8 h-8 text-gold-500/30 mb-4" />
                <p className="text-white/70 text-sm leading-relaxed mb-6 line-clamp-4">
                  &ldquo;{pick(story.quote, story.quoteEn)}&rdquo;
                </p>
                {metrics.length > 0 && (
                  <div className="flex gap-4 mb-6 pb-6 border-b border-white/5">
                    {metrics.slice(0, 3).map((m) => (
                      <div key={m.label}>
                        <p className="text-lg font-bold text-gold-400" dir="ltr">{pick(m.value, m.valueEn)}</p>
                        <p className="text-xs text-white/60">{pick(m.label, m.labelEn)}</p>
                      </div>
                    ))}
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#c8a951]/25 to-[#e8d48b]/10 border border-[#c8a951]/30 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#c8a951] font-bold text-xs">
                      {displayName.split(' ').map((w: string) => w[0]).join('').slice(0, 2)}
                    </span>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{displayName}</p>
                    <p className="text-white/60 text-xs">
                      {displayRole} · {story.companyName}
                    </p>
                  </div>
                </div>
                {displayIndustry && (
                  <div className="mt-4">
                    <span className="inline-block bg-white/5 text-white/60 text-xs px-3 py-1 rounded-full">
                      {displayIndustry}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </AutoScrollCarousel>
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
      <div className="absolute inset-0 bg-gradient-to-b from-[#070b1e] via-[#0d1321] to-[#070b1e]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
      {/* Ambient gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#c8a951]/[0.04] rounded-full blur-[160px] pointer-events-none" aria-hidden="true" />

      <div className="container-corporate relative z-10">
        <ScrollReveal variant="blur">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-gold-500 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] mb-3 sm:mb-4">
              {t('sections.portfolio.tag')}
            </p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4 sm:mb-5 px-2">
              {t('sections.portfolio.title')}
            </h2>
            <p className="text-sm sm:text-lg text-white/60 max-w-2xl mx-auto leading-relaxed px-2">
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
                  className="alumni-card group relative flex h-full flex-col gap-3 sm:gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3 sm:p-5 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#c8a951]/50 hover:bg-white/[0.05] hover:shadow-[0_24px_60px_-20px_rgba(200,169,81,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c8a951]/60"
                >
                  {/* Logo plate — uniform white chip; soft gold glow blooms on hover */}
                  <div className="relative">
                    <div
                      className="absolute -inset-2 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 pointer-events-none"
                      style={{ background: 'radial-gradient(circle, rgba(200,169,81,0.18), transparent 70%)' }}
                      aria-hidden="true"
                    />
                    <div className="alumni-plate relative flex h-[4.5rem] sm:h-24 w-full items-center justify-center rounded-xl bg-white px-3 sm:px-4 ring-1 ring-black/[0.04] shadow-sm overflow-hidden">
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
                      <p className="truncate text-white font-bold text-sm sm:text-base leading-tight group-hover:text-gold-300 transition-colors duration-300" dir="ltr">
                        {company.name}
                      </p>
                      <span className="mt-1 inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-medium text-[#c8a951]/85">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#c8a951]/70 flex-shrink-0" aria-hidden="true" />
                        <span className="truncate">{category}</span>
                      </span>
                    </div>
                    <span
                      className="flex-shrink-0 text-white/25 transition-all duration-300 opacity-60 sm:opacity-0 group-hover:opacity-100 group-hover:text-[#c8a951] rtl:rotate-[-90deg]"
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                  </div>

                  {/* Bottom gold underline on hover */}
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />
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
      <div className="absolute inset-0 bg-gradient-to-b from-[#070b1e] via-[#0d1321] to-[#070b1e]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div className="container-corporate relative z-10">
        <ScrollReveal variant="right">
          <div className="mb-12 sm:mb-16">
            <p className="text-gold-500 text-sm font-semibold uppercase tracking-[0.2em] mb-4">
              {t('sections.press.tag')}
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              {t('sections.press.title')}
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleArticles.map((article, idx) => (
            <ScrollReveal key={article.id} delay={idx * 80} variant="scale">
              <a href={article.link} target="_blank" rel="noopener noreferrer" className="group block h-full">
                <div className="relative h-full rounded-2xl border border-white/[0.06] overflow-hidden bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all duration-500">
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#0a0f1e]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-transparent to-transparent opacity-60" />
                    {article.source && (
                      <div className="absolute top-3 end-3">
                        <span className="inline-flex items-center gap-1.5 bg-black/60 backdrop-blur-sm border border-white/10 text-white/90 text-xs font-medium px-3 py-1.5 rounded-full">
                          {article.source}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-5 sm:p-6">
                    <p className="text-white/40 text-xs font-medium mb-2">{formatDate(article.createdAt)}</p>
                    <h3 className="text-white font-bold text-base sm:text-lg leading-snug mb-3 line-clamp-2 group-hover:text-gold-300 transition-colors duration-300">
                      {article.title}
                    </h3>
                    {article.excerpt && (
                      <p className="text-white/50 text-sm leading-relaxed line-clamp-2 mb-4">{article.excerpt}</p>
                    )}
                    <span className="inline-flex items-center gap-1.5 text-gold-400 text-sm font-semibold group-hover:text-gold-300 transition-colors">
                      {t('sections.press.readMore')}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>

        {hasMore && !showAll && (
          <div className="text-center mt-10">
            <button
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 border border-white/20 text-white/70 px-8 py-3 font-medium hover:bg-white/5 hover:border-white/30 transition-all rounded-sm"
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
      <div className="absolute inset-0 bg-gradient-to-b from-[#070b1e] to-[#0d1321]" />
      <div className="container-corporate relative z-10">
        <ScrollReveal variant="right">
          <div className="flex items-end justify-between mb-12 sm:mb-16">
            <div>
              <p className="text-gold-500 text-sm font-semibold uppercase tracking-[0.2em] mb-4">
                {t('sections.events.tag')}
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
                {t('sections.events.title')}
              </h2>
            </div>
            <Link
              href="/events"
              className="hidden md:inline-flex items-center gap-2 text-gold-400 text-sm font-semibold hover:text-gold-300 transition-colors group"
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
          <Link href="/events" className="inline-flex items-center gap-2 text-gold-400 font-semibold text-sm">
            {t('sections.events.allMobile')}
            <DirArrow className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// CTA SECTION
// =============================================================================

function CTASection() {
  const { t, dir } = useLanguage();
  const DirArrow = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d1321] to-[#070b1e]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gold-500/[0.04] rounded-full blur-[120px] pointer-events-none" />

      <div className="container-corporate relative z-10 text-center">
        <ScrollReveal variant="blur">
          <p className="text-gold-500 text-sm font-semibold uppercase tracking-[0.2em] mb-6">
            {t('sections.cta.tag')}
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            {t('sections.cta.title1')}
            <br />
            <span className="text-gold-gradient">{t('sections.cta.title2')}</span>
          </h2>

          <p className="text-lg text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed">
            {t('sections.cta.subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link
              href="/contact?source=apply"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-[#c8a951] to-[#e8d48b] text-[#070b1e] px-8 py-4 text-lg font-bold gold-glow hover:scale-[1.03] transition-all duration-300 rounded-sm"
            >
              {t('sections.cta.apply')}
              <DirArrow className="w-5 h-5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-white/20 text-white/70 px-8 py-4 font-medium hover:bg-white/5 hover:border-white/30 transition-all rounded-sm"
            >
              {t('sections.cta.contact')}
            </Link>
          </div>

          <div className="mb-16">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 text-gold-400/70 hover:text-gold-400 text-sm font-medium transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              {t('sections.cta.portalLogin')}
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 text-white/60 text-sm">
            <TrackedLink
              trackAction="click.phone"
              trackMeta={{ location: 'homepage-cta' }}
              href="tel:+972555647538"
              className="flex items-center gap-2 hover:text-white/80 transition-colors"
              aria-label={`${t('sections.cta.call')}: 055-564-7538`}
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span dir="ltr">055-564-7538</span>
            </TrackedLink>
            <TrackedLink
              trackAction="click.email"
              trackMeta={{ location: 'homepage-cta' }}
              href="mailto:info@weccelerate.co.il"
              className="flex items-center gap-2 hover:text-white/80 transition-colors"
              aria-label={`${t('sections.cta.email')}: info@weccelerate.co.il`}
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span dir="ltr">info@weccelerate.co.il</span>
            </TrackedLink>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>{t('footer.address')}</span>
            </span>
            <NavigationButtons variant="dark" size="sm" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
