// Shared by functions/api/order.js and functions/api/stripe-webhook.js. Files whose name starts with "_" are not routes.
// Brevo (transactional email) is the only outside service the site's server code calls. The only secret it needs is
// BREVO_API_KEY: a Brevo key made for this site only (sender orders@biofiling.eu), revocable in Brevo with one click.
// Never put a mailbox, CRM or payment key on this server.

import { brandHtml } from './_mail_html.js';

export const NOTICE_TO = [
  { email: 'denis@soily.world', name: 'Denis Radiuk' },
  { email: 'rediet@soilyworld.com', name: 'Rediet Getnet Temesgen' },
  { email: 'anhelina.lavreniuk@soily.world', name: 'Anhelina Lavreniuk' },
];

export const SENDER = { email: 'orders@biofiling.eu', name: 'BioFiling' };
export const BUYER_REPLY_TO = { email: 'my@gnerdix.com' };

// Look of the HTML version of the emails to buyers: the colours, wordmark and dark button of the site's own
// style.css (--forest, --ink, --lime, --paper, --muted, --line; .brand; .btn-dark). Change the look here only.
const FONT = "Inter,system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif";
export const BRAND = {
  name: 'BioFiling',
  site: 'https://www.biofiling.eu',
  font: FONT,
  headFont: '800 18px/1.3 ' + FONT,
  page: '#f8f8f1', card: '#ffffff', line: '#dee5dc', accent: '#c4f06e',
  text: '#172720', head: '#14372a', muted: '#56635b', link: '#14372a',
  btnBg: '#14372a', btnText: '#ffffff',
  barBg: '#f8f8f1',
  bar: '<a href="https://www.biofiling.eu" style="text-decoration:none;color:#14372a">' +
    '<span style="font:800 22px/1.1 ' + FONT + ';letter-spacing:-.02em;color:#14372a">BioFiling<sup style="font-size:11px">&trade;</sup></span><br>' +
    '<span style="font:700 12px/1.4 ' + FONT + ';letter-spacing:.09em;text-transform:uppercase;color:#56635b">by GreenClinic LifeScience</span></a>',
};

// Sends one email. html is optional: when given, it goes out as the HTML version next to the same words as plain text.
// Throws when Brevo does not accept it.
export async function sendBrevo(env, { to, subject, text, html, replyTo, tags }) {
  const body = { sender: SENDER, to, subject, textContent: text };
  if (html) body.htmlContent = html;
  if (replyTo && replyTo.email) body.replyTo = replyTo;
  if (tags && tags.length) body.tags = tags;
  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': env.BREVO_API_KEY, 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error('Brevo -> ' + res.status);
}

// Layout of every email to a buyer: greeting, body, TWO empty lines, closing, BioFiling, the seller line of the page footer.
export function buyerLetter(t, bodyLines) {
  return [t.hello, '', ...bodyLines, '', '', t.kind, 'BioFiling', t.legal].join('\n');
}

// The same letter as branded HTML: the same words, built from the text above.
export function buyerLetterHtml(t, bodyLines, lang) {
  return brandHtml(buyerLetter(t, bodyLines), BRAND, lang);
}
