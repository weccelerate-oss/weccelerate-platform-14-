'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/lib/i18n';
import type { getEventBySlug } from '@/lib/db-repository';

type EventRecord = NonNullable<Awaited<ReturnType<typeof getEventBySlug>>>;

export default function EventDetailContent({ event }: { event: EventRecord }) {
  const { t, lang } = useLanguage();
  const locale = lang === 'en' ? 'en-US' : 'he-IL';

  const startDate = event.date instanceof Date ? event.date : new Date(event.date);
  const dateStr = startDate.toLocaleDateString(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const name = lang === 'en' && event.nameEn ? event.nameEn : event.name;
  const description =
    lang === 'en' && event.descriptionEn ? event.descriptionEn : event.description;

  return (
    <article className="min-h-screen bg-page">
      <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-fg/75">
          <Link href="/" className="hover:text-mark">{t('events.breadcrumb.home')}</Link>
          <span className="mx-2">›</span>
          <Link href="/events" className="hover:text-mark">{t('events.breadcrumb.events')}</Link>
          <span className="mx-2">›</span>
          <span aria-current="page" className="text-fg">{name}</span>
        </nav>

        <header className="mb-8">
          <h1 className="mb-4 text-3xl font-bold text-fg md:text-4xl">{name}</h1>
          <p
            data-speakable
            className="text-lg text-fg/85 leading-relaxed"
          >
            {description ?? t('events.fallbackDescription').replace('{date}', dateStr)}
          </p>
        </header>

        {event.imageUrl && (
          <div className="relative mb-8 aspect-[16/9] w-full overflow-hidden bg-fg/[0.04]">
            <Image
              src={event.imageUrl}
              alt={name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1024px"
              className="object-cover"
            />
          </div>
        )}

        <dl className="mb-8 grid gap-4 border border-fg/15 bg-fg/[0.04] p-6 md:grid-cols-2">
          <div>
            <dt className="text-sm font-medium text-fg/75">{t('events.label.date')}</dt>
            <dd className="mt-1 text-fg">{dateStr}</dd>
          </div>
          {event.time && (
            <div>
              <dt className="text-sm font-medium text-fg/75">{t('events.label.time')}</dt>
              <dd className="mt-1 text-fg" dir="ltr">
                {event.time}
                {event.endTime ? ` – ${event.endTime}` : ''}
              </dd>
            </div>
          )}
          {event.city && (
            <div>
              <dt className="text-sm font-medium text-fg/75">{t('events.label.location')}</dt>
              <dd className="mt-1 text-fg">
                {event.address ? `${event.address}, ${event.city}` : event.city}
              </dd>
            </div>
          )}
          {event.host && (
            <div>
              <dt className="text-sm font-medium text-fg/75">{t('events.label.host')}</dt>
              <dd className="mt-1 text-fg">{event.host}</dd>
            </div>
          )}
          {event.category && (
            <div>
              <dt className="text-sm font-medium text-fg/75">{t('events.label.category')}</dt>
              <dd className="mt-1 text-fg">{event.category}</dd>
            </div>
          )}
          {typeof event.capacity === 'number' && (
            <div>
              <dt className="text-sm font-medium text-fg/75">{t('events.label.capacity')}</dt>
              <dd className="mt-1 text-fg" dir="ltr">
                {event.registeredCount ?? 0} / {event.capacity}
              </dd>
            </div>
          )}
        </dl>

        {event.locationDetails && (
          <section className="prose prose-invert mb-8 max-w-none">
            <h2 className="text-xl font-semibold text-fg">{t('events.locationDetailsTitle')}</h2>
            <p className="text-fg/85 whitespace-pre-line">{event.locationDetails}</p>
          </section>
        )}

        {event.registrationLink && event.status === 'UPCOMING' && (
          <div className="sticky bottom-6 flex justify-center md:static md:justify-start">
            <a
              href={event.registrationLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-accent to-accent px-8 py-3 text-lg font-semibold text-ink transition hover:opacity-90"
            >
              {t('events.register')}
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
