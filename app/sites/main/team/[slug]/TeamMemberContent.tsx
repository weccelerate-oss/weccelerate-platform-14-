'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Linkedin } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import type { TeamPerson } from '@/lib/seo/founders';

// =============================================================================
// PROPS
// =============================================================================
// page.tsx (server) fetches the member + related content and passes plain,
// serializable data down. All static UI chrome is translated via t('team.*');
// stored member fields prefer their English variant in EN locale, else fall
// back to Hebrew (we never invent translations for stored bios/names).

export interface RelatedGuide {
  slug: string;
  h1: string;
  metaDescription: string;
}

export interface RelatedPress {
  id: string;
  /** Hebrew (or fallback) outlet name. */
  outletName: string;
  /** English outlet name. */
  outletNameEn: string;
  /** ISO date string — formatted per-locale on the client. */
  date: string;
  title: string;
  excerpt?: string;
  url?: string;
  /** Clipping of the article, under /images/press/. */
  image?: string;
}

interface TeamMemberContentProps {
  person: TeamPerson;
  expertGuides: RelatedGuide[];
  personPress: RelatedPress[];
}

export default function TeamMemberContent({
  person,
  expertGuides,
  personPress,
}: TeamMemberContentProps) {
  const { t, lang } = useLanguage();

  // Prefer stored English fields in EN locale, fall back to Hebrew.
  const en = lang === 'en';
  const name = en && person.nameEn ? person.nameEn : person.name;
  const role = en && person.roleEn ? person.roleEn : person.role;
  const bio = en && person.bioEn ? person.bioEn : person.bio;

  const imageAlt = t('team.image.alt')
    .replace('{name}', name)
    .replace('{role}', role);

  return (
    <main className="min-h-screen bg-page" id="main-content">
      <article className="mx-auto max-w-4xl px-4 py-12 md:py-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-fg/75">
          <Link href="/" className="transition-colors hover:text-mark">{t('team.breadcrumb.home')}</Link>
          <span className="mx-2">›</span>
          <Link href="/team" className="transition-colors hover:text-mark">{t('team.breadcrumb.team')}</Link>
          <span className="mx-2">›</span>
          <span aria-current="page" className="text-fg">{name}</span>
        </nav>

        {/* Hero */}
        <header className="mb-12 grid gap-8 border-b border-fg/15 pb-12 md:grid-cols-[auto_1fr] md:items-center">
          <div className="relative h-44 w-44 flex-shrink-0 overflow-hidden border border-fg/15 bg-fg/[0.04] md:h-56 md:w-56">
            <Image
              src={person.image}
              alt={imageAlt}
              fill
              priority
              sizes="(min-width: 768px) 448px, 352px"
              quality={90}
              className="object-cover"
            />
          </div>
          <div>
            <h1 className="heading-1 mb-2 text-fg">
              {name}
            </h1>
            <p className="mb-1 text-lg font-semibold text-mark">{role}</p>
            <p className="mb-5 text-sm text-fg/75">
              {person.nameEn} · {person.roleEn}
            </p>
            <div className="flex flex-wrap gap-2">
              {(person.credentials ?? []).map((c) => (
                <span
                  key={c}
                  className="bg-accent/22 px-3 py-1.5 text-xs font-medium text-mark"
                >
                  {c}
                </span>
              ))}
            </div>
            {person.linkedin && (
              <a
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} — LinkedIn`}
                title="LinkedIn"
                className="mt-6 inline-flex h-11 w-11 items-center justify-center bg-[#0a66c2] text-white transition-opacity hover:opacity-85"
              >
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>
            )}
          </div>
        </header>

        {/* Bio */}
        <section className="mb-12">
          <h2 className="heading-3 mb-4 text-fg">{t('team.bio.title')}</h2>
          <p data-speakable className="body-large text-fg/75">
            {bio}
          </p>
        </section>

        {/* Expert in / contributing to */}
        {expertGuides.length > 0 && (
          <section className="mb-12">
            <h2 className="heading-3 mb-5 text-fg">
              {t('team.guides.title').replace('{name}', name)}
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {expertGuides.map((g) => (
                <Link
                  key={g.slug}
                  href={`/guides/${g.slug}`}
                  className="group border border-fg/15 bg-fg/[0.03] p-5 transition-colors hover:border-mark/50 hover:bg-fg/[0.04]"
                >
                  <h3 className="mb-2 font-semibold text-fg transition-colors group-hover:text-mark">
                    {g.h1}
                  </h3>
                  <p className="text-sm text-fg/75">{g.metaDescription}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Press mentions */}
        {personPress.length > 0 && (
          <section className="mb-12">
            <h2 className="heading-3 mb-5 text-fg">{t('team.press.title')}</h2>
            <ul className="space-y-3">
              {personPress.map((mention) => {
                const dateFormatted = new Date(mention.date).toLocaleDateString(
                  lang === 'en' ? 'en-US' : 'he-IL',
                  { day: 'numeric', month: 'long', year: 'numeric' },
                );
                const content = (
                  <article className="border border-fg/15 bg-fg/[0.03] p-5 transition-colors hover:border-mark/50 hover:bg-fg/[0.04] md:flex md:items-start md:gap-5">
                    {mention.image && (
                      <div className="relative mb-4 aspect-[900/520] w-full flex-shrink-0 overflow-hidden border border-fg/15 bg-white md:mb-0 md:w-64">
                        <Image
                          src={mention.image}
                          alt={`${en ? mention.outletNameEn : mention.outletName}: ${mention.title}`}
                          fill
                          sizes="(min-width: 768px) 256px, 100vw"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                    <div className="mb-2 flex items-center gap-3 text-xs text-fg/75">
                      <span className="font-semibold text-mark">
                        {en ? mention.outletNameEn : mention.outletName}
                      </span>
                      <span>·</span>
                      <time dateTime={mention.date}>{dateFormatted}</time>
                    </div>
                    <h3 className="font-semibold text-fg">{mention.title}</h3>
                    {mention.excerpt && (
                      <p className="mt-1 text-sm text-fg/75">{mention.excerpt}</p>
                    )}
                    </div>
                  </article>
                );
                return (
                  <li key={mention.id}>
                    {mention.url ? (
                      <a href={mention.url} target="_blank" rel="noopener noreferrer">
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {/* CTA */}
        <section className="mt-12 border border-fg/15 bg-panel p-8 text-center text-fg md:p-10">
          <h2 className="heading-3 mb-3 text-fg">
            {t('team.member.cta.title').replace('{name}', name)}
          </h2>
          <p className="mb-6 text-fg/75">
            {t('team.cta.text')}
          </p>
          <a
            href={`mailto:info@weccelerate.co.il?subject=Press%20inquiry%20%E2%80%94%20${encodeURIComponent(person.nameEn)}`}
            className="inline-block bg-gradient-to-r from-accent to-accent px-6 py-3 font-bold text-ink transition-opacity hover:opacity-90"
          >
            {t('team.cta.email')}
          </a>
        </section>

        <p className="mt-8 text-center text-sm text-fg/75">
          <Link href="/team" className="transition-colors hover:text-mark">
            {t('team.back')}
          </Link>
        </p>
      </article>
    </main>
  );
}
