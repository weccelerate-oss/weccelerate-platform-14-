/* Everything the old site kept on separate pages, read here without leaving.
   #guides, #events, #videos... open a page over the home page; content/ holds the text. */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.flat().filter(k => k != null && k !== '')); return n; };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const page = $('#page'), home = $('#top'), foot = $('body > footer'), head = $('.head');
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const BACK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const isPage = k => /^(guides|services|event|co|team)-./.test(k) || /^(guides|events|videos|companies|about|all-team|investors|ip-patents|in-the-press|updates|faq|glossary|privacy|terms|accessibility|leumit-track|accelerator|comparisons|funding-guide|medtech-guide|tech-development)$/.test(k);
/* what each part of the site is called, where its list lives, and which plant grows at the top of its pages */
const PART = { guides: ['מדריכים ליזמים', 'guides', 'sprout'], events: ['אירועים', 'events', 'tree'], services: ['שירותים', 'services', 'sapling'], companies: ['החברות שלנו', 'companies', 'exit'], company: ['החברה', 'about', 'tree'], team: ['הצוות שלנו', 'all-team', 'tree'], content: ['תוכן ליזמים', 'guides', 'seed'], legal: ['', '', ''], videos: ['סרטונים ופודקאסטים', 'videos', 'heart'] };
const BASE = { seed: 83, sprout: 87.7, sapling: 92, tree: 90.2, exit: 94, heart: 88 };

/* ---------- data ---------- */
const box = {}, get = f => box[f] ||= fetch('/pomo/content/' + f).then(r => { if (!r.ok) throw r.status; return r.json(); }).catch(e => { delete box[f]; throw e; });

/* ---------- text: **bold** and [links](to) become elements, never raw markup ---------- */
const yt = u => (u.match(/(?:youtu\.be\/|watch\?v=|shorts\/)([\w-]{11})/) || [])[1];
const rich = t => String(t).split(/(\*\*[^*]+\*\*|\[(?:[^\[\]]|\[[^\]]*\])+\]\((?:[^()\s]|\([^()\s]*\))+\))/).map(s => {
  let m; if (m = s.match(/^\*\*(.+)\*\*$/)) return el('strong', { textContent: m[1] });
  if ((m = s.match(/^\[(.+)\]\((.+)\)$/)) && /^(#|https?:|mailto:|tel:)/.test(m[2])) return el('a', { href: m[2], textContent: m[1] });
  return s;
});
const p = (t, c = '') => el('p', { className: c }, rich(t));
const pic = (src, alt = '', c = '') => el('img', { src, alt, className: c, loading: 'lazy' });
const go = (t, h, c = 'link') => el('a', { className: c, href: h, textContent: t });
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };

const make = {
  lead: ([t]) => p(t, 'lead'), p: ([t]) => p(t), small: ([t]) => p(t, 'fine'),
  h2: ([t]) => el('h2', { tabIndex: -1 }, rich(t)), h3: ([t]) => el('h3', {}, rich(t)), h4: ([t]) => el('h4', {}, rich(t)),
  ul: ([l]) => el('ul', { className: 'dots' }, l.map(t => el('li', {}, rich(t)))),
  ol: ([l]) => el('ol', { className: 'nums' }, l.map(t => el('li', {}, rich(t)))),
  qa: ([q, a]) => el('details', { className: 'seek' }, el('summary', { textContent: q }), p(a)),
  dl: ([l]) => el('dl', { className: 'facts' }, l.map(([t, d]) => el('div', { className: 'seek' }, el('dt', {}, rich(t)), el('dd', {}, rich(d))))),
  img: ([src, alt, cap]) => el('figure', { className: 'fig' }, pic(src, cap ? '' : alt), cap && el('figcaption', { textContent: cap })),
  gal: ([l]) => el('ul', { className: 'gal' }, l.map(([src]) => el('li', {}, pic(src)))),
  step: ([t, d, img, fit, credit, vid]) => el('section', { className: 'stage-row' + (img ? '' : ' bare') },
    img && (vid ? watchBtn(vid, t, pic(img)) : el('figure', {}, pic(img, '', fit ? 'fit' : ''), credit && el('figcaption', { textContent: credit }))), el('div', {}, el('h3', { textContent: t }), p(d))),
  who: ([img, name, lines]) => el('li', { className: 'person' }, img && pic(img), el('div', {}, el('h3', { textContent: name }), lines.map((l, i) => p(l, i ? '' : 'role')))),
  feat: ([img, name, lines]) => el('li', { className: 'feat' }, img && pic(img), el('div', {}, el('h3', { textContent: name }), lines.map(l => p(l)))),
  card: ([t, d, h, img]) => el('li', {}, el('a', { className: 'row-link', href: h || '#contact' }, img && pic(img), el('span', {}, el('b', { textContent: t }), d && d !== t && el('span', { textContent: d }), /^http/.test(h) && el('small', { textContent: host(h) })))),
  news: ([l]) => el('ul', { className: 'rows' }, l.map(([t, d, h, img, when]) => el('li', {}, el(h ? 'a' : 'div', h ? { className: 'row-link', href: h } : { className: 'row-link' }, img && pic(img), el('span', {}, el('b', { textContent: t }), d && el('span', { textContent: d }), el('small', { textContent: [when, h && host(h)].filter(Boolean).join(', ') })))))),
  go: ([t, h]) => el('p', {}, go(t, h)),
  table: ([rows]) => el('div', { className: 'scroll', tabIndex: 0 }, el('table', {}, rows.map((r, i) => el('tr', {}, r.map(c => el(i ? 'td' : 'th', {}, rich(c)))))))
};
const LISTS = { who: 'people-grid', feat: 'feats', card: 'rows' };
/* one block after another; neighbours of the same kind share a list */
function body(blocks) {
  const out = [];
  for (let i = 0; i < blocks.length; i++) {
    const k = blocks[i][0]; if (!make[k]) continue;
    if (LISTS[k]) { const l = el('ul', { className: LISTS[k] }); while (blocks[i]?.[0] === k) l.append(make[k](blocks[i++].slice(1))); i--; out.push(l); }
    else out.push(make[k](blocks[i].slice(1)));
  }
  return out;
}

/* ---------- lists ---------- */
const mins = s => s < 60 ? s + ' שניות' : s < 90 ? 'דקה' : Math.round(s / 60) + ' דקות';
const find = (label, on) => { const i = el('input', { type: 'search', placeholder: label, ariaLabel: label, autocomplete: 'off', id: 'seek' }); i.addEventListener('input', () => on(i.value.trim().toLowerCase())); return i; };
const chips = (names, on) => { const w = el('div', { className: 'chips', role: 'group', ariaLabel: 'סינון לפי נושא' }); names.forEach((n, i) => { const b = el('button', { type: 'button', textContent: n, ariaPressed: String(!i) }); b.addEventListener('click', () => { $$('button', w).forEach(x => x.ariaPressed = String(x === b)); on(i ? n : ''); }); w.append(b); }); return w; };
const none = () => el('p', { className: 'none', role: 'status', textContent: 'לא מצאנו משהו כזה. נסו מילה אחרת.', hidden: true });

const LIST = {
  async guides(idx) {
    const all = idx.filter(x => x.s === 'guides'), cats = [...new Set(all.map(x => x.cat))].sort((a, b) => all.filter(x => x.cat === b).length - all.filter(x => x.cat === a).length); let q = '', c = '';
    const rows = all.map(x => [x, el('li', {}, el('a', { className: 'row-link', href: '#' + x.k }, el('span', {}, el('b', { textContent: x.t }), el('small', { textContent: x.min ? `${x.min} דקות קריאה` : '' }))))]);
    const wrap = cats.map(n => [n, el('section', {}, el('h2', { textContent: n }), el('ul', { className: 'rows two' }, rows.filter(([x]) => x.cat === n).map(r => r[1])))]), no = none();
    const sift = () => { let any = 0; rows.forEach(([x, li]) => li.hidden = !((!c || x.cat === c) && (!q || (x.t + ' ' + x.x).toLowerCase().includes(q)))); wrap.forEach(([, s]) => { s.hidden = !$$('li', s).some(l => !l.hidden); any += !s.hidden; }); no.hidden = !!any; };
    return ['מדריכים ליזמים', `${all.length} מדריכים, מהרעיון הראשון ועד לאקזיט. רגולציה, גיוס, מוצר ומה שביניהם.`, [el('div', { className: 'tools' }, find('חיפוש במדריכים', v => { q = v; sift(); }), chips(['הכול', ...cats], v => { c = v; sift(); })), no, ...wrap.map(w => w[1])]];
  },
  async events(idx) {
    const all = idx.filter(x => x.s === 'events').sort((a, b) => b.when - a.when);
    return ['אירועים', 'כנסים, ימי הדגמה ומפגשים שבהם יזמים ומשקיעים נפגשו.', [el('ul', { className: 'tiles' }, all.map(x => el('li', {}, el('a', { href: '#' + x.k }, x.img ? pic(x.img) : el('span', { className: 'dark-pic' }, pic('/pomo/img/logo-white.webp')), el('b', { textContent: x.t }), el('small', { textContent: x.date })))))]];
  },
  async companies(idx) {
    return ['החברות שלנו', 'מה כל אחת בונה, ואיפה זה עומד.', [el('ul', { className: 'rows two' }, idx.filter(x => x.s === 'companies').map(x => el('li', {}, el('a', { className: 'row-link', href: '#' + x.k }, el('span', {}, el('b', { textContent: x.t }), el('span', { textContent: x.x }), el('small', { textContent: x.tag }))))))]];
  },
  async videos() {
    const all = await get('videos.json'), cats = [...new Set(all.map(x => x.c))]; let q = '', c = '', n = 24;
    const grid = el('ul', { className: 'tiles vids' }), more = el('button', { type: 'button', className: 'btn', textContent: 'עוד סרטונים' }), no = none();
    const draw = from => { const l = all.filter(x => (!c || x.c === c) && (!q || (x.t + ' ' + x.d).toLowerCase().includes(q))); if (!from) grid.replaceChildren();
      grid.append(...l.slice(from, n).map(x => el('li', {}, watchBtn(x.id, x.t, thumb(all, x), el('b', { textContent: x.t }), el('small', { textContent: `${x.c}, ${mins(x.s)}` }))))); more.hidden = l.length <= n; no.hidden = l.length > 0; };
    more.addEventListener('click', () => { const at = n; n += 24; draw(at); grid.children[at]?.querySelector('button').focus({ preventScroll: true }); });
    const again = () => { n = 24; draw(0); }; draw(0);
    return ['סרטונים ופודקאסטים', `${all.length} שיחות, ראיונות וסרטונים קצרים עם יזמים ומשקיעים.`, [el('div', { className: 'tools' }, find('חיפוש בסרטונים', v => { q = v; again(); }), chips(['הכול', ...cats], v => { c = v; again(); })), no, grid, el('p', { className: 'mid' }, more)]];
  }
};

/* ---------- a video: named, described and opened here ---------- */
const thumb = (all, x) => { const i = all.indexOf(x), t = el('span', { className: 'thumb' }), s = i % 25; t.style.backgroundImage = `url(/pomo/img/c/v${i / 25 | 0}.webp)`; t.style.backgroundPosition = `${s % 5 * 25}% ${(s / 5 | 0) * 25}%`; return t; };
function watchBtn(id, name, art, ...more) { const b = el('button', { type: 'button', className: 'watch' }, el('span', { className: 'art' }, art, Object.assign(el('i'), { innerHTML: PLAY })), ...more); if (!more.length) b.ariaLabel = 'לסרטון: ' + name; b.addEventListener('click', () => watch(id, name, $('img', b)?.src)); return b; }
const dlg = $('#watch'), canPlay = self === top && location.protocol.startsWith('http'); let from;
async function watch(id, name = '', img = '') {
  from = document.activeElement; let x, all = []; try { all = await get('videos.json'); x = all.find(v => v.id === id); } catch {}
  const link = 'https://www.youtube.com/watch?v=' + id, stage = $('.w-stage', dlg);
  // YouTube's player runs on the site's own address. Inside a preview frame it is blocked, so the picture leads to YouTube instead.
  stage.replaceChildren(canPlay ? el('iframe', { src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`, title: x?.t || name, allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', allowFullscreen: true, referrerPolicy: 'strict-origin-when-cross-origin' })
    : el('a', { href: link, target: '_blank', rel: 'noopener', className: 'watch', ariaLabel: 'לצפייה ביוטיוב' }, el('span', { className: 'art' }, x ? thumb(all, x) : img ? pic(img) : '', Object.assign(el('i'), { innerHTML: PLAY }))));
  $('h2', dlg).textContent = x?.t || name || 'סרטון'; $('.w-text', dlg).replaceChildren(...(x?.d || '').split('\n').filter(Boolean).map(t => el('p', { textContent: t })));
  $('.w-meta', dlg).textContent = x ? `${x.c}, ${mins(x.s)}` : ''; $('.w-out', dlg).href = link; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0;
}
$('.w-x', dlg).addEventListener('click', () => dlg.close());
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener('close', () => { $('.w-stage', dlg).replaceChildren(); from?.focus({ preventScroll: true }); });
document.addEventListener('click', e => { const a = e.target.closest?.('a[href*="youtu"]'); if (!a || dlg.contains(a) || e.metaKey || e.ctrlKey || e.shiftKey) return; const id = yt(a.href); if (id) { e.preventDefault(); watch(id, a.textContent.trim() || a.ariaLabel, $('img', a)?.src); } });

/* ---------- opening and closing ---------- */
let now = '';
function frame(title, sub, kids, m = {}, idx = []) {
  const [part, list] = PART[m.s] || PART.content, isList = m.k === list, up = isList || !list ? 'top' : list;
  const back = el('a', { className: 'back', href: '#' + up }, Object.assign(el('span'), { innerHTML: BACK }), up === 'top' ? 'לעמוד הבית' : part);
  const grow = null;
  const h1 = el('h1', { tabIndex: -1, id: 'page-t' }, title);
  const meta = [m.s === 'guides' && m.min && `${m.min} דקות קריאה`, m.s === 'guides' && m.date && `עודכן ב${m.date.replace(/^ב-?/, '')}`, m.tag].filter(Boolean).join(', ');
  const main = el('article', { className: 'p-body' }, kids), heads = $$(':scope > h2', main), wrap = el('div', { className: 'wrap p-wrap' });
  if (!isList && heads.length > 3 && m.s !== 'legal') {
    const nav = el('nav', { className: 'toc', ariaLabel: 'בעמוד הזה' }, el('details', { open: innerWidth > 860 }, el('summary', { textContent: 'בעמוד הזה' }), heads.map(h => { const b = el('button', { type: 'button', textContent: h.textContent }); b.addEventListener('click', () => { h.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); h.focus({ preventScroll: true }); }); return b; })));
    wrap.append(nav); wrap.classList.add('with-toc');
  }
  if (m.k === 'faq' || m.k === 'glossary') {
    const no = none(); main.prepend(el('div', { className: 'tools' }, find(m.k === 'faq' ? 'חיפוש בשאלות' : 'חיפוש מונח', q => { let any = 0;
      $$('.seek', main).forEach(n => { n.hidden = !!q && !n.textContent.toLowerCase().includes(q); any += !n.hidden; }); [...main.children].forEach(n => { if (n.matches('h2,h3,.facts,p:not(.none)')) n.hidden = !!q && (!n.matches('.facts') || $$('.seek', n).every(s => s.hidden)); }); no.hidden = any > 0; })), no);
  }
  wrap.append(main);
  // what to read next: neighbours from the same shelf
  const near = idx.filter(x => x.s === m.s && x.k !== m.k && (!m.cat || x.cat === m.cat)), at = idx.filter(x => x.s === m.s && (!m.cat || x.cat === m.cat)).findIndex(x => x.k === m.k), next = isList || ['legal', 'company', 'team'].includes(m.s) ? [] : [0, 1, 2].map(i => near[(at + i) % near.length]).filter((x, i, a) => x && a.indexOf(x) === i);
  const f = foot.cloneNode(true); f.classList.add('p-foot'); f.inert = false; f.removeAttribute('inert');
  page.replaceChildren(el('header', { className: 'p-head' }, el('div', { className: 'wrap' }, el('div', {}, back, h1, sub && p(sub, 'p-sub'), meta && el('p', { className: 'p-meta', textContent: meta })), grow)),
    el('div', { className: 'p-paper light' }, wrap, next.length ? el('aside', { className: 'wrap p-next' }, el('h2', { textContent: { services: 'עוד שירותים', companies: 'עוד חברות', events: 'עוד אירועים' }[m.s] || 'להמשיך לקרוא' }), el('ul', { className: 'rows' }, next.map(x => el('li', {}, el('a', { className: 'row-link', href: '#' + x.k }, el('span', {}, el('b', { textContent: x.t }), el('span', { textContent: x.x }))))))) : ''),
    el('section', { className: 'p-cta light gold' }, el('div', { className: 'wrap' }, el('h2', { textContent: 'ספרו לנו מה כבר יש לכם' }), go('קבעו שיחת היכרות', '#contact', 'btn'))), f);
  page.scrollTop = 0; h1.focus({ preventScroll: true });
}
const say = (t, b) => page.replaceChildren(el('div', { className: 'wrap p-wait', role: 'status' }, el('p', { textContent: t }), b));
function lift(on) {
  document.body.classList.toggle('reading', on); page.hidden = !on; home.inert = foot.inert = on; if (!on) page.replaceChildren();
  dispatchEvent(new Event('reading'));
}
const TITLE = document.title;
async function open(k) {
  now = k; const slow = setTimeout(() => now === k && say('טוען'), 250); if (page.hidden) lift(true); dlg.open && dlg.close();
  try {
    const idx = await get('index.json'); let title, sub, kids, m = idx.find(x => x.k === k);
    if (LIST[k]) { [title, sub, kids] = await LIST[k](idx); m = { k, s: k }; }
    else if (m) { let b = (await get(m.f)).find(x => x.k === k).b; title = m.t; if (b[0]?.[0] === 'lead') { sub = b[0][1]; b = b.slice(1); } kids = body(b); }
    clearTimeout(slow); if (now !== k) return;
    if (!m) return say('העמוד הזה לא נמצא.', go('לעמוד הבית', '#top', 'btn'));
    frame(title, sub, kids, m, idx); document.title = title + ' | WeCcelerate';
  } catch (e) {
    clearTimeout(slow); if (now !== k) return; const b = el('button', { type: 'button', className: 'btn', textContent: 'לנסות שוב' }); b.addEventListener('click', () => open(k)); say('הטעינה נכשלה. בדקו את החיבור לאינטרנט.', b);
  }
}
function route() {
  const k = decodeURIComponent(location.hash.slice(1)); if (isPage(k)) return open(k);
  if (page.hidden) return; now = ''; document.title = TITLE; lift(false);
  const to = k && document.getElementById(k); if (to) { to.scrollIntoView({ behavior: 'instant' }); if (k === 'contact') setTimeout(() => to.scrollIntoView({ behavior: 'instant' }), 120); }
}
addEventListener('hashchange', route); route();
/* a link to the page we are already on goes back to its top */
document.addEventListener('click', e => { const a = e.target.closest?.('a[href^="#"]'); if (a && !page.hidden && a.getAttribute('href') === location.hash) page.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); });
}
