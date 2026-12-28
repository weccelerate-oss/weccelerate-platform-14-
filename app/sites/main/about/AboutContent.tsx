'use client';

/**
 * AboutContent — About Us page (fully i18n).
 * Hero  ->  Founders (3-col)  ->  Management (2-col centered)  ->  Group Photo  ->  CTA
 */

import { PersonCard } from '@/components/layout/PersonCard';
import { PageHead } from '@/components/layout/PageHead';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';

// =============================================================================
// TEAM DATA
// =============================================================================

interface TeamMember {
  id: string;
  nameKey: string;
  roleKey: string;
  image: string;
  bioKey: string;
}

const founderIds: TeamMember[] = [
  { id: 'alon', nameKey: 'about.member.alon.name', roleKey: 'about.member.alon.role', image: '/pomo/img/t/alon.webp', bioKey: 'about.member.alon.bio' },
  { id: 'ido', nameKey: 'about.member.ido.name', roleKey: 'about.member.ido.role', image: '/pomo/img/t/ido.webp', bioKey: 'about.member.ido.bio' },
  { id: 'avraham', nameKey: 'about.member.avraham.name', roleKey: 'about.member.avraham.role', image: '/pomo/img/t/avraham.webp', bioKey: 'about.member.avraham.bio' },
];

const managementIds: TeamMember[] = [
  { id: 'noam', nameKey: 'about.member.noam.name', roleKey: 'about.member.noam.role', image: '/pomo/img/t/noam.webp', bioKey: 'about.member.noam.bio' },
  { id: 'yaakov', nameKey: 'about.member.yaakov.name', roleKey: 'about.member.yaakov.role', image: '/pomo/img/t/yaakov.webp', bioKey: 'about.member.yaakov.bio' },
];

// =============================================================================
// MAIN EXPORT
// =============================================================================

export default function AboutContent() {
  const { t } = useLanguage();
  const people = (list: TeamMember[]) => (
    <ul className="pm-people mt-8">
      {list.map((m) => (
        <PersonCard key={m.id} name={t(m.nameKey)} role={t(m.roleKey)} image={m.image} text={t(m.bioKey)} />
      ))}
    </ul>
  );

  return (
    <main id="main-content">
      {/* ================================================================= */}
      {/* HERO                                                               */}
      {/* ================================================================= */}
      <PageHead
  back={{ href: '/', label: t('about.breadcrumb.home') }}
  title={<>{t('about.hero.title1')} {t('about.hero.title2')}</>}
  titleId="about-hero-heading"
  sub={<><strong>WeCcelerate</strong> {t('about.hero.subtitle')}</>}
  speak
>
<p data-speakable className="pm-sub">{t('about.hero.description')}</p>
</PageHead>

      <div className="pm-body">
        <div className="container-corporate">
          <section aria-labelledby="founders-heading">
            <h2 id="founders-heading">{t('about.founders.title')}</h2>
            <p className="mt-3 max-w-2xl text-lg">{t('about.founders.text')}</p>
            {people(founderIds)}
          </section>

          <section aria-labelledby="management-heading" className="mt-20">
            <h2 id="management-heading">{t('about.management.title')}</h2>
            <p className="mt-3 max-w-2xl text-lg">{t('about.management.text')}</p>
            {people(managementIds)}
          </section>

          <section aria-labelledby="group-photo-heading" className="mt-20">
            <h2 id="group-photo-heading" className="mb-8">{t('about.group.title')}</h2>
            <Image
              src="/images/team/weccelerate_group.jpg"
              alt={t('about.group.alt')}
              width={1400}
              height={700}
              className="w-full max-w-[1000px] h-auto rounded-[18px]"
              sizes="(max-width: 1100px) 92vw, 1000px"
            />
            <p className="mt-5 max-w-3xl text-lg">{t('about.group.text')}</p>
            <p className="mt-6"><Link href="/services" className="pm-link text-lg">{t('about.cta.apply')}</Link></p>
          </section>
        </div>
      </div>
    </main>
  );
}
