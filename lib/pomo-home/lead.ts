/** Sends a lead from the static homepage to /api/home-lead, with where the visitor came from. */
import { attributionMetadata } from '@/lib/analytics/attribution';
import { trackLead } from '@/lib/analytics/meta-pixel';

const started = Date.now();
const attribution = attributionMetadata(); // stored on arrival, before the visitor moves on

/** True when the site accepted the lead. The WhatsApp chat opens either way. */
export async function sendLead(formType: 'home_cta' | 'whatsapp_gate', fields: Record<string, string>): Promise<boolean> {
  const url = new URL(location.href);
  const data: Record<string, string> = { ...fields, _ts: String(started), site: 'main', formType, sourceUrl: url.href, referrerUrl: document.referrer, ...attribution };
  for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid']) data[k] = url.searchParams.get(k) || '';
  try {
    const r = await fetch('/api/home-lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), keepalive: true });
    if (!r.ok) return false;
    if ((await r.json()).delivered) trackLead(formType);
    return true;
  } catch { return false; }
}
