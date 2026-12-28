/**
 * Imports the agency's (Pomo) homepage design into the site, byte for byte except:
 *  - asset paths get the /pomo/ prefix
 *  - links to inner pages carry the site's real URL (the click still opens the
 *    design's own reader, see lib/pomo-home/bridge.ts)
 *  - <head> is replaced by the site's SEO head (app/pomo-home/route.ts)
 *  - clips whose file is missing are left out
 *  - email is optional in the contact form, and the footer gets the links the
 *    inner pages have (guides, services, contact, maps, English)
 *
 * Usage: node scripts/pomo/import.mjs <folder with the design's files>
 */
import fs from 'node:fs';
import path from 'node:path';
import { buildSync } from 'esbuild';

const src = process.argv[2];
const out = 'public/pomo';
if (!src) throw new Error('folder missing');
// Wording the company asked for: no figures presented as results or commitments
// (Maor, 2026-12-28). Every rule must match, so a new design version that
// changes a sentence stops the import instead of letting the figure through.
const WORDING = JSON.parse(fs.readFileSync('scripts/pomo/wording.json', 'utf8'));
const hits = WORDING.map(() => 0);
const reword = (t) => WORDING.reduce((a, [o, n], i) => { const p = a.split(o); hits[i] += p.length - 1; return p.join(n); }, t);
const read = (f) => fs.readFileSync(path.join(src, f), 'utf8');
const prefix = (t) => t.replace(/(["'`(])(img\/|video\/|content\/)/g, '$1/pomo/$2');

const swap = (t, a, b) => { if (t.split(a).length !== 2) throw new Error('expected once: ' + a); return t.replace(a, () => b); };

const REAL = {
  guides: '/guides', events: '/events', videos: '/videos', about: '/about', 'all-team': '/team',
  investors: '/investors', 'ip-patents': '/ip-patents', 'in-the-press': '/press', updates: '/blog', faq: '/faq',
  glossary: '/glossary', privacy: '/privacy', terms: '/terms', accessibility: '/accessibility', 'leumit-track': '/medtech',
  accelerator: '/accelerator', 'funding-guide': '/funding-guide', 'medtech-guide': '/medtech-guide',
};
// legal texts open on the site itself: a copy inside the design could fall behind the binding version
const LEGAL = new Set(['privacy', 'terms', 'accessibility']);
const real = (k) => REAL[k] ?? (k.startsWith('services-') ? '/services/' + k.slice(9) : k.startsWith('guides-') ? '/guides/' + k.slice(7) : null);

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const used = new Set(['img/icon.png']);
const collect = (t) => { for (const m of t.matchAll(/(?:img|video)\/[\w./-]+\.(?:webp|png|svg|jpg|mp4)/g)) used.add(m[0]); };
const write = (f, t) => { fs.mkdirSync(path.dirname(path.join(out, f)), { recursive: true }); fs.writeFileSync(path.join(out, f), t); };

for (const f of ['style.css', 'phone.css', 'cards.css', 'lenis.js', 'app.js', 'check.js', 'road.js', 'film.js', 'touch.js', 'pages.js']) {
  let t = read(f);
  // name and phone are enough for a lead (Maor, 2026-12-24)
  if (f === 'app.js') t = swap(swap(t, 'email: v => /', 'email: v => !v.trim() || /'), "'אימייל: ' + g('email'), ", "...(g('email') ? ['אימייל: ' + g('email')] : []), ");
  // phones: the three partners stay lit, no pinned scroll (Maor, 2026-12-28)
  if (f === 'film.js') t = swap(t, 'if (!calm) {', "if (!calm && !matchMedia('(max-width:860px)').matches) {");
  collect(t); write(f, prefix(t));
}

// founder clips
let stories = reword(read('stories.js'));
const missing = [];
stories = stories.replace(/^ {2}\[(\d+), .*\],\r?\n/gm, (row, n) => {
  const nn = n.padStart(2, '0');
  if (!fs.existsSync(path.join(src, `video/${nn}.mp4`))) { missing.push(nn); return ''; }
  used.add(`video/${nn}.mp4`); used.add(`img/s-${nn}.webp`); return row;
});
write('stories.js', prefix(stories));

for (const f of fs.readdirSync(path.join(src, 'content'))) { const t = reword(read('content/' + f)); collect(t); write('content/' + f, prefix(t)); }
const nVideos = JSON.parse(read('content/videos.json')).length;
for (let i = 0; i * 25 < nVideos; i++) used.add(`img/c/v${i}.webp`); // thumbnail sheets

// The one visible addition: who we are in a sentence, and the guides the old
// homepage linked to. Without it search and AI engines lose both.
const MORE = `  <div class="starts"><p>WeCcelerate (וויסלרייט) היא Venture Builder ישראלי לליווי סטארטאפים ויזמים, מהרעיון ועד ההכנה למשקיעים, בתל אביב ובירושלים. נוסדה ב-2018.</p>
    <h3>מאיפה מתחילים</h3><ul>
${[
  ['guides-yesh-li-rayon-le-startup', 'יש לי רעיון לסטארטאפ'], ['guides-rayon-le-applicatzia', 'יש לי רעיון לאפליקציה'],
  ['guides-yesh-li-hamtzaa', 'יש לי המצאה או פטנט'], ['guides-mi-yachol-laazor-li-im-rayon', 'מי יכול לעזור לי עם רעיון'],
  ['guides-livui-startupim', 'ליווי סטארטאפים'], ['guides-livui-mizmim', 'ליווי מיזמים'],
  ['guides-eich-lehakim-mizam', 'איך להקים מיזם'], ['guides-mechapes-mashkia', 'מחפש משקיע לסטארטאפ'],
  ['guides-eich-mgayisim-mashkim', 'איך מגייסים משקיעים'], ['guides-rayon-le-machshir-refui', 'רעיון למכשיר רפואי'],
  ['guides-eich-lehakim-startup-refui', 'איך להקים סטארטאפ רפואי'], ['accelerator', 'אקסלרטור לסטארטאפים'],
  ['funding-guide', 'כל המדריכים לגיוס הון'], ['medtech-guide', 'כל המדריכים למיזם רפואי'],
].map(([k, t]) => `      <li><a href="#${k}">${t}</a></li>`).join('\n')}
    </ul></div>
`;
const PLACE = encodeURIComponent('רחוב הרכבת 58 תל אביב');
const html = [
  ['  <div class="legal">', MORE + '  <div class="legal">'],
  ['<label for="email">אימייל</label>', '<label for="email">אימייל (לא חובה)</label>'],
  ['<span>רחוב הרכבת 58, תל אביב</span>', `<span>רחוב הרכבת 58, תל אביב</span><span class="nav-to"><a href="https://waze.com/ul?q=${PLACE}" target="_blank" rel="noopener">ניווט ב-Waze</a><a href="https://www.google.com/maps/search/?api=1&amp;query=${PLACE}" target="_blank" rel="noopener">Google Maps</a></span>`],
  ['<li><a href="https://weccelerate.co.il/login">כניסה לפורטל</a></li>', '<li><a href="/services">כל השירותים</a></li><li><a href="/contact">צור קשר</a></li><li><a href="/login">כניסה לפורטל</a></li>'],
  ['<a class="by"', '<a href="/?lang=en" lang="en" rel="nofollow">English</a><a class="by"'],
].reduce((t, [a, b]) => swap(t, a, b), reword(read('index.html')));
collect(html);
let body = html.slice(html.indexOf('<body>') + 6, html.indexOf('<script src="lenis.js">')).trim();
body = prefix(body).replace(/href="#([\w-]+)"/g, (m, k) => { const r = real(k); return LEGAL.has(k) ? `href="${r}"` : r ? `href="${r}" data-k="${k}"` : m; });
fs.writeFileSync('lib/pomo-home/body.html', body + '\n');

const unused = WORDING.filter((_, i) => !hits[i]).map(([o]) => o);
if (unused.length) throw new Error('wording rules without a match:\n' + unused.join('\n'));

const lost = [];
for (const f of used) {
  if (!fs.existsSync(path.join(src, f))) { lost.push(f); continue; }
  fs.mkdirSync(path.dirname(path.join(out, f)), { recursive: true });
  fs.copyFileSync(path.join(src, f), path.join(out, f));
}
fs.copyFileSync('lib/pomo-home/extras.css', `${out}/extras.css`);
buildSync({ entryPoints: ['lib/pomo-home/bridge.ts'], outfile: `${out}/bridge.js`, bundle: true, minify: true, format: 'iife', target: 'es2020', tsconfig: 'tsconfig.json', define: { 'process.env.NEXT_PUBLIC_WHATSAPP_PHONE': '""' } });
console.log({ copied: used.size - lost.length, clipsLeftOut: missing, filesMissing: lost });
