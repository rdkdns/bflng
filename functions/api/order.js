// Cloudflare Pages Function: POST /api/order
// Receives the request form and sends two emails through Brevo (sender orders@biofiling.eu):
//   1. the internal notice to Denis Radiuk, Rediet Getnet Temesgen and Anhelina Lavreniuk (reply-to = the buyer); the
//      customer entry in OnePageCRM is made by hand from this notice. No CRM, mailbox or payment key is ever kept on this
//      server (the owner's security rule): there is no OnePageCRM code and no OPCRM_* secret here any more.
//   2. an acknowledgement to the buyer, plain text, in the page language (texts in functions/_texts.js, all taken from the site).
// Needs one secret on the Pages project (Settings > Variables and Secrets):
//   BREVO_API_KEY   a Brevo key made for this site only (a key named biofiling.eu); it can send mail and nothing else.
// Without it the function answers 503 and the page shows its "form could not be sent, email us" message with the mailto link.
// If the internal notice cannot be sent it answers 502, so the page does the same and no request is lost.
// A failed acknowledgement to the buyer is only logged; the form still answers ok. No data is stored anywhere.

import { NOTICE_TO, BUYER_REPLY_TO, sendBrevo, buyerLetter, buyerLetterHtml } from '../_brevo.js';
import { LANGS, ackLetterParts } from '../_texts.js';

const INTENTS = { order: 'Order', report: 'Sample report request', question: 'Question' };

function json(body, status) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

function clean(value, max) {
  return String(value == null ? '' : value).replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max);
}

export async function onRequestPost({ request, env }) {
  let input;
  try { input = await request.json(); } catch (e) { return json({ ok: false, error: 'bad_request' }, 400); }

  // Honeypot: real visitors never fill the hidden "website" field.
  if (clean(input.website, 200)) return json({ ok: true }, 200);

  const intent = INTENTS[input.intent] ? input.intent : 'report';
  const stage = input.stage === 2 ? 2 : 1;
  const email = clean(input.email, 160).toLowerCase();
  const country = clean(input.country, 80);
  const crop = clean(input.crop, 200);
  const message = clean(input.message, 1500);
  const lang = clean(input.lang, 5);
  const samples = Math.max(0, Math.min(100000, parseInt(input.samples, 10) || 0));
  const origin = [
    ['utm_source', input.utm_source], ['utm_medium', input.utm_medium],
    ['utm_campaign', input.utm_campaign], ['utm_content', input.utm_content], ['referrer', input.referrer],
  ].map(([k, v]) => [k, clean(v, 80)]).filter(([, v]) => v).map(([k, v]) => k + '=' + v).join(', ');

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || input.consent !== true) {
    return json({ ok: false, error: 'invalid' }, 422);
  }
  if (!env.BREVO_API_KEY) return json({ ok: false, error: 'not_configured' }, 503);

  const unit = samples <= 3 ? 189 : samples <= 5 ? 179 : 169;
  const summary =
    'biofiling.eu form, ' + new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC\n' +
    'Type: ' + INTENTS[intent] + (stage === 2 ? ' (details added after a sample-report request)' : '') + '\n' +
    'Samples: ' + (samples || 'not stated') + '\n' +
    'Price shown on the page: ' + (intent !== 'order' || !samples ? 'not applicable'
      : 'EUR ' + unit + ' per sample, EUR ' + samples * unit + ' (VAT included where it applies; shipping extra)') + '\n' +
    'Country: ' + (country || 'not stated') + '\n' +
    'Crops: ' + (crop || 'not stated') + '\n' +
    'Page language: ' + (lang || 'not stated') + '\n' +
    'Came from: ' + (origin || 'not known') + '\n' +
    'Message: ' + (message || 'none') + '\n' +
    'Consent to be contacted about this request: yes';

  const actionText = (intent === 'order'
    ? 'Reply to BioFiling order request' + (samples ? ' (' + samples + ' samples)' : '')
    : intent === 'report' ? 'Send BioFiling sample report' : 'Answer BioFiling question').slice(0, 140);

  // (a) The internal notice. If it cannot be sent, answer 502 so the page offers the email fallback and no request is lost.
  try {
    await sendBrevo(env, {
      to: NOTICE_TO,
      replyTo: { email },
      subject: 'biofiling.eu: ' + actionText + ' from ' + email,
      text: summary + '\nEmail: ' + email,
    });
  } catch (err) {
    console.log('order notice failed: ' + err.message);
    return json({ ok: false, error: 'notice_failed' }, 502);
  }

  // (b) The acknowledgement to the buyer, best effort: a failure is only logged.
  try {
    const parts = ackLetterParts(LANGS.indexOf(lang) >= 0 ? lang : 'en', intent, stage, samples);
    await sendBrevo(env, {
      to: [{ email }],
      replyTo: BUYER_REPLY_TO,
      subject: parts.subject,
      text: buyerLetter(parts.t, parts.lines),
      html: buyerLetterHtml(parts.t, parts.lines, LANGS.indexOf(lang) >= 0 ? lang : 'en'),
      tags: ['bf-request'],
    });
  } catch (err) {
    console.log('buyer acknowledgement failed: ' + err.message);
  }

  return json({ ok: true }, 200);
}
