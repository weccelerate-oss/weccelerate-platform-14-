/**
 * Imports the agency's (Pomo) homepage design into the site, byte for byte except:
 *  - asset paths get the /pomo/ prefix
 *  - links to inner pages carry the site's real URL (the click still opens the
 *    design's own reader, see lib/pomo-home/bridge.ts)
 *  - <head> is replaced by the site's SEO head (app/pomo-home/route.ts)
 *  - clips whose file is missing are left out
 *
 * Usage: node scripts/pomo/import.mjs <folder with the design's files>
 */
import fs from 'node:fs';
import path from 'node:path';
import { buildSync } from 'esbuild';

const src = process.argv[2];
const out = 'public/pomo';
if (!src) throw new Error('folder missing');
const read = (f) => fs.readFileSync(path.join(src, f), 'utf8');
const prefix = (t) => t.replace(/(["'`(])(img\/|video\/|content\/)/g, '$1/pomo/$2');

const REAL = {
  guides: '/guides', events: '/events', videos: '/videos', about: '/about', 'all-team': '/team',
  investors: '/investors', 'ip-patents': '/ip-patents', 'in-the-press': '/press', updates: '/blog', faq: '/faq',
  glossary: '/glossary', privacy: '/privacy', terms: '/terms', accessibility: '/accessibility', 'leumit-track': '/medtech',
};
const real = (k) => REAL[k] ?? (k.startsWith('services-') ? '/services/' + k.slice(9) : null);

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const used = new Set(['img/icon.png']);
const collect = (t) => { for (const m of t.matchAll(/(?:img|video)\/[\w./-]+\.(?:webp|png|svg|jpg|mp4)/g)) used.add(m[0]); };
const write = (f, t) => { fs.mkdirSync(path.dirname(path.join(out, f)), { recursive: true }); fs.writeFileSync(path.join(out, f), t); };

for (const f of ['style.css', 'phone.css', 'cards.css', 'lenis.js', 'app.js', 'check.js', 'road.js', 'film.js', 'touch.js', 'pages.js']) {
  const t = read(f); collect(t); write(f, prefix(t));
}

// founder clips
let stories = read('stories.js');
const missing = [];
stories = stories.replace(/^ {2}\[(\d+), .*\],\r?\n/gm, (row, n) => {
  const nn = n.padStart(2, '0');
  if (!fs.existsSync(path.join(src, `video/${nn}.mp4`))) { missing.push(nn); return ''; }
  used.add(`video/${nn}.mp4`); used.add(`img/s-${nn}.webp`); return row;
});
write('stories.js', prefix(stories));

for (const f of fs.readdirSync(path.join(src, 'content'))) { const t = read('content/' + f); collect(t); write('content/' + f, prefix(t)); }
const nVideos = JSON.parse(read('content/videos.json')).length;
for (let i = 0; i * 25 < nVideos; i++) used.add(`img/c/v${i}.webp`); // thumbnail sheets

const html = read('index.html');
collect(html);
let body = html.slice(html.indexOf('<body>') + 6, html.indexOf('<script src="lenis.js">')).trim();
body = prefix(body).replace(/href="#([\w-]+)"/g, (m, k) => { const r = real(k); return r ? `href="${r}" data-k="${k}"` : m; });
fs.writeFileSync('lib/pomo-home/body.html', body + '\n');

const lost = [];
for (const f of used) {
  if (!fs.existsSync(path.join(src, f))) { lost.push(f); continue; }
  fs.mkdirSync(path.dirname(path.join(out, f)), { recursive: true });
  fs.copyFileSync(path.join(src, f), path.join(out, f));
}
buildSync({ entryPoints: ['lib/pomo-home/bridge.ts'], outfile: `${out}/bridge.js`, bundle: true, minify: true, format: 'iife', target: 'es2020', tsconfig: 'tsconfig.json' });
console.log({ copied: used.size - lost.length, clipsLeftOut: missing, filesMissing: lost });
