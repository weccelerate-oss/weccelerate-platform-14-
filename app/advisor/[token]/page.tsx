/**
 * Advisor review page — opened from the signed email link, no login needed.
 * Shows the entrepreneur's answer + the AI review + the conversation
 * thread, with a reply box. Token-gated (30-day HMAC link bound to the
 * advisor's email and the specific answer).
 */

import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { verifyAdvisorToken } from '@/lib/journey/advisor-token';
import { AdvisorReviewClient } from './review-client';
import { advisorDisplayName } from '@/lib/advisors';

export const metadata: Metadata = {
  title: 'משוב ליזם | WeCcelerate',
  robots: { index: false, follow: false },
};
export const dynamic = 'force-dynamic';

export default async function AdvisorReviewPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const verified = verifyAdvisorToken(token);

  if (!verified) {
    return (
      <Shell>
        <div className="text-center py-16">
          <h1 className="text-xl font-bold text-fg mb-2">הקישור פג תוקף</h1>
          <p className="text-fg/75 text-sm">בקש מהיזם לשלוח את הבקשה מחדש, או פנה לצוות.</p>
        </div>
      </Shell>
    );
  }

  const answer = await prisma.userJourneyAnswer.findUnique({
    where: { id: verified.answerId },
    include: {
      user: {
        select: {
          name: true,
          company: true,
          advisor: { select: { name: true, email: true, isActive: true } },
        },
      },
      question: { include: { chapter: { select: { name: true } } } },
      comments: { orderBy: { createdAt: 'asc' } },
    },
  });

  const advisor = answer?.user?.advisor;
  if (!answer || !advisor?.isActive || advisor.email.toLowerCase() !== verified.advisorEmail) {
    return (
      <Shell>
        <div className="text-center py-16">
          <h1 className="text-xl font-bold text-fg mb-2">הקישור אינו תקף</h1>
          <p className="text-fg/75 text-sm">
            ייתכן שהשיוך ליזם השתנה. אפשר לראות את כל הפניות שלך ב<Link href="/advisor" className="text-mark underline">אזור המלווה</Link>.
          </p>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <AdvisorReviewClient
        token={token}
        advisorName={advisorDisplayName(advisor)}
        entrepreneur={{ name: answer.user?.name ?? 'היזם', company: answer.user?.company ?? null }}
        chapterName={answer.question?.chapter?.name ?? ''}
        questionPrompt={answer.question?.prompt ?? ''}
        answerContent={answer.content ?? ''}
        answerStatus={answer.status}
        aiFeedback={answer.aiFeedback ?? null}
        comments={(answer.comments ?? []).map((c: any) => ({
          id: c.id,
          authorType: c.authorType,
          authorName: c.authorName,
          body: c.body,
          createdAt: c.createdAt.toISOString(),
        }))}
      />
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-page text-fg" dir="rtl">
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'none',
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center gap-2.5 mb-8">
          <img src="/images/logos/weccelerate-logo-ink.png" alt="WeCcelerate" className="h-9 w-auto" />
          <span className="text-[11px] text-mark font-bold">מסע מרעיון למיזם · משוב מלווה</span>
        </div>
        {children}
      </div>
    </div>
  );
}
