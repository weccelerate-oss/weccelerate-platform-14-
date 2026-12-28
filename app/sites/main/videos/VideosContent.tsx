'use client';

import { PageHead } from '@/components/layout/PageHead';
import { useMemo } from 'react';
import { useLanguage } from '@/lib/i18n';
import { VideoSections } from './VideoSections';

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

export function VideosContent({ videos }: { videos: VideoItem[] }) {
  const { t } = useLanguage();

  const stats = useMemo(() => {
    const podcast = videos.filter((v) => v.category === 'podcast').length;
    const testimonial = videos.filter((v) => v.category === 'testimonial').length;
    const reels = videos.filter((v) => v.category === 'reels' || v.category === 'highlight').length;
    const total = videos.length;
    return { total, podcast, testimonial, reels };
  }, [videos]);

  return (
    <div className="bg-page min-h-screen">
      {/* Hero */}
      <PageHead
  back={{ href: '/', label: t('videos.breadcrumb.home') }}
  title={t('videos.title')}
  sub={t('videos.hero.subtitle')}
  meta={[[stats.podcast, t('videos.stats.podcast')], [stats.testimonial, t('videos.stats.testimonials')], [stats.reels, t('videos.stats.reels')]].map(([n, label]) => <span key={label}>{n} {label}</span>)}
/>

      {/* Video Sections */}
      <VideoSections videos={videos} />
    </div>
  );
}
