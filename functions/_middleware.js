// A/B test of the home pages (Denis Radiuk, 22 Dec 2026). Version B is version A with another first screen, heading style and
// closing line, so prices, legal texts, form and search data are always the same in both.
// ?ab=a or ?ab=b shows one version. SPLIT is the share of visitors who get B without asking. The share is decided from a
// hash of address and browser that is computed for the request and never stored: no cookie, nothing kept.
import { B } from './_home_b.js';

const SPLIT = 0;

// Holiday banner: taken out of both versions, for everyone, from 10 January 2027.
const HOLIDAY_END = 1799539200000;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function bucket(request) {
  const id = (request.headers.get('CF-Connecting-IP') || '') + '|' + (request.headers.get('User-Agent') || '') + '|bf-home-1';
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(id)));
  return (h[0] * 256 + h[1]) / 65536;
}

export function toB(html, lang) {
  const t = B[lang];
  const a = html.indexOf('<section class="hero"');
  const z = html.indexOf('</section>', a);
  if (!t || a < 0 || z < 0) return null;
  const hero = html.slice(a, z);
  const price = (hero.match(/<p class="hero-proof pb">[\s\S]*?<\/p>/) || [])[0];
  const order = (hero.match(/<a class="btn btn-lime" [^>]*data-where="hero"[^>]*>[\s\S]*?<\/a>/) || [])[0];
  const sample = (hero.match(/<a class="btn btn-outline btn-block" [\s\S]*?<\/a>/) || [])[0];
  // The headline is the page title of version A: already checked against the words buyers and competitors use.
  const title = ((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '').replace(/\s*\|\s*BioFiling.*$/, '');
  if (!price || !order || !sample || !title) return null;
  const rows = [['✳', t.r1], ['◎', t.r2], ['◉', t.r3], ['⇄', t.r4], ['↗', t.r5]]
    .map((r) => `<li><span class="hb-ico" aria-hidden="true">${r[0]}</span>${esc(r[1])}<span class="hb-ok" aria-hidden="true">✓</span></li>`).join('');
  const b = `<section class="hero hb" aria-labelledby="headline"><div class="wrap hero-grid"><div class="hero-text">
<p class="hb-eye">${esc(t.eyebrow)}</p>
<h1 id="headline">${title}</h1>
<p class="hero-lead">${esc(t.lead)}</p>
${price}
<p class="hero-ctas hb-ctas">${order}${sample.replace('btn btn-outline btn-block', 'hb-link')}</p>
<p class="hb-built">${esc(t.built)}</p>
</div><div class="hb-vis"><div class="hb-card"><p class="hb-logo">Bio<b>Filing</b><sup>™</sup></p><p class="hb-cap">${esc(t.cap)}</p><p class="hb-title">${esc(t.title)}</p><ul>${rows}</ul><p class="hb-foot">${esc(t.foot)}</p></div></div></div>`;
  let rest = html.slice(z);
  // Headings end without a full stop.
  rest = rest.replace(/(<h([23])\b[^>]*>)([\s\S]*?)(<\/h\2>)/g, (m, o, n, text, c) => o + text.replace(/([^.])\.\s*$/, '$1') + c);
  const main = rest.lastIndexOf('</main>');
  if (main < 0) return null;
  const close = `<section class="band hb-close"><div class="wrap"><h2>${esc(t.close)}</h2>${order.replace('data-where="hero"', 'data-where="close"')}</div></section>\n`;
  rest = rest.slice(0, main) + close + rest.slice(main);
  return (html.slice(0, a) + b + rest).replace('<body', '<body data-variant="b"');
}

export async function onRequest({ request, env, next }) {
  try {
    const url = new URL(request.url);
    const m = url.pathname.match(/^\/(?:([a-z]{2})\/)?$/);
    if (request.method !== 'GET' || !m || !B[m[1] || 'en']) return next();
    const asked = url.searchParams.get('ab');
    const tool = /curl|python|wget/i.test(request.headers.get('User-Agent') || '');
    const showB = false; // Denis Radiuk, 22 Dec 2026: the main pages are never swapped; alternatives are separate pages
    const over = Date.now() >= HOLIDAY_END;
    if (!showB && !over) return next();
    const page = await env.ASSETS.fetch(new Request(url.origin + url.pathname));
    if (page.status !== 200) return next();
    let html = await page.text();
    if (over) html = html.replace(/<!--holiday-->[\s\S]*?<!--\/holiday-->\n?/, '');
    if (showB) html = toB(html, m[1] || 'en');
    if (!html) return next();
    const headers = new Headers(page.headers);
    ['ETag', 'Content-Length', 'Content-Encoding', 'Last-Modified'].forEach((h) => headers.delete(h));
    headers.set('Cache-Control', 'private, no-cache');
    if (asked) headers.set('X-Robots-Tag', 'noindex');
    return new Response(html, { status: 200, headers });
  } catch (e) { return next(); }
}
