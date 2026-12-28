'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/i18n';

// =============================================================================
// TYPES & HELPERS
// =============================================================================

interface ArticleItem {
  id: string;
  title: string;
  excerpt: string | null;
  link: string | null;
  urgencyLevel: string;
  isPinned: boolean;
  publishAt: Date;
  imageUrl?: string | null;
  source?: string | null;
  category?: string | null;
}

function useCategoryFilters() {
  const { t } = useLanguage();
  return {
    all: t('blog.filter.all'),
    press: t('blog.filter.press'),
    announcement: t('blog.filter.announcement'),
    partnership: t('blog.filter.partnership'),
    opinion: t('blog.filter.opinion'),
    profile: t('blog.filter.profile'),
  } as Record<string, string>;
}

function useFormatDate() {
  const { lang } = useLanguage();
  return (date: Date): string => {
    return new Date(date).toLocaleDateString(lang === 'he' ? 'he-IL' : 'en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };
}

// =============================================================================
// ARTICLE GRID
// =============================================================================

export function ArticleGrid({ articles }: { articles: ArticleItem[] }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const { t } = useLanguage();
  const categoryFilters = useCategoryFilters();
  const formatDate = useFormatDate();

  // Sort newest first, then filter by category
  const sorted = [...articles].sort((a, b) =>
    new Date(b.publishAt).getTime() - new Date(a.publishAt).getTime()
  );

  const filtered =
    activeFilter === 'all'
      ? sorted
      : sorted.filter((a) => a.category === activeFilter);

  // Count articles per category for filter badges
  const counts: Record<string, number> = {};
  articles.forEach((a) => {
    const cat = a.category || 'press';
    counts[cat] = (counts[cat] || 0) + 1;
  });

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2.5" role="group">
        {Object.entries(categoryFilters).map(([key, label]) => {
          if (key !== 'all' && !counts[key]) return null;
          return (
            <button key={key} type="button" className="pm-chip" aria-pressed={activeFilter === key} onClick={() => setActiveFilter(key)}>
              {label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <p className="py-12 text-xl font-semibold">{t('blog.empty')}</p>
      ) : (
        <ul className="pm-rows">
          {filtered.map((article) => {
            const body = (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {article.imageUrl && <img src={article.imageUrl} alt="" loading="lazy" />}
                <div>
                  <h2>{article.title}</h2>
                  {article.excerpt && <p className="line-clamp-3">{article.excerpt}</p>}
                  <small>
                    {[categoryFilters[article.category || 'press'] ?? categoryFilters.press, article.source].filter(Boolean).join(', ')},{' '}
                    <time dateTime={new Date(article.publishAt).toISOString()}>{formatDate(article.publishAt)}</time>
                  </small>
                </div>
              </>
            );
            return (
              <li key={article.id}>
                {article.link
                  ? <a href={article.link} target="_blank" rel="noopener noreferrer" className="pm-row">{body}</a>
                  : <div className="pm-row">{body}</div>}
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
