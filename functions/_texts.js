// Words of the emails to buyers. Every sentence below stands, in that language, on a page of the site:
//   ack.*     the form's own answers in the "done-order", "done-report" and "step2-done" blocks of <lang>/index.html
//             (the link text is the "See how your report will look" button of the "done-report" block)
//   paid.*    the thank-you page of that language (thank-you/, uk/thank-you/, pl/thank-you/, de/thank-you/)
//   legal     the seller sentence of the footer of the same pages, plus the contact address of the GNerdiX OÜ block
//   samples   the label "Number of samples" of the form
// Greeting and closing words are not on the site; they are the owner's fixed forms (Hello, / Kind regards, and so on).
// Nothing is translated or written here by hand beyond that. All thank-you pages use "sample collection point" (never "laboratory").

export const SITE = 'https://www.biofiling.eu';
export const LANGS = ['en', 'uk', 'pl', 'de', 'es', 'pt', 'it', 'el', 'fr', 'mt', 'ga', 'cy', 'ca', 'eu', 'gl', 'nl', 'hr', 'sl', 'bg', 'ro', 'hu', 'cs', 'sk', 'lt', 'lv', 'et', 'sv', 'da', 'fi', 'nb'];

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
  // 19 Dec 2026: 26 more languages, every sentence taken from the same blocks of <lang>/index.html, <lang>/thank-you/ and the footer.
  es: {
    "hello": "Buenos días,",
    "kind": "Saludos cordiales,",
    "legal": "Vendedor: GNerdiX OÜ (antes GreenClinic LifeScience Global OÜ), código de registro 12933228, IVA EE101910280, Juhkentali 8, 10132 Tallinn, Estonia. my@gnerdix.com",
    "samples": "Número de muestras",
    "ack": {
      "order": [
        "Gracias. Hemos recibido tu solicitud.",
        "Te responderemos a la dirección indicada en un día laborable."
      ],
      "orderNext": [
        "En un día laborable te respondemos con el informe o una oferta por escrito.",
        "Confirmas, envías las muestras y recibes tu informe."
      ],
      "offer": [
        "Gracias. Te enviaremos una oferta por escrito."
      ],
      "report": [
        "Gracias. Aquí tienes el informe.",
        "Puedes abrir ya el informe de ejemplo completo."
      ],
      "reportLink": "Mira cómo será tu informe",
      "reportPath": "/sample-report/",
      "question": [
        "Gracias. Hemos recibido tu solicitud.",
        "Te responderemos a la dirección indicada en un día laborable."
      ]
    },
    "paid": {
      "subject": "Gracias por tu pedido",
      "lead": "Hemos recibido tu pago. Esto es lo que sigue.",
      "steps": [
        "Instrucciones de toma de muestras. Te enviamos las instrucciones de toma de muestras y de envío para tu ubicación y la dirección del punto de recepción de muestras más cercano.",
        "Toma y envía la muestra. Sin esperar ningún kit: un bote estéril de orina de cualquier farmacia, 3–12 puntos por parcela, 3–10 cm de profundidad, enviado solo de ida al punto de recepción de muestras más cercano.",
        "Tu informe. Recibes el perfil biológico y la evaluación de los patógenos encontrados para tu cultivo. Normalmente 3–4 semanas desde el día en que recibimos tu muestra, como máximo 6; confirmamos la fecha prevista para tu pedido."
      ],
      "link": "Ver los 7 pasos de la toma de muestras",
      "path": "/es/#sampling"
    }
  },
  pt: {
    "hello": "Bom dia,",
    "kind": "Com os melhores cumprimentos,",
    "legal": "Vendedor: GNerdiX OÜ (anteriormente GreenClinic LifeScience Global OÜ), código de registo 12933228, IVA EE101910280, Juhkentali 8, 10132 Tallinn, Estónia. my@gnerdix.com",
    "samples": "Número de amostras",
    "ack": {
      "order": [
        "Obrigado. Recebemos o seu pedido.",
        "Responderemos para o endereço indicado num dia útil."
      ],
      "orderNext": [
        "Num dia útil respondemos com o relatório ou uma proposta por escrito.",
        "Confirma, envia as amostras e recebe o seu relatório."
      ],
      "offer": [
        "Obrigado. Enviar-lhe-emos uma proposta por escrito."
      ],
      "report": [
        "Obrigado. Aqui está o relatório.",
        "Já pode abrir o relatório de exemplo completo."
      ],
      "reportLink": "Veja como será o seu relatório",
      "reportPath": "/sample-report/",
      "question": [
        "Obrigado. Recebemos o seu pedido.",
        "Responderemos para o endereço indicado num dia útil."
      ]
    },
    "paid": {
      "subject": "Obrigado pela sua encomenda",
      "lead": "O seu pagamento foi recebido. Eis o que acontece a seguir.",
      "steps": [
        "Instruções de colheita de amostras. Enviamos-lhe as instruções de colheita e de envio para a sua localização e o endereço do ponto de receção de amostras mais próximo.",
        "Colha e envie a amostra. Sem esperar por nenhum kit: um frasco estéril de colheita de urina de qualquer farmácia, 3–12 pontos por parcela, 3–10 cm de profundidade, enviado só de ida para o ponto de receção de amostras mais próximo.",
        "O seu relatório. Recebe o perfil biológico e a avaliação dos agentes patogénicos encontrados para a sua cultura. Normalmente 3–4 semanas a contar do dia em que recebemos a amostra, no máximo 6; confirmamos o prazo previsto para a sua encomenda."
      ],
      "link": "Ver os 7 passos da colheita de amostras",
      "path": "/pt/#sampling"
    }
  },
  it: {
    "hello": "Buongiorno,",
    "kind": "Cordiali saluti,",
    "legal": "Venditore: GNerdiX OÜ (già GreenClinic LifeScience Global OÜ), codice di registro 12933228, partita IVA EE101910280, Juhkentali 8, 10132 Tallinn, Estonia. my@gnerdix.com",
    "samples": "Numero di campioni",
    "ack": {
      "order": [
        "Grazie. Abbiamo ricevuto la tua richiesta.",
        "Risponderemo all'indirizzo indicato entro un giorno lavorativo."
      ],
      "orderNext": [
        "Entro un giorno lavorativo rispondiamo con il referto o un'offerta scritta.",
        "Confermi, spedisci i campioni e ricevi il tuo referto."
      ],
      "offer": [
        "Grazie. Ti invieremo un'offerta scritta."
      ],
      "report": [
        "Grazie. Ecco il referto.",
        "Ora puoi aprire il referto di esempio completo."
      ],
      "reportLink": "Guarda come sarà il tuo referto",
      "reportPath": "/sample-report/",
      "question": [
        "Grazie. Abbiamo ricevuto la tua richiesta.",
        "Risponderemo all'indirizzo indicato entro un giorno lavorativo."
      ]
    },
    "paid": {
      "subject": "Grazie per il tuo ordine",
      "lead": "Abbiamo ricevuto il tuo pagamento. Ecco cosa succede ora.",
      "steps": [
        "Istruzioni per il campionamento. Ti inviamo le istruzioni per il campionamento e la spedizione per la tua zona e l'indirizzo del punto di ricevimento campioni più vicino.",
        "Preleva e spedisci il campione. Nessun kit da attendere: un contenitore sterile per urine di qualsiasi farmacia, 3–12 punti per appezzamento, 3–10 cm di profondità, spedito solo andata al punto di ricevimento campioni più vicino.",
        "Il tuo referto. Ricevi il profilo biologico e la valutazione dei patogeni trovati per la tua coltura. Di norma 3–4 settimane dal giorno in cui riceviamo il campione, al massimo 6; ti confermiamo i tempi previsti per il tuo ordine."
      ],
      "link": "Vedi i 7 passaggi del campionamento",
      "path": "/it/#sampling"
    }
  },
  el: {
    "hello": "Καλημέρα σας,",
    "kind": "Με εκτίμηση,",
    "legal": "Πωλητής: GNerdiX OÜ (πρώην GreenClinic LifeScience Global OÜ), κωδικός μητρώου 12933228, αριθμός ΦΠΑ EE101910280, Juhkentali 8, 10132 Tallinn, Estonia. my@gnerdix.com",
    "samples": "Αριθμός δειγμάτων",
    "ack": {
      "order": [
        "Ευχαριστούμε. Λάβαμε το αίτημά σας.",
        "Θα απαντήσουμε στη διεύθυνση που δώσατε μέσα σε μία εργάσιμη ημέρα."
      ],
      "orderNext": [
        "Μέσα σε μία εργάσιμη ημέρα απαντάμε με την αναφορά ή μια γραπτή προσφορά.",
        "Επιβεβαιώνετε, στέλνετε τα δείγματα και λαμβάνετε την αναφορά σας."
      ],
      "offer": [
        "Ευχαριστούμε. Θα σας στείλουμε γραπτή προσφορά."
      ],
      "report": [
        "Ευχαριστούμε. Ορίστε η αναφορά.",
        "Τώρα μπορείτε να ανοίξετε ολόκληρο το δείγμα αναφοράς."
      ],
      "reportLink": "Δείτε πώς θα είναι η αναφορά σας",
      "reportPath": "/sample-report/",
      "question": [
        "Ευχαριστούμε. Λάβαμε το αίτημά σας.",
        "Θα απαντήσουμε στη διεύθυνση που δώσατε μέσα σε μία εργάσιμη ημέρα."
      ]
    },
    "paid": {
      "subject": "Σας ευχαριστούμε για την παραγγελία σας",
      "lead": "Η πληρωμή σας ελήφθη. Να τι ακολουθεί.",
      "steps": [
        "Οδηγίες δειγματοληψίας. Σας στέλνουμε τις οδηγίες δειγματοληψίας και αποστολής για την περιοχή σας και τη διεύθυνση του πλησιέστερου σημείου παραλαβής δειγμάτων.",
        "Πάρτε και στείλτε το δείγμα. Χωρίς αναμονή για κιτ: ένα αποστειρωμένο δοχείο ούρων από οποιοδήποτε φαρμακείο, 3–12 σημεία ανά χωράφι, βάθος 3–10 cm, αποστολή μόνο προς το πλησιέστερο σημείο παραλαβής δειγμάτων.",
        "Η αναφορά σας. Λαμβάνετε το βιολογικό προφίλ και την αξιολόγηση των παθογόνων που βρέθηκαν για την καλλιέργειά σας. Συνήθως 3–4 εβδομάδες από την ημέρα που παραλαμβάνουμε το δείγμα, το αργότερο 6· επιβεβαιώνουμε την αναμενόμενη ημερομηνία για την παραγγελία σας."
      ],
      "link": "Δείτε τα 7 βήματα της δειγματοληψίας",
      "path": "/el/#sampling"
    }
  },
  fr: {
    "hello": "Bonjour,",
    "kind": "Cordialement,",
    "legal": "Vendeur : GNerdiX OÜ (anciennement GreenClinic LifeScience Global OÜ), code du registre 12933228, numéro de TVA EE101910280, Juhkentali 8, 10132 Tallinn, Estonie. my@gnerdix.com",
    "samples": "Nombre d'échantillons",
    "ack": {
      "order": [
        "Merci. Nous avons bien reçu votre demande.",
        "Nous répondrons à l'adresse indiquée sous un jour ouvré."
      ],
      "orderNext": [
        "Sous un jour ouvré, nous répondons avec le rapport ou une offre écrite.",
        "Vous confirmez, envoyez les échantillons et recevez votre rapport."
      ],
      "offer": [
        "Merci. Nous vous enverrons une offre écrite."
      ],
      "report": [
        "Merci. Voici le rapport.",
        "Vous pouvez maintenant ouvrir le rapport d'exemple complet."
      ],
      "reportLink": "Voir à quoi ressemblera votre rapport",
      "reportPath": "/sample-report/",
      "question": [
        "Merci. Nous avons bien reçu votre demande.",
        "Nous répondrons à l'adresse indiquée sous un jour ouvré."
      ]
    },
    "paid": {
      "subject": "Merci pour votre commande",
      "lead": "Votre paiement est bien reçu. Voici la suite.",
      "steps": [
        "Instructions de prélèvement. Nous vous envoyons les instructions de prélèvement et d'envoi pour votre localisation et l'adresse du point de réception des échantillons le plus proche.",
        "Prélevez et envoyez l'échantillon. Aucun kit à attendre : un pot stérile pour analyse d'urine de n'importe quelle pharmacie, 3 à 12 points par parcelle, 3 à 10 cm de profondeur, envoyé en aller simple au point de réception des échantillons le plus proche.",
        "Votre rapport. Vous recevez le profil biologique et l'évaluation des pathogènes trouvés pour votre culture. En général 3 à 4 semaines à partir du jour où nous recevons votre échantillon, au plus tard 6 ; nous vous confirmons le délai prévu pour votre commande."
      ],
      "link": "Voir les 7 étapes du prélèvement",
      "path": "/fr/#sampling"
    }
  },
  mt: {
    "hello": "Bonġu,",
    "kind": "Tislijiet,",
    "legal": "Bejjiegħ: GNerdiX OÜ (qabel GreenClinic LifeScience Global OÜ), kodiċi tar-reġistru 12933228, numru tal-VAT EE101910280, Juhkentali 8, 10132 Tallinn, Estonia. my@gnerdix.com",
    "samples": "Numru ta' kampjuni",
    "ack": {
      "order": [
        "Grazzi. Irċevejna t-talba tiegħek.",
        "Se nwieġbu fl-indirizz li tajtna fi żmien jum tax-xogħol."
      ],
      "orderNext": [
        "Fi żmien jum tax-xogħol, inwieġbu bir-rapport jew b'offerta bil-miktub.",
        "Tikkonferma, tibgħat il-kampjuni u tirċievi r-rapport tiegħek."
      ],
      "offer": [
        "Grazzi. Se nibagħtulek offerta bil-miktub."
      ],
      "report": [
        "Grazzi. Hawn hu r-rapport.",
        "Issa tista' tiftaħ ir-rapport ta' eżempju sħiħ."
      ],
      "reportLink": "Ara kif se jidher ir-rapport tiegħek",
      "reportPath": "/sample-report/",
      "question": [
        "Grazzi. Irċevejna t-talba tiegħek.",
        "Se nwieġbu fl-indirizz li tajtna fi żmien jum tax-xogħol."
      ]
    },
    "paid": {
      "subject": "Grazzi għall-ordni tiegħek",
      "lead": "Irċevejna l-ħlas tiegħek. Dan hu li jiġri minn hawn.",
      "steps": [
        "L-istruzzjonijiet tal-kampjun. Nibagħtulek l-istruzzjonijiet tal-kampjun u tal-kunsinna għall-post tiegħek u l-indirizz tal-eqreb punt fejn jinġabru l-kampjuni.",
        "Ħu l-kampjun u ibgħatu. L-ebda kit x'tistenna: kontenitur sterili għat-test tal-awrina minn kwalunkwe spiżerija, 3 sa 12-il punt għal kull għalqa, 3 sa 10 cm fond, mibgħut f'direzzjoni waħda lejn l-eqreb punt fejn jinġabru l-kampjuni.",
        "Ir-rapport tiegħek. Tirċievi l-profil bijoloġiku u l-evalwazzjoni tal-patoġeni li nstabu għall-għalla tiegħek. Ġeneralment 3 sa 4 ġimgħat mill-jum li nirċievu l-kampjun, l-aktar tard 6; nikkonfermawlek id-data mistennija għall-ordni tiegħek."
      ],
      "link": "Ara t-7 passi tat-teħid tal-kampjun",
      "path": "/mt/#sampling"
    }
  },
  ga: {
    "hello": "Dia duit,",
    "kind": "Le dea-mhéin,",
    "legal": "Díoltóir: GNerdiX OÜ (GreenClinic LifeScience Global OÜ roimhe seo), cód cláraithe 12933228, uimhir CBL EE101910280, Juhkentali 8, 10132 Tallinn, Estonia. my@gnerdix.com",
    "samples": "Líon na samplaí",
    "ack": {
      "order": [
        "Go raibh maith agat. Fuaireamar d'iarratas.",
        "Freagróimid ag an seoladh a thug tú laistigh de lá oibre amháin."
      ],
      "orderNext": [
        "Laistigh de lá oibre amháin, freagraímid leis an tuarascáil nó le tairiscint scríofa.",
        "Deimhníonn tú, seolann tú na samplaí agus faigheann tú do thuarascáil."
      ],
      "offer": [
        "Go raibh maith agat. Seolfaimid tairiscint scríofa chugat."
      ],
      "report": [
        "Go raibh maith agat. Seo an tuarascáil.",
        "Is féidir leat an tuarascáil shamplach iomlán a oscailt anois."
      ],
      "reportLink": "Féach conas a bheidh do thuarascáil",
      "reportPath": "/sample-report/",
      "question": [
        "Go raibh maith agat. Fuaireamar d'iarratas.",
        "Freagróimid ag an seoladh a thug tú laistigh de lá oibre amháin."
      ]
    },
    "paid": {
      "subject": "Go raibh maith agat as d'ordú",
      "lead": "Fuarthas do íocaíocht. Seo a tharlaíonn ar aghaidh.",
      "steps": [
        "Treoracha samplála. Seolaimid chugat na treoracha samplála agus seolta le haghaidh do láithreacha agus seoladh an phointe bailiúcháin samplaí is gaire.",
        "Tóg agus seol an sampla. Gan feitheamh ar threalamh: coimeádán steiriúil fuail ó aon chógaslann, 3 go 12 phointe in aghaidh na páirce, 3 go 10 cm ar doimhneacht, seolta aon bhealach chuig an bpointe bailiúcháin samplaí is gaire.",
        "Do thuarascáil. Gheobhaidh tú an phróifíl bhitheolaíoch agus meastóireacht ar na pataiginí a aimsíodh do do bharr. De ghnáth 3 go 4 seachtaine ón lá a fhaighimid do shampla, 6 ar a mhéad; deimhneoimid an dáta a bhfuiltear ag súil leis do d'ordú."
      ],
      "link": "Féach ar na 7 gcéim samplála",
      "path": "/ga/#sampling"
    }
  },
  cy: {
    "hello": "Helo,",
    "kind": "Cofion cynnes,",
    "legal": "Gwerthwr: GNerdiX OÜ (GreenClinic LifeScience Global OÜ gynt), cod cofrestru 12933228, rhif TAW EE101910280, Juhkentali 8, 10132 Tallinn, Estonia. my@gnerdix.com",
    "samples": "Nifer y samplau",
    "ack": {
      "order": [
        "Diolch. Rydym wedi derbyn eich cais.",
        "Byddwn yn ateb yn y cyfeiriad a roesoch o fewn un diwrnod gwaith."
      ],
      "orderNext": [
        "O fewn un diwrnod gwaith, rydym yn ateb gyda'r adroddiad neu gynnig ysgrifenedig.",
        "Rydych yn cadarnhau, yn anfon y samplau ac yn cael eich adroddiad."
      ],
      "offer": [
        "Diolch. Byddwn yn anfon cynnig ysgrifenedig atoch."
      ],
      "report": [
        "Diolch. Dyma'r adroddiad.",
        "Gallwch agor yr adroddiad enghreifftiol llawn nawr."
      ],
      "reportLink": "Gweld sut olwg fydd ar eich adroddiad",
      "reportPath": "/sample-report/",
      "question": [
        "Diolch. Rydym wedi derbyn eich cais.",
        "Byddwn yn ateb yn y cyfeiriad a roesoch o fewn un diwrnod gwaith."
      ]
    },
    "paid": {
      "subject": "Diolch am eich archeb",
      "lead": "Rydym wedi derbyn eich taliad. Dyma beth sy'n digwydd nesaf.",
      "steps": [
        "Cyfarwyddiadau samplu. Rydym yn anfon atoch y cyfarwyddiadau samplu ac anfon ar gyfer eich lleoliad a chyfeiriad y man casglu samplau agosaf.",
        "Cymerwch ac anfonwch y sampl. Dim aros am becyn: cynhwysydd wrin di-haint o unrhyw fferyllfa, 3 i 12 pwynt fesul cae, 3 i 10 cm o ddyfnder, wedi'i anfon unffordd i'r man casglu samplau agosaf.",
        "Eich adroddiad. Cewch y proffil biolegol a'r asesiad o'r pathogenau a ganfuwyd ar gyfer eich cnwd. Fel arfer 3 i 4 wythnos o'r diwrnod y byddwn yn derbyn eich sampl, 6 ar y mwyaf; byddwn yn cadarnhau'r dyddiad disgwyliedig ar gyfer eich archeb."
      ],
      "link": "Gweler y 7 cam samplu",
      "path": "/cy/#sampling"
    }
  },
  ca: {
    "hello": "Bon dia,",
    "kind": "Salutacions cordials,",
    "legal": "Venedor: GNerdiX OÜ (abans GreenClinic LifeScience Global OÜ), codi de registre 12933228, número d'IVA EE101910280, Juhkentali 8, 10132 Tallinn, Estonia. my@gnerdix.com",
    "samples": "Nombre de mostres",
    "ack": {
      "order": [
        "Gràcies. Hem rebut la teva sol·licitud.",
        "Et respondrem a l'adreça que ens has donat en un dia laborable."
      ],
      "orderNext": [
        "En un dia laborable et responem amb l'informe o una oferta escrita.",
        "Confirmes, envies les mostres i reps el teu informe."
      ],
      "offer": [
        "Gràcies. T'enviarem una oferta escrita."
      ],
      "report": [
        "Gràcies. Aquí tens l'informe.",
        "Ja pots obrir l'informe de mostra complet."
      ],
      "reportLink": "Mira com serà el teu informe",
      "reportPath": "/sample-report/",
      "question": [
        "Gràcies. Hem rebut la teva sol·licitud.",
        "Et respondrem a l'adreça que ens has donat en un dia laborable."
      ]
    },
    "paid": {
      "subject": "Gràcies per la teva comanda",
      "lead": "Hem rebut el teu pagament. Això és el que passa ara.",
      "steps": [
        "Instruccions de mostreig. T'enviem les instruccions de mostreig i d'enviament per a la teva ubicació i l'adreça del punt de recollida de mostres més proper.",
        "Pren i envia la mostra. Sense esperar cap kit: un pot d'orina estèril de qualsevol farmàcia, de 3 a 12 punts per parcel·la, de 3 a 10 cm de profunditat, enviat només d'anada al punt de recollida de mostres més proper.",
        "El teu informe. Reps el perfil biològic i l'avaluació dels patògens trobats per al teu cultiu. Normalment 3 o 4 setmanes des del dia que rebem la mostra, 6 com a màxim; et confirmarem el termini previst per a la teva comanda."
      ],
      "link": "Mira els 7 passos del mostreig",
      "path": "/ca/#sampling"
    }
  },
  eu: {
    "hello": "Kaixo,",
    "kind": "Adeitasunez,",
    "legal": "Saltzailea: GNerdiX OÜ (lehen GreenClinic LifeScience Global OÜ), erregistro-kodea 12933228, BEZ zenbakia EE101910280, Juhkentali 8, 10132 Tallinn, Estonia. my@gnerdix.com",
    "samples": "Lagin kopurua",
    "ack": {
      "order": [
        "Eskerrik asko. Zure eskaera jaso dugu.",
        "Lanegun batean erantzungo dizugu eman diguzun helbidera."
      ],
      "orderNext": [
        "Lanegun batean erantzuten dizugu, txostenarekin edo eskaintza idatzi batekin.",
        "Berresten duzu, laginak bidaltzen dituzu eta zure txostena jasotzen duzu."
      ],
      "offer": [
        "Eskerrik asko. Eskaintza idatzi bat bidaliko dizugu."
      ],
      "report": [
        "Eskerrik asko. Hemen duzu txostena.",
        "Lagin-txosten osoa ireki dezakezu orain."
      ],
      "reportLink": "Ikusi nolakoa izango den zure txostena",
      "reportPath": "/sample-report/",
      "question": [
        "Eskerrik asko. Zure eskaera jaso dugu.",
        "Lanegun batean erantzungo dizugu eman diguzun helbidera."
      ]
    },
    "paid": {
      "subject": "Eskerrik asko zure eskaeragatik",
      "lead": "Zure ordainketa jaso dugu. Hauxe da hurrengo urratsa.",
      "steps": [
        "Laginketa-argibideak. Zure kokalekurako laginketa- eta bidalketa-argibideak bidaltzen dizkizugu, baita lagin-bilketako gune hurbilenaren helbidea ere.",
        "Hartu eta bidali lagina. Kit baten zain egon beharrik gabe: edozein farmaziatako gernu-pote antzu bat, 3tik 12ra puntu lursail bakoitzeko, 3 eta 10 cm arteko sakoneran, norabide bakarrean bidalita lagin-bilketako gune hurbilenera.",
        "Zure txostena. Zure laborearentzako profil biologikoa eta aurkitutako patogenoen ebaluazioa jasotzen duzu. Normalean lagina jaso eta 3 edo 4 astera, gehienez 6; zure eskaerarako aurreikusitako data berretsiko dizugu."
      ],
      "link": "Ikusi laginketaren 7 urratsak",
      "path": "/eu/#sampling"
    }
  },
  gl: {
    "hello": "Bo día,",
    "kind": "Saúdos cordiais,",
    "legal": "Vendedor: GNerdiX OÜ (antes GreenClinic LifeScience Global OÜ), código de rexistro 12933228, número de IVE EE101910280, Juhkentali 8, 10132 Tallinn, Estonia. my@gnerdix.com",
    "samples": "Número de mostras",
    "ack": {
      "order": [
        "Grazas. Recibimos o teu pedido.",
        "Responderémosche nun día laborable ao enderezo que nos deches."
      ],
      "orderNext": [
        "Respondémosche nun día laborable, co informe ou cunha oferta escrita.",
        "Confirmas, envías as mostras e recibes o teu informe."
      ],
      "offer": [
        "Grazas. Enviarémosche unha oferta escrita."
      ],
      "report": [
        "Grazas. Aquí tes o informe.",
        "Xa podes abrir o informe de mostra completo."
      ],
      "reportLink": "Mira como será o teu informe",
      "reportPath": "/sample-report/",
      "question": [
        "Grazas. Recibimos o teu pedido.",
        "Responderémosche nun día laborable ao enderezo que nos deches."
      ]
    },
    "paid": {
      "subject": "Grazas polo teu pedido",
      "lead": "Recibimos o teu pagamento. Isto é o que vén agora.",
      "steps": [
        "Instrucións de mostraxe. Enviámosche as instrucións de mostraxe e de envío para a túa localización e o enderezo do punto de recollida de mostras máis próximo.",
        "Toma e envía a mostra. Sen kit que agardar: un bote estéril de ouriños de calquera farmacia, de 3 a 12 puntos por parcela, de 3 a 10 cm de profundidade, enviado só de ida ao punto de recollida de mostras máis próximo.",
        "O teu informe. Recibes o perfil biolóxico e a avaliación dos patóxenos atopados para o teu cultivo. Normalmente 3 ou 4 semanas desde o día en que recibimos a mostra, como máximo 6; confirmarémosche o prazo previsto para o teu pedido."
      ],
      "link": "Ver os 7 pasos da mostraxe",
      "path": "/gl/#sampling"
    }
  },
  nl: {
    "hello": "Goedendag,",
    "kind": "Met vriendelijke groet,",
    "legal": "Verkoper: GNerdiX OÜ (voorheen GreenClinic LifeScience Global OÜ), registratienummer 12933228, btw-nummer EE101910280, Juhkentali 8, 10132 Tallinn, Estland. my@gnerdix.com",
    "samples": "Aantal monsters",
    "ack": {
      "order": [
        "Dank u. Wij hebben uw bestelling ontvangen.",
        "Wij antwoorden binnen één werkdag op het adres dat u opgaf."
      ],
      "orderNext": [
        "Wij antwoorden binnen één werkdag, met het rapport of een schriftelijke offerte.",
        "U bevestigt, verstuurt de monsters en ontvangt uw rapport."
      ],
      "offer": [
        "Dank u. Wij sturen u een schriftelijke offerte."
      ],
      "report": [
        "Dank u. Hier is het rapport.",
        "U kunt het volledige voorbeeldrapport nu openen."
      ],
      "reportLink": "Zo ziet uw rapport eruit",
      "reportPath": "/sample-report/",
      "question": [
        "Dank u. Wij hebben uw bestelling ontvangen.",
        "Wij antwoorden binnen één werkdag op het adres dat u opgaf."
      ]
    },
    "paid": {
      "subject": "Bedankt voor uw bestelling",
      "lead": "Uw betaling is ontvangen. Dit is wat er nu gebeurt.",
      "steps": [
        "Bemonsteringsinstructie. Wij sturen u de instructie voor bemonstering en verzending voor uw locatie en het adres van het dichtstbijzijnde inzamelpunt voor monsters.",
        "Neem het monster en verstuur het. Geen kit om op te wachten: een steriel urinepotje van elke apotheek, 3 tot 12 steken per perceel, 3 tot 10 cm diep, enkel heen verzonden naar het dichtstbijzijnde inzamelpunt voor monsters.",
        "Uw rapport. U ontvangt het biologische profiel en de beoordeling van de gevonden ziekteverwekkers voor uw gewas. Meestal 3 tot 4 weken na de dag waarop wij het monster ontvangen, uiterlijk 6; wij bevestigen u de verwachte termijn voor uw bestelling."
      ],
      "link": "Bekijk de 7 stappen van de bemonstering",
      "path": "/nl/#sampling"
    }
  },
  hr: {
    "hello": "Poštovani,",
    "kind": "Srdačan pozdrav,",
    "legal": "Prodaje GNerdiX OÜ (ranije GreenClinic LifeScience Global OÜ), reg. br. 12933228, PDV EE101910280, Juhkentali 8, 10132 Tallinn, Estonija. my@gnerdix.com",
    "samples": "Broj uzoraka",
    "ack": {
      "order": [
        "Hvala. Vaš je zahtjev stigao.",
        "Odgovorit ćemo na adresu koju ste naveli u roku od jednog radnog dana."
      ],
      "orderNext": [
        "Odgovaramo u roku od jednog radnog dana s izvješćem ili pisanom ponudom.",
        "Potvrđujete, šaljete uzorke i primate svoje izvješće."
      ],
      "offer": [
        "Hvala. Poslat ćemo vam pisanu ponudu."
      ],
      "report": [
        "Hvala. Evo izvješća.",
        "Sada možete otvoriti cijeli primjer izvješća."
      ],
      "reportLink": "Pogledajte kako izgleda stvarno izvješće",
      "reportPath": "/sample-report/",
      "question": [
        "Hvala. Vaš je zahtjev stigao.",
        "Odgovorit ćemo na adresu koju ste naveli u roku od jednog radnog dana."
      ]
    },
    "paid": {
      "subject": "Hvala na vašoj narudžbi",
      "lead": "Vaša uplata je primljena. Evo što slijedi.",
      "steps": [
        "Upute za uzorkovanje. Šaljemo vam upute za uzorkovanje i slanje za vašu lokaciju te adresu najbliže točke za prijem uzoraka.",
        "Uzmite i pošaljite uzorak. Bez čekanja na komplet: sterilna posudica za urin iz bilo koje ljekarne, 3 do 12 točaka po polju, dubina 3 do 10 cm, slanje u jednom smjeru na najbližu točku za prijem uzoraka.",
        "Vaše izvješće. Dobivate biološki profil i procjenu pronađenih patogena za vaš usjev. Obično 3 do 4 tjedna od dana kada primimo vaš uzorak, najkasnije 6; očekivani datum potvrđujemo za vašu narudžbu."
      ],
      "link": "Pogledajte 7 koraka uzorkovanja",
      "path": "/hr/#sampling"
    }
  },
  sl: {
    "hello": "Pozdravljeni,",
    "kind": "Lep pozdrav,",
    "legal": "Prodajalec: GNerdiX OÜ (prej GreenClinic LifeScience Global OÜ), matična št. 12933228, DDV EE101910280, Juhkentali 8, 10132 Tallinn, Estonija. my@gnerdix.com",
    "samples": "Število vzorcev",
    "ack": {
      "order": [
        "Hvala. Vaše povpraševanje je prispelo.",
        "Odgovorili vam bomo na naslov, ki ste ga navedli, v enem delovnem dnevu."
      ],
      "orderNext": [
        "Odgovorimo v enem delovnem dnevu s poročilom ali pisno ponudbo.",
        "Potrdite, pošljete vzorce in prejmete poročilo."
      ],
      "offer": [
        "Hvala. Poslali vam bomo pisno ponudbo."
      ],
      "report": [
        "Hvala. Tu je poročilo.",
        "Celotno vzorčno poročilo lahko odprete zdaj."
      ],
      "reportLink": "Oglejte si, kako bo videti vaše poročilo",
      "reportPath": "/sample-report/",
      "question": [
        "Hvala. Vaše povpraševanje je prispelo.",
        "Odgovorili vam bomo na naslov, ki ste ga navedli, v enem delovnem dnevu."
      ]
    },
    "paid": {
      "subject": "Hvala za vaše naročilo",
      "lead": "Vaše plačilo je prejeto. Takole gre naprej.",
      "steps": [
        "Navodila za vzorčenje. Pošiljamo vam navodila za vzorčenje in pošiljanje za vašo lokacijo ter naslov najbližje točke za sprejem vzorcev.",
        "Odvzemite in pošljite vzorec. Brez čakanja na komplet: sterilna posodica za urin iz katere koli lekarne, 3 do 12 točk na njivo, globina 3 do 10 cm, pošiljanje v eno smer na najbližjo točko za sprejem vzorcev.",
        "Vaše poročilo. Prejmete biološki profil in oceno najdenih patogenov za vašo kulturo. Običajno 3 do 4 tedne od dneva, ko prejmemo vaš vzorec, najpozneje 6; pričakovani datum vam potrdimo za vaše naročilo."
      ],
      "link": "Oglejte si 7 korakov vzorčenja",
      "path": "/sl/#sampling"
    }
  },
  bg: {
    "hello": "Здравейте,",
    "kind": "С уважение,",
    "legal": "Продавач: GNerdiX OÜ (преди GreenClinic LifeScience Global OÜ), рег. код 12933228, ДДС EE101910280, Juhkentali 8, 10132 Tallinn, Естония. my@gnerdix.com",
    "samples": "Брой проби",
    "ack": {
      "order": [
        "Благодарим. Запитването ви пристигна.",
        "Ще отговорим на адреса, който сте посочили, в рамките на един работен ден."
      ],
      "orderNext": [
        "Отговаряме в рамките на един работен ден с доклада или с писмена оферта.",
        "Потвърждавате, изпращате пробите и получавате доклада си."
      ],
      "offer": [
        "Благодарим. Ще ви изпратим писмена оферта."
      ],
      "report": [
        "Благодарим. Ето докладът.",
        "Можете да отворите пълния примерен доклад сега."
      ],
      "reportLink": "Вижте как ще изглежда вашият доклад",
      "reportPath": "/sample-report/",
      "question": [
        "Благодарим. Запитването ви пристигна.",
        "Ще отговорим на адреса, който сте посочили, в рамките на един работен ден."
      ]
    },
    "paid": {
      "subject": "Благодарим ви за поръчката",
      "lead": "Плащането ви е получено. Ето какво следва.",
      "steps": [
        "Инструкции за вземане на проби. Изпращаме ви инструкциите за вземане на проби и за изпращане за вашето местоположение и адреса на най-близкия пункт за прием на проби.",
        "Вземете и изпратете пробата. Без чакане за комплект: стерилен контейнер за урина от всяка аптека, 3 до 12 точки на поле, дълбочина 3 до 10 см, изпращане само в една посока до най-близкия пункт за прием на проби.",
        "Вашият доклад. Получавате биологичния профил и оценката на намерените патогени за вашата култура. Обикновено 3 до 4 седмици от деня, в който получим пробата ви, най-късно 6; потвърждаваме очакваната дата за вашата поръчка."
      ],
      "link": "Вижте 7-те стъпки за вземане на проби",
      "path": "/bg/#sampling"
    }
  },
  ro: {
    "hello": "Bună ziua,",
    "kind": "Cu stimă,",
    "legal": "Vândut de GNerdiX OÜ (fosta GreenClinic LifeScience Global OÜ), cod de înregistrare 12933228, TVA EE101910280, Juhkentali 8, 10132 Tallinn, Estonia. my@gnerdix.com",
    "samples": "Număr de probe",
    "ack": {
      "order": [
        "Vă mulțumim. Cererea dumneavoastră a ajuns.",
        "Vă vom răspunde, la adresa indicată, în termen de o zi lucrătoare."
      ],
      "orderNext": [
        "Vă răspundem în termen de o zi lucrătoare, cu raportul sau cu o ofertă scrisă.",
        "Confirmați, trimiteți probele și primiți raportul."
      ],
      "offer": [
        "Vă mulțumim. Vă vom trimite o ofertă scrisă."
      ],
      "report": [
        "Vă mulțumim. Iată raportul.",
        "Puteți deschide acum raportul-model complet."
      ],
      "reportLink": "Vedeți cum va arăta raportul dumneavoastră",
      "reportPath": "/sample-report/",
      "question": [
        "Vă mulțumim. Cererea dumneavoastră a ajuns.",
        "Vă vom răspunde, la adresa indicată, în termen de o zi lucrătoare."
      ]
    },
    "paid": {
      "subject": "Vă mulțumim pentru comandă",
      "lead": "Plata dumneavoastră a fost primită. Iată ce urmează.",
      "steps": [
        "Instrucțiuni de recoltare. Vă trimitem instrucțiunile de recoltare și de expediere pentru locația dumneavoastră și adresa celui mai apropiat punct de colectare a probelor.",
        "Recoltați și trimiteți proba. Fără să așteptați vreun kit: un recipient steril pentru urină de la orice farmacie, 3–12 puncte pe câmp, adâncime de 3–10 cm, trimis într-un singur sens la cel mai apropiat punct de colectare a probelor.",
        "Raportul dumneavoastră. Primiți profilul biologic și evaluarea patogenilor găsiți pentru cultura dumneavoastră. De obicei 3–4 săptămâni de la data la care primim proba, cel mult 6; confirmăm data estimată pentru comanda dumneavoastră."
      ],
      "link": "Vedeți cei 7 pași ai recoltării",
      "path": "/ro/#sampling"
    }
  },
  hu: {
    "hello": "Jó napot kívánunk!",
    "kind": "Üdvözlettel,",
    "legal": "Eladó: GNerdiX OÜ (korábban GreenClinic LifeScience Global OÜ), cégjegyzékszám 12933228, EU adószám EE101910280, Juhkentali 8, 10132 Tallinn, Észtország. my@gnerdix.com",
    "samples": "Minták száma",
    "ack": {
      "order": [
        "Köszönjük. A kérése megérkezett.",
        "Egy munkanapon belül válaszolunk a megadott címre."
      ],
      "orderNext": [
        "Egy munkanapon belül válaszolunk: elküldjük a riportot vagy egy írásos ajánlatot.",
        "Megerősíti, elküldi a mintákat, és megkapja a riportot."
      ],
      "offer": [
        "Köszönjük. Írásos ajánlatot küldünk."
      ],
      "report": [
        "Köszönjük. Itt a riport.",
        "Most megnyithatja a teljes mintariportot."
      ],
      "reportLink": "Nézze meg, milyen lesz az Ön riportja",
      "reportPath": "/sample-report/",
      "question": [
        "Köszönjük. A kérése megérkezett.",
        "Egy munkanapon belül válaszolunk a megadott címre."
      ]
    },
    "paid": {
      "subject": "Köszönjük a megrendelését",
      "lead": "A fizetését megkaptuk. Íme, mi következik.",
      "steps": [
        "Mintavételi útmutató. Elküldjük Önnek a mintavételi és szállítási útmutatót az Ön helyszínére, valamint a legközelebbi mintaátvételi pont címét.",
        "Vegyen mintát, és küldje el. Nem kell mintavevő készletre várni: egy steril vizeletgyűjtő tégely bármely patikából, táblánként 3–12 pont, 3–10 cm mélységből, egyirányúan elküldve a legközelebbi mintaátvételi pontra.",
        "Az Ön riportja. Megkapja a biológiai profilt és a talált kórokozók értékelését az Ön növényére. Általában a minta beérkezésétől számított 3–4 hét, legfeljebb 6; a rendeléséhez megerősítjük a várható időpontot."
      ],
      "link": "Tekintse meg a mintavétel 7 lépését",
      "path": "/hu/#sampling"
    }
  },
  cs: {
    "hello": "Dobrý den,",
    "kind": "S pozdravem,",
    "legal": "Prodává GNerdiX OÜ (dříve GreenClinic LifeScience Global OÜ), reg. č. 12933228, DIČ EE101910280, Juhkentali 8, 10132 Tallinn, Estonsko. my@gnerdix.com",
    "samples": "Počet vzorků",
    "ack": {
      "order": [
        "Děkujeme. Vaše poptávka dorazila.",
        "Odpovíme na adresu, kterou jste uvedli, do jednoho pracovního dne."
      ],
      "orderNext": [
        "Do jednoho pracovního dne odpovíme zprávou nebo písemnou nabídkou.",
        "Potvrdíte, odešlete vzorky a obdržíte zprávu."
      ],
      "offer": [
        "Děkujeme. Pošleme vám písemnou nabídku."
      ],
      "report": [
        "Děkujeme. Zde je zpráva.",
        "Úplnou vzorovou zprávu si můžete otevřít hned."
      ],
      "reportLink": "Prohlédněte si, jak bude vaše zpráva vypadat",
      "reportPath": "/sample-report/",
      "question": [
        "Děkujeme. Vaše poptávka dorazila.",
        "Odpovíme na adresu, kterou jste uvedli, do jednoho pracovního dne."
      ]
    },
    "paid": {
      "subject": "Děkujeme za objednávku",
      "lead": "Vaši platbu jsme přijali. Takto to bude pokračovat.",
      "steps": [
        "Návod k odběru. Pošleme vám návod k odběru a odeslání pro vaši lokalitu a adresu nejbližšího sběrného místa vzorků.",
        "Odeberte a odešlete vzorek. Bez čekání na odběrovou sadu: sterilní nádobka na moč z kterékoli lékárny, 3 až 12 míst na pole, hloubka 3 až 10 cm, jednosměrné odeslání na nejbližší sběrné místo vzorků.",
        "Vaše zpráva. Obdržíte biologický profil a posouzení nalezených patogenů pro vaši plodinu. Obvykle 3 až 4 týdny ode dne, kdy vzorek přijmeme, nejpozději 6; pro vaši objednávku potvrdíme očekávané datum."
      ],
      "link": "Zobrazit 7 kroků odběru",
      "path": "/cs/#sampling"
    }
  },
  sk: {
    "hello": "Dobrý deň,",
    "kind": "S pozdravom,",
    "legal": "Predávajúci: GNerdiX OÜ (predtým GreenClinic LifeScience Global OÜ), reg. č. 12933228, IČ DPH EE101910280, Juhkentali 8, 10132 Tallinn, Estónsko. my@gnerdix.com",
    "samples": "Počet vzoriek",
    "ack": {
      "order": [
        "Ďakujeme. Vaša požiadavka k nám dorazila.",
        "Odpovieme na adresu, ktorú ste uviedli, do jedného pracovného dňa."
      ],
      "orderNext": [
        "Do jedného pracovného dňa odpovieme správou alebo písomnou ponukou.",
        "Potvrdíte, pošlete vzorky a dostanete svoju správu."
      ],
      "offer": [
        "Ďakujeme. Pošleme vám písomnú ponuku."
      ],
      "report": [
        "Ďakujeme. Tu je správa.",
        "Úplnú ukážkovú správu si môžete otvoriť hneď."
      ],
      "reportLink": "Pozrite si, ako bude vyzerať vaša správa",
      "reportPath": "/sample-report/",
      "question": [
        "Ďakujeme. Vaša požiadavka k nám dorazila.",
        "Odpovieme na adresu, ktorú ste uviedli, do jedného pracovného dňa."
      ]
    },
    "paid": {
      "subject": "Ďakujeme za objednávku",
      "lead": "Vašu platbu sme prijali. Takto to bude pokračovať.",
      "steps": [
        "Návod na odber. Pošleme vám návod na odber a odoslanie pre vašu lokalitu a adresu najbližšieho zberného miesta vzoriek.",
        "Odoberte a odošlite vzorku. Bez čakania na odberovú súpravu: sterilná nádobka na moč z ktorejkoľvek lekárne, 3 až 12 bodov na pole, hĺbka 3 až 10 cm, jednosmerné odoslanie na najbližšie zberné miesto vzoriek.",
        "Vaša správa. Dostanete biologický profil a posúdenie nájdených patogénov pre vašu plodinu. Zvyčajne 3 až 4 týždne od dňa, keď vzorku prijmeme, najneskôr 6; pre vašu objednávku potvrdíme očakávaný termín."
      ],
      "link": "Zobraziť 7 krokov odberu",
      "path": "/sk/#sampling"
    }
  },
  lt: {
    "hello": "Laba diena,",
    "kind": "Pagarbiai,",
    "legal": "Parduoda GNerdiX OÜ (anksčiau GreenClinic LifeScience Global OÜ), registro kodas 12933228, PVM kodas EE101910280, Juhkentali 8, 10132 Tallinn, Estija. my@gnerdix.com",
    "samples": "Mėginių skaičius",
    "ack": {
      "order": [
        "Ačiū. Jūsų užklausa gauta.",
        "Atsakysime nurodytu adresu per vieną darbo dieną."
      ],
      "orderNext": [
        "Atsakome per vieną darbo dieną su ataskaita arba rašytiniu pasiūlymu.",
        "Patvirtinate, išsiunčiate mėginius ir gaunate ataskaitą."
      ],
      "offer": [
        "Ačiū. Atsiųsime rašytinį pasiūlymą."
      ],
      "report": [
        "Ačiū. Štai ataskaita.",
        "Dabar galite atidaryti visą pavyzdinę ataskaitą."
      ],
      "reportLink": "Pažiūrėkite, kaip atrodys jūsų ataskaita",
      "reportPath": "/sample-report/",
      "question": [
        "Ačiū. Jūsų užklausa gauta.",
        "Atsakysime nurodytu adresu per vieną darbo dieną."
      ]
    },
    "paid": {
      "subject": "Dėkojame už jūsų užsakymą",
      "lead": "Jūsų mokėjimas gautas. Štai kas vyks toliau.",
      "steps": [
        "Mėginių ėmimo instrukcijos. Atsiunčiame jums mėginių ėmimo ir siuntimo instrukcijas jūsų vietovei bei artimiausio mėginių surinkimo punkto adresą.",
        "Paimkite ir išsiųskite mėginį. Nereikia laukti rinkinio: sterilus šlapimo indelis iš bet kurios vaistinės, 3–12 taškų viename lauke, 3–10 cm gylis, siuntimas viena kryptimi į artimiausią mėginių surinkimo punktą.",
        "Jūsų ataskaita. Gaunate biologinį profilį ir rastų patogenų įvertinimą jūsų pasėliui. Paprastai per 3–4 savaites nuo mėginio gavimo dienos, daugiausia per 6; numatomą datą patvirtiname jūsų užsakymui."
      ],
      "link": "Peržiūrėkite 7 mėginių ėmimo žingsnius",
      "path": "/lt/#sampling"
    }
  },
  lv: {
    "hello": "Labdien!",
    "kind": "Ar cieņu,",
    "legal": "Pārdevējs: GNerdiX OÜ (agrāk GreenClinic LifeScience Global OÜ), reģ. kods 12933228, PVN EE101910280, Juhkentali 8, 10132 Tallinn, Igaunija. my@gnerdix.com",
    "samples": "Paraugu skaits",
    "ack": {
      "order": [
        "Paldies. Jūsu pieprasījums ir saņemts.",
        "Mēs atbildēsim uz norādīto adresi vienas darbdienas laikā."
      ],
      "orderNext": [
        "Mēs atbildam vienas darbdienas laikā ar pārskatu vai rakstisku piedāvājumu.",
        "Jūs apstiprināt, nosūtāt paraugus un saņemat savu pārskatu."
      ],
      "offer": [
        "Paldies. Mēs nosūtīsim rakstisku piedāvājumu."
      ],
      "report": [
        "Paldies. Lūk, pārskats.",
        "Tagad varat atvērt pilnu parauga pārskatu."
      ],
      "reportLink": "Skatiet, kā izskatīsies jūsu pārskats",
      "reportPath": "/sample-report/",
      "question": [
        "Paldies. Jūsu pieprasījums ir saņemts.",
        "Mēs atbildēsim uz norādīto adresi vienas darbdienas laikā."
      ]
    },
    "paid": {
      "subject": "Paldies par jūsu pasūtījumu",
      "lead": "Jūsu maksājums ir saņemts. Lūk, kas notiks tālāk.",
      "steps": [
        "Paraugu ņemšanas norādījumi. Mēs jums nosūtām paraugu ņemšanas un nosūtīšanas norādījumus jūsu atrašanās vietai un tuvākā paraugu pieņemšanas punkta adresi.",
        "Paņemiet un nosūtiet paraugu. Nav jāgaida uz komplektu: sterils urīna trauks no jebkuras aptiekas, 3–12 punkti uz lauku, 3–10 cm dziļumā, nosūtīšana vienā virzienā uz tuvāko paraugu pieņemšanas punktu.",
        "Jūsu pārskats. Jūs saņemat bioloģisko profilu un atrasto patogēnu novērtējumu jūsu kultūraugam. Parasti 3–4 nedēļas no dienas, kad saņemam jūsu paraugu, ne vairāk kā 6; paredzamo datumu apstiprinām jūsu pasūtījumam."
      ],
      "link": "Skatīt 7 paraugu ņemšanas soļus",
      "path": "/lv/#sampling"
    }
  },
  et: {
    "hello": "Tere!",
    "kind": "Lugupidamisega,",
    "legal": "Müüja: GNerdiX OÜ (endine GreenClinic LifeScience Global OÜ), registrikood 12933228, KMKR EE101910280, Juhkentali 8, 10132 Tallinn, Eesti. my@gnerdix.com",
    "samples": "Proovide arv",
    "ack": {
      "order": [
        "Täname. Teie päring on kätte jõudnud.",
        "Vastame teie antud aadressile ühe tööpäeva jooksul."
      ],
      "orderNext": [
        "Vastame ühe tööpäeva jooksul raporti või kirjaliku pakkumisega.",
        "Kinnitate, saadate proovid ja saate oma raporti."
      ],
      "offer": [
        "Täname. Saadame kirjaliku pakkumise."
      ],
      "report": [
        "Täname. Siin on raport.",
        "Saate nüüd avada täieliku näidisraporti."
      ],
      "reportLink": "Vaata reaalset näidisraportit",
      "reportPath": "/sample-report/",
      "question": [
        "Täname. Teie päring on kätte jõudnud.",
        "Vastame teie antud aadressile ühe tööpäeva jooksul."
      ]
    },
    "paid": {
      "subject": "Täname teid tellimuse eest",
      "lead": "Teie makse on kätte saadud. Siin on, mis edasi saab.",
      "steps": [
        "Proovivõtu juhend. Saadame teile proovivõtu ja saatmise juhendi teie asukoha jaoks ning lähima proovide vastuvõtupunkti aadressi.",
        "Võtke ja saatke proov. Komplekti ootama ei pea: steriilne uriinipurk igast apteegist, 3–12 punkti põllu kohta, 3–10 cm sügavuselt, saadetud ühesuunaliselt lähimasse proovide vastuvõtupunkti.",
        "Teie raport. Saate bioloogilise profiili ja leitud patogeenide hinnangu teie kultuuri jaoks. Tavaliselt 3–4 nädalat proovi kättesaamisest, hiljemalt 6; kinnitame teie tellimuse eeldatava kuupäeva."
      ],
      "link": "Vaadake proovivõtu 7 sammu",
      "path": "/et/#sampling"
    }
  },
  sv: {
    "hello": "Hej,",
    "kind": "Med vänliga hälsningar,",
    "legal": "Såld av GNerdiX OÜ (tidigare GreenClinic LifeScience Global OÜ), reg.nr 12933228, momsreg.nr EE101910280, Juhkentali 8, 10132 Tallinn, Estland. my@gnerdix.com",
    "samples": "Antal prov",
    "ack": {
      "order": [
        "Tack. Din förfrågan har kommit fram.",
        "Vi svarar på den adress du angav inom en arbetsdag."
      ],
      "orderNext": [
        "Vi svarar inom en arbetsdag med rapporten eller ett skriftligt erbjudande.",
        "Du bekräftar, skickar proverna och får din rapport."
      ],
      "offer": [
        "Tack. Vi skickar ett skriftligt erbjudande."
      ],
      "report": [
        "Tack. Här är rapporten.",
        "Du kan öppna hela exempelrapporten nu."
      ],
      "reportLink": "Se hur din rapport kommer att se ut",
      "reportPath": "/sample-report/",
      "question": [
        "Tack. Din förfrågan har kommit fram.",
        "Vi svarar på den adress du angav inom en arbetsdag."
      ]
    },
    "paid": {
      "subject": "Tack för din beställning",
      "lead": "Din betalning har kommit in. Så här går det vidare.",
      "steps": [
        "Instruktioner för provtagning. Vi skickar dig instruktioner för provtagning och frakt för din plats och adressen till närmaste provinlämningsställe.",
        "Ta provet och skicka det. Inget provkit att vänta på: en steril urinburk från valfritt apotek, 3 till 12 punkter per fält, 3 till 10 cm djup, skickad envägs till närmaste provinlämningsställe.",
        "Din rapport. Du får den biologiska profilen och bedömningen av de funna patogenerna för din gröda. Normalt 3 till 4 veckor från den dag vi tar emot ditt prov, högst 6; vi bekräftar det förväntade datumet för din beställning."
      ],
      "link": "Se de 7 stegen i provtagningen",
      "path": "/sv/#sampling"
    }
  },
  da: {
    "hello": "Hej,",
    "kind": "Med venlig hilsen,",
    "legal": "Sælger: GNerdiX OÜ (tidligere GreenClinic LifeScience Global OÜ), reg.nr. 12933228, momsnummer EE101910280, Juhkentali 8, 10132 Tallinn, Estland. my@gnerdix.com",
    "samples": "Antal prøver",
    "ack": {
      "order": [
        "Tak. Din forespørgsel er modtaget.",
        "Vi svarer til den adresse, du har oplyst, inden for én arbejdsdag."
      ],
      "orderNext": [
        "Vi svarer inden for én arbejdsdag med rapporten eller et skriftligt tilbud.",
        "Du bekræfter, sender prøverne og modtager din rapport."
      ],
      "offer": [
        "Tak. Vi sender et skriftligt tilbud."
      ],
      "report": [
        "Tak. Her er rapporten.",
        "Du kan nu åbne den fulde eksempelrapport."
      ],
      "reportLink": "Se, hvordan din rapport kommer til at se ud",
      "reportPath": "/sample-report/",
      "question": [
        "Tak. Din forespørgsel er modtaget.",
        "Vi svarer til den adresse, du har oplyst, inden for én arbejdsdag."
      ]
    },
    "paid": {
      "subject": "Tak for din ordre",
      "lead": "Din betaling er modtaget. Sådan går det videre.",
      "steps": [
        "Vejledning til prøveudtagning. Vi sender dig vejledningen til prøveudtagning og forsendelse for din lokation og adressen på det nærmeste prøveindleveringssted.",
        "Tag og send prøven. Intet prøvesæt at vente på: et sterilt urinbæger fra ethvert apotek, 3 til 12 punkter pr. mark, 3 til 10 cm dybde, sendt kun én vej til det nærmeste prøveindleveringssted.",
        "Din rapport. Du får den biologiske profil og vurderingen af de fundne patogener for din afgrøde. Typisk 3 til 4 uger fra den dag, vi modtager din prøve, og senest 6; vi bekræfter den forventede dato for din ordre."
      ],
      "link": "Se de 7 trin i prøveudtagningen",
      "path": "/da/#sampling"
    }
  },
  fi: {
    "hello": "Hei,",
    "kind": "Ystävällisin terveisin,",
    "legal": "Myyjä GNerdiX OÜ (aiemmin GreenClinic LifeScience Global OÜ), rekisterikoodi 12933228, ALV EE101910280, Juhkentali 8, 10132 Tallinn, Viro. my@gnerdix.com",
    "samples": "Näytteiden määrä",
    "ack": {
      "order": [
        "Kiitos. Pyyntösi on saapunut.",
        "Vastaamme antamaasi osoitteeseen yhden työpäivän kuluessa."
      ],
      "orderNext": [
        "Vastaamme yhden työpäivän kuluessa raportilla tai kirjallisella tarjouksella.",
        "Vahvistat, lähetät näytteet ja saat raporttisi."
      ],
      "offer": [
        "Kiitos. Lähetämme kirjallisen tarjouksen."
      ],
      "report": [
        "Kiitos. Tässä on raportti.",
        "Voit avata koko esimerkkiraportin nyt."
      ],
      "reportLink": "Katso, miltä raporttisi näyttää",
      "reportPath": "/sample-report/",
      "question": [
        "Kiitos. Pyyntösi on saapunut.",
        "Vastaamme antamaasi osoitteeseen yhden työpäivän kuluessa."
      ]
    },
    "paid": {
      "subject": "Kiitos tilauksestasi",
      "lead": "Maksusi on vastaanotettu. Näin edetään.",
      "steps": [
        "Näytteenotto-ohje. Lähetämme sinulle näytteenotto- ja lähetysohjeet sijaintiisi sekä lähimmän näytteiden keräyspisteen osoitteen.",
        "Ota näyte ja lähetä se. Ei näytepakettia, jota pitäisi odottaa: steriili virtsanäytepurkki mistä tahansa apteekista, 3–12 pistettä peltoa kohti, 3–10 cm:n syvyydestä, lähetetty yksisuuntaisesti lähimpään näytteiden keräyspisteeseen.",
        "Raporttisi. Saat biologisen profiilin ja arvion löydetyistä patogeeneistä viljelykasvillesi. Yleensä 3–4 viikkoa siitä päivästä, kun saamme näytteesi, enintään 6; vahvistamme tilauksellesi odotetun päivämäärän."
      ],
      "link": "Katso näytteenoton 7 vaihetta",
      "path": "/fi/#sampling"
    }
  },
  nb: {
    "hello": "Hei,",
    "kind": "Med vennlig hilsen,",
    "legal": "Selges av GNerdiX OÜ (tidligere GreenClinic LifeScience Global OÜ), org.nr. 12933228, MVA EE101910280, Juhkentali 8, 10132 Tallinn, Estland. my@gnerdix.com",
    "samples": "Antall prøver",
    "ack": {
      "order": [
        "Takk. Forespørselen din er mottatt.",
        "Vi svarer til adressen du oppga innen én arbeidsdag."
      ],
      "orderNext": [
        "Vi svarer innen én arbeidsdag med rapporten eller et skriftlig tilbud.",
        "Du bekrefter, sender prøvene og får rapporten din."
      ],
      "offer": [
        "Takk. Vi sender et skriftlig tilbud."
      ],
      "report": [
        "Takk. Her er rapporten.",
        "Du kan åpne hele eksempelrapporten nå."
      ],
      "reportLink": "Se en ekte eksempelrapport",
      "reportPath": "/sample-report/",
      "question": [
        "Takk. Forespørselen din er mottatt.",
        "Vi svarer til adressen du oppga innen én arbeidsdag."
      ]
    },
    "paid": {
      "subject": "Takk for bestillingen din",
      "lead": "Betalingen din er mottatt. Slik går det videre.",
      "steps": [
        "Veiledning for prøvetaking. Vi sender deg veiledning for prøvetaking og forsendelse for ditt sted og adressen til nærmeste prøvemottak.",
        "Ta prøven og send den. Ingen prøvesett å vente på: en steril urinprøvebeholder fra et apotek, 3 til 12 punkter per åker, 3 til 10 cm dybde, sendt én vei til nærmeste prøvemottak.",
        "Rapporten din. Du får den biologiske profilen og vurderingen av patogenene som er funnet for veksten du dyrker. Vanligvis 3 til 4 uker etter at vi har mottatt prøven din, og senest 6; vi bekrefter forventet dato for bestillingen din."
      ],
      "link": "Se de 7 trinnene i prøvetakingen",
      "path": "/nb/#sampling"
    }
  },
};

export function pickLang(value) {
  // page codes such as fr-FR, pt-PT or it-IT, and Norwegian "no", map to the site's language folders
  const v = String(value || '').toLowerCase(); const b = v.slice(0, 2) === 'no' ? 'nb' : v.slice(0, 2);
  return LANGS.indexOf(v) >= 0 ? v : (LANGS.indexOf(b) >= 0 ? b : 'en');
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
