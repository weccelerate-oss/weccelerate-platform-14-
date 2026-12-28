'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';
import { EventRegisterButton } from '@/components/forms/EventRegisterButton';

// =============================================================================
// TYPES & HELPERS
// =============================================================================

interface EventItem {
  id: string;
  name: string;
  nameEn?: string | null;
  slug: string;
  description: string | null;
  descriptionEn?: string | null;
  date: Date;
  time: string | null;
  city: string | null;
  category: string | null;
  imageUrl: string | null;
  status: string;
  registrationLink: string | null;
}

const STATUS_FILTER_KEYS: Record<string, string> = {
  all: 'events.filter.all',
  UPCOMING: 'events.filter.upcoming',
  PAST: 'events.filter.past',
};

function formatEventDate(date: Date, locale: string): string {
  return new Date(date).toLocaleDateString(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

// =============================================================================
// EVENT GRID
// =============================================================================

export function EventGrid({ events }: { events: EventItem[] }) {
  const { t } = useLanguage();
  const [activeStatus, setActiveStatus] = useState('all');

  const filtered =
    activeStatus === 'all'
      ? events
      : events.filter((e) => e.status === activeStatus);

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2.5" role="group">
        {Object.entries(STATUS_FILTER_KEYS).map(([key, labelKey]) => (
          <button key={key} type="button" className="pm-chip" aria-pressed={activeStatus === key} onClick={() => setActiveStatus(key)}>
            {t(labelKey)}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="py-12 text-xl font-semibold">{t('events.empty')}</p>
      ) : (
        <div className="pm-tiles">
          {filtered.map((event) => <EventCard key={event.id} event={event} />)}
        </div>
      )}
    </>
  );
}

function EventCard({ event }: { event: EventItem }) {
  const { t, lang } = useLanguage();
  const isPast = event.status === 'PAST';
  const name = lang === 'en' && event.nameEn ? event.nameEn : event.name;
  const description = lang === 'en' && event.descriptionEn ? event.descriptionEn : event.description;

  return (
    <article className="pm-tile">
      {event.imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={event.imageUrl} alt="" loading="lazy" />
      )}
      <h2><Link href={`/events/${event.slug}`}>{name}</Link></h2>
      <p className="font-semibold">
        {[formatEventDate(event.date, lang === 'en' ? 'en-US' : 'he-IL'), event.time, event.city || t('events.online')].filter(Boolean).join(', ')}
      </p>
      {description && <p className="line-clamp-3">{description}</p>}
      {isPast ? (
        <small>{t('events.endedFull')}</small>
      ) : (
        <div className="mt-2">
          <EventRegisterButton
            eventId={event.id}
            eventName={(lang === 'en' && event.nameEn) || event.name}
            externalUrl={event.registrationLink}
          />
        </div>
      )}
    </article>
  );
}
