/**
 * What the site adds to the agency's homepage without touching its look:
 *  1. inner links hold real URLs (search engines, open in a new tab); a plain
 *     click opens the design's own reader
 *  2. the contact form is also saved as a lead (admin board + Pipedrive), next
 *     to the WhatsApp message the design opens
 * Compiled to public/pomo/bridge.js by scripts/pomo/import.mjs.
 */
import { attributionMetadata } from '@/lib/analytics/attribution';
import { trackLead } from '@/lib/analytics/meta-pixel';

const started = Date.now();
const attribution = attributionMetadata(); // stored on arrival, before the visitor moves on

document.addEventListener('click', (e) => {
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
  const url = new URL(location.href);
  const data: Record<string, string> = {
    name: val('name'), phone: val('phone'), email: val('email'),
    stage: STAGES[(document.getElementById('stage') as HTMLSelectElement).selectedIndex] || '',
    message: form.dataset.idea || '', website: val('website'), _ts: String(started),
    site: 'main', formType: 'home_cta', sourceUrl: url.href, referrerUrl: document.referrer, ...attribution,
  };
  for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid']) data[k] = url.searchParams.get(k) || '';
  const same = [data.name, data.phone, data.email, data.stage, data.message].join('|');
  if (same === sent) return; // "edit details" and back without a change
  sent = same;
  try {
    const r = await fetch('/api/home-lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), keepalive: true });
    if (!r.ok) throw r.status;
    if ((await r.json()).delivered) trackLead('home_cta');
  } catch { sent = ''; /* the WhatsApp message is still open for the visitor */ }
});
