'use client';

/**
 * Advisor review — client side: the thread + reply box.
 */

import { useState } from 'react';
import { BadgeCheck, MessageSquare, Send, Sparkles, User } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CommentView {
  id: string;
  authorType: 'ENTREPRENEUR' | 'ADVISOR' | 'ADMIN';
  authorName: string;
  body: string;
  createdAt: string;
}

interface Props {
  token: string;
  advisorName: string;
  entrepreneur: { name: string; company: string | null };
  chapterName: string;
  questionPrompt: string;
  answerContent: string;
  answerStatus: string;
  aiFeedback: string | null;
  comments: CommentView[];
}

export function AdvisorReviewClient(props: Props) {
  const [comments, setComments] = useState<CommentView[]>(props.comments);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const submit = async () => {
    if (draft.trim().length < 2 || sending) return;
    setSending(true);
    setError(null);
    try {
      const res = await fetch('/api/advisor/reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: props.token, body: draft.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error || 'השליחה נכשלה — נסה שוב');
        return;
      }
      setComments((prev) => [...prev, data.comment]);
      setDraft('');
      setSent(true);
      setTimeout(() => setSent(false), 3000);
    } catch {
      setError('בעיית תקשורת — נסה שוב');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* who */}
      <div className="rounded-sm border border-mark/30 bg-accent/15 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-accent grid place-items-center text-ink">
            <User className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-fg">
              {props.entrepreneur.name}
              {props.entrepreneur.company && (
                <span className="text-fg/65 font-normal text-sm"> · {props.entrepreneur.company}</span>
              )}
            </div>
            <div className="text-xs text-fg/65">ביקש/ה את המשוב שלך · {props.advisorName}</div>
          </div>
        </div>
      </div>

      {/* question + answer */}
      <div className="rounded-sm border border-fg/15 bg-fg/[0.03] overflow-hidden">
        <div className="px-5 py-3 border-b border-fg/15 bg-fg/[0.03]">
          <div className="text-[11px] text-mark font-bold">{props.chapterName}</div>
          <h1 className="text-base font-bold text-fg mt-0.5">{props.questionPrompt}</h1>
        </div>
        <div className="px-5 py-4">
          <div className="flex items-center gap-1.5 text-[11px] text-fg/65 mb-2">
            התשובה של {props.entrepreneur.name}
            {props.answerStatus === 'READY' && (
              <span className="inline-flex items-center gap-1 text-mark">
                <BadgeCheck className="w-3.5 h-3.5" /> סומנה כמוכנה להצגה
              </span>
            )}
          </div>
          <p className="text-[14.5px] leading-relaxed text-fg/85 whitespace-pre-line m-0">
            {props.answerContent}
          </p>
        </div>
      </div>

      {/* AI review */}
      {props.aiFeedback && (
        <div className="rounded-sm border border-mark/30 bg-gradient-to-br from-accent/22 to-accent/12 px-5 py-4">
          <div className="flex items-center gap-2 text-[11px] text-mark font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            חוות הדעת האוטומטית — לעיונך
          </div>
          <p className="text-[13.5px] text-fg/85 leading-relaxed whitespace-pre-line m-0">{props.aiFeedback}</p>
        </div>
      )}

      {/* thread */}
      <div className="rounded-sm border border-fg/15 bg-fg/[0.03] px-5 py-4">
        <div className="flex items-center gap-2 text-[11px] text-fg/65 font-bold mb-3">
          <MessageSquare className="w-3.5 h-3.5" />
          השיחה ({comments.length})
        </div>
        <div className="space-y-3">
          {comments.length === 0 && (
            <p className="text-sm text-fg/65 m-0">עוד אין הודעות — התגובה שלך תפתח את השיחה.</p>
          )}
          {comments.map((c) => (
            <div
              key={c.id}
              className={cn(
                'rounded-sm px-4 py-3 text-[13.5px] leading-relaxed max-w-[92%]',
                c.authorType === 'ADVISOR'
                  ? 'bg-accent/26 border border-mark/30 mr-auto'
                  : c.authorType === 'ADMIN'
                    ? 'bg-mark/[0.14] border border-mark/35 mr-auto'
                    : 'bg-fg/[0.04] border border-fg/15 ml-auto',
              )}
            >
              <div className={cn('text-[10.5px] font-bold mb-1', c.authorType === 'ADVISOR' ? 'text-mark' : 'text-fg/65')}>
                {c.authorType === 'ADVISOR'
                  ? `${c.authorName} · מלווה`
                  : c.authorType === 'ADMIN'
                    ? `${c.authorName} · צוות WeCcelerate`
                    : c.authorName}
                <span className="font-normal text-fg/65 mr-2">
                  {new Date(c.createdAt).toLocaleDateString('he-IL')}
                </span>
              </div>
              <div className="text-fg/85 whitespace-pre-line">{c.body}</div>
            </div>
          ))}
        </div>

        {/* reply */}
        <div className="mt-4 pt-4 border-t border-fg/15">
          <textarea
            dir="rtl"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="כתוב את המשוב שלך ליזם..."
            rows={4}
            className="w-full resize-y rounded-sm bg-page/60 border border-fg/15 focus:border-mark focus:ring-[3px] focus:ring-mark/30 outline-none px-4 py-3 text-[15px] leading-relaxed text-fg placeholder:text-fg/65"
          />
          {error && <p className="text-[13px] text-amber-700 mt-2 mb-0">{error}</p>}
          <div className="mt-3 flex items-center gap-3">
            <button
              onClick={submit}
              disabled={sending || draft.trim().length < 2}
              className="flex items-center gap-2 rounded-sm bg-gradient-to-l from-accent to-accent text-ink font-bold px-6 py-2.5 text-sm hover:brightness-105 active:scale-[0.97] transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
              {sending ? 'שולח...' : 'שלח משוב ליזם'}
            </button>
            {sent && <span className="text-[13px] text-good">נשלח! היזם יקבל התראה בפורטל ✓</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
