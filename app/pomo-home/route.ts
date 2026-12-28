/**
 * The homepage: the agency's (Pomo) design, served as its own document so the
 * site's global styles cannot change how it looks. middleware.ts sends "/" here.
 * The markup is lib/pomo-home/body.html, the files are in public/pomo; both are
 * written by scripts/pomo/import.mjs. This file only builds the <head>.
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { GeoSchema } from '@/components/seo/GeoSchema';
import { constructMetadata } from '@/lib/seo/metadata';
import { SITE_CONFIG } from '@/lib/seo';
import { HOME_DESCRIPTION, HOME_TITLE } from '@/lib/pomo-home/meta';

export const dynamic = 'force-static';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const id = (v?: string) => (v || '').replace(/[^a-z0-9]/gi, '');
const SCRIPTS = ['lenis', 'app', 'stories', 'check', 'road', 'film', 'touch', 'pages', 'bridge'];

function tracking() {
  const pixel = id(process.env.NEXT_PUBLIC_META_PIXEL_ID);
  const clarity = id(process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID);
  // Same tags as app/layout.tsx; the libraries load 4s after the page does.
  return `<script>
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-BQDD91KSJG');
${clarity ? `window.clarity=window.clarity||function(){(clarity.q=clarity.q||[]).push(arguments)};` : ''}
${pixel ? `!function(f,n){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[]}(window);fbq('init','${pixel}');fbq('track','PageView');` : ''}
addEventListener('load',function(){setTimeout(function(){${JSON.stringify([
    'https://www.googletagmanager.com/gtag/js?id=G-BQDD91KSJG',
    ...(clarity ? [`https://www.clarity.ms/tag/${clarity}`] : []),
    ...(pixel ? ['https://connect.facebook.net/en_US/fbevents.js'] : []),
  ])}.forEach(function(u){var s=document.createElement('script');s.async=true;s.src=u;document.head.appendChild(s)})},4000)});
</script>`;
}

/** FAQPage markup read from the questions the visitor sees, so the two never drift apart. */
function faqSchema(body: string) {
  const text = (h: string) => h.replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim();
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_CONFIG.url}/#home-faq`,
    inLanguage: 'he-IL',
    mainEntity: [...body.matchAll(/<details><summary>(.*?)<\/summary><p>(.*?)<\/p><\/details>/g)].map(([, q, a]) => ({
      '@type': 'Question', name: text(q), acceptedAnswer: { '@type': 'Answer', text: text(a) },
    })),
  }).replace(/</g, '\\u003c');
}

export async function GET() {
  const body = await readFile(path.join(process.cwd(), 'lib/pomo-home/body.html'), 'utf8');
  const image = String((constructMetadata({ title: HOME_TITLE, path: '/' }).twitter?.images as string[])[0]);
  const schema = GeoSchema().props.dangerouslySetInnerHTML.__html as string;
  const url = `${SITE_CONFIG.url}/`;
  const title = esc(HOME_TITLE);
  const description = esc(HOME_DESCRIPTION);
  const verify = [['google-site-verification', process.env.GOOGLE_SITE_VERIFICATION], ['msvalidate.01', process.env.BING_SITE_VERIFICATION]]
    .filter(([, v]) => v).map(([k, v]) => `<meta name="${k}" content="${esc(v!)}">`).join('\n');

  const html = `<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<script>try{if(localStorage.getItem('weccelerate-lang')==='en')location.replace('/?lang=en'+location.hash)}catch(e){}</script>
<title>${title}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${description}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<meta name="theme-color" content="#000000">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="he-IL" href="${url}">
<link rel="alternate" hreflang="x-default" href="${url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="he_IL">
<meta property="og:site_name" content="WeCcelerate">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${esc(image)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${esc(image)}">
${verify}
<link rel="icon" href="/favicon.ico">
<link rel="apple-touch-icon" href="/icon-512.png">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="alternate" type="application/rss+xml" title="WeCcelerate Blog RSS" href="${SITE_CONFIG.url}/feed.xml">
<link rel="llms" type="text/plain" href="${SITE_CONFIG.url}/llms.txt">
<link rel="llms-full" type="text/plain" href="${SITE_CONFIG.url}/llms-full.txt">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Hebrew:wdth,wght@75..100,300..900&family=IBM+Plex+Sans+Hebrew:wght@400;500;600&display=swap">
<link rel="stylesheet" href="/pomo/style.css">
<link rel="stylesheet" href="/pomo/phone.css" media="(max-width:860px)">
<link rel="stylesheet" href="/pomo/cards.css" media="(max-width:860px)">
<style>footer .starts{margin-top:44px;padding-top:26px;border-top:1px solid rgb(255 255 255/.25)}footer .starts p{max-width:70ch;margin-bottom:22px}footer .starts ul{display:flex;flex-wrap:wrap;gap:0 26px}@media(max-width:600px){footer .starts ul{display:grid;grid-template-columns:1fr 1fr;gap:0 18px}}</style>
<script type="application/ld+json">${schema.replace(/</g, '\\u003c')}</script>
<script type="application/ld+json">${faqSchema(body)}</script>
${tracking()}
</head>
<body>
${body}${SCRIPTS.map((s) => `<script src="/pomo/${s}.js"></script>`).join('\n')}
</body>
</html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
