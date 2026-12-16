// Words of the emails to buyers. Every sentence below stands, in that language, on a page of the site:
//   ack.*     the form's own answers in the "done-order", "done-report" and "step2-done" blocks of <lang>/index.html
//             (the link text is the "See how your report will look" button of the "done-report" block)
//   paid.*    the thank-you page of that language (thank-you/, uk/thank-you/, pl/thank-you/, de/thank-you/)
//   legal     the seller sentence of the footer of the same pages, plus the contact address of the GNerdiX OÜ block
//   samples   the label "Number of samples" of the form
// Greeting and closing words are not on the site; they are the owner's fixed forms (Hello, / Kind regards, and so on).
// Nothing is translated or written here by hand beyond that. All thank-you pages use "sample collection point" (never "laboratory").

export const SITE = 'https://www.biofiling.eu';
export const LANGS = ['en', 'uk', 'pl', 'de'];

export const TEXTS = {
  en: {
    hello: 'Hello,',
    kind: 'Kind regards,',
    legal: 'Sold by GNerdiX OÜ, registry code 12933228, VAT EE101910280, Juhkentali 8, 10132 Tallinn, Estonia. my@gnerdix.com',
    samples: 'Number of samples',
    ack: {
      order: ['Thank you. Your request has arrived.', 'We will reply to the address you gave within one working day.'],
      orderNext: ['We reply within one working day with the report or a written offer.', 'You confirm, send the samples and receive your report.'],
      offer: ['Thank you. We will send a written offer.'],
      report: ['Thank you. Here is the report.', 'You can open the full sample report now.'],
      reportLink: 'See how your report will look',
      reportPath: '/sample-report/',
      question: ['Thank you. Your request has arrived.', 'We will reply to the address you gave within one working day.'],
    },
    paid: {
      subject: 'Thank you for your order',
      lead: 'Your payment is received. Here is what happens next.',
      steps: [
        'Sampling instructions. We send you sampling and shipping instructions for your location and the address of the nearest sample collection point.',
        'Take and send the sample. No kit to wait for: a sterile urine container from any pharmacy, 3 to 12 points per field, 3 to 10 cm deep, sent one way to the nearest sample collection point.',
        'Your report. You get the biological profile and the crop-specific assessment of the pathogens found. Usually 3 to 4 weeks from the day we receive your sample, at most 6; we confirm the expected date for your order.',
      ],
      link: 'See the 7 sampling steps',
      path: '/#sampling',
    },
  },
  uk: {
    hello: 'Добрий день,',
    kind: 'З повагою,',
    legal: 'Продавець: GNerdiX OÜ (до 2021 року – GreenClinic LifeScience Global OÜ), реєстраційний код 12933228, номер ПДВ EE101910280, Juhkentali 8, 10132 Tallinn, Estonia. my@gnerdix.com',
    samples: 'Кількість зразків',
    ack: {
      order: ['Дякуємо. Ваш запит отримано.', 'Ми відповімо на вказану вами адресу протягом одного робочого дня.'],
      orderNext: ['Протягом одного робочого дня ми відповідаємо звітом або письмовою пропозицією.', 'Ви підтверджуєте, надсилаєте зразки й отримуєте свій звіт.'],
      offer: ['Дякуємо. Ми надішлемо письмову пропозицію.'],
      report: ['Дякуємо. Ось звіт.', 'Повний зразок звіту можна відкрити вже зараз.'],
      reportLink: 'Подивіться, який вигляд матиме ваш звіт',
      reportPath: '/sample-report/uk/',
      question: ['Дякуємо. Ваш запит отримано.', 'Ми відповімо на вказану вами адресу протягом одного робочого дня.'],
    },
    paid: {
      subject: 'Дякуємо за замовлення',
      lead: 'Вашу оплату отримано. Ось що буде далі.',
      steps: [
        'Інструкції з відбору. Ми надсилаємо інструкції з відбору та пересилання зразків для вашої місцевості й адресу найближчого пункту прийому зразків.',
        'Відберіть і надішліть зразок. Без очікування набору: стерильний контейнер для сечі з будь-якої аптеки, 3–12 точок з поля, глибина 3–10 см, пересилання в один бік до найближчого пункту прийому зразків.',
        'Ваш звіт. Ви отримаєте біологічний профіль і оцінку знайдених патогенів для вашої культури. Зазвичай 3–4 тижні від дня отримання зразка, щонайбільше 6; очікувану дату ми підтверджуємо для вашого замовлення.',
      ],
      link: 'Переглянути 7 кроків відбору',
      path: '/uk/#sampling',
    },
  },
  pl: {
    hello: 'Dzień dobry,',
    kind: 'Z poważaniem,',
    legal: 'Sprzedawca: GNerdiX OÜ, kod rejestrowy 12933228, VAT EE101910280, Juhkentali 8, 10132 Tallinn, Estonia. my@gnerdix.com',
    samples: 'Liczba próbek',
    ack: {
      order: ['Dziękujemy. Twoje zapytanie dotarło.', 'Odpowiemy na podany adres w ciągu jednego dnia roboczego.'],
      orderNext: ['W ciągu jednego dnia roboczego odpowiadamy raportem lub pisemną ofertą.', 'Potwierdzasz, wysyłasz próbki i otrzymujesz swój raport.'],
      offer: ['Dziękujemy. Wyślemy pisemną ofertę.'],
      report: ['Dziękujemy. Oto raport.', 'Pełny przykładowy raport możesz otworzyć już teraz.'],
      reportLink: 'Zobacz, jak będzie wyglądał Twój raport',
      reportPath: '/sample-report/pl/',
      question: ['Dziękujemy. Twoje zapytanie dotarło.', 'Odpowiemy na podany adres w ciągu jednego dnia roboczego.'],
    },
    paid: {
      subject: 'Dziękujemy za zamówienie',
      lead: 'Otrzymaliśmy Twoją płatność. Oto co dalej.',
      steps: [
        'Instrukcja pobierania. Wysyłamy instrukcję pobierania i wysyłki próbek dla Twojej lokalizacji oraz adres najbliższego punktu odbioru próbek.',
        'Pobierz i wyślij próbkę. Bez czekania na zestaw: sterylny pojemnik na mocz z dowolnej apteki, 3–12 punktów z pola, głębokość 3–10 cm, wysyłka w jedną stronę do najbliższego punktu odbioru próbek.',
        'Twój raport. Otrzymasz profil biologiczny i ocenę wykrytych patogenów dla Twojej uprawy. Zwykle 3–4 tygodnie od dnia otrzymania próbki, najwyżej 6; przewidywany termin potwierdzamy dla Twojego zamówienia.',
      ],
      link: 'Zobacz 7 kroków pobierania',
      path: '/pl/#sampling',
    },
  },
  de: {
    hello: 'Guten Tag,',
    kind: 'Mit freundlichen Grüßen,',
    legal: 'Verkäufer: GNerdiX OÜ, Registernummer 12933228, USt-IdNr. EE101910280, Juhkentali 8, 10132 Tallinn, Estland. my@gnerdix.com',
    samples: 'Anzahl der Proben',
    ack: {
      order: ['Vielen Dank. Ihre Anfrage ist eingegangen.', 'Wir antworten innerhalb eines Arbeitstags an die angegebene Adresse.'],
      orderNext: ['Innerhalb eines Arbeitstags antworten wir mit dem Bericht oder einem schriftlichen Angebot.', 'Sie bestätigen, senden die Proben und erhalten Ihren Bericht.'],
      offer: ['Vielen Dank. Wir senden Ihnen ein schriftliches Angebot.'],
      report: ['Vielen Dank. Hier ist der Bericht.', 'Den vollständigen Beispielbericht können Sie jetzt öffnen.'],
      reportLink: 'Sehen Sie, wie Ihr Bericht aussehen wird',
      reportPath: '/sample-report/de/',
      question: ['Vielen Dank. Ihre Anfrage ist eingegangen.', 'Wir antworten innerhalb eines Arbeitstags an die angegebene Adresse.'],
    },
    paid: {
      subject: 'Vielen Dank für Ihre Beauftragung',
      lead: 'Ihre Zahlung ist eingegangen. So geht es weiter.',
      steps: [
        'Anleitung zur Probenahme. Wir senden Ihnen die Anleitung zu Probenahme und Versand für Ihren Standort sowie die Adresse der nächstgelegenen Probenannahmestelle.',
        'Probe nehmen und versenden. Kein Warten auf ein Probenset: ein steriler Urinbecher aus jeder Apotheke, 3 bis 12 Einstiche pro Feld, 3 bis 10 cm tief, nur hin an die nächstgelegene Probenannahmestelle versendet.',
        'Ihr Bericht. Sie erhalten das biologische Profil und die kulturspezifische Bewertung der gefundenen Erreger. In der Regel 3 bis 4 Wochen ab Eingang Ihrer Probe, höchstens 6; den voraussichtlichen Termin bestätigen wir für Ihre Beauftragung.',
      ],
      link: 'Die 7 Schritte der Probenahme ansehen',
      path: '/de/#sampling',
    },
  },
};

export function pickLang(value) {
  return LANGS.indexOf(value) >= 0 ? value : 'en';
}

// Acknowledgement to a buyer who used the request form. intent: order, report or question.
// stage 2 is the "Want an offer for your fields?" form shown after a sample-report request.
export function ackLetterParts(lang, intent, stage, samples) {
  const t = TEXTS[pickLang(lang)];
  const a = t.ack;
  if (intent === 'report') {
    return { t, subject: a.report[0], lines: [...a.report, a.reportLink + ': ' + SITE + a.reportPath] };
  }
  if (intent === 'order' && stage === 2) return { t, subject: a.offer[0], lines: [...a.offer] };
  if (intent === 'order') {
    const lines = [...a.order];
    if (samples > 0) lines.push('', t.samples + ': ' + samples);
    lines.push('', ...a.orderNext);
    return { t, subject: a.order[0], lines };
  }
  return { t, subject: a.question[0], lines: [...a.question] };
}

// "Order paid" email: the thank-you page of the buyer's language.
export function paidLetterParts(lang, qty) {
  const t = TEXTS[pickLang(lang)];
  const p = t.paid;
  const lines = [p.lead, ''];
  if (qty > 0) lines.push(t.samples + ': ' + qty, '');
  p.steps.forEach((s) => lines.push(s, ''));
  lines.push(p.link + ': ' + SITE + p.path);
  return { t, subject: p.subject, lines };
}
