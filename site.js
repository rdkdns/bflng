/* NOTE: mail mode (form attribute data-send="mail") is the default until the CRM connection has taken one
   real test request; then build with `build-v4.ps1 -FormMode api`. In mail mode the form opens the visitor's own
   mail program (mailto:), calls no server and stores nothing.
   BioFiling page script (v4): two-step request form, cookie-free step counting.
   Optional analytics cookies require consent. Safe on pages that have no form. */
(function () {
  var lang = document.documentElement.lang || 'en';
  var GA_ID = 'G-7Y63K9LB4L';

  // Consent window (Denis Radiuk, 25 Dec 2026: "full curtain ... not only analytics alone"), layout of corridortozero.eu.
  // Nothing from Google is loaded, and no Google cookie is set, before the visitor agrees.
  try { (function consentControl() {
    var KEY = 'biofiling.consent.v2', TTL = 180 * 86400000, saved, loaded = false;
    try {
      var rec = JSON.parse(localStorage.getItem(KEY));
      if (rec && typeof rec.analytics === 'boolean' && rec.until > Date.now() && rec.until <= Date.now() + TTL) saved = rec.analytics;
      localStorage.removeItem('biofiling.analytics.v1');
    } catch (_) {}
    function load(src) { var s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); }
    function clearGoogle() {
      try { document.cookie.split(';').forEach(function (pair) {
        var name = pair.split('=')[0].trim();
        if (/^_ga(?:_|$)/.test(name)) ['', '; Domain=' + location.hostname, '; Domain=biofiling.eu'].forEach(function (d) { document.cookie = name + '=; Max-Age=0; Path=/' + d; });
      }); } catch (_) {}
    }
    function analytics(on) {
      window['ga-disable-' + GA_ID] = !on;
      if (!on) { if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'denied' }); clearGoogle(); return; }
      if (loaded) { window.gtag('consent', 'update', { analytics_storage: 'granted' }); return; }
      loaded = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
      window.gtag('js', new Date());
      window.gtag('config', GA_ID, { anonymize_ip: true, cookie_expires: TTL / 1000 });
      load('https://www.googletagmanager.com/gtag/js?id=' + GA_ID);
      // Google Tag Manager container GTM-KDRN6PN4 (Denis Radiuk, 21 Dec 2026)
      window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
      load('https://www.googletagmanager.com/gtm.js?id=GTM-KDRN6PN4');
    }
    if (saved === true) analytics(true); else clearGoogle();

    // title | text | essential | always active | what it does | analytics | what it does | settings | reject | accept | save | cookies
    var COPY = {
      en: "We use cookies|What this site needs to work is always on. Google Analytics cookies are set only if you accept them. You can change your choice at any time under “Cookie settings” at the bottom of every page.|Essential|Always active|Remembers your cookie choice and that you have opened the sample report.|Analytics|Google Analytics shows us which pages are read and which buttons are used. No advertising.|Cookie settings|Reject|Accept|Save my choice|Cookies",
      bg: "Използваме бисквитки|Необходимото за работата на сайта е винаги включено. Бисквитките на Google Analytics се поставят само ако ги приемете. Можете да промените избора си по всяко време от „Настройки на бисквитките“ в долната част на всяка страница.|Необходими|Винаги активни|Запомнят избора ви за бисквитките и това, че сте отворили примерния доклад.|Анализ|Google Analytics ни показва кои страници се четат и кои бутони се използват. Без реклама.|Настройки на бисквитките|Отказвам|Приемам|Запазване на избора|Бисквитки",
      ca: "Utilitzem galetes|El que aquest lloc necessita per funcionar està sempre actiu. Les galetes de Google Analytics només s'instal·len si les acceptes. Pots canviar la teva elecció en qualsevol moment a «Configuració de galetes», al peu de cada pàgina.|Essencials|Sempre actives|Recorden la teva elecció sobre les galetes i que has obert l'informe de mostra.|Analítica|Google Analytics ens mostra quines pàgines es llegeixen i quins botons s'utilitzen. Sense publicitat.|Configuració de galetes|Rebutja|Accepta|Desa la meva elecció|Galetes",
      cs: "Používáme soubory cookie|To, co web potřebuje ke svému fungování, je vždy zapnuté. Soubory cookie Google Analytics se ukládají, jen pokud je přijmete. Svou volbu můžete kdykoli změnit v části „Nastavení cookies“ dole na každé stránce.|Nezbytné|Vždy aktivní|Pamatují si vaši volbu ohledně cookies a to, že jste otevřeli vzorovou zprávu.|Analytické|Google Analytics nám ukazuje, které stránky se čtou a která tlačítka se používají. Žádná reklama.|Nastavení cookies|Odmítnout|Přijmout|Uložit volbu|Cookies",
      cy: "Rydym yn defnyddio cwcis|Mae'r hyn sydd ei angen ar y wefan i weithio ymlaen bob amser. Dim ond os byddwch yn eu derbyn y caiff cwcis Google Analytics eu gosod. Gallwch newid eich dewis unrhyw bryd o dan “Gosodiadau cwcis” ar waelod pob tudalen.|Hanfodol|Bob amser yn weithredol|Yn cofio eich dewis cwcis a'ch bod wedi agor yr adroddiad sampl.|Dadansoddeg|Mae Google Analytics yn dangos i ni pa dudalennau sy'n cael eu darllen a pha fotymau sy'n cael eu defnyddio. Dim hysbysebu.|Gosodiadau cwcis|Gwrthod|Derbyn|Cadw fy newis|Cwcis",
      da: "Vi bruger cookies|Det, som webstedet skal bruge for at fungere, er altid slået til. Cookies fra Google Analytics sættes kun, hvis du accepterer dem. Du kan til enhver tid ændre dit valg under »Cookieindstillinger« nederst på hver side.|Nødvendige|Altid aktive|Husker dit cookievalg, og at du har åbnet eksempelrapporten.|Statistik|Google Analytics viser os, hvilke sider der læses, og hvilke knapper der bruges. Ingen reklame.|Cookieindstillinger|Afvis|Acceptér|Gem mit valg|Cookies",
      de: "Wir verwenden Cookies|Was diese Website zum Funktionieren braucht, ist immer aktiv. Cookies von Google Analytics werden nur gesetzt, wenn Sie sie akzeptieren. Sie können Ihre Auswahl jederzeit unter „Cookie-Einstellungen“ am Ende jeder Seite ändern.|Notwendig|Immer aktiv|Merkt sich Ihre Cookie-Auswahl und dass Sie den Beispielbericht geöffnet haben.|Analyse|Google Analytics zeigt uns, welche Seiten gelesen und welche Schaltflächen genutzt werden. Keine Werbung.|Cookie-Einstellungen|Ablehnen|Akzeptieren|Auswahl speichern|Cookies",
      el: "Χρησιμοποιούμε cookies|Ό,τι χρειάζεται ο ιστότοπος για να λειτουργεί είναι πάντα ενεργό. Τα cookies του Google Analytics τοποθετούνται μόνο αν τα αποδεχτείτε. Μπορείτε να αλλάξετε την επιλογή σας οποτεδήποτε από τις «Ρυθμίσεις cookies» στο κάτω μέρος κάθε σελίδας.|Απαραίτητα|Πάντα ενεργά|Θυμούνται την επιλογή σας για τα cookies και ότι έχετε ανοίξει το δείγμα αναφοράς.|Στατιστικά|Το Google Analytics μάς δείχνει ποιες σελίδες διαβάζονται και ποια κουμπιά χρησιμοποιούνται. Χωρίς διαφημίσεις.|Ρυθμίσεις cookies|Απόρριψη|Αποδοχή|Αποθήκευση επιλογής|Cookies",
      es: "Utilizamos cookies|Lo que este sitio necesita para funcionar está siempre activo. Las cookies de Google Analytics solo se instalan si usted las acepta. Puede cambiar su elección en cualquier momento en «Configuración de cookies», al pie de cada página.|Esenciales|Siempre activas|Recuerdan su elección sobre las cookies y que ha abierto el informe de ejemplo.|Analítica|Google Analytics nos muestra qué páginas se leen y qué botones se usan. Sin publicidad.|Configuración de cookies|Rechazar|Aceptar|Guardar mi elección|Cookies",
      et: "Kasutame küpsiseid|See, mida sait toimimiseks vajab, on alati sees. Google Analyticsi küpsised salvestatakse ainult siis, kui te nendega nõustute. Saate oma valikut igal ajal muuta iga lehe allosas jaotises „Küpsiste seaded“.|Hädavajalikud|Alati aktiivsed|Jätavad meelde teie küpsisevaliku ja selle, et olete näidisraporti avanud.|Analüütika|Google Analytics näitab meile, milliseid lehti loetakse ja milliseid nuppe kasutatakse. Reklaami ei ole.|Küpsiste seaded|Keeldun|Nõustun|Salvesta valik|Küpsised",
      eu: "Cookieak erabiltzen ditugu|Guneak funtzionatzeko behar duena beti dago aktibo. Google Analytics-en cookieak zuk onartuz gero bakarrik jartzen dira. Zure aukera edozein unetan alda dezakezu, orri bakoitzaren behealdeko «Cookieen ezarpenak» atalean.|Beharrezkoak|Beti aktibo|Cookieei buruzko zure aukera eta lagin-txostena ireki duzula gogoratzen dute.|Analitika|Google Analytics-ek erakusten digu zein orri irakurtzen diren eta zein botoi erabiltzen diren. Publizitaterik ez.|Cookieen ezarpenak|Baztertu|Onartu|Gorde nire aukera|Cookieak",
      fi: "Käytämme evästeitä|Se, mitä sivusto tarvitsee toimiakseen, on aina käytössä. Google Analyticsin evästeet asetetaan vain, jos hyväksytte ne. Voitte muuttaa valintaanne milloin tahansa jokaisen sivun alareunan kohdasta ”Evästeasetukset”.|Välttämättömät|Aina käytössä|Muistavat evästevalintanne ja sen, että olette avanneet esimerkkiraportin.|Analytiikka|Google Analytics näyttää meille, mitä sivuja luetaan ja mitä painikkeita käytetään. Ei mainontaa.|Evästeasetukset|Hylkää|Hyväksy|Tallenna valinta|Evästeet",
      fr: "Nous utilisons des cookies|Ce dont ce site a besoin pour fonctionner est toujours actif. Les cookies Google Analytics ne sont déposés que si vous les acceptez. Vous pouvez modifier votre choix à tout moment dans « Paramètres des cookies », en bas de chaque page.|Essentiels|Toujours actifs|Retiennent votre choix concernant les cookies et le fait que vous avez ouvert le rapport d'exemple.|Mesure d'audience|Google Analytics nous montre quelles pages sont lues et quels boutons sont utilisés. Aucune publicité.|Paramètres des cookies|Refuser|Accepter|Enregistrer mon choix|Cookies",
      ga: "Úsáidimid fianáin|Bíonn an méid a theastaíonn ón suíomh chun oibriú ar siúl i gcónaí. Ní shocraítear fianáin Google Analytics ach amháin má ghlacann tú leo. Is féidir leat do rogha a athrú am ar bith faoi “Socruithe fianán” ag bun gach leathanaigh.|Riachtanach|Gníomhach i gcónaí|Cuimhníonn siad ar do rogha fianán agus gur oscail tú an tsamplatuarascáil.|Anailísíocht|Taispeánann Google Analytics dúinn cé na leathanaigh a léitear agus cé na cnaipí a úsáidtear. Gan aon fhógraíocht.|Socruithe fianán|Diúltaigh|Glac|Sábháil mo rogha|Fianáin",
      gl: "Usamos cookies|O que este sitio precisa para funcionar está sempre activo. As cookies de Google Analytics só se instalan se as aceptas. Podes cambiar a túa elección en calquera momento en «Configuración de cookies», ao pé de cada páxina.|Esenciais|Sempre activas|Lembran a túa elección sobre as cookies e que abriches o informe de mostra.|Analítica|Google Analytics amósanos que páxinas se len e que botóns se usan. Sen publicidade.|Configuración de cookies|Rexeitar|Aceptar|Gardar a miña elección|Cookies",
      hr: "Koristimo kolačiće|Ono što je stranici potrebno za rad uvijek je uključeno. Kolačići Google Analytics postavljaju se samo ako ih prihvatite. Svoj odabir možete promijeniti u bilo kojem trenutku pod „Postavke kolačića” na dnu svake stranice.|Nužni|Uvijek aktivni|Pamte vaš odabir kolačića i da ste otvorili primjerak izvješća.|Analitika|Google Analytics pokazuje nam koje se stranice čitaju i koji se gumbi koriste. Bez oglašavanja.|Postavke kolačića|Odbij|Prihvati|Spremi odabir|Kolačići",
      hu: "Sütiket használunk|Ami az oldal működéséhez szükséges, az mindig be van kapcsolva. A Google Analytics sütijei csak akkor kerülnek a böngészőjébe, ha elfogadja őket. Döntését bármikor módosíthatja minden oldal alján, a „Sütibeállítások” alatt.|Elengedhetetlenek|Mindig aktív|Megjegyzik a sütikre vonatkozó döntését és azt, hogy megnyitotta a mintariportot.|Analitika|A Google Analytics megmutatja, mely oldalakat olvassák és mely gombokat használják. Nincs reklám.|Sütibeállítások|Elutasítom|Elfogadom|Választásom mentése|Sütik",
      it: "Utilizziamo i cookie|Ciò che serve al funzionamento del sito è sempre attivo. I cookie di Google Analytics vengono installati solo se Lei li accetta. Può cambiare la Sua scelta in qualsiasi momento in «Impostazioni dei cookie», in fondo a ogni pagina.|Essenziali|Sempre attivi|Ricordano la Sua scelta sui cookie e che ha aperto il referto di esempio.|Statistiche|Google Analytics ci mostra quali pagine vengono lette e quali pulsanti vengono usati. Nessuna pubblicità.|Impostazioni dei cookie|Rifiuta|Accetta|Salva la mia scelta|Cookie",
      lt: "Naudojame slapukus|Tai, ko reikia svetainei veikti, visada įjungta. „Google Analytics“ slapukai įrašomi tik jums sutikus. Savo pasirinkimą galite bet kada pakeisti kiekvieno puslapio apačioje, skiltyje „Slapukų nustatymai“.|Būtini|Visada aktyvūs|Įsimena jūsų slapukų pasirinkimą ir tai, kad atvėrėte pavyzdinę ataskaitą.|Analitika|„Google Analytics“ mums parodo, kurie puslapiai skaitomi ir kurie mygtukai naudojami. Jokios reklamos.|Slapukų nustatymai|Nesutinku|Sutinku|Išsaugoti pasirinkimą|Slapukai",
      lv: "Mēs izmantojam sīkdatnes|Tas, kas vietnei nepieciešams, lai tā darbotos, vienmēr ir ieslēgts. Google Analytics sīkdatnes tiek saglabātas tikai tad, ja tām piekrītat. Savu izvēli varat mainīt jebkurā laikā katras lapas apakšā, sadaļā “Sīkdatņu iestatījumi”.|Nepieciešamās|Vienmēr aktīvas|Atceras jūsu sīkdatņu izvēli un to, ka esat atvēris parauga pārskatu.|Analītika|Google Analytics mums parāda, kuras lapas tiek lasītas un kuras pogas tiek izmantotas. Bez reklāmas.|Sīkdatņu iestatījumi|Noraidu|Piekrītu|Saglabāt izvēli|Sīkdatnes",
      mt: "Nużaw il-cookies|Dak li s-sit jeħtieġ biex jaħdem ikun dejjem mixgħul. Il-cookies ta' Google Analytics jitqiegħdu biss jekk taċċettahom. Tista' tibdel l-għażla tiegħek fi kwalunkwe ħin taħt “Settings tal-cookies” f'qiegħ kull paġna.|Essenzjali|Dejjem attivi|Jiftakru l-għażla tiegħek dwar il-cookies u li ftaħt ir-rapport kampjun.|Analitika|Google Analytics jurina liema paġni jinqraw u liema buttuni jintużaw. L-ebda reklamar.|Settings tal-cookies|Irrifjuta|Aċċetta|Issejvja l-għażla tiegħi|Cookies",
      nb: "Vi bruker informasjonskapsler|Det nettstedet trenger for å fungere, er alltid på. Informasjonskapsler fra Google Analytics settes bare hvis du godtar dem. Du kan når som helst endre valget ditt under «Innstillinger for informasjonskapsler» nederst på hver side.|Nødvendige|Alltid aktive|Husker valget ditt om informasjonskapsler og at du har åpnet eksempelrapporten.|Statistikk|Google Analytics viser oss hvilke sider som leses, og hvilke knapper som brukes. Ingen reklame.|Innstillinger for informasjonskapsler|Avslå|Godta|Lagre valget mitt|Informasjonskapsler",
      nl: "Wij gebruiken cookies|Wat deze site nodig heeft om te werken, staat altijd aan. Cookies van Google Analytics worden alleen geplaatst als u ze accepteert. U kunt uw keuze op elk moment wijzigen via ‘Cookie-instellingen’ onderaan elke pagina.|Essentieel|Altijd actief|Onthoudt uw cookiekeuze en dat u het voorbeeldrapport hebt geopend.|Statistieken|Google Analytics laat ons zien welke pagina's worden gelezen en welke knoppen worden gebruikt. Geen reclame.|Cookie-instellingen|Weigeren|Accepteren|Mijn keuze opslaan|Cookies",
      pl: "Używamy plików cookie|To, czego strona potrzebuje do działania, jest zawsze włączone. Pliki cookie Google Analytics zapisujemy tylko wtedy, gdy je zaakceptujesz. Swój wybór możesz w każdej chwili zmienić w „Ustawienia plików cookie” na dole każdej strony.|Niezbędne|Zawsze aktywne|Zapamiętują Twój wybór dotyczący plików cookie i to, że przykładowy raport został otwarty.|Analityczne|Google Analytics pokazuje nam, które strony są czytane i które przyciski są używane. Bez reklam.|Ustawienia plików cookie|Odrzucam|Akceptuję|Zapisz mój wybór|Pliki cookie",
      pt: "Utilizamos cookies|O que este sítio precisa para funcionar está sempre ativo. Os cookies do Google Analytics só são instalados se os aceitar. Pode alterar a sua escolha a qualquer momento em «Definições de cookies», no fundo de cada página.|Essenciais|Sempre ativos|Guardam a sua escolha sobre os cookies e que abriu o relatório de amostra.|Estatísticas|O Google Analytics mostra-nos que páginas são lidas e que botões são usados. Sem publicidade.|Definições de cookies|Recusar|Aceitar|Guardar a minha escolha|Cookies",
      ro: "Folosim cookie-uri|Ceea ce îi trebuie site-ului ca să funcționeze este mereu activ. Cookie-urile Google Analytics sunt plasate numai dacă le acceptați. Vă puteți schimba alegerea oricând, la „Setări cookie”, în partea de jos a fiecărei pagini.|Esențiale|Mereu active|Rețin alegerea dumneavoastră privind cookie-urile și faptul că ați deschis raportul-eșantion.|Statistici|Google Analytics ne arată ce pagini sunt citite și ce butoane sunt folosite. Fără publicitate.|Setări cookie|Refuz|Accept|Salvez alegerea|Cookie-uri",
      sk: "Používame súbory cookie|To, čo web potrebuje na fungovanie, je vždy zapnuté. Súbory cookie Google Analytics sa ukladajú, len ak ich prijmete. Svoju voľbu môžete kedykoľvek zmeniť v časti „Nastavenia cookies“ dole na každej stránke.|Nevyhnutné|Vždy aktívne|Pamätajú si vašu voľbu týkajúcu sa cookies a to, že ste otvorili vzorovú správu.|Analytické|Google Analytics nám ukazuje, ktoré stránky sa čítajú a ktoré tlačidlá sa používajú. Žiadna reklama.|Nastavenia cookies|Odmietnuť|Prijať|Uložiť voľbu|Cookies",
      sl: "Uporabljamo piškotke|To, kar spletno mesto potrebuje za delovanje, je vedno vklopljeno. Piškotki Google Analytics se namestijo samo, če jih sprejmete. Svojo izbiro lahko kadar koli spremenite pod »Nastavitve piškotkov« na dnu vsake strani.|Nujni|Vedno aktivni|Zapomnijo si vašo izbiro glede piškotkov in to, da ste odprli vzorčno poročilo.|Analitika|Google Analytics nam pokaže, katere strani se berejo in kateri gumbi se uporabljajo. Brez oglaševanja.|Nastavitve piškotkov|Zavrni|Sprejmi|Shrani izbiro|Piškotki",
      sv: "Vi använder kakor|Det som webbplatsen behöver för att fungera är alltid på. Kakor från Google Analytics sätts bara om ni accepterar dem. Ni kan när som helst ändra ert val under ”Inställningar för kakor” längst ner på varje sida.|Nödvändiga|Alltid aktiva|Kommer ihåg ert val om kakor och att ni har öppnat exempelrapporten.|Statistik|Google Analytics visar oss vilka sidor som läses och vilka knappar som används. Ingen reklam.|Inställningar för kakor|Avvisa|Acceptera|Spara mitt val|Kakor",
      uk: "Ми використовуємо файли cookie|Те, що потрібне сайту для роботи, завжди ввімкнене. Файли cookie Google Analytics зберігаються, лише якщо ви їх приймете. Свій вибір можна змінити будь-коли в розділі «Налаштування cookie» унизу кожної сторінки.|Необхідні|Завжди активні|Пам’ятають ваш вибір щодо cookie і те, що ви відкрили зразок звіту.|Аналітика|Google Analytics показує нам, які сторінки читають і які кнопки натискають. Жодної реклами.|Налаштування cookie|Відхилити|Прийняти|Зберегти мій вибір|Файли cookie",
      tr: "Çerez kullanıyoruz|Sitenin çalışması için gerekenler her zaman açıktır. Google Analytics çerezleri yalnızca kabul ederseniz yerleştirilir. Seçiminizi istediğiniz zaman her sayfanın altındaki “Çerez ayarları” bölümünden değiştirebilirsiniz.|Zorunlu|Her zaman etkin|Çerez seçiminizi ve örnek raporu açtığınızı hatırlar.|Analiz|Google Analytics bize hangi sayfaların okunduğunu ve hangi düğmelerin kullanıldığını gösterir. Reklam yok.|Çerez ayarları|Reddet|Kabul et|Seçimimi kaydet|Çerezler"
    };
    var w = (COPY[lang.split('-')[0]] || COPY.en).split('|');
    var css = document.createElement('style');
    css.textContent = '.ck{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);width:min(94vw,820px);max-height:88vh;overflow:auto;box-sizing:border-box;background:#fff;color:#14372a;padding:20px 22px;border:1px solid #ccdcd5;border-radius:16px;box-shadow:0 10px 50px #0004;z-index:99999;font:15px/1.5 Inter,system-ui,sans-serif}.ck[hidden],.ck [hidden]{display:none}.ck h2{font:700 19px/1.3 Inter,system-ui,sans-serif;margin:0 0 6px;color:inherit}.ck p{margin:0;font-size:15px;color:#33493f}.ck-links{display:flex;flex-wrap:wrap;gap:4px 18px;margin:8px 0 0}.ck-links a{color:#14372a;text-decoration:underline;font-size:14px;padding:4px 0}.ck-row{display:flex;gap:16px;justify-content:space-between;align-items:center;border-top:1px solid #dfe9e4;padding:12px 0}.ck-set{margin-top:12px}.ck-row strong{display:block}.ck-row p{font-size:14px}.ck-tag{flex:none;font-size:13px;border:1px solid #ccdcd5;border-radius:99px;padding:4px 12px}.ck-row input{flex:none;width:24px;height:24px;margin:0 14px 0 0;accent-color:#14372a}.ck-act{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.ck-act button{flex:1 1 150px;min-height:46px;padding:10px 16px;border-radius:10px;border:1px solid #14372a;background:#14372a;color:#fff;cursor:pointer;font:600 15px/1.2 Inter,system-ui,sans-serif}.ck-act .ck-more{background:#fff;color:#14372a}@media(max-width:560px){.ck-act button{flex:1 1 40%}.ck-act .ck-more{flex-basis:100%;order:3}}.ck-open{background:none;border:0;padding:0;color:inherit;font:inherit;text-decoration:underline;cursor:pointer}';
    document.head.appendChild(css);
    function el(tag, cls, text, parent) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; if (parent) parent.appendChild(e); return e; }
    var box = el('section', 'ck'); box.setAttribute('role', 'region'); box.setAttribute('aria-labelledby', 'ck-title');
    el('h2', '', w[0], box).id = 'ck-title';
    el('p', '', w[1], box);
    var foot = document.querySelector('.foot-bottom'), links = el('div', 'ck-links', '', box);
    var legal = foot ? [].slice.call(foot.querySelectorAll('a[href^="/"]')) : [];
    var terms = legal[0], privacy = legal[1];
    if (privacy) { el('a', '', privacy.textContent, links).href = privacy.getAttribute('href'); el('a', '', w[11], links).href = privacy.getAttribute('href') + '#cookies'; }
    if (terms) el('a', '', terms.textContent, links).href = terms.getAttribute('href');
    var set = el('div', 'ck-set', '', box); set.hidden = true;
    var r1 = el('div', 'ck-row', '', set), d1 = el('div', '', '', r1); el('strong', '', w[2], d1); el('p', '', w[4], d1); el('span', 'ck-tag', w[3], r1);
    var r2 = el('label', 'ck-row', '', set), d2 = el('div', '', '', r2); el('strong', '', w[5], d2); el('p', '', w[6], d2);
    var tick = el('input', '', '', r2); tick.type = 'checkbox'; tick.checked = saved === true;
    var act = el('div', 'ck-act', '', box);
    function button(label, cls, fn) { var b = el('button', cls, label, act); b.type = 'button'; b.onclick = fn; return b; }
    function decide(on) {
      saved = on; tick.checked = on; analytics(on);
      try { localStorage.setItem(KEY, JSON.stringify({ analytics: on, until: Date.now() + TTL })); } catch (_) {}
      box.hidden = true;
    }
    var more = button(w[7], 'ck-more', function () { if (set.hidden) { set.hidden = false; more.textContent = w[10]; } else decide(tick.checked); });
    button(w[8], '', function () { decide(false); });
    button(w[9], '', function () { decide(true); });
    box.hidden = saved !== undefined;
    document.body.appendChild(box);
    var again = el('button', 'ck-open', w[7]); again.type = 'button';
    again.onclick = function () { box.hidden = false; set.hidden = false; more.textContent = w[10]; tick.checked = saved === true; tick.focus(); };
    if (privacy) { privacy.parentNode.appendChild(document.createTextNode(' · ')); privacy.parentNode.appendChild(again); }
    else (document.querySelector('footer') || document.body).appendChild(again);
  })(); } catch (e) {}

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

  // A/B test of the home pages: 'b' when version B was served, 'a' on every other home page, empty elsewhere.
  var variant = document.body.getAttribute('data-variant') || (/^\/(?:[a-z]{2}\/)?$/.test(location.pathname) ? 'a' : '');
  // Our own counter only (/api/e): nothing stored in the browser, nothing about the person.
  function count(step, where) {
    try {
      var body = JSON.stringify({ step: step, lang: lang, path: location.pathname, where: where || '', country: country, province: province, variant: variant });
      if (navigator.sendBeacon) navigator.sendBeacon('/api/e', new Blob([body], { type: 'application/json' }));
    } catch (e) { /* counting must never break the page */ }
  }

  function track(step, where) {
    try {
      count(step, where);
      if (window.gtag && step !== 'view') {
        window.gtag('event', step, { page_language: lang, page_path: location.pathname, where: where || '', variant: variant });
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
      // 24 Dec 2026: the big-order buttons bring their number of samples into the form.
      if (a.hasAttribute('data-samples') && form.elements.samples) form.elements.samples.value = a.getAttribute('data-samples');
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
    if (variant && !source.utm_content) source.utm_content = 'home-' + variant;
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
    var big = n % 96 === 0; // 96 samples in one order, and every further 96: EUR 149 (Denis Radiuk, 25 Dec 2026)
    var unit = big ? 149 : n <= 3 ? 189 : n <= 5 ? 179 : 169, tier = big ? 'big96' : n <= 3 ? 'tier1' : n <= 5 ? 'tier2' : 'tier3';
    out.textContent = n + ' × €' + unit + ' = €' + (unit * n).toLocaleString('en-US');
    if (note) { note.hidden = useApi || n <= 10; note.textContent = (!useApi && n > 10) ? more.replace('{n}', n) : ''; }
    // Euro-only checkout (6 Dec 2026): on the live site the button opens /api/checkout, which shows the price in euro only and,
    // if it cannot, sends the buyer to the same Stripe Payment Link as before. Elsewhere (previews) the Payment Link is used directly.
    pay.href = useApi ? '/api/checkout?n=' + n + '&lang=' + encodeURIComponent(refLang) + (document.body.getAttribute('data-variant') ? '&v=b' : (/^\/(?:[a-z]{2}\/)?$/.test(location.pathname) ? '&v=a' : '')) + (testCode ? '&code=' + encodeURIComponent(testCode) : '')
                      : withRef('https://buy.stripe.com/' + (n <= 10 ? L[n] : MORE), n);
    pay.setAttribute('data-tier', tier);
    var idx = big ? -1 : n <= 3 ? 2 : n <= 5 ? 1 : 0; // 169 first since 22 Dec 2026
    // The price table keeps the main price, 169, highlighted (Denis Radiuk, 22 Dec 2026); the chosen step shows in the order box.
    tierBtns.forEach(function (b, i) { b.classList.toggle('on', i === idx); b.setAttribute('aria-pressed', i === idx ? 'true' : 'false'); });
  }
  var tierBtns = Array.prototype.slice.call(box.querySelectorAll('.qty-tiers button'));
  tierBtns.forEach(function (b) { b.addEventListener('click', function () { input.value = b.getAttribute('data-n'); update(); }); });
  input.addEventListener('input', update); update();
})();
// Language dropdown: close when clicking outside or pressing Escape
document.addEventListener('click',function(e){document.querySelectorAll('.lang-dd[open]').forEach(function(d){if(!d.contains(e.target))d.open=false;});});
document.addEventListener('keydown',function(e){if(e.key==='Escape')document.querySelectorAll('.lang-dd[open]').forEach(function(d){d.open=false;});});
