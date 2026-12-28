'use client';

import { PageHead } from '@/components/layout/PageHead';
import Link from 'next/link';
import Image from 'next/image';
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
    <main id="main-content">
      <PageHead
        back={{ href: '/team', label: t('team.breadcrumb.team') }}
        title={name}
        sub={<><strong>{role}</strong><br />{person.nameEn}, {person.roleEn}</>}
        meta={person.credentials?.map((c) => <span key={c}>{c}</span>)}
        aside={<Image src={person.image} alt={imageAlt} width={760} height={760} quality={90} priority className="pm-head-pic" />}
      >
        {person.linkedin && (
          <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="pm-link" aria-label={`${name}, LinkedIn`}>LinkedIn</a>
        )}
      </PageHead>

      <article className="pm-body">
        <div className="container-corporate">
          <section className="pm-text">
            <h2>{t('team.bio.title')}</h2>
            <p data-speakable>{bio}</p>
          </section>

          {expertGuides.length > 0 && (
            <section className="mt-20">
              <h2 className="mb-6">{t('team.guides.title').replace('{name}', name)}</h2>
              <ul className="pm-rows">
                {expertGuides.map((g) => (
                  <li key={g.slug}>
                    <Link href={`/guides/${g.slug}`} className="pm-row">
                      <div><h3>{g.h1}</h3><p>{g.metaDescription}</p></div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {personPress.length > 0 && (
            <section className="mt-20">
              <h2 className="mb-6">{t('team.press.title')}</h2>
              <ul className="pm-rows">
                {personPress.map((mention) => {
                  const outlet = en ? mention.outletNameEn : mention.outletName;
                  const content = (
                    <>
                      {mention.image && <Image src={mention.image} alt="" width={380} height={253} />}
                      <div>
                        <h3>{mention.title}</h3>
                        {mention.excerpt && <p>{mention.excerpt}</p>}
                        <small>
                          {outlet},{' '}
                          <time dateTime={mention.date}>
                            {new Date(mention.date).toLocaleDateString(en ? 'en-US' : 'he-IL', { day: 'numeric', month: 'long', year: 'numeric' })}
                          </time>
                        </small>
                      </div>
                    </>
                  );
                  return (
                    <li key={mention.id}>
                      {mention.url
                        ? <a href={mention.url} target="_blank" rel="noopener noreferrer" className="pm-row">{content}</a>
                        : <div className="pm-row">{content}</div>}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          <p className="mt-16 text-lg">
            <a
              href={`mailto:info@weccelerate.co.il?subject=Press%20inquiry%20%E2%80%94%20${encodeURIComponent(person.nameEn)}`}
              className="pm-link"
            >
              {t('team.member.cta.title').replace('{name}', name)} {t('team.cta.email')}
            </a>
          </p>
        </div>
      </article>
    </main>
  );
}
