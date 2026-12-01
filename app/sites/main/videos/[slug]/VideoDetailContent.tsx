'use client';

/**
 * VideoDetailContent — client view for a single video page (fully i18n).
 * The server page (page.tsx) handles metadata, generateStaticParams,
 * data-fetching and JSON-LD; it passes the resolved video as a prop.
 */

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
    <article className="min-h-screen bg-[#070b1e]">
      <div className="mx-auto max-w-4xl px-4 py-12 md:py-16" dir={dir}>
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/50">
          <Link href="/" className="hover:text-[#c8a951]">{t('videos.detail.breadcrumbHome')}</Link>
          <span className="mx-2">›</span>
          <Link href="/videos" className="hover:text-[#c8a951]">{t('videos.detail.breadcrumbVideos')}</Link>
          <span className="mx-2">›</span>
          <span aria-current="page" className="text-white">{title}</span>
        </nav>

        <header className="mb-6">
          <h1 className="mb-3 text-2xl font-bold text-white md:text-3xl">{title}</h1>
          {description && (
            <p data-speakable className="text-white/70 leading-relaxed">
              {description}
            </p>
          )}
        </header>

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

        <dl className="grid gap-3 border border-white/[0.06] bg-white/[0.05] p-5 text-sm sm:grid-cols-2">
          {video.speaker && (
            <div>
              <dt className="font-medium text-white/50">{t('videos.detail.speaker')}</dt>
              <dd className="text-white">
                {video.speaker}
                {video.speakerTitle ? <span className="text-white/50"> · {video.speakerTitle}</span> : null}
              </dd>
            </div>
          )}
          {video.category && (
            <div>
              <dt className="font-medium text-white/50">{t('videos.detail.category')}</dt>
              <dd className="text-white">{categoryLabel}</dd>
            </div>
          )}
          {video.duration ? (
            <div>
              <dt className="font-medium text-white/50">{t('videos.detail.duration')}</dt>
              <dd className="text-white" dir="ltr">
                {Math.floor(video.duration / 60)}:{String(video.duration % 60).padStart(2, '0')}
              </dd>
            </div>
          ) : null}
          {typeof video.views === 'number' && (
            <div>
              <dt className="font-medium text-white/50">{t('videos.detail.views')}</dt>
              <dd className="text-white">{video.views.toLocaleString(lang === 'en' ? 'en-US' : 'he-IL')}</dd>
            </div>
          )}
        </dl>

        {guides.length > 0 && (
          <section aria-labelledby="related-guides" className="mt-10">
            <h2 id="related-guides" className="mb-4 text-xl font-bold text-white">
              {lang === 'en' ? 'Related guides' : 'מדריכים בנושא'}
            </h2>
            <ul className="grid gap-3">
              {guides.map((g) => (
                <li key={g.href}>
                  <Link
                    href={g.href}
                    className="group flex items-center justify-between gap-4 border border-white/[0.06] p-4 text-white transition-colors hover:border-[#c8a951] hover:text-[#c8a951]"
                  >
                    <span className="font-medium">{g.title}</span>
                    <ArrowLeft className="h-4 w-4 flex-shrink-0 text-white/40 transition-colors group-hover:text-[#c8a951] rtl:rotate-0 ltr:rotate-180" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section id="lead-form" className="mt-10 scroll-mt-24 border border-[#c8a951]/30 bg-[#0d1321] p-6 sm:p-8" dir="rtl">
          <LeadForm formType="video" service={cta.service} heading={cta.heading} subheading={cta.sub} />
        </section>
      </div>
    </article>
  );
}
