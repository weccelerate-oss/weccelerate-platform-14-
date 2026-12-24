'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';
import { EventGrid } from './EventGrid';

interface EventItem {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  date: Date;
  time: string | null;
  city: string | null;
  category: string | null;
  imageUrl: string | null;
  status: string;
  registrationLink: string | null;
}

export function EventsContent({ events }: { events: EventItem[] }) {
  const { t } = useLanguage();

  return (
    <div className="bg-page min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-page to-page" />
        <div className="absolute top-0 start-0 w-full h-px bg-gradient-to-r from-transparent via-fg/15 to-transparent" />

        <div className="container-corporate relative z-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-fg/65">
              <li>
                <Link href="/" className="hover:text-fg/75 transition-colors">
                  {t('events.breadcrumb.home')}
                </Link>
              </li>
              <li><span className="mx-1">/</span></li>
              <li className="text-mark">{t('events.breadcrumb.current')}</li>
            </ol>
          </nav>

          <p className="text-mark text-sm font-semibold mb-4">
            {t('events.tag')}
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-fg mb-6">
            {t('events.title')}
          </h1>
          <p className="text-lg sm:text-xl text-fg/75 max-w-2xl leading-relaxed">
            {t('events.hero.subtitle')}
          </p>
        </div>
      </section>

      {/* Events Grid with Filters */}
      <section className="pb-24 sm:pb-32">
        <div className="container-corporate">
          <EventGrid events={events} />
        </div>
      </section>
    </div>
  );
}
