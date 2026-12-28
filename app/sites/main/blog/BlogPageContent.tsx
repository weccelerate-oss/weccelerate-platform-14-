'use client';

import { PageHead } from '@/components/layout/PageHead';
import { useLanguage } from '@/lib/i18n';
import { ArticleGrid } from './ArticleGrid';
import { LeadFormSection } from '@/components/forms/LeadFormSection';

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

export function BlogPageContent({ articles }: { articles: ArticleItem[] }) {
  const { t } = useLanguage();

  return (
    <div className="bg-page min-h-screen">
      {/* Hero */}
      <PageHead
  back={{ href: '/', label: t('blog.breadcrumb.home') }}
  title={t('blog.title')}
  sub={t('blog.subtitle')}
/>

      {/* Articles Grid with Filters */}
      <section className="pm-body">
        <div className="container-corporate">
          <ArticleGrid articles={articles} />
        </div>
      </section>

      <LeadFormSection formType="blog" />
    </div>
  );
}
