/* The idea check: four questions, no typing. The answers become the next steps and travel with the visitor's message. */
{
const $ = (s, r = document) => r.querySelector(s), box = $('#check-box'), form = $('#lead');
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter(Boolean)); return n; };
const ASK = [
  { q: 'מה יש לכם ביד היום?', of: 'שלב', a: { idea: 'רעיון בראש', sketch: 'שרטוט או אפיון', proto: 'אב טיפוס או גרסה ראשונה', sale: 'מוצר עם לקוחות' } },
  { q: 'איזה סוג של מוצר זה?', of: 'תחום', a: { digital: 'אפליקציה או תוכנה', physical: 'מוצר פיזי', medical: 'מוצר רפואי', other: 'משהו אחר' } },
  { q: 'מה כבר עשיתם?', of: 'כבר נעשה', many: true, a: { talk: 'דיברנו עם לקוחות אפשריים', market: 'בדקנו מתחרים', plan: 'כתבנו תוכנית עסקית', patent: 'הגשנו בקשה לפטנט', none: 'עוד כלום, וזה בסדר' } },
  { q: 'מה הכי חסר לכם עכשיו?', of: 'חסר', a: { worth: 'לדעת אם זה שווה משהו', build: 'מישהו שיבנה את זה', money: 'משקיעים', sell: 'לקוחות ושיווק' } },
];
const STEP = {
  talk: ['לדבר עם מי שאמור לקנות', 'לפני שמוציאים כסף על פיתוח, שומעים מאנשים איך הם מסתדרים היום בלי המוצר שלכם.'],
  market: ['לבדוק מי כבר ניסה', 'מחקר שוק מראה מה קיים, כמה זה עולה ואיפה נשאר לכם מקום.'],
  doctor: ['לשמוע רופא מומחה', 'חוות דעת קלינית וכיוון רגולטורי יכולים לשנות את המוצר, ולכן שומעים אותם מוקדם.'],
  patent: ['לברר איך מגינים על ההמצאה', 'את זה עושים לפני שמציגים אותה בפומבי.'],
  plan: ['לכתוב תוכנית עסקית', 'כמה זה עולה, ממי מרוויחים ומתי. אלה השאלות הראשונות של כל משקיע.'],
  digital: ['לאפיין גרסה ראשונה', 'מחליטים מה חייבים ללמוד מהמשתמשים הראשונים, ובונים רק את זה.'],
  physical: ['לבנות אב טיפוס', 'משהו שאפשר להחזיק ביד, לבדוק ולתקן לפני שהולכים לייצור.'],
  money: ['להתכונן לפגישה עם משקיע', 'מצגת, מספרים ותרגול של השאלות הקשות. ואז מתחילים להיפגש.'],
  sell: ['לנסח מסר אחד ברור', 'למי זה מיועד ולמה עכשיו. רק אחר כך מעלים קמפיינים.'],
  next: ['לתכנן את הגרסה הבאה', 'מה המשתמשים מבקשים, מה מעכב אותם ומה שווה לבנות קודם.'],
  grow: ['לבדוק מה באמת עובד', 'מאיפה מגיעים הלקוחות, כמה עולה להביא אותם ומה כדאי להגדיל.'],
};
const HELP = { worth: ['business-consulting', 'ייעוץ עסקי ואסטרטגי'], digital: ['digital-product', 'פיתוח מוצר דיגיטלי'], physical: ['physical-product', 'פיתוח מוצר פיזי'], medical: ['medtech-leumit', 'מסלול MedTech עם לאומית'], money: ['investor-preparation', 'הכנה למשקיעים'], sell: ['marketing', 'שיווק ויח"צ לסטארטאפים'] };
const got = [null, null, new Set(), null]; let at = 0;

function plan() {
  const [stage, kind, done, need] = got, early = stage !== 'sale', list = [];
  if (kind === 'medical' && early) list.push('doctor');
  if (early && !done.has('talk')) list.push('talk');
  if (early && !done.has('market')) list.push('market');
  if (kind === 'physical' && early && !done.has('patent')) list.push('patent');
  if (!done.has('plan')) list.push('plan');
  const made = stage === 'proto' || stage === 'sale', make = made ? 'next' : kind === 'digital' ? 'digital' : kind === 'other' ? 'plan' : 'physical';
  const last = { worth: early ? null : 'grow', build: make, money: 'money', sell: early ? 'sell' : 'grow' }[need];
  const out = list.filter(s => s !== last).slice(0, last ? 2 : 3); if (last) out.push(last);
  return out.length ? out : [make];
}
const help = () => { const [, kind, , need] = got; return HELP[kind === 'medical' && need !== 'sell' ? 'medical' : need === 'build' ? (HELP[kind] ? kind : 'worth') : need]; };
const said = () => ASK.map((s, i) => `${s.of}: ${s.many ? [...got[i]].map(k => s.a[k]).join(', ') || 'לא צוין' : s.a[got[i]]}`);

function draw(focus) {
  const top = el('div', { className: 'ck-top' }, el('div', { className: 'ck-bar', ariaHidden: 'true' }, ...ASK.map((_, i) => el('i', { className: i < at || at === ASK.length ? 'full' : i === at ? 'here' : '' }))));
  let title;
  if (at < ASK.length) {
    const s = ASK[at], keep = got[at];
    title = el('h3', { tabIndex: -1, textContent: s.q });
    top.append(el('p', { textContent: `שאלה ${at + 1} מתוך ${ASK.length}${s.many ? '. אפשר לבחור כמה' : ''}` }));
    const opts = el('div', { className: 'ck-opts', role: 'group' }, ...Object.entries(s.a).map(([k, t]) => {
      const b = el('button', { type: 'button', textContent: t }); b.dataset.k = k; b.setAttribute('aria-pressed', s.many ? keep.has(k) : keep === k);
      b.addEventListener('click', () => {
        if (!s.many) { got[at] = k; opts.querySelectorAll('button').forEach(o => o.setAttribute('aria-pressed', o === b)); const here = at; setTimeout(() => { if (at === here) { at++; draw(true); } }, 170); return; }
        keep.has(k) ? keep.delete(k) : keep.add(k); if (k === 'none') { if (keep.has(k)) { keep.clear(); keep.add(k); } } else keep.delete('none');
        opts.querySelectorAll('button').forEach(o => o.setAttribute('aria-pressed', keep.has(o.dataset.k)));
      }); return b;
    }));
    opts.setAttribute('aria-label', s.q);
    const foot = el('div', { className: 'ck-foot' });
    if (s.many) { const n = el('button', { type: 'button', className: 'btn', textContent: 'המשך' }); n.addEventListener('click', () => { at++; draw(true); }); foot.append(n); }
    if (at) { const b = el('button', { type: 'button', className: 'ck-back', textContent: 'לשאלה הקודמת' }); b.addEventListener('click', () => { at--; draw(true); }); foot.append(b); }
    box.replaceChildren(top, title, opts, foot);
  } else {
    const [first, ...rest] = plan(), [url, name] = help();
    title = el('h3', { tabIndex: -1 }, el('span', { textContent: 'הצעד הבא שלכם' }), STEP[first][0]);
    const go = el('a', { className: 'btn', href: '#contact', textContent: 'לשיחה על הצעד הזה' }); go.addEventListener('click', attach);
    const again = el('button', { type: 'button', className: 'ck-back', textContent: 'להתחיל מחדש' }); again.addEventListener('click', () => { got[0] = got[1] = got[3] = null; got[2].clear(); at = 0; attach.off(); draw(true); });
    box.replaceChildren(top, title, el('p', { className: 'ck-why', textContent: STEP[first][1] }),
      rest.length ? el('div', { className: 'ck-then' }, el('h4', { textContent: 'ואחר כך' }), el('ul', {}, ...rest.map(s => el('li', {}, el('b', { textContent: STEP[s][0] }), el('p', { textContent: STEP[s][1] }))))) : null || '',
      el('p', { className: 'ck-help' }, 'מי שעוזר בזה אצלנו: ', el('a', { className: 'link', href: '#services-' + url, textContent: name })),
      el('div', { className: 'ck-foot' }, go, again), el('p', { className: 'ck-note', textContent: 'זה כיוון ראשוני לפי התשובות שלכם. את התמונה המלאה בונים בשיחה.' }));
  }
  if (focus) { title.focus({ preventScroll: true }); if (box.getBoundingClientRect().top < 76) scrollTo({ top: box.getBoundingClientRect().top + scrollY - 92, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
}
/* the answers go along with the form, in sight of the visitor and removable */
const note = $('#idea-note');
function attach() {
  const lines = said(); form.dataset.idea = ['בדיקת הרעיון באתר:', ...lines, 'הצעד הבא: ' + STEP[plan()[0]][0]].join('\n');
  $('span', note).textContent = lines.join('. '); note.hidden = false;
  const stage = $('#stage'); if (!stage.value) { stage.selectedIndex = { idea: 1, sketch: 1, proto: 3, sale: 4 }[got[0]]; stage.dispatchEvent(new Event('input', { bubbles: true })); }
}
attach.off = () => { delete form.dataset.idea; note.hidden = true; };
$('button', note).addEventListener('click', () => { attach.off(); $('#name').focus(); });
draw();
}
