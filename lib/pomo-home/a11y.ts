/**
 * The site's accessibility menu for the static homepage. Same options, texts and
 * saved settings as components/ui/AccessibilityWidget.tsx, so a choice made here
 * holds on the inner pages and the other way round.
 */
const KEY = 'weccelerate-a11y';
const DEFAULTS = { fontSize: 0, highContrast: false, grayscale: false, stopAnimations: false, highlightLinks: false, largeCursor: false, readingGuide: false };
type Settings = typeof DEFAULTS;
type Toggle = Exclude<keyof Settings, 'fontSize'>;
const TOGGLES: [Toggle, string, string][] = [
  ['highContrast', 'ניגודיות גבוהה', 'a11y-high-contrast'], ['grayscale', 'גווני אפור', 'a11y-grayscale'],
  ['stopAnimations', 'עצור אנימציות', 'a11y-stop-animations'], ['highlightLinks', 'הדגש קישורים', 'a11y-highlight-links'],
  ['largeCursor', 'סמן מוגדל', 'a11y-large-cursor'], ['readingGuide', 'סרגל קריאה', 'a11y-reading-guide'],
];

let s: Settings = { ...DEFAULTS };
try { s = { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* private mode */ }

// The design sets its text in px, so the root font size alone changes nothing:
// every font-size rule is multiplied instead. Sizes in em follow their parent.
type Sized = { style: CSSStyleDeclaration; prop: 'font' | 'font-size'; before: string; size: string; after: string; prio: string };
let sized: Sized[] | null = null;
function collect(rules: CSSRuleList, out: Sized[]) {
  for (const r of Array.from(rules)) {
    const style = (r as CSSStyleRule).style, inner = (r as CSSMediaRule).cssRules;
    if (style && !(r as CSSStyleRule).selectorText?.includes('a11y')) {
      // "font: 400 17px/1.6 var(--text)" holds a variable, so the browser reports no font-size for it
      const font = style.fontSize ? null : /^((?:\d+ )?)(.+?)(\/[\d.]+ var\(.+)$/.exec(style.getPropertyValue('font').trim());
      const prop = font ? 'font' : 'font-size', [before, size, after] = font ? font.slice(1) : ['', style.fontSize, ''];
      if (size && !/[\d.]em|%|inherit/.test(size)) out.push({ style, prop, before, size, after, prio: style.getPropertyPriority(prop) });
    }
    if (inner?.length) collect(inner, out);
  }
}
function scaleText(f: number) {
  if (f === 1 && !sized) return;
  if (!sized) { sized = []; for (const sheet of Array.from(document.styleSheets)) try { collect(sheet.cssRules, sized); } catch { /* the fonts file is on another domain */ } }
  for (const { style, prop, before, size, after, prio } of sized) {

    style.setProperty(prop, before + (f === 1 ? size : `calc(${size} * ${f})`) + after, prio);
  }
}

export function initA11y() {
  const html = document.documentElement;
  document.body.insertAdjacentHTML('beforeend', `
<button id="a11y-btn" class="float" type="button" aria-expanded="false" aria-controls="a11y-panel" aria-label="פתח הגדרות נגישות"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.2" r="1.9"/><path d="M4.5 8.6 10 9.8v4.4L8 21M19.5 8.6 14 9.8v4.4l2 6.8M10 9.8h4M10 14.2h4"/></svg></button>
<div id="a11y-panel" role="dialog" aria-label="נגישות" hidden>
  <div class="a11y-h"><b>נגישות</b><button type="button" data-do="close" aria-label="סגירה"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button></div>
  <div class="a11y-size"><span>גודל טקסט</span><button type="button" data-do="less" aria-label="הקטן טקסט">−</button><output aria-live="polite" dir="ltr"></output><button type="button" data-do="more" aria-label="הגדל טקסט">+</button></div>
  ${TOGGLES.map(([k, t]) => `<button class="a11y-t" type="button" role="switch" data-k="${k}">${t}<i aria-hidden="true"></i></button>`).join('')}
  <button class="a11y-r" type="button" data-do="reset">איפוס</button>
  <a href="/accessibility">הצהרת נגישות</a>
</div>
<div id="a11y-guide" aria-hidden="true" hidden></div>`);
  const $ = <T extends HTMLElement>(q: string) => document.querySelector(q) as T;
  const btn = $<HTMLButtonElement>('#a11y-btn'), panel = $('#a11y-panel'), guide = $('#a11y-guide');

  const apply = () => {
    scaleText(1 + s.fontSize * .125);
    html.classList.toggle('a11y-big', s.fontSize > 0);
    for (const [k, , c] of TOGGLES) { html.classList.toggle(c, s[k]); $(`[data-k="${k}"][role=switch]`).setAttribute('aria-checked', String(s[k])); }
    guide.hidden = !s.readingGuide;
    if (s.stopAnimations) document.querySelectorAll('video').forEach((v) => v.muted && v.pause());
    $('#a11y-panel output').textContent = `${100 + s.fontSize * 12.5}%`;
    $<HTMLButtonElement>('[data-do=less]').disabled = s.fontSize === 0;
    $<HTMLButtonElement>('[data-do=more]').disabled = s.fontSize === 5;
    const on = JSON.stringify(s) !== JSON.stringify(DEFAULTS);
    btn.classList.toggle('on', on); $('[data-do=reset]').hidden = !on;
  };
  const set = (v: Partial<Settings>) => { s = { ...s, ...v }; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* private mode */ } apply(); };
  const open = (o: boolean) => {
    panel.hidden = !o; btn.setAttribute('aria-expanded', String(o));
    if (o) $('[data-do=close]').focus(); else btn.focus();
  };

  btn.addEventListener('click', () => open(panel.hidden));
  panel.addEventListener('click', (e) => {
    const b = (e.target as Element).closest('button'); if (!b) return;
    const k = b.dataset.k as Toggle | undefined;
    if (k) return set({ [k]: !s[k] });
    if (b.dataset.do === 'close') return open(false);
    if (b.dataset.do === 'reset') { set(DEFAULTS); return $('[data-do=more]').focus(); }
    set({ fontSize: Math.max(0, Math.min(5, s.fontSize + (b.dataset.do === 'more' ? 1 : -1))) });
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { e.stopImmediatePropagation(); open(false); } }, true);
  addEventListener('pointerdown', (e) => { if (!panel.hidden && !(e.target as Element).closest('#a11y-panel,#a11y-btn')) { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
  addEventListener('pointermove', (e) => { if (s.readingGuide) guide.style.top = `${e.clientY - 20}px`; }, { passive: true });
  // The background films start by themselves; the founders' films, started by the visitor, have sound and play.
  document.addEventListener('play', (e) => { const v = e.target as HTMLVideoElement; if (s.stopAnimations && v.muted && !v.closest('dialog')) v.pause(); }, true);
  apply();
}
