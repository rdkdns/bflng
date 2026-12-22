// Cloudflare Pages Function: POST /api/stripe-webhook
// Sends the "order paid" email to the buyer and an internal notice when a BioFiling payment is completed.
//
// What it needs in Stripe (account "BioFiling"): one webhook endpoint
//   URL    https://www.biofiling.eu/api/stripe-webhook
//   event  checkout.session.completed   (nothing else is needed)
// and in the Pages project (Settings > Variables and Secrets), set by the owner himself:
//   STRIPE_WEBHOOK_SECRET   the signing secret of that webhook endpoint (starts with whsec_). It can only check that a
//                           message really came from Stripe; it cannot read, change or charge anything.
//   BREVO_API_KEY           the Brevo key made for this site only (sends mail, nothing else).
// No Stripe API key is used or needed here and none may be put on this server. The endpoint makes no Stripe call.
// Without either secret it answers 503. A request whose signature does not match, or whose timestamp is older than
// 5 minutes, is answered 400.
//
// Handled: checkout.session.completed with payment_status "paid" whose client_reference_id starts with "bf_"
// (written by site.js and /api/checkout as bf_<language>_<number of samples>) or whose metadata.site is "biofiling.eu".
// Every other event is answered 200 and ignored.
// Emails: first the internal notice to NOTICE_TO (a failure is only logged), then the buyer's email in the buyer's
// language. 200 when Brevo accepted the buyer's email; 500 when it did not, so Stripe retries (a retry sends the
// internal notice again; it carries the same Stripe session id). Without a buyer address only the notice goes out.

import { NOTICE_TO, BUYER_REPLY_TO, sendBrevo, buyerLetter, buyerLetterHtml } from '../_brevo.js';
import { paidLetterParts, pickLang } from '../_texts.js';

const TOLERANCE_SECONDS = 300;

function reply(status, note) {
  return new Response(note || null, { status, headers: { 'Cache-Control': 'no-store' } });
}

function hexToBytes(hex) {
  if (!/^[0-9a-f]+$/i.test(hex) || hex.length % 2) return null;
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

// Stripe-Signature: t=<unix time>,v1=<hex HMAC-SHA256 of "<t>.<raw body>">[,v1=...]
async function signatureValid(secret, raw, header) {
  const parts = String(header || '').split(',').map((p) => p.trim().split('='));
  const t = (parts.find((p) => p[0] === 't') || [])[1];
  const sigs = parts.filter((p) => p[0] === 'v1').map((p) => p[1]).filter(Boolean);
  const stamp = parseInt(t, 10);
  if (!stamp || !sigs.length) return false;
  if (Math.abs(Date.now() / 1000 - stamp) > TOLERANCE_SECONDS) return false;
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  let ok = false;
  for (const s of sigs) {
    const bytes = hexToBytes(s);
    // subtle.verify compares in constant time
    if (bytes && (await crypto.subtle.verify('HMAC', key, bytes, enc.encode(stamp + '.' + raw)))) ok = true;
  }
  return ok;
}

export async function onRequestPost({ request, env }) {
  if (!env.STRIPE_WEBHOOK_SECRET || !env.BREVO_API_KEY) return reply(503);

  const raw = await request.text();
  if (!(await signatureValid(env.STRIPE_WEBHOOK_SECRET, raw, request.headers.get('Stripe-Signature')))) return reply(400);

  let event;
  try { event = JSON.parse(raw); } catch (e) { return reply(400); }
  if (!event || event.type !== 'checkout.session.completed') return reply(200);

  const s = (event.data && event.data.object) || {};
  const ref = String(s.client_reference_id || '');
  const meta = s.metadata || {};
  if (s.payment_status !== 'paid' || !(ref.indexOf('bf_') === 0 || meta.site === 'biofiling.eu')) return reply(200);

  const m = /^bf_([a-z0-9]+)_(\d+)(?:_[ab])?$/.exec(ref);
  const lang = pickLang(m ? m[1] : String(meta.lang || ''));
  const qty = Math.max(0, parseInt(m ? m[2] : meta.qty, 10) || parseInt(meta.qty, 10) || 0);

  const cd = s.customer_details || {};
  const email = String(cd.email || s.customer_email || '').trim();
  const crops = ((s.custom_fields || []).find((f) => f && f.key === 'crops') || {}).text;
  const cropsText = crops && crops.value ? crops.value : '';
  const amount = ((s.amount_total || 0) / 100).toFixed(2);
  const currency = String(s.currency || '').toUpperCase();

  // Internal notice first, so a payment is never missed; a failure here does not change the answer.
  try {
    await sendBrevo(env, {
      to: NOTICE_TO,
      replyTo: /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? { email } : undefined,
      subject: 'biofiling.eu: PAID ' + qty + ' samples, ' + amount + ' ' + currency + ' from ' + (email || 'no email'),
      text: [
        'Stripe session: ' + (s.id || 'not stated'),
        'Amount: ' + amount + ' ' + currency,
        'Samples: ' + (qty || 'not stated'),
        'Page language: ' + lang,
        'Buyer email: ' + (email || 'not stated'),
        'Name: ' + (cd.name || 'not stated'),
        'Country: ' + ((cd.address && cd.address.country) || 'not stated'),
        'Phone: ' + (cd.phone || 'not stated'),
        ...(cropsText ? ['Crops: ' + cropsText] : []),
        '',
        'Enter this order in OnePageCRM.',
      ].join('\n'),
    });
  } catch (err) {
    console.log('paid notice failed: ' + err.message);
  }

  if (!email) { console.log('paid event without a buyer address: ' + (s.id || '')); return reply(200); }

  try {
    const parts = paidLetterParts(lang, qty);
    await sendBrevo(env, {
      to: [{ email }],
      replyTo: BUYER_REPLY_TO,
      subject: parts.subject,
      text: buyerLetter(parts.t, parts.lines),
      html: buyerLetterHtml(parts.t, parts.lines, lang),
      tags: ['bf-paid'],
    });
  } catch (err) {
    console.log('paid email to buyer failed: ' + err.message);
    return reply(500);
  }
  return reply(200);
}
