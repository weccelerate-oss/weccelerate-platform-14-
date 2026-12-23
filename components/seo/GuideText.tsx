import Link from 'next/link';
import { splitInlinePaths } from '@/lib/seo/inline-paths';

/** Renders guide text; inline site paths become links that read as the page's name. */
export function GuideText({ text }: { text: string }) {
  return (
    <>
      {splitInlinePaths(text).map((part, i) =>
        part.href ? (
          <Link key={i} href={part.href} className="text-[#e8d48b] underline hover:text-[#c8a951]">
            {part.text}
          </Link>
        ) : (
          part.text
        ),
      )}
    </>
  );
}
