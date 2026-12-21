/* NOTE: mail mode (form attribute data-send="mail") is the default until the CRM connection has taken one
   real test request; then build with `build-v4.ps1 -FormMode api`. In mail mode the form opens the visitor's own
   mail program (mailto:), calls no server and stores nothing.
   BioFiling page script (v4): two-step request form, cookie-free step counting.
   No cookies, no storage, no third parties. Safe on pages that have no form. */
(function () {
  var lang = document.documentElement.lang || 'en';
  var GA_ID = 'G-7Y63K9LB4L';

  // Load Google Analytics 4 (BioFiling.eu stream) alongside the Cloudflare step counter.
  try {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });
    var gs = document.createElement('script');
    gs.async = true;
    gs.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(gs);
  } catch (e) {}

  // Google Tag Manager container GTM-KDRN6PN4 (Denis Radiuk, 21 Dec 2026). Loaded after the consent defaults above
  // (all storage denied), so Google tags in the container run without cookies.
  try {
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var gt = document.createElement('script');
    gt.async = true;
    gt.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-KDRN6PN4';
    document.head.appendChild(gt);
  } catch (e) {}

  // Paste a payment link here when one exists. It is offered after a successful order request.
  var PAYMENT_LINK = '';

  // Where the visitor came from: read once from the address and the referrer, sent only with a request.
  var qs = new URLSearchParams(location.search);
  var source = {
    utm_source: qs.get('utm_source') || '', utm_medium: qs.get('utm_medium') || '',
    utm_campaign: qs.get('utm_campaign') || '', utm_content: qs.get('utm_content') || '',
    referrer: ''
  };
  try { if (document.referrer) source.referrer = new URL(document.referrer).hostname; } catch (e) {}

  // Labels of the page itself, never of the visitor: <body data-country="PT" data-province="alentejo">.
  var country = document.body.getAttribute('data-country') || '';
  var province = document.body.getAttribute('data-province') || '';

  // Our own counter only (/api/e): nothing stored in the browser, nothing about the person.
  function count(step, where) {
    try {
      var body = JSON.stringify({ step: step, lang: lang, path: location.pathname, where: where || '', country: country, province: province });
      if (navigator.sendBeacon) navigator.sendBeacon('/api/e', new Blob([body], { type: 'application/json' }));
    } catch (e) { /* counting must never break the page */ }
  }

  function track(step, where) {
    try {
      count(step, where);
      if (window.gtag && step !== 'view') {
        window.gtag('event', step, { page_language: lang, page_path: location.pathname, where: where || '' });
      }
    } catch (e) { /* counting must never break the page */ }
  }
  track('view');

  if ('IntersectionObserver' in window) {
    var seen = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var step = en.target.getAttribute('data-step');
        if (en.isIntersecting && !seen[step]) { seen[step] = 1; track(step); }
      });
    }, { threshold: 0.2 });
    document.querySelectorAll('[data-step]').forEach(function (el) { io.observe(el); });
  }

  var form = document.getElementById('order-form');

  // Which button or link was clicked: pay (Stripe), sample report, order (prices or order form), read more.
  // A link may name its own kind with data-click="order|sample|more".
  function clickKind(a) {
    var named = a.getAttribute('data-click');
    if (named === 'order' || named === 'sample' || named === 'more') return named;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('buy.stripe.com') >= 0 || href.indexOf('/api/checkout') >= 0) return 'pay';
    var intent = a.getAttribute('data-intent-link');
    if (intent === 'report' || /^\/(?:[a-z]{2}\/)?sample-report\//.test(a.pathname)) return 'sample';
    var otherPage = a.pathname !== location.pathname;
    if (a.hash && otherPage && !a.classList.contains('btn')) return 'more';
    if (intent === 'order' || a.hash === '#pricing' || a.hash === '#order') return 'order';
    return '';
  }
  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!a) return;
    var kind = clickKind(a);
    if (kind) count(kind + '_click', a.getAttribute('data-where') || (a.hash || a.pathname).slice(0, 20));
  }, true);

  // The request form came on screen (counted once a page).
  if (form && 'IntersectionObserver' in window) {
    var formSeen = new IntersectionObserver(function (entries) {
      if (entries.some(function (en) { return en.isIntersecting; })) { count('form_view'); formSeen.disconnect(); }
    }, { threshold: 0.2 });
    formSeen.observe(form);
  }

  document.querySelectorAll('a[href^="mailto:"], a[href^="tel:"]').forEach(function (a) {
    a.addEventListener('click', function () { track('mail_click', a.href.slice(0, 3)); });
  });

  document.querySelectorAll('a[data-where]').forEach(function (a) {
    if (a.hasAttribute('data-intent-link')) return;
    a.addEventListener('click', function () {
      var w = a.getAttribute('data-where') || '';
      track('cta_click', w);
      if (window.gtag && a.href && (a.href.indexOf('buy.stripe.com') >= 0 || a.href.indexOf('/api/checkout') >= 0)) {
        window.gtag('event', 'begin_checkout', { page_language: lang, tier: w });
      }
    });
  });

  // Header and bottom-bar buttons lead to the request form; on pages without the form they simply follow the link.
  if (!form) {
    document.querySelectorAll('[data-intent-link]').forEach(function (a) {
      a.addEventListener('click', function () { track('cta_click', a.getAttribute('data-where') || ''); });
    });
    return;
  }

  // On leaving a sample-count field, write back a valid number.
  function clampField(el) {
    if (!el) return;
    el.addEventListener('blur', function () { el.value = Math.max(1, parseInt(el.value, 10) || 1); });
  }

  var intentInputs = form.querySelectorAll('input[name="intent"]');

  function setIntent(value) {
    intentInputs.forEach(function (r) { r.checked = r.value === value; });
    form.setAttribute('data-intent', value);
    // A field is required only for the purpose it belongs to.
    form.querySelectorAll('[data-req]').forEach(function (el) { el.required = el.getAttribute('data-req') === value; });
  }

  intentInputs.forEach(function (r) { r.addEventListener('change', function () { setIntent(r.value); }); });
  clampField(form.elements.samples);
  setIntent(form.getAttribute('data-intent') || 'report');

  // Buttons that lead to the form choose its purpose.
  document.querySelectorAll('[data-intent-link]').forEach(function (a) {
    a.addEventListener('click', function () {
      setIntent(a.getAttribute('data-intent-link'));
      track('cta_click', a.getAttribute('data-where') || '');
    });
  });

  var started = false;
  form.addEventListener('input', function () { if (!started) { started = true; track('form_start'); } });

  var fail = document.getElementById('order-fail');
  var button = form.querySelector('button[type="submit"]');
  var sentEmail = '';

  function val(f, name) { var el = f.elements[name]; return el ? el.value.trim() : ''; }

  function send(payload) {
    payload.lang = lang;
    Object.keys(source).forEach(function (k) { payload[k] = source[k]; });
    return fetch('/api/order', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      .then(function (res) { return res.json().catch(function () { return {}; }).then(function (d) { return res.ok && d.ok; }); })
      .catch(function () { return false; });
  }

  // The sample report pages open for this browser once the request has arrived (the same key their own sign-up sets).
  function openReport() { try { localStorage.setItem('bf_report_ok', '1'); } catch (e) {} }

  function mailtoFallback(intent) {
    var body = 'Type: ' + intent + '\nNumber of samples: ' + val(form, 'samples') + '\nCountry: ' + val(form, 'country') +
      '\nCrops: ' + val(form, 'crop') + '\n\n' + val(form, 'message');
    return 'mailto:my@greenclinicglobal.com?subject=' + encodeURIComponent('BioFiling request') + '&body=' + encodeURIComponent(body);
  }

  // Mail mode: nothing is sent by the site. The request is written into the visitor's own mail program.
  function sendByMail(intent) {
    if (val(form, 'website')) return; // spam trap filled: do nothing
    track('form_submit', intent);
    if (intent === 'report') {
      try { localStorage.setItem('bf_report_ok', '1'); } catch (e) {}
      var box = document.getElementById('done-report');
      if (box) {
        form.hidden = true;
        box.hidden = false;
        box.scrollIntoView({ block: 'center' });
      }
    }
    var lines = [];
    var subject = 'Question about BioFiling';
    if (intent === 'report') subject = 'BioFiling sample report request';
    if (intent === 'order') subject = 'BioFiling order request';
    if (intent === 'order') {
      lines.push('Number of samples: ' + val(form, 'samples'));
      lines.push('Country: ' + val(form, 'country'));
      lines.push('Crop(s): ' + val(form, 'crop'));
    }
    lines.push('Email: ' + val(form, 'email'));
    if (intent === 'question') lines.push('Question: ' + val(form, 'message'));
    var url = 'mailto:my@greenclinicglobal.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
    (window.__bfOpenMail || function (u) { window.location.href = u; })(url);
    fail.hidden = true;
    var note = document.getElementById('order-mail-opened');
    if (note) { note.hidden = false; }
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (!form.reportValidity()) return;
    var intent = form.getAttribute('data-intent');
    if (form.getAttribute('data-send') === 'mail') { sendByMail(intent); return; }
    track('form_submit', intent);
    button.disabled = true;
    form.classList.add('is-sending');
    fail.hidden = true;

    var payload = {
      intent: intent, stage: 1, email: val(form, 'email'), website: val(form, 'website'),
      consent: form.elements.consent ? form.elements.consent.checked : true,
      samples: intent === 'order' ? val(form, 'samples') : '', country: intent === 'order' ? val(form, 'country') : '',
      crop: intent === 'order' ? val(form, 'crop') : '', message: intent === 'question' ? val(form, 'message') : ''
    };
    send(payload).then(function (ok) {
      button.disabled = false;
      form.classList.remove('is-sending');
      if (!ok && intent === 'report') {
        // The visitor asked to see a report: show the extract whatever the server answered,
        // say plainly that the request did not arrive, and try again quietly while the page is open.
        track('form_fail', intent);
        var box = document.getElementById('done-report');
        document.getElementById('report-mail').href = mailtoFallback(intent);
        box.classList.add('is-unsent');
        form.hidden = true; box.hidden = false;
        box.scrollIntoView({ block: 'center' });
        var tries = 0;
        (function retry() {
          if (++tries > 3) return;
          setTimeout(function () {
            send(payload).then(function (done) {
              if (done) { track('form_ok', 'report-retry'); openReport(); sentEmail = payload.email; box.classList.remove('is-unsent'); }
              else retry();
            });
          }, tries * 8000);
        })();
        return;
      }
      if (!ok) {
        track('form_fail', intent);
        document.getElementById('order-mail').href = mailtoFallback(intent);
        fail.hidden = false;
        return;
      }
      track('form_ok', intent);
      if (intent === 'report') openReport();
      sentEmail = val(form, 'email');
      form.hidden = true;
      var done = document.getElementById(intent === 'report' ? 'done-report' : 'done-order');
      done.hidden = false;
      if (PAYMENT_LINK && intent === 'order') { var pay = document.getElementById('order-pay'); pay.href = PAYMENT_LINK; pay.hidden = false; }
      done.scrollIntoView({ block: 'center' });
    });
  });

  // Step two, offered after a sample-report request: the details needed for an offer.
  var step2 = document.getElementById('step2-form');
  if (step2) {
    step2.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var b = step2.querySelector('button'); b.disabled = true;
      send({ intent: 'order', stage: 2, email: sentEmail, consent: true,
             samples: val(step2, 'samples'), country: val(step2, 'country'), crop: val(step2, 'crop') })
        .then(function (ok) {
          b.disabled = false;
          if (ok) { track('form_ok', 'step2'); step2.hidden = true; document.getElementById('step2-done').hidden = false; }
          else { track('form_fail', 'step2'); }
        });
    });
  }
})();

// Quantity box (25 Nov 2026): the buyer types the number of samples; the price step (1-3 EUR 189, 4-5 EUR 179, 6+ EUR 169) applies to every sample.
// Up to 10 samples each number has its own Stripe link with that quantity preset; 11+ opens the EUR 169 link where the buyer sets the number.
(function () {
  var box = document.querySelector('.qty-box'); if (!box) return;
  var input = document.getElementById('bfQty'), out = document.getElementById('bfQtyTotal'), pay = document.getElementById('bfQtyPay');
  var L = ['', '4gM00jfAzdB62V50hb3Je0e', '6oU3cvfAzaoUgLV2pj3Je0f', 'eVq5kDcon0Ok9jt1lf3Je0g', '00wbJ1conbsYfHR4xr3Je0h', '00w9ATagf54AeDN2pj3Je0i',
           '00weVd2NN0OkgLV4xr3Je0j', '14A5kDewvgNi3Z94xr3Je0k', 'fZu00j4VV54AcvF8NH3Je0l', '14A8wP887bsY1R1fc53Je0m', 'aFa00j5ZZfJegLVgg93Je0n'];
  var MORE = '7sY3cv1JJ9kQ53d6Fz3Je0o';
  var note = document.getElementById('bfQtyNote'), more = box.getAttribute('data-more') || '';
  // Attribution (6 Dec 2026): Stripe returns client_reference_id (bf_<page language>_<samples>) with the payment, so a payer can be tied to a page language and sample count.
  var refLang = (document.documentElement.lang || 'en').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 8) || 'en';
  function withRef(url, n) { return url + (url.indexOf('?') < 0 ? '?' : '&') + 'client_reference_id=' + encodeURIComponent('bf_' + refLang + '_' + n); }
  var useApi = /(^|.)biofiling.eu$/.test(location.hostname);
  var testCode = ((location.search.match(/[?&]code=([A-Za-z0-9_-]{4,40})/) || [])[1] || '');
  function update() {
    var n = Math.max(1, Math.min(999, parseInt(input.value, 10) || 1));
    var unit = n <= 3 ? 189 : n <= 5 ? 179 : 169, tier = n <= 3 ? 'tier1' : n <= 5 ? 'tier2' : 'tier3';
    out.textContent = n + ' × €' + unit + ' = €' + (unit * n).toLocaleString('en-US');
    if (note) { note.hidden = useApi || n <= 10; note.textContent = (!useApi && n > 10) ? more.replace('{n}', n) : ''; }
    // Euro-only checkout (6 Dec 2026): on the live site the button opens /api/checkout, which shows the price in euro only and,
    // if it cannot, sends the buyer to the same Stripe Payment Link as before. Elsewhere (previews) the Payment Link is used directly.
    pay.href = useApi ? '/api/checkout?n=' + n + '&lang=' + encodeURIComponent(refLang) + (testCode ? '&code=' + encodeURIComponent(testCode) : '')
                      : withRef('https://buy.stripe.com/' + (n <= 10 ? L[n] : MORE), n);
    pay.setAttribute('data-tier', tier);
    var rows = document.querySelectorAll('table.tiers tr'), idx = n <= 3 ? 0 : n <= 5 ? 1 : 2;
    rows.forEach(function (tr, i) { tr.classList.toggle('best', i === idx); });
    tierBtns.forEach(function (b, i) { b.classList.toggle('on', i === idx); b.setAttribute('aria-pressed', i === idx ? 'true' : 'false'); });
  }
  var tierBtns = Array.prototype.slice.call(box.querySelectorAll('.qty-tiers button'));
  tierBtns.forEach(function (b) { b.addEventListener('click', function () { input.value = b.getAttribute('data-n'); update(); }); });
  input.addEventListener('input', update); update();
})();
// Language dropdown: close when clicking outside or pressing Escape
document.addEventListener('click',function(e){document.querySelectorAll('.lang-dd[open]').forEach(function(d){if(!d.contains(e.target))d.open=false;});});
document.addEventListener('keydown',function(e){if(e.key==='Escape')document.querySelectorAll('.lang-dd[open]').forEach(function(d){d.open=false;});});
