/**
 * The floating WhatsApp button and the short card before the chat, as on the
 * inner pages (components/ui/WhatsAppFloat.tsx): the lead is saved, then the chat opens.
 */
import { WHATSAPP_NEEDS, buildWhatsAppUrl, type WhatsAppNeed } from '@/lib/leads/whatsapp-gate';
import { trackClick } from '@/lib/analytics/track';
import { sendLead } from './lead';

const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';

export function initWhatsApp() {
  document.body.insertAdjacentHTML('beforeend', `
<button id="wa-btn" class="float" type="button" aria-haspopup="dialog" aria-label="שלחו לנו הודעה בוואטסאפ">${ICON}</button>
<dialog id="wa-gate" class="light" aria-labelledby="wa-t">
  <button class="wa-x" type="button" aria-label="סגירה"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button>
  <form novalidate>
    <h2 id="wa-t">יש לך רעיון? בואו נדבר.</h2><p>שם, טלפון ומה חסר לך. הצ׳אט נפתח מיד.</p>
    <fieldset><legend>מה הכי חסר לכם עכשיו?</legend>${WHATSAPP_NEEDS.map((n) => `<label><input type="radio" name="need" value="${n.value}"><span>${n.he}</span></label>`).join('')}</fieldset>
    <div class="f"><label for="wa-name">שם מלא</label><input id="wa-name" type="text" autocomplete="name" aria-describedby="wa-name-err"><span class="err" id="wa-name-err"></span></div>
    <div class="f"><label for="wa-phone">טלפון</label><input id="wa-phone" type="tel" autocomplete="tel" dir="ltr" style="text-align:right" aria-describedby="wa-phone-err"><span class="err" id="wa-phone-err"></span></div>
    <div class="f"><label for="wa-email">אימייל (לא חובה)</label><input id="wa-email" type="email" autocomplete="email" dir="ltr" style="text-align:right" aria-describedby="wa-email-err"><span class="err" id="wa-email-err"></span></div>
    <div class="trap" aria-hidden="true"><input id="wa-site" type="text" tabindex="-1" autocomplete="off"></div>
    <button class="btn" type="submit">המשיכו לוואטסאפ</button>
    <small>הפרטים משמשים ליצירת קשר בלבד. <a href="/privacy">מדיניות הפרטיות</a></small>
  </form>
  <div class="wa-done" hidden><h2 tabindex="-1">ממשיכים בוואטסאפ</h2><p>הצ׳אט נפתח בחלון חדש. אם לא, לחצו על הכפתור.</p><a class="btn" target="_blank" rel="noopener">פתחו את הצ׳אט בוואטסאפ</a></div>
</dialog>`);
  const $ = <T extends HTMLElement>(q: string) => document.querySelector(q) as T;
  const gate = $<HTMLDialogElement>('#wa-gate'), form = $<HTMLFormElement>('#wa-gate form'), done = $('#wa-gate .wa-done');
  const val = (id: string) => $<HTMLInputElement>('#wa-' + id).value.trim();
  const rules: Record<string, (v: string) => string> = {
    name: (v) => (v.length > 1 ? '' : 'כתבו שם מלא'),
    phone: (v) => (/^[+]?\d[\d\s\-()]{6,19}$/.test(v) && v.replace(/\D/g, '').length >= 9 ? '' : 'כתבו מספר טלפון תקין, למשל 050-1234567'),
    email: (v) => (!v || /^\S+@\S+\.\S{2,}$/.test(v) ? '' : 'כתבו כתובת אימייל תקינה'),
  };
  const check = (id: string) => {
    const err = rules[id](val(id));
    $(`#wa-${id}-err`).textContent = err; $('#wa-' + id).setAttribute('aria-invalid', String(!!err)); return !err;
  };
  for (const id in rules) $('#wa-' + id).addEventListener('input', () => { if ($('#wa-' + id).getAttribute('aria-invalid') === 'true') check(id); });

  $('#wa-btn').addEventListener('click', () => {
    form.hidden = false; done.hidden = true; gate.showModal(); $('#wa-name').focus({ preventScroll: true });
    trackClick('click.whatsapp', { location: 'float-button', gate: 'open' });
  });
  gate.addEventListener('click', (e) => { if (e.target === gate || (e.target as Element).closest('.wa-x')) gate.close(); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const bad = Object.keys(rules).filter((id) => !check(id));
    if (bad.length) return $('#wa-' + bad[0]).focus();
    const need = (form.querySelector('[name=need]:checked') as HTMLInputElement | null)?.value as WhatsAppNeed | undefined;
    const label = WHATSAPP_NEEDS.find((n) => n.value === need)?.he;
    const url = buildWhatsAppUrl({ name: val('name'), need });
    // Opened in the click itself: a phone blocks a window that opens after a wait.
    window.open(url, '_blank', 'noopener');
    $<HTMLAnchorElement>('#wa-gate .wa-done a').href = url;
    form.hidden = true; done.hidden = false; $('#wa-gate .wa-done h2').focus();
    const ok = await sendLead('whatsapp_gate', { name: val('name'), phone: val('phone'), email: val('email'), message: label ? `מה הכי חסר לכם עכשיו? ${label}` : '', website: val('site') });
    trackClick('click.whatsapp', { location: 'float-button', gate: ok ? 'lead' : 'pass' });
  });

  // On a phone the button would sit on the contact form, which leads to WhatsApp anyway.
  new IntersectionObserver((es) => document.body.classList.toggle('at-form', es[es.length - 1].isIntersecting), { threshold: .15 }).observe($('#lead').parentElement!);
}
