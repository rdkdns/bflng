// Shared by functions/api/order.js and functions/api/stripe-webhook.js. Files whose name starts with "_" are not routes.
// Brevo (transactional email) is the only outside service the site's server code calls. The only secret it needs is
// BREVO_API_KEY: a Brevo key made for this site only (sender orders@biofiling.eu), revocable in Brevo with one click.
// Never put a mailbox, CRM or payment key on this server.

export const NOTICE_TO = [
  { email: 'denis@soily.world', name: 'Denis Radiuk' },
  { email: 'rediet@soilyworld.com', name: 'Rediet Getnet Temesgen' },
  { email: 'anhelina.lavreniuk@soily.world', name: 'Anhelina Lavreniuk' },
];

export const SENDER = { email: 'orders@biofiling.eu', name: 'BioFiling' };
export const BUYER_REPLY_TO = { email: 'my@gnerdix.com' };

// Sends one plain-text email. Throws when Brevo does not accept it.
export async function sendBrevo(env, { to, subject, text, replyTo, tags }) {
  const body = { sender: SENDER, to, subject, textContent: text };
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
