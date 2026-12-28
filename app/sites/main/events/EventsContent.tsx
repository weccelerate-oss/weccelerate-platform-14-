'use client';

import { PageHead } from '@/components/layout/PageHead';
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
      <PageHead
  back={{ href: '/', label: t('events.breadcrumb.home') }}
  title={t('events.title')}
  sub={t('events.hero.subtitle')}
/>

      {/* Events Grid with Filters */}
      <section className="pm-body">
        <div className="container-corporate">
          <EventGrid events={events} />
        </div>
      </section>
    </div>
  );
}
