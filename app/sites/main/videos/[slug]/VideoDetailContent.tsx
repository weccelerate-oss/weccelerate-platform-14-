'use client';

/**
 * VideoDetailContent — client view for a single video page (fully i18n).
 * The server page (page.tsx) handles metadata, generateStaticParams,
 * data-fetching and JSON-LD; it passes the resolved video as a prop.
 */

import { PageHead } from '@/components/layout/PageHead';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { LeadForm } from '@/components/forms/LeadForm';
import { guideCta } from '@/components/forms/GuideLeadForm';
import type { VideoTopic, RelatedGuide } from '@/lib/video-topic';
import { useLanguage } from '@/lib/i18n';
import type { getVideoBySlug } from '@/lib/db-repository';

type Video = NonNullable<Awaited<ReturnType<typeof getVideoBySlug>>>;

export default function VideoDetailContent({
  video,
  embedSrc,
  topic,
  guides,
}: {
  video: Video;
  embedSrc: string | null | undefined;
  topic: VideoTopic;
  guides: RelatedGuide[];
}) {
  const { t, lang, dir } = useLanguage();
  const cta = guideCta(topic);

  // Prefer English stored fields when viewing in English; fall back to Hebrew.
  const title = lang === 'en' && video.titleEn ? video.titleEn : video.title;
  const description =
    lang === 'en' && video.descriptionEn ? video.descriptionEn : video.description;

  // Category enum (e.g. "INTERVIEW") -> translated static label.
  const categoryKey = `videos.category.${video.category.toLowerCase()}`;
  const categoryLabel = t(categoryKey) !== categoryKey ? t(categoryKey) : video.category;

  return (
    <article className="min-h-screen bg-page">
      <PageHead
  back={{ href: '/videos', label: t('videos.detail.breadcrumbVideos') }}
  title={title}
  sub={description && <span data-speakable>{description}</span>}
/>
<div className="container-corporate pm-body" dir={dir}>
        

        {embedSrc && (
          <div className="relative mb-6 aspect-video w-full overflow-hidden bg-black">
            <iframe
              src={embedSrc}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 h-full w-full"
            />
          </div>
        )}

        <dl className="pm-box grid gap-3 text-sm sm:grid-cols-2">
          {video.speaker && (
            <div>
              <dt className="font-medium text-fg/75">{t('videos.detail.speaker')}</dt>
              <dd className="text-fg">
                {video.speaker}
                {video.speakerTitle ? <span className="text-fg/75"> · {video.speakerTitle}</span> : null}
              </dd>
            </div>
          )}
          {video.category && (
            <div>
              <dt className="font-medium text-fg/75">{t('videos.detail.category')}</dt>
              <dd className="text-fg">{categoryLabel}</dd>
            </div>
          )}
          {video.duration ? (
            <div>
              <dt className="font-medium text-fg/75">{t('videos.detail.duration')}</dt>
              <dd className="text-fg" dir="ltr">
                {Math.floor(video.duration / 60)}:{String(video.duration % 60).padStart(2, '0')}
              </dd>
            </div>
          ) : null}
          {typeof video.views === 'number' && (
            <div>
              <dt className="font-medium text-fg/75">{t('videos.detail.views')}</dt>
              <dd className="text-fg">{video.views.toLocaleString(lang === 'en' ? 'en-US' : 'he-IL')}</dd>
            </div>
          )}
        </dl>

        {guides.length > 0 && (
          <section aria-labelledby="related-guides" className="mt-10">
            <h2 id="related-guides" className="mb-4 text-xl font-bold text-fg">
              {lang === 'en' ? 'Related guides' : 'מדריכים בנושא'}
            </h2>
            <ul className="grid gap-3">
              {guides.map((g) => (
                <li key={g.href}>
                  <Link
                    href={g.href}
                    className="group flex items-center justify-between gap-4 border border-fg/15 p-4 text-fg transition-colors hover:border-mark hover:text-mark"
                  >
                    <span className="font-medium">{g.title}</span>
                    <ArrowLeft className="h-4 w-4 flex-shrink-0 text-fg/65 transition-colors group-hover:text-mark rtl:rotate-0 ltr:rotate-180" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section id="lead-form" className="pm-panel gold mt-10 scroll-mt-24" dir="rtl">
          <LeadForm formType="video" service={cta.service} heading={cta.heading} subheading={cta.sub} />
        </section>
      </div>
    </article>
  );
}
