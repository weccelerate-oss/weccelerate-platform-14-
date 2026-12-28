import type { ReactNode } from 'react';
import Link from 'next/link';

interface PageHeadProps {
  /** Where the gold arrow leads: the parent page. */
  back: { href: string; label: string };
  title: ReactNode;
  titleId?: string;
  sub?: ReactNode;
  /** Gold line under the text: reading time, date, role... */
  meta?: ReactNode;
  /** Mark title and text for voice assistants (speakable schema). */
  speak?: boolean;
  /** Buttons, badges or a picture's caption under the text. */
  children?: ReactNode;
  /** A picture beside the text. */
  aside?: ReactNode;
}

/** The black head every inner page opens with. Breadcrumb JSON-LD is emitted by the pages themselves. */
export function PageHead({ back, title, titleId, sub, meta, speak, children, aside }: PageHeadProps) {
  const say = speak ? { 'data-speakable': true } : {};
  return (
    <header className="pm-head on-dark">
      <div className="container-corporate">
        <div className="pm-head-t">
          <nav aria-label="Breadcrumb">
            <Link href={back.href} className="pm-back">
              <span aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
              {back.label}
            </Link>
          </nav>
          <h1 id={titleId} {...say}>{title}</h1>
          {sub && <p className="pm-sub" {...say}>{sub}</p>}
          {meta && <div className="pm-meta">{meta}</div>}
          {children}
        </div>
        {aside}
      </div>
    </header>
  );
}
