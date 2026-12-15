// Cloudflare Pages Function: POST /api/order
// Receives the request form of biofiling.eu and delivers it directly, with nobody in between:
//   1. OnePageCRM: through the public web form "biofiling.eu site form (automatic)" (functions/_deliver.js). The contact
//      is created as a Lead with tag biofiling-site, a next action, the full request in Background, and OnePageCRM
//      emails Denis Radiuk.
//   2. Google Sheet "biofiling.eu requests from the site (live)" of denis@gnerdix.com, one row per request, through its
//      public Google Form; Google emails the owner on every new row.
//   3. Only if the secret BREVO_API_KEY is set on the Pages project (a Brevo key for this site only, it can send mail
//      and nothing else): the internal notice to NOTICE_TO and an acknowledgement to the buyer in the page language
//      (texts in functions/_texts.js, all taken from the site).
// No CRM, Google, mailbox or payment key is ever kept on this server (the owner's security rule).
// The form answers ok when at least one of the three deliveries worked; if none worked it answers 502 and the page
// shows its "email us" fallback with the mailto link, so no request is lost.

import { NOTICE_TO, BUYER_REPLY_TO, sendBrevo, buyerLetter, buyerLetterHtml } from '../_brevo.js';
import { LANGS, ackLetterParts } from '../_texts.js';
import { sendToCrm, sendToSheet } from '../_deliver.js';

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

  const unit = samples <= 3 ? 189 : samples <= 5 ? 179 : 169;
  const isPriced = intent === 'order' && samples > 0;
  const summary =
    'biofiling.eu form, ' + new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC\n' +
    'Type: ' + INTENTS[intent] + (stage === 2 ? ' (details added after a sample-report request)' : '') + '\n' +
    'Samples: ' + (samples || 'not stated') + '\n' +
    'Price shown on the page: ' + (!isPriced ? 'not applicable'
      : 'EUR ' + unit + ' per sample, EUR ' + samples * unit + ' (before VAT, VAT added at checkout; buyer posts the samples, BioFiling charges no shipping)') + '\n' +
    'Country: ' + (country || 'not stated') + '\n' +
    'Crops: ' + (crop || 'not stated') + '\n' +
    'Page language: ' + (lang || 'not stated') + '\n' +
    'Came from: ' + (origin || 'not known') + '\n' +
    'Message: ' + (message || 'none') + '\n' +
    'Consent to be contacted about this request: yes';

  const actionText = (intent === 'order'
    ? 'Reply to BioFiling order request' + (samples ? ' (' + samples + ' samples)' : '')
    : intent === 'report' ? 'Send BioFiling sample report' : 'Answer BioFiling question').slice(0, 140);

  const sent = { crm: false, sheet: false, mail: false };

  // (a) OnePageCRM, directly.
  try {
    sent.crm = await sendToCrm({ email, country, background: summary + '\nEmail: ' + email });
  } catch (err) {
    console.log('crm delivery failed: ' + err.message);
  }

  // (b) The Google Sheet row and (c) the Brevo notice, at the same time.
  const sheetJob = sendToSheet({
    type: INTENTS[intent] + (stage === 2 ? ' (details added)' : ''),
    email,
    samples: samples || '',
    price: isPriced ? samples * unit + ' (' + samples + ' x ' + unit + ')' : '',
    country,
    crops: crop,
    lang,
    origin,
    message,
    crm: sent.crm ? 'yes' : 'no',
  }).then(() => { sent.sheet = true; }, err => console.log('sheet delivery failed: ' + err.message));

  const mailJob = !env.BREVO_API_KEY ? Promise.resolve() : sendBrevo(env, {
    to: NOTICE_TO,
    replyTo: { email },
    subject: 'biofiling.eu: ' + actionText + ' from ' + email,
    text: summary + '\nEmail: ' + email,
  }).then(() => { sent.mail = true; }, err => console.log('order notice failed: ' + err.message));

  await Promise.all([sheetJob, mailJob]);

  if (!sent.crm && !sent.sheet && !sent.mail) return json({ ok: false, error: 'not_delivered' }, 502);

  // (d) The acknowledgement to the buyer, only with the Brevo key, best effort: a failure is only logged.
  if (env.BREVO_API_KEY) {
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
  }

  return json({ ok: true, delivered: sent }, 200);
}
