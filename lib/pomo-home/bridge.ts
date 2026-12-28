/**
 * What the site adds to the agency's homepage:
 *  1. inner links hold real URLs (search engines, open in a new tab); a plain
 *     click opens the design's own reader
 *  2. the contact form is also saved as a lead (admin board + Pipedrive), next
 *     to the WhatsApp message the design opens
 *  3. the accessibility menu and the floating WhatsApp button of the inner pages
 *  4. phone, email, WhatsApp and map clicks are counted as on the inner pages
 * Compiled to public/pomo/bridge.js by scripts/pomo/import.mjs.
 */
import { trackClick, type TrackAction } from '@/lib/analytics/track';
import { initA11y } from './a11y';
import { initWhatsApp } from './whatsapp';
import { sendLead } from './lead';

initA11y();
initWhatsApp();

const CLICKS: [RegExp, TrackAction][] = [[/^tel:/, 'click.phone'], [/^mailto:/, 'click.email'], [/wa\.me/, 'click.whatsapp'], [/waze\.com/, 'click.waze'], [/google\.com\/maps/, 'click.maps']];

document.addEventListener('click', (e) => {
  const link = (e.target as Element | null)?.closest?.('a');
  const hit = link && CLICKS.find(([re]) => re.test(link.getAttribute('href') || ''));
  if (hit) trackClick(hit[1], { location: 'home' });

  const legal = /^#(privacy|terms|accessibility)$/.exec(link?.getAttribute('href') || '');
  if (legal) { e.preventDefault(); location.href = '/' + legal[1]; return; }

  const a = (e.target as Element | null)?.closest?.('a[data-k]') as HTMLAnchorElement | null;
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  const hash = '#' + a.dataset.k;
  if (location.hash === hash) document.getElementById('page')?.scrollTo({ top: 0, behavior: 'smooth' });
  else location.hash = hash;
});

const STAGES = ['', 'idea', 'mvp', 'early', 'growth', 'scale'];
const form = document.getElementById('lead') as HTMLFormElement;
const val = (id: string) => (document.getElementById(id) as HTMLInputElement).value.trim();
let sent = '';

// Runs after the design's own handler, which hides the form once the details are valid.
form.addEventListener('submit', async () => {
  if (!form.hidden) return;
  const data = {
    name: val('name'), phone: val('phone'), email: val('email'),
    stage: STAGES[(document.getElementById('stage') as HTMLSelectElement).selectedIndex] || '',
    message: form.dataset.idea || '', website: val('website'),
  };
  const same = Object.values(data).join('|');
  if (same === sent) return; // "edit details" and back without a change
  sent = same;
  if (!(await sendLead('home_cta', data))) sent = '';
});
