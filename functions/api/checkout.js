// Cloudflare Pages Function: GET /api/checkout?n=<samples>&lang=<en|uk|pl|de>[&code=<promotion code>]
// Opens a Stripe Checkout page that shows euro only (6 Dec 2026).
// Why: Stripe Payment Links always show the buyer a converted local currency first (Adaptive Pricing is "Always on"
// for Payment Links and cannot be switched off), with a conversion fee for the buyer. A Checkout Session can switch it off.
//
// Needs ONE secret on the Pages project (Settings > Variables and Secrets), set by the owner himself:
//   STRIPE_CHECKOUT_KEY   a RESTRICTED key of the Stripe account "BioFiling" (acct_1UcO7pGuE4bZKosg) with only
//                         Checkout Sessions: Write and Promotion Codes: Read. It can create a payment page and
//                         nothing else: no refunds, no payouts, no customer data. Revoke it in Stripe with one click.
// Without the secret, or if Stripe answers with an error, the buyer is sent to the same Payment Link as before,
// so the pay button never breaks. The answer header X-BF-Checkout says which path was taken.

const PRICE = {
  t1: 'price_1UmuWxGuE4bZKosgmZnrb3r3', // 1 to 3 samples, EUR 189 per sample, before VAT (VAT added on top, 15 Dec 2026)
  t2: 'price_1UmuWxGuE4bZKosgwJtgAtfF', // 4 or 5 samples, EUR 179 per sample
  t3: 'price_1UmuWyGuE4bZKosgATFDUU8C', // 6 or more samples, EUR 169 per sample
  t4: 'price_1Uqgy9GuE4bZKosgvGnG7pTT', // 96 samples in one order, and every further 96: EUR 149 per sample, before VAT (Denis Radiuk, 25 Dec 2026)
};

// The Payment Links the page used before (same table as in site.js): index = number of samples, MORE = 11 and above.
const LINK = ['', '4gM00jfAzdB62V50hb3Je0e', '6oU3cvfAzaoUgLV2pj3Je0f', 'eVq5kDcon0Ok9jt1lf3Je0g', '00wbJ1conbsYfHR4xr3Je0h',
  '00w9ATagf54AeDN2pj3Je0i', '00weVd2NN0OkgLV4xr3Je0j', '14A5kDewvgNi3Z94xr3Je0k', 'fZu00j4VV54AcvF8NH3Je0l',
  '14A8wP887bsY1R1fc53Je0m', 'aFa00j5ZZfJegLVgg93Je0n'];
const MORE = '7sY3cv1JJ9kQ53d6Fz3Je0o';

// Every language home of the site; Denis Radiuk's yes 16 Dec 2026 ("You have my yeses for ALL"): back from Stripe returns to the buyer's own language page.
// Codes arrive only from live language pages (html lang), so planned languages are listed in advance.
const LANGS = ['en', 'uk', 'pl', 'de', 'es', 'pt', 'it', 'el', 'fr', 'mt', 'ga', 'cy', 'ca', 'eu', 'gl', 'nl', 'hr', 'sl', 'bg', 'ro', 'hu', 'cs', 'sk', 'lt', 'lv', 'et', 'sv', 'da', 'fi', 'nb', 'no'];
const STRIPE_LOCALE = {
  en: 'en', pl: 'pl', de: 'de', es: 'es', pt: 'pt', it: 'it', el: 'el', fr: 'fr',
  mt: 'mt', nl: 'nl', hr: 'hr', sl: 'sl', bg: 'bg', ro: 'ro', hu: 'hu', cs: 'cs',
  sk: 'sk', lt: 'lt', lv: 'lv', et: 'et', sv: 'sv', da: 'da', fi: 'fi', nb: 'nb', no: 'nb',
};
const CROP_LABEL = {
  en: 'Crop(s)', uk: 'Культура(и)', pl: 'Uprawa(y)', de: 'Kultur(en)', es: 'Cultivo(s)',
  pt: 'Cultura(s)', it: 'Coltura(e)', el: 'Καλλιέργεια(ες)', fr: 'Culture(s)', nl: 'Gewas(sen)',
  mt: 'Għelejjel', ga: 'Barr(aí)', cy: 'Cnwd/Cnydau', ca: 'Cultiu(s)', eu: 'Labore(ak)', gl: 'Cultivo(s)',
  hr: 'Kultura(e)', sl: 'Kultura(e)', bg: 'Култура(и)', ro: 'Cultură(i)', hu: 'Növény(ek)',
  cs: 'Plodina(y)', sk: 'Plodina(y)', lt: 'Pasėlis(iai)', lv: 'Kultūra(s)', et: 'Kultuur(id)',
  sv: 'Gröda(or)', da: 'Afgrøde(r)', fi: 'Kasvi(t)', nb: 'Vekst(er)', no: 'Vekst(er)',
};
// Every language home has its own thank-you page since 19 Dec 2026 (site/build_thankyou.py; Denis Radiuk, 18 Dec 2026: "so all from a to z in all the language and region versions is equally there").
const TY_LANGS = ['uk', 'pl', 'de', 'es', 'pt', 'it', 'el', 'fr', 'mt', 'ga', 'cy', 'ca', 'eu', 'gl', 'nl', 'hr', 'sl', 'bg', 'ro', 'hu', 'cs', 'sk', 'lt', 'lv', 'et', 'sv', 'da', 'fi', 'nb'];
const SITE = 'https://www.biofiling.eu';

function redirect(url, status, note) {
  return new Response(null, {
    status,
    headers: { Location: url, 'Cache-Control': 'no-store', 'X-BF-Checkout': note, 'X-Robots-Tag': 'noindex' },
  });
}

async function stripe(env, method, path, params) {
  const init = { method, headers: { Authorization: 'Bearer ' + env.STRIPE_CHECKOUT_KEY } };
  let url = 'https://api.stripe.com/v1' + path;
  if (method === 'GET') url += '?' + params.toString();
  else { init.headers['Content-Type'] = 'application/x-www-form-urlencoded'; init.body = params.toString(); }
  const res = await fetch(url, init);
  let data = null;
  try { data = await res.json(); } catch (e) { /* not JSON */ }
  return { ok: res.ok, status: res.status, data };
}

export async function onRequestGet({ request, env }) {
  const q = new URL(request.url).searchParams;
  const n = Math.max(1, Math.min(999, parseInt(q.get('n'), 10) || 1));
  const rawLang = (q.get('lang') || 'en').toLowerCase().replace(/[^a-z-]/g, '');
  const baseLang = rawLang.slice(0, 2);
  const lang = LANGS.indexOf(rawLang) >= 0 ? rawLang : (LANGS.indexOf(baseLang) >= 0 ? baseLang : 'en');
  const code = (q.get('code') || '').toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 40);
  const v = /^[ab]$/.test(q.get('v') || '') ? '_' + q.get('v') : ''; // home page version of the A/B test
  const ref = 'bf_' + lang + '_' + n + v;
  const big = n % 96 === 0; // 96, 192, 288 ... samples
  // The Payment Links know only the three prices, so if Stripe does not answer, a big order goes to the request form instead of being charged EUR 169.
  const fallback = big ? SITE + (lang === 'en' ? '/' : '/' + lang + '/') + '#order'
    : 'https://buy.stripe.com/' + (n <= 10 ? LINK[n] : MORE) + '?client_reference_id=' + ref;

  if (!env.STRIPE_CHECKOUT_KEY) return redirect(fallback, 302, 'payment-link:no-key');

  try {
    const p = new URLSearchParams();
    p.set('mode', 'payment');
    p.set('locale', STRIPE_LOCALE[lang] || 'auto');
    p.set('line_items[0][price]', big ? PRICE.t4 : n <= 3 ? PRICE.t1 : n <= 5 ? PRICE.t2 : PRICE.t3);
    p.set('line_items[0][quantity]', String(n));
    // Anhelina Lavreniuk, 7 Dec 2026: the buyer can still change the number of samples on the Stripe page until Pay.
    // Stripe keeps one unit price per line (tiered prices exist only for subscriptions), so the change stays inside the
    // price step: 1-3 at EUR 189, 4-5 at EUR 179, 6 and more at EUR 169.
    // From 96 samples the number is fixed on the Stripe page: 96 costs EUR 149 per sample, so it must not be reached at EUR 169 or left at EUR 149.
    if (n < 96) {
      p.set('line_items[0][adjustable_quantity][enabled]', 'true');
      p.set('line_items[0][adjustable_quantity][minimum]', n <= 3 ? '1' : n <= 5 ? '4' : '6');
      p.set('line_items[0][adjustable_quantity][maximum]', n <= 3 ? '3' : n <= 5 ? '5' : '95');
    }
    p.set('adaptive_pricing[enabled]', 'false'); // euro only, no converted currency, no conversion fee for the buyer
    p.set('automatic_tax[enabled]', 'true');
    p.set('tax_id_collection[enabled]', 'true');
    p.set('billing_address_collection', 'required');
    p.set('phone_number_collection[enabled]', 'true');
    p.set('name_collection[business][enabled]', 'true');
    p.set('name_collection[business][optional]', 'true');
    p.set('invoice_creation[enabled]', 'true');
    p.set('custom_fields[0][key]', 'crops');
    p.set('custom_fields[0][label][type]', 'custom');
    p.set('custom_fields[0][label][custom]', CROP_LABEL[lang] || 'Crop(s)');
    p.set('custom_fields[0][type]', 'text');
    p.set('custom_fields[0][optional]', 'true');
    p.set('client_reference_id', ref);
    p.set('metadata[qty]', String(n));
    p.set('metadata[site]', 'biofiling.eu');
    p.set('metadata[vat]', 'excluded');
    p.set('metadata[lang]', lang);
    const tyPrefix = TY_LANGS.indexOf(lang) >= 0 ? '/' + lang : '';
    p.set('success_url', SITE + tyPrefix + '/thank-you/?session_id={CHECKOUT_SESSION_ID}');
    p.set('cancel_url', SITE + (lang === 'en' ? '/' : '/' + lang + '/') + '#pricing');

    let note = 'session';
    if (code) {
      const g = new URLSearchParams({ code, active: 'true', limit: '1' });
      const found = await stripe(env, 'GET', '/promotion_codes', g);
      const promo = found.ok && found.data && found.data.data && found.data.data[0];
      if (promo) { p.set('discounts[0][promotion_code]', promo.id); note = 'session:code'; }
      else note = 'session:code-not-found';
    }

    const made = await stripe(env, 'POST', '/checkout/sessions', p);
    if (made.ok && made.data && made.data.url) return redirect(made.data.url, 303, note);
    const why = (made.data && made.data.error && (made.data.error.code || made.data.error.type)) || made.status;
    return redirect(fallback, 302, 'payment-link:stripe-' + String(why).replace(/[^a-z0-9_-]/gi, '').slice(0, 60));
  } catch (e) {
    return redirect(fallback, 302, 'payment-link:error');
  }
}
