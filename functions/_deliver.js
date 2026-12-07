// Direct delivery of a biofiling.eu form request, with no key, password or token of any account on this server
// (the owner's security rule). Both targets are public submission forms, the same ones a visitor could fill by hand:
//   1. OnePageCRM web form "biofiling.eu site form (automatic)" (form id below). It creates or updates the contact
//      (status Lead, source Email or Web, tag biofiling-site), sets a next action and emails Denis Radiuk.
//      Its public submission token is read fresh from the public form page on every request.
//   2. Google Form "biofiling.eu requests from the site (live)" of denis@gnerdix.com, linked to the Google Sheet
//      "biofiling.eu requests from the site (live)" (id 19roB1iFLVGP25ct4yDq0pKRTsD7y8gy75sWdF0_6glM); one row per request.
// If OnePageCRM ever changes its form page, the Sheet row still arrives and its column "Delivered to CRM" says "no".

export const OPCRM_FORM_PAGE = 'https://forms.onepagecrm.com/6b1616e8503046545b37909b/';
export const SHEET_FORM_POST = 'https://docs.google.com/forms/d/e/1FAIpQLSewkT8nRYjavsr99hXNN7DaXjxwv2qoV8QCkz3zCrURs4xpIA/formResponse';
const SHEET_FIELDS = {
  type: 'entry.2059334363', email: 'entry.427934501', samples: 'entry.931913121', price: 'entry.1206833309',
  country: 'entry.53741747', crops: 'entry.1964511712', lang: 'entry.721340375', origin: 'entry.991205195',
  message: 'entry.1901083901', crm: 'entry.1603294483',
};

// Country names typed in the four page languages, mapped to the names in the OnePageCRM country list.
const COUNTRY_ALIASES = {
  'україна': 'Ukraine', 'украина': 'Ukraine', 'ukraina': 'Ukraine', 'polska': 'Poland', 'польща': 'Poland',
  'deutschland': 'Germany', 'німеччина': 'Germany', 'niemcy': 'Germany', 'österreich': 'Austria', 'osterreich': 'Austria',
  'austria': 'Austria', 'австрія': 'Austria', 'eesti': 'Estonia', 'естонія': 'Estonia', 'czechy': 'Czech Republic',
  'czechia': 'Czech Republic', 'česko': 'Czech Republic', 'schweiz': 'Switzerland', 'nederland': 'Netherlands',
  'holland': 'Netherlands', 'uk': 'United Kingdom', 'great britain': 'United Kingdom', 'england': 'United Kingdom',
  'usa': 'United States', 'us': 'United States', 'united states of america': 'United States', 'moldova': 'Moldova',
  'lietuva': 'Lithuania', 'latvija': 'Latvia', 'slovensko': 'Slovakia', 'magyarország': 'Hungary', 'românia': 'Romania',
  'romania': 'Romania', 'españa': 'Spain', 'italia': 'Italy', 'frankreich': 'France', 'francja': 'France',
};

function readFormData(page) {
  const start = page.indexOf('window.data = ');
  if (start < 0) throw new Error('form data not found');
  let i = start + 14, depth = 0, j = i;
  for (; j < page.length; j++) {
    if (page[j] === '{') depth++;
    else if (page[j] === '}') { depth--; if (!depth) break; }
  }
  return JSON.parse(page.slice(i, j + 1));
}

export async function sendToCrm({ email, country, background }) {
  const pageRes = await fetch(OPCRM_FORM_PAGE, { headers: { 'Accept': 'text/html' } });
  if (!pageRes.ok) throw new Error('crm form page ' + pageRes.status);
  const data = readFormData(await pageRes.text());
  const id = {};
  for (const f of data.fields || []) id[f.field_option_id] = f;
  if (!id['default-contact-email'] || !data.token || !data.url) throw new Error('crm form changed');
  const values = { [id['default-contact-email'].id]: email };
  const countryField = id['default-contact-address_country'];
  if (countryField && country) {
    const want = (COUNTRY_ALIASES[country.toLowerCase()] || country).toLowerCase();
    const match = (countryField.choices || []).find(c => c.toLowerCase() === want);
    if (match) values[countryField.id] = match;
  }
  if (id['default-contact-background']) values[id['default-contact-background'].id] = background.slice(0, 2000);
  const res = await fetch(data.url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ field_values: values, token: data.token }),
  });
  const out = await res.json().catch(() => ({}));
  if (!res.ok || !(out.success || (out.data && out.data.success))) throw new Error('crm submit ' + res.status);
  return true;
}

export async function sendToSheet(row) {
  const body = new URLSearchParams();
  for (const [k, entry] of Object.entries(SHEET_FIELDS)) body.set(entry, String(row[k] == null ? '' : row[k]));
  const res = await fetch(SHEET_FORM_POST, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
    redirect: 'manual',
  });
  if (res.status >= 400) throw new Error('sheet submit ' + res.status);
  return true;
}
