'use client';

import { useState, useMemo } from 'react';
import { useLanguage } from '@/lib/i18n';

// =============================================================================
// TYPES & HELPERS
// =============================================================================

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
  isFeatured?: boolean;
}

function formatDuration(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  if (hrs > 0) {
    return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  const embedMatch = url.match(/\/embed\/([^?/]+)/);
  if (embedMatch) return embedMatch[1];
  const watchMatch = url.match(/[?&]v=([^&]+)/);
  if (watchMatch) return watchMatch[1];
  const shortMatch = url.match(/youtu\.be\/([^?]+)/);
  if (shortMatch) return shortMatch[1];
  return null;
}

function getThumbnail(video: VideoItem): string {
  if (video.thumbnail) return video.thumbnail;
  const ytId = extractYouTubeId(video.videoUrl);
  if (ytId) return `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;
  return 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&h=450&fit=crop';
}

// Category keys for translation lookup
const categoryKeys: Record<string, string> = {
  all: 'videos.category.all',
  podcast: 'videos.category.podcast',
  testimonial: 'videos.category.testimonial',
  tv_interview: 'videos.category.tv_interview',
  interview: 'videos.category.interview',
  reels: 'videos.category.reels',
};

// =============================================================================
// MAIN COMPONENT
// =============================================================================

export function VideoSections({ videos }: { videos: VideoItem[] }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const { t } = useLanguage();

  const sections = useMemo(() => {
    const podcast = videos.filter((v) => v.category === 'podcast');
    const testimonial = videos.filter((v) => v.category === 'testimonial');
    const tv_interview = videos.filter((v) => v.category === 'tv_interview');
    const interview = videos.filter((v) => v.category === 'interview');
    const reels = videos.filter(
      (v) => v.category === 'reels' || v.category === 'highlight'
    );
    return { podcast, testimonial, tv_interview, interview, reels };
  }, [videos]);

  // Build the filter pills dynamically — only show categories that have videos
  const availableCategories = useMemo(() => {
    const cats: { key: string; count: number }[] = [{ key: 'all', count: videos.length }];
    if (sections.podcast.length > 0) cats.push({ key: 'podcast', count: sections.podcast.length });
    if (sections.testimonial.length > 0) cats.push({ key: 'testimonial', count: sections.testimonial.length });
    if (sections.tv_interview.length > 0) cats.push({ key: 'tv_interview', count: sections.tv_interview.length });
    if (sections.interview.length > 0) cats.push({ key: 'interview', count: sections.interview.length });
    if (sections.reels.length > 0) cats.push({ key: 'reels', count: sections.reels.length });
    return cats;
  }, [videos, sections]);


  const showAll = activeFilter === 'all';

  // Section ordering for "all" view
  const sectionOrder: { key: string; tTitle: string; tSubtitle: string; videos: VideoItem[] }[] = [
    { key: 'podcast', tTitle: 'videos.section.podcast.title', tSubtitle: 'videos.section.podcast.subtitle', videos: sections.podcast },
    { key: 'testimonial', tTitle: 'videos.section.testimonial.title', tSubtitle: 'videos.section.testimonial.subtitle', videos: sections.testimonial },
    { key: 'tv_interview', tTitle: 'videos.section.tv.title', tSubtitle: 'videos.section.tv.subtitle', videos: sections.tv_interview },
    { key: 'interview', tTitle: 'videos.section.interview.title', tSubtitle: 'videos.section.interview.subtitle', videos: sections.interview },
    { key: 'reels', tTitle: 'videos.section.reels.title', tSubtitle: 'videos.section.reels.subtitle', videos: sections.reels },
  ];

  const shown = showAll ? sectionOrder.filter((s) => s.videos.length > 0) : sectionOrder.filter((s) => s.key === activeFilter);

  return (
    <div className="pm-body">
      <div className="container-corporate">
        <div className="flex flex-wrap gap-2.5" role="group">
          {availableCategories.map(({ key }) => (
            <button key={key} type="button" className="pm-chip" aria-pressed={activeFilter === key} onClick={() => setActiveFilter(key)}>
              {t(categoryKeys[key] ?? key)}
            </button>
          ))}
        </div>
        {shown.map((sec) => (
          <VideoSection key={sec.key + activeFilter} id={sec.key} title={t(sec.tTitle)} subtitle={t(sec.tSubtitle)} videos={sec.videos} showAllByDefault={!showAll} />
        ))}
      </div>
    </div>
  );
}

function VideoSection({ id, title, subtitle, videos, showAllByDefault }: {
  id: string; title: string; subtitle: string; videos: VideoItem[]; showAllByDefault: boolean;
}) {
  const { t } = useLanguage();
  const [all, setAll] = useState(showAllByDefault);
  const first = id === 'reels' ? 8 : 6;

  return (
    <section id={id} className="mt-16 scroll-mt-24">
      <h2>{title}</h2>
      {subtitle && <p className="mt-3 max-w-2xl text-lg">{subtitle}</p>}
      <div className="pm-tiles mt-8">
        {(all ? videos : videos.slice(0, first)).map((video) => <VideoTile key={video.id} video={video} />)}
      </div>
      {!showAllByDefault && videos.length > first && (
        <button type="button" className="pm-chip mt-10" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? t('videos.showLess') : `${t('videos.showMore')} ${videos.length - first} ${t('videos.moreVideos')}`}
        </button>
      )}
    </section>
  );
}

function VideoTile({ video }: { video: VideoItem }) {
  const { t } = useLanguage();
  const [playing, setPlaying] = useState(false);
  const ytId = extractYouTubeId(video.videoUrl);

  return (
    <article className="pm-tile">
      {playing && ytId ? (
        <div className="pm-art">
          <iframe
            src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <button
          type="button"
          className="pm-art"
          onClick={() => (ytId ? setPlaying(true) : window.open(video.videoUrl, '_blank'))}
          aria-label={`${t('videos.play')} ${video.title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={getThumbnail(video)} alt="" loading="lazy" />
          <i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></i>
        </button>
      )}
      <h3>{video.title}</h3>
      {video.description && <p className="line-clamp-2">{video.description}</p>}
      {(video.speaker || video.duration) && (
        <small>{video.speaker}{video.speaker && video.duration ? ', ' : ''}{video.duration ? <span dir="ltr">{formatDuration(video.duration)}</span> : null}</small>
      )}
    </article>
  );
}
