/**
 * Lead endpoint for the homepage form and WhatsApp card (a static page, so it cannot call the
 * server action itself). Same validation, spam filter and delivery as every
 * other form: it only hands the fields to submitContactForm.
 */
import { NextRequest, NextResponse } from 'next/server';
import { submitContactForm } from '@/app/actions/leads';

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin');
  let sameSite = false;
  try { sameSite = !!origin && new URL(origin).host === request.headers.get('host'); } catch { /* bad origin */ }
  if (!sameSite) return NextResponse.json({ success: false }, { status: 403 });

  let body: unknown;
  try { body = await request.json(); } catch { body = null; }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return NextResponse.json({ success: false }, { status: 400 });

  const form = new FormData();
  for (const [k, v] of Object.entries(body).slice(0, 40)) if (typeof v === 'string') form.set(k, v.slice(0, 4000));
  form.set('site', 'main');
  form.set('formType', form.get('formType') === 'whatsapp_gate' ? 'whatsapp_gate' : 'home_cta');

  const { success, delivered, errors } = await submitContactForm({ success: false, message: '' }, form);
  return NextResponse.json({ success, delivered: !!delivered, errors }, { status: success ? 200 : 422 });
}
