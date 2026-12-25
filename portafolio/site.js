/* RJ Studio · Roberto J. — idioma, menú y formulario (sin cookies ni analítica) */
(function () {
  "use strict";
  var MAIL = "robertojtm2015@gmail.com";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Textos ---------- */
  var T = {
    de: {
      _title: "Portfolio · Roberto J. · Webdesign und Automatisierung",
      _desc: "Roberto J. (RJ Studio, Leipzig): Websites, Online-Bestellungen und -Angebote sowie Automatisierungen für Vertrieb und Kundenservice. Für Kunden aus aller Welt, Betreuung auf Spanisch und Deutsch.",
      navL: "Bereiche", langL: "Sprache der Website", menuL: "Menü", ftL: "Fußzeile",
      skip: "Zum Inhalt springen",
      n1: "Projekte", n2: "Leistungen", n3: "Arbeitsweise", n4: "Über mich", n5: "Kontakt",
      cta: "Angebot anfragen",
      eye: "Digitalstudio von Roberto J. in Leipzig",
      h1: "Webdesign und Automatisierung für Vertrieb und Kundenservice",
      lead: "Ich baue Websites und Systeme, mit denen Sie besser verkaufen und Kunden besser betreuen: Kataloge mit Bestellfunktion, Online-Angebote und automatische Benachrichtigungen. Für Unternehmen jeder Art, in jedem Land.",
      leadS: "Websites mit Bestellungen und Angeboten, dazu automatische Benachrichtigungen. Für Unternehmen jeder Art, weltweit.",
      a1: "Projekte ansehen", a2: "Angebot anfragen",
      note: "Ich arbeite aus der Ferne mit Kunden aus aller Welt. Betreuung auf Spanisch und Deutsch.",
      tDemo: "Demo", tryIt: "Demo ausprobieren",
      capH: "von einer Instagram-Aktion bis zum Verkaufseingang. Demo auf Spanisch.",
      altHero: "Demo Großhandel: Startseite mit Angebot, Lieferabfrage und Katalog",
      altPhone: "Dieselbe Demo auf dem Handy: eine simulierte Instagram-Aktion mit Preis pro Karton",
      pT: "Arbeiten, die Sie sich ansehen können",
      pS: "Ich arbeite mit Unternehmen jeder Art, in jedem Land. Bei jedem Projekt steht, was es ist und wie weit es ist – ich zeige keine Kennzahlen und keine Kunden, die ich nicht belegen kann.",
      tInter: "Interaktiv", hProb: "Das Problem", hBuilt: "Was ich gebaut habe", hSee: "Was Sie sehen können",
      m1p: "Ein Großhändler bekommt Bestellungen per WhatsApp und Telefon. Kunden fragen Preise einzeln ab, das Team tippt Bestellungen von Hand ab, und niemand weiß genau, wann der Lkw kommt.",
      m1b: "<li>Katalog pro Karton und Gebinde, mit Preisen in Dollar und Bolívar, Angeboten und Suche.</li><li>Lieferabfrage nach Gebiet: nächster Tourtag, Bestellschluss und Karte.</li><li>Anfrage ohne Kundenkonto, mit Zusammenfassung und Referenznummer.</li><li>Verkaufseingang mit Status („Neu“, „In Prüfung“, „Bestätigt“) und Kundenbenachrichtigung per WhatsApp, E-Mail oder Instagram – in der Demo simuliert.</li><li>Weg von einer Instagram-Aktion direkt zum passenden Produkt.</li>",
      m1s: "Die komplette Demo mit einer fiktiven Firma. Stellen Sie eine Anfrage und sehen Sie, wie sie im Verkaufseingang ankommt. Alle Daten sind Beispiele, es wird nichts gesendet.",
      s1: "<b>1. Aktion</b>Instagram, simuliert", s2: "<b>2. Produkt und Angebot</b>Preis pro Karton und Zwischensumme", s3: "<b>3. Lieferung</b>Nächster Tag und Bestellschluss", s4: "<b>4. Anfrage</b>Mit Referenz, ohne Konto", s5: "<b>5. Vertrieb</b>Eingang und simulierte Nachricht",
      altSaved: "Gespeicherte Anfrage mit Referenznummer und geschätzter Summe",
      altRs: "Beispiel-Website für Praxen auf dem Handy, mit dem Button zur Terminbuchung",
      tCli: "Kundenprojekt", tLive: "Online", tTest: "Testversion",
      c2a: "Automatisierung für Praxen",
      c6a: "Marke und Businessplan",
      c6t: "Logo, Werbung, Markt und Zahlen",
      sum6: "Komplettes Beispielprojekt für eine Restauranteröffnung: Marke, Werbung, Kundschaft und Budget.",
      m6p: "Wer ein Geschäft eröffnen will, muss wissen, an wen er verkauft, was der Start kostet und wie die Marke aussieht.",
      m6b: "<li>Visuelle Identität und Werbedesign: Logo, Farben, Plakat, Social Media, Speisekarte und Visitenkarte.</li><li>Marktstudie zu sechs Leipziger Ortsteilen mit amtlichen Daten.</li><li>Businessplan mit Simulator und Eröffnungsbudget.</li>",
      m6s: "Das ganze Projekt mit einem fiktiven Restaurant. Die Bevölkerungsdaten sind echt und mit Quelle belegt, die Geschäftszahlen sind Beispiele.",
      altNe: "Dasselbe Projekt auf dem Handy",
      altNeD: "Startseite des Projekts mit Plakat, Speisekarte und Visitenkarte eines Beispielrestaurants",
      c5a: "Automatisierung für Restaurants",
      c5t: "Reservierungen, Bestellungen und Küche",
      sum5: "Demo für Restaurants und Cafés: Gäste reservieren oder bestellen am Handy, das Restaurant nimmt mit einem Tippen an.",
      m5p: "Ein Restaurant erhält Reservierungen und Bestellungen per Telefon und WhatsApp mitten im Service, notiert sie von Hand und antwortet einzeln.",
      m5b: "<li>Website mit Speisekarte, Filtern, Tischreservierung und Bestellungen zur Abholung, Lieferung oder am Tisch.</li><li>Verwaltung mit Eingang, Tischplan, Küche und ausverkauften Gerichten.</li><li>Bestätigungen, Erinnerungen und Fertigmeldungen, in der Demo simuliert.</li>",
      m5s: "Die komplette Demo mit einem fiktiven Restaurant. Reservieren oder bestellen Sie und nehmen Sie die Anfrage auf der anderen Seite an. Alle Daten sind Beispiele, es wird nichts gesendet.",
      altRe: "Beispiel-Website eines Restaurants auf dem Handy, mit dem Button zur Tischreservierung",
      altReD: "Startseite der Beispiel-Website eines Restaurants",
      c2t: "Termine und Erinnerungen",
      m2p: "Eine Praxis erhält Termine per Telefon und WhatsApp, notiert sie von Hand und muss alle Patienten einzeln erinnern.",
      m2b: "<li>Website für Handy und langsame Verbindungen, mit Leistungen, Team und Preisrechner.</li><li>Online-Termine, die nur freie Zeiten zeigen.</li><li>Empfangskalender mit Erinnerungen und Bestätigungen, in der Demo simuliert.</li>",
      m2s: "Die komplette Demo mit einer fiktiven Praxis. Buchen Sie einen Termin und sehen Sie, wie er am Empfang ankommt. Alle Daten sind Beispiele, es wird nichts gesendet.",
      seeWeb: "Website ansehen", newTab: " (öffnet in neuem Tab)",
      c3bar: "Anbieter für Industriebedarf",
      altSum: "Startseite der englischen Website: Überschrift, Versandkarte und Feld für eine Angebotsanfrage",
      tDev: "In Entwicklung", tReady: "Fertig", tOn: "Sofort buchbar",
      c3a: "Industriebedarf", c3b: "Mehrsprachige Website, Angebote und Automatisierung",
      m3p: "Ein Anbieter von Ausrüstung und Material für Öl und Gas, Petrochemie und Energie wollte sich Einkaufsteams in mehreren Ländern seriös präsentieren und vollständige Angebotsanfragen (RFQ) erhalten.",
      m3b: "<li>Website auf Englisch, mit Spanisch, Portugiesisch und Französisch.</li><li>Katalog nach Kategorie und Branche, mit einer eigenen Suchmaschinen-Seite pro Kategorie.</li><li>Formular für Angebotsanfragen (RFQ) und Auftragsverfolgung.</li><li>Kundenportal, Angebotsannahme mit einem Klick, Preisanfragen an Lieferanten und Management-Dashboard.</li><li>Automatisierung mit Google Sheets und Apps Script: erfasst jede Anfrage, bestätigt dem Kunden, informiert den Vertrieb, erstellt das Angebot als PDF und fasst nach.</li><li>Firmenpräsentation und Markenpaket.</li>",
      m3s: "Diese Screenshots. Alles läuft mit Beispieldaten und ist noch nicht mit den Konten des Kunden verbunden. Die komplette Website zeige ich in einem Gespräch; Name und Link veröffentliche ich, sobald der Kunde zustimmt.",
      askDemo: "Vorführung im Gespräch anfragen",
      tPrev: "Vorschau", c4t: "Kurse und Beratung in Radiologie",
      m4: "Website auf Spanisch und Deutsch mit animierter Startseite und Buchung von Modulen und Beratungen. Enthält noch Entwurfshinweise bis zur finalen Version.",
      seePrev: "Vorschau ansehen",
      lT: "In Arbeit, noch ohne testbare Version",
      lS: "Eigene Projekte und Aufträge in Entwicklung. Ich zeige sie, damit Sie die Art der Arbeit sehen; verlinkt werden sie, sobald man sie nutzen kann.",
      tOwn: "Eigenes Projekt",
      lab1: "An- und Verkauf gebrauchter Handys, Laptops und Konsolen in Leipzig, mit schneller Online-Bewertung.",
      lab2t: "Reel-Fabrik", lab2: "Nachrichten und aktuelle Themen als Video für YouTube, TikTok und Instagram. Auf Spanisch, Deutsch und Englisch.",
      lab3: "Redaktionsplan für vier Accounts lateinamerikanischer Communitys in Deutschland.",
      lab4: "Website und eigenes Ticketsystem für eine karibische Party in Leipzig.",
      lab5: "Sucht täglich Stellenangebote, bereitet Lebenslauf und Anschreiben vor und wartet auf Ihr Okay, bevor etwas gesendet wird.",
      lab6: "Pixel-Art-Spiel für Android unter dem Meer von Carúpano, gebaut mit JavaScript.",
      sT: "Von der Website bis zur Automatisierung",
      sS: "Ich entwerfe, baue und sorge dafür, dass es läuft. Sie können mit einem Teil anfangen und den Rest später ergänzen.",
      v1t: "Websites, die erklären und verkaufen",
      v1p: "Schnelle, handyoptimierte Websites, die klar sagen, was Sie anbieten, und Kunden zur Bestellung, Anfrage oder Nachricht führen.",
      v1l: "<li>Individuelles Design und klare Texte statt Standardvorlagen.</li><li>Katalog mit Fotos, Preisen und Angeboten.</li><li>Mehrere Sprachen: Spanisch, Deutsch, Englisch und weitere.</li><li>Veröffentlichung, eigene Domain mit HTTPS und grundlegende Google-Optimierung.</li>",
      v2t: "Bestellungen, Angebote und Termine online",
      v2p: "Damit Kunden rund um die Uhr bestellen, anfragen oder buchen können – und Ihr Team alles vollständig und geordnet erhält.",
      v2l: "<li>Warenkorb oder Anfrage ohne Konto, mit Zusammenfassung und Referenznummer.</li><li>Rechner und Angebotsformulare (RFQ) mit genau den Daten, die Sie brauchen.</li><li>Termin- oder Rückrufanfragen mit Wunschdatum.</li><li>Preise in mehreren Währungen, wenn nötig.</li>",
      v3t: "Automatisierung für Vertrieb und Kundenservice",
      v3p: "Was sich wiederholt, läuft von selbst: Benachrichtigungen, Erfassung und Nachverfolgung. Wichtige Entscheidungen trifft weiterhin ein Mensch.",
      v3l: "<li>Kundenbenachrichtigungen – Anfrage erhalten, Bestellung bestätigt oder ein Problem – per WhatsApp, E-Mail oder Instagram.</li><li>Eingang oder Dashboard fürs Team, mit Status und Referenz jeder Bestellung.</li><li>Automatische Erfassung in Tabellen und Erinnerungen.</li><li>Automatische Antworten auf WhatsApp und Instagram, mit Meta-Unternehmenskonten und deren Berechtigungen.</li>",
      v4t: "Social-Media-Inhalte mit KI",
      v4p: "Beiträge und Reels in Ihrem Markenauftritt, mit KI vorbereitet und von einem Menschen geprüft. Sie geben jedes Stück vom Handy aus frei.",
      v4l: "<li>Monatsplan passend zu Ihrem Geschäft und Ihren Kunden.</li><li>Inhalte mit Skript, Stimme und Untertiteln.</li><li>Freigabe oder Änderungen vor der Veröffentlichung.</li><li>Geplante Veröffentlichung in Ihren Kanälen.</li>",
      extra: "Sie brauchen ein internes Werkzeug nach Maß, etwa ein Dashboard oder eine App für Ihr Team? Auch das baue ich.",
      fT: "So funktioniert eine Automatisierung, Schritt für Schritt",
      fS: "Das ist der Ablauf der Großhandels-Demo. Ich passe ihn an jedes Geschäft an: Kanäle und Daten ändern sich, die Logik bleibt.",
      fl: "<li><b>Der Kunde kommt an</b><span>Über Instagram, Ihre Website oder einen WhatsApp-Link, direkt zum Produkt.</span><em class=\"who\">Automatisch</em></li><li><b>Er bestellt oder fragt an</b><span>Wählt Mengen und hinterlässt seine Daten, ohne Konto.</span><em class=\"who\">Automatisch</em></li><li><b>Er erhält seine Referenz</b><span>Und eine Zusammenfassung über den gewählten Kanal.</span><em class=\"who\">Automatisch</em></li><li><b>Ihr Team sieht es</b><span>Im Verkaufseingang, übersichtlich geordnet.</span><em class=\"who\">Automatisch</em></li><li><b>Ein Mensch bestätigt</b><span>Verfügbarkeit, Endpreis und Liefertag.</span><em class=\"who h\">Mensch</em></li><li><b>Der Kunde wird benachrichtigt</b><span>Bestätigt – oder mit dem Problem und dem nächsten Schritt.</span><em class=\"who\">Automatisch</em></li>",
      fN: "Für den echten Einsatz müssen die Firmenkonten verbunden werden (zum Beispiel Meta für Instagram und WhatsApp), dazu ein sicherer Speicher für Bestellungen und ein privater Zugang fürs Team. In den Demos ist all das simuliert.",
      wT: "Klar ab der ersten Nachricht",
      steps: "<li><b>Erstes Gespräch</b><span>Sie erzählen mir, was Sie an wen verkaufen und welche Aufgabe Sie am meisten Zeit kostet. Auf Spanisch oder Deutsch.</span></li><li><b>Vorschlag und Angebot</b><span>Ich schicke Ihnen schriftlich, was ich mache, in welcher Reihenfolge und was es kostet.</span></li><li><b>Erste Version zur Prüfung</b><span>Sie sehen eine funktionierende Version, mit Ihren Texten und Fotos oder mit Beispieldaten, und wünschen Änderungen.</span></li><li><b>Veröffentlichung und Feinschliff</b><span>Ich veröffentliche, verbinde das Nötige und erkläre Ihnen die Nutzung.</span></li>",
      aT: "Hallo, ich bin Roberto J.",
      a1t: "Ich lebe seit 2019 in Leipzig und arbeite aus der Ferne mit Kunden aus aller Welt. Ich habe zwei Jahre Systemtechnik (Ingeniería de Sistemas) in Venezuela studiert, ohne Abschluss, und mich danach dem Onlinehandel gewidmet.",
      a2t: "Im Onlinehandel habe ich gelernt, was ein Geschäft von seiner Website braucht: dass man sie in Sekunden versteht, dass Bestellen einfach ist und kein Kunde ohne Antwort bleibt. Mit diesem Blick entwerfe ich jedes Projekt.",
      a3t: "Ich nutze KI-Werkzeuge, um schneller zu arbeiten, prüfe aber jede Lieferung selbst und erkläre Ihnen in einfachen Worten, was ich gemacht habe.",
      facts: "<li><b>Betreuung</b><span>Auf Spanisch und Deutsch</span></li><li><b>Standort</b><span>Leipzig, Deutschland. Arbeit aus der Ferne mit Kunden aus aller Welt.</span></li><li><b>Werkzeuge</b><span>HTML, CSS, JavaScript, Google Apps Script, generative KI</span></li>",
      cT: "Erzählen Sie mir, was Sie brauchen",
      cS: "Fragen Sie ein Angebot oder ein Gespräch an. Ich antworte per E-Mail, auf Spanisch oder Deutsch.",
      copy: "Kopieren",
      ctl: "<li>Das Angebot ist individuell: Es hängt davon ab, was Ihr Geschäft braucht.</li><li>Das Gespräch ist keine feste Buchung: Sie wählen ein Wunschdatum, und ich bestätige die Uhrzeit per E-Mail.</li><li>Dieses Formular speichert keine Daten: Es bereitet eine E-Mail in Ihrer Mail-App vor, die Sie selbst senden.</li>",
      fTipo: "Was möchten Sie anfragen?", optCot: "Angebot anfragen", optCall: "Gespräch anfragen",
      fNom: "Name", fMail: "E-Mail", fEmp: "Geschäft oder Firma", optional: "(optional)",
      fNeed: "Wofür interessieren Sie sich?",
      ch1: "Website", ch2: "Online-Bestellungen oder -Angebote", ch3: "Automatisierung", ch4: "Social-Media-Inhalte", ch5: "Sonstiges",
      fMsg: "Beschreiben Sie es in wenigen Zeilen",
      fDate: "Wunschdatum", fSlot: "Tageszeit", slotM: "Vormittag", slotT: "Nachmittag",
      callHint: "Das ist ein Wunsch, keine feste Buchung. Ich bestätige die Uhrzeit per E-Mail, mit Zeitverschiebung, falls Sie in einem anderen Land sind.",
      fLang: "Sprache der Betreuung",
      send: "E-Mail vorbereiten",
      outP: "<b>Ihre E-Mail ist vorbereitet, aber noch nicht gesendet.</b> Wenn sich Ihre Mail-App geöffnet hat, prüfen Sie die Nachricht und senden Sie sie dort ab. Falls nicht, kopieren Sie die Nachricht und schicken Sie sie an robertojtm2015@gmail.com.",
      outL: "Vorbereitete Nachricht", copyMsg: "Nachricht kopieren", openMail: "Mail-App erneut öffnen",
      ftS: "© 2026 RJ Studio · Roberto J. Diese Website verwendet keine Cookies und keine Analyse. Das Formular sendet keine Daten, es bereitet nur eine E-Mail in Ihrer App vor.",
      ftDemo: "Großhandels-Demo",
      tFlag: "Leitprojekt",
      sum1: "Website auf Englisch, Spanisch, Portugiesisch und Französisch für einen Öl- und Gaszulieferer, mit Katalog, Angebotsanfragen und anschlussfertigen Automatisierungen.",
      sum2: "Interaktive Demo: von einer Instagram-Aktion bis zum Verkaufseingang, mit Lieferung nach Gebiet und Kundenbenachrichtigungen.",
      sum3: "Demo für Zahnarztpraxen, Arztpraxen und Kliniken: Patienten buchen online, der Empfang sieht es sofort.",
      sum4: "Website auf Spanisch und Deutsch für Online-Kurse und -Beratung in Radiologie, mit Buchung per WhatsApp.",
      dS: "Problem, Lösung und was Sie sehen können",
      ringL: "Ausgewählte Projekte", flL: "Schritte der Automatisierung", stL: "Meine Arbeitsweise, Schritt für Schritt",
      labL: "Labor",
      hint: "Ziehen zum Drehen. Tippen Sie auf ein Projekt, um es anzusehen.",
      swipe: "Wischen, um mehr zu sehen",
      pause: "Animation anhalten",
      play: "Animation fortsetzen",
      altSumM: "Dieselbe Website auf dem Handy",
      altMavM: "Dieselbe Website auf dem Handy",
      altMav: "Startseite der Website von Maverly Tenías",
      altRsD: "Startseite der Beispiel-Website für Praxen",
      m4p: "Eine Radiologie-Fachkraft wollte Online-Kurse und Beratung anbieten, etwa zur Anerkennung des Abschlusses in Deutschland, und Buchungen ohne langes Hin und Her erhalten.",
      m4b: "<li>Website auf Spanisch und Deutsch, zuerst fürs Handy gedacht.</li><li>Module und Beratungen klar erklärt, für jede Zielgruppe.</li><li>Buchungsbutton für WhatsApp mit vorformulierter Nachricht.</li>",
      m4s: "Die veröffentlichte Vorschau. Sie enthält noch Entwurfshinweise bis zur finalen Version.",
      _err: { nombre: "Bitte geben Sie Ihren Namen ein.", correo: "Bitte geben Sie eine gültige E-Mail-Adresse ein.", mensaje: "Bitte beschreiben Sie kurz, was Sie brauchen." },
      _copied: "Kopiert", _copyFail: "Bitte manuell kopieren",
      _subj: { cot: "Angebotsanfrage", llamada: "Gesprächsanfrage" },
      _tipo: { cot: "Angebot", llamada: "Gespräch" },
      _body: { hola: "Hallo Roberto,", tipo: "Anfrage", empresa: "Firma", interes: "Interesse", fecha: "Wunschdatum", franja: "Tageszeit", idioma: "Sprache der Betreuung", correo: "Meine E-Mail", saludo: "Viele Grüße" }
    },
    en: {
      _title: "Portfolio · Roberto J. · Web design and automation",
      _desc: "Roberto J. (RJ Studio, Leipzig): websites, online orders and quotes, and automations for sales and customer service. For clients anywhere; support in Spanish and German.",
      navL: "Sections", langL: "Site language", menuL: "Menu", ftL: "Footer",
      skip: "Skip to content",
      n1: "Projects", n2: "What I do", n3: "How I work", n4: "About", n5: "Contact",
      cta: "Request a quote",
      eye: "Roberto J.’s digital studio in Leipzig",
      h1: "Web design and automation for sales and customer service",
      lead: "I build websites and systems that help you sell and look after customers better: catalogues with ordering, online quotes and automatic updates. For businesses of every kind, anywhere in the world.",
      leadS: "Websites with orders and quotes, plus automatic updates. For businesses of every kind, anywhere.",
      a1: "See projects", a2: "Request a quote",
      note: "I work remotely with clients anywhere. Support in Spanish and German; this English version is for reference.",
      tDemo: "Demo", tryIt: "Try the demo",
      capH: "from an Instagram promo to the sales inbox. Demo in Spanish.",
      altHero: "Wholesale demo: home page with the offer, the delivery check and the catalogue",
      altPhone: "The same demo on a phone: a simulated Instagram promo with the price per box",
      pT: "Work you can look at",
      pS: "I work with businesses of every kind, in any country. Each case says what it is and where it stands; I don’t show metrics or clients I can’t back up.",
      tInter: "Interactive", hProb: "The problem", hBuilt: "What I built", hSee: "What you can see",
      m1p: "A wholesale distributor takes orders over WhatsApp and the phone. Customers ask for prices one by one, the team copies orders by hand, and nobody knows for sure when the truck is coming.",
      m1b: "<li>Catalogue by box and by bundle, with prices in dollars and bolívars, offers and search.</li><li>Delivery check by area: next route day, order cut-off and map.</li><li>Request without an account, with a summary and a reference number.</li><li>Sales inbox with statuses (“New”, “In review”, “Confirmed”) and customer updates by WhatsApp, email or Instagram, simulated in the demo.</li><li>A path from an Instagram promo straight to the right product.</li>",
      m1s: "The full demo, with a fictitious company. Place a request and watch it arrive in the sales inbox. All data is sample data and nothing is sent.",
      s1: "<b>1. Promo</b>Instagram, simulated", s2: "<b>2. Product and offer</b>Price per box and subtotal", s3: "<b>3. Delivery</b>Next day and cut-off time", s4: "<b>4. Request</b>With a reference, no account", s5: "<b>5. Sales</b>Inbox and simulated update",
      altSaved: "Saved request with a reference number and an estimated total",
      altRs: "Example clinic website on a phone, with the button to book an appointment",
      tCli: "Client project", tLive: "Live", tTest: "Test version",
      c2a: "Healthcare automation",
      c6a: "Brand and business plan",
      c6t: "Logo, advertising, market and numbers",
      sum6: "A complete sample project for opening a restaurant: its brand, advertising, customers and budget.",
      m6p: "Anyone opening a business needs to know who they will sell to, what it costs to start and how their brand will look.",
      m6b: "<li>Visual identity and advertising design: logo, colours, poster, social media, menu and business card.</li><li>Market study of six Leipzig districts with official data.</li><li>Business plan with simulator and opening budget.</li>",
      m6s: "The whole project, with a fictitious restaurant. The population data is real and sourced; the business figures are samples.",
      altNe: "The same project on a phone",
      altNeD: "Project home page with the poster, menu and business card of an example restaurant",
      c5a: "Restaurant automation",
      c5t: "Bookings, orders and kitchen",
      sum5: "Demo for restaurants and cafés: guests book or order on their phone and the restaurant accepts with one tap.",
      m5p: "A restaurant takes bookings and orders by phone and WhatsApp in the middle of service, writes them down by hand and replies one by one.",
      m5b: "<li>Website with menu, filters, table booking and orders for pickup, delivery or at the table.</li><li>Panel with inbox, table plan, kitchen and sold-out dishes.</li><li>Confirmations, reminders and order-ready messages, simulated in the demo.</li>",
      m5s: "The full demo, with a fictitious restaurant. Book a table or place an order and accept it from the other side. All data is sample data and nothing is sent.",
      altRe: "Example restaurant website on a phone, with the button to book a table",
      altReD: "Home page of the example restaurant website",
      c2t: "Appointments and reminders",
      m2p: "A practice takes appointments by phone and WhatsApp, writes them down by hand and has to remind each patient one by one.",
      m2b: "<li>Website built for phones and slow connections, with services, team and estimator.</li><li>Online appointments that show only the free times.</li><li>Front desk schedule with reminders and confirmations, simulated in the demo.</li>",
      m2s: "The full demo, with a fictitious clinic. Book an appointment and watch it reach the front desk. All data is sample data and nothing is sent.",
      seeWeb: "Visit the website", newTab: " (opens in a new tab)",
      c3bar: "Industrial supplies provider",
      altSum: "Home page of the English website: headline, shipping map and a field to request a quote",
      tDev: "In development", tReady: "Ready", tOn: "Ready to order",
      c3a: "Industrial supplies", c3b: "Multilingual website, quotes and automation",
      m3p: "A supplier of equipment and materials for oil and gas, petrochemicals and energy needed to present itself credibly to purchasing teams in several countries and receive complete requests for quotation (RFQ).",
      m3b: "<li>Website in English, with Spanish, Portuguese and French versions.</li><li>Catalogue by category and industry, with its own search-friendly page for each category.</li><li>RFQ form and order tracking.</li><li>Client portal, one-click quote acceptance, price requests to suppliers and a management dashboard.</li><li>Automation in Google Sheets and Apps Script: logs every request, confirms to the client, alerts sales, creates the quote as a PDF and follows up.</li><li>Company capability statement and brand kit.</li>",
      m3s: "These screenshots. Everything runs on sample data and isn’t connected to the client’s accounts yet. I show the full site on a call; the client’s name and link will be published once the client approves.",
      askDemo: "Ask for a walkthrough on a call",
      tPrev: "Preview", c4t: "Radiology courses and advice",
      m4: "Website in Spanish and German with an animated home page and booking for modules and advice sessions. Draft notices stay until the final version.",
      seePrev: "See the preview",
      lT: "In progress, not ready to try yet",
      lS: "My own projects and work in development. I show them so you can see the kind of work I do; I’ll link them once they can be used.",
      tOwn: "Own project",
      lab1: "Buying and selling used phones, laptops and consoles in Leipzig, with a quick online valuation.",
      lab2t: "Reel factory", lab2: "News and current topics on video, for YouTube, TikTok and Instagram. In Spanish, German and English.",
      lab3: "Posting calendar for four Latin American community accounts in Germany.",
      lab4: "Website and in-house ticketing for a Caribbean party in Leipzig.",
      lab5: "Finds job offers every day, prepares the CV and cover letter for each one and waits for your OK before sending.",
      lab6: "Pixel-art Android game set under the sea in Carúpano, built with JavaScript.",
      sT: "From the website to the automation",
      sS: "I design it, build it and leave it running. You can start with one part and add the rest when you need it.",
      v1t: "Websites that explain and sell",
      v1p: "Fast, phone-first sites that say clearly what you offer and lead customers to order, ask for a quote or get in touch.",
      v1l: "<li>Custom design and clear copy, no generic templates.</li><li>Catalogue with photos, prices and offers.</li><li>Several languages: Spanish, German, English and more.</li><li>Publishing, your own domain with HTTPS and basic Google optimisation.</li>",
      v2t: "Online orders, quotes and appointments",
      v2p: "So customers can order, ask for a quote or book at any hour, and your team receives everything complete and organised.",
      v2l: "<li>Cart or request without an account, with a summary and a reference number.</li><li>Estimators and quote request forms (RFQ) with the data you need.</li><li>Appointment or call requests with a preferred date.</li><li>Prices in several currencies when needed.</li>",
      v3t: "Sales and customer service automation",
      v3p: "Repetitive tasks run on their own: updates, logging and follow-up. Important decisions stay with a person.",
      v3l: "<li>Customer updates (request received, order confirmed or a problem) by WhatsApp, email or Instagram.</li><li>An inbox or dashboard for the team, with the status and reference of every order.</li><li>Automatic logging to spreadsheets, and reminders.</li><li>Automatic replies on WhatsApp and Instagram, through Meta business accounts and their permissions.</li>",
      v4t: "Social media content with AI",
      v4p: "Posts and reels in your brand’s style, prepared with AI and checked by a person. You approve each piece from your phone.",
      v4l: "<li>A monthly plan based on your business and your customers.</li><li>Pieces with script, voice and subtitles.</li><li>Approval or changes before anything is published.</li><li>Scheduled publishing on your channels.</li>",
      extra: "Need a custom internal tool, like a dashboard or an app for your team? I build those too.",
      fT: "How an automation works, step by step",
      fS: "This is the flow of the wholesale demo. I adapt it to each business: the channels and data change, the logic stays the same.",
      fl: "<li><b>The customer arrives</b><span>From Instagram, your website or a WhatsApp link, straight to the product.</span><em class=\"who\">Automatic</em></li><li><b>They order or ask for a quote</b><span>They choose quantities and leave their details, no account needed.</span><em class=\"who\">Automatic</em></li><li><b>They get a reference</b><span>Plus a summary on the channel they chose.</span><em class=\"who\">Automatic</em></li><li><b>Your team sees it</b><span>In the sales inbox, neatly organised.</span><em class=\"who\">Automatic</em></li><li><b>A person confirms</b><span>Availability, final price and delivery day.</span><em class=\"who h\">Person</em></li><li><b>The customer is notified</b><span>Confirmed, or with the problem and what to do next.</span><em class=\"who\">Automatic</em></li>",
      fN: "To use it for real, the company’s accounts need to be connected (for example Meta for Instagram and WhatsApp), along with secure storage for orders and private access for the team. In the demos all of that is simulated.",
      wT: "Clear from the first message",
      steps: "<li><b>First conversation</b><span>You tell me what you sell, to whom, and which task takes up most of your time. In Spanish or German.</span></li><li><b>Proposal and quote</b><span>I send you in writing what I’ll do, in what order and what it costs.</span></li><li><b>First version to review</b><span>You see a working version, with your copy and photos or with sample data, and ask for changes.</span></li><li><b>Launch and adjustments</b><span>I publish it, connect what’s needed and show you how to use it.</span></li>",
      aT: "Hi, I’m Roberto J.",
      a1t: "I’ve lived in Leipzig, Germany, since 2019 and work remotely with clients anywhere. I studied Systems Engineering in Venezuela for two years, without finishing the degree, and then moved into e-commerce.",
      a2t: "E-commerce taught me what a business needs from its website: to be understood in seconds, to make ordering easy and to leave no customer without an answer. That’s how I approach every project.",
      a3t: "I use AI tools to work faster, but I check every delivery myself and explain what I did in plain words.",
      facts: "<li><b>Support</b><span>In Spanish and German</span></li><li><b>Based in</b><span>Leipzig, Germany. Working remotely with clients anywhere.</span></li><li><b>Tools</b><span>HTML, CSS, JavaScript, Google Apps Script, generative AI</span></li>",
      cT: "Tell me what you need",
      cS: "Request a quote or a call. I reply by email, in Spanish or German.",
      copy: "Copy",
      ctl: "<li>Every quote is tailored to what your business needs.</li><li>A call is not a booking: you choose a preferred date and I confirm the time by email.</li><li>This form doesn’t store your data: it prepares an email in your mail app for you to send.</li>",
      fTipo: "What would you like to request?", optCot: "Request a quote", optCall: "Request a call",
      fNom: "Name", fMail: "Email", fEmp: "Business or company", optional: "(optional)",
      fNeed: "What are you interested in?",
      ch1: "Website", ch2: "Online orders or quotes", ch3: "Automation", ch4: "Social media content", ch5: "Other",
      fMsg: "Tell me in a few lines",
      fDate: "Preferred date", fSlot: "Time of day", slotM: "Morning", slotT: "Afternoon",
      callHint: "This is a preference, not a booking. I’ll confirm the time by email, with the time difference if you’re in another country.",
      fLang: "Support language",
      send: "Prepare email",
      outP: "<b>Your email is ready but hasn’t been sent yet.</b> If your mail app opened, review the message and send it from there. If it didn’t, copy the message and send it to robertojtm2015@gmail.com.",
      outL: "Prepared message", copyMsg: "Copy message", openMail: "Open the email again",
      ftS: "© 2026 RJ Studio · Roberto J. This site uses no cookies or analytics. The form sends no data; it only prepares an email in your app.",
      ftDemo: "Wholesale demo",
      tFlag: "Flagship project",
      sum1: "A website in English, Spanish, Portuguese and French for an oil and gas supplier, with a catalogue, quote requests and automations ready to connect.",
      sum2: "Interactive demo: from an Instagram promo to the sales inbox, with delivery by area and customer updates.",
      sum3: "Demo for dentists, doctors and clinics: patients book online and the front desk sees it right away.",
      sum4: "A website in Spanish and German for online radiology classes and advice, with booking via WhatsApp.",
      dS: "Problem, solution and what you can see",
      ringL: "Featured projects", flL: "Automation steps", stL: "How I work, step by step",
      labL: "Lab",
      hint: "Drag to spin. Tap a project to see it.",
      swipe: "Swipe to see more",
      pause: "Pause animation",
      play: "Resume animation",
      altSumM: "The same website on a phone",
      altMavM: "The same website on a phone",
      altMav: "Home page of Maverly Tenías’s website",
      altRsD: "Home page of the example clinic website",
      m4p: "A radiographer wanted to offer online classes and advice, for example on getting a qualification recognised in Germany, and take bookings without lots of back-and-forth messages.",
      m4b: "<li>Website in Spanish and German, designed for phones first.</li><li>Modules and advice sessions explained clearly for each type of student.</li><li>A button to book via WhatsApp with the message already written.</li>",
      m4s: "The published preview. It keeps draft notices until the final version.",
      _err: { nombre: "Please enter your name.", correo: "Please enter a valid email address.", mensaje: "Please tell me briefly what you need." },
      _copied: "Copied", _copyFail: "Please copy it manually",
      _subj: { cot: "Quote request", llamada: "Call request" },
      _tipo: { cot: "Quote", llamada: "Call" },
      _body: { hola: "Hi Roberto,", tipo: "Request", empresa: "Company", interes: "Interested in", fecha: "Preferred date", franja: "Time of day", idioma: "Support language", correo: "My email", saludo: "Best regards" }
    }
  };
  var ES_EXTRA = {
    pause: "Pausar animación", play: "Reanudar animación",
    _err: { nombre: "Escribe tu nombre.", correo: "Escribe un correo válido.", mensaje: "Cuéntame brevemente qué necesitas." },
    _copied: "Copiado", _copyFail: "Cópialo a mano",
    _subj: { cot: "Solicitud de cotización", llamada: "Solicitud de llamada" },
    _tipo: { cot: "Cotización", llamada: "Llamada" },
    _body: { hola: "Hola, Roberto:", tipo: "Solicitud", empresa: "Empresa", interes: "Me interesa", fecha: "Fecha preferida", franja: "Franja", idioma: "Idioma de atención", correo: "Mi correo", saludo: "Saludos" }
  };

  /* El español se toma del propio HTML */
  var ES = { _title: document.title, _desc: ($('meta[name="description"]') || {}).content || "" };
  $$("[data-i]").forEach(function (el) { var k = el.getAttribute("data-i"); if (!(k in ES)) ES[k] = el.innerHTML; });
  $$("[data-al]").forEach(function (el) { var k = el.getAttribute("data-al"); if (!(k in ES)) ES[k] = el.getAttribute("aria-label"); });
  $$("[data-ia]").forEach(function (el) { var k = el.getAttribute("data-ia"); if (!(k in ES)) ES[k] = el.getAttribute("alt"); });
  for (var x in ES_EXTRA) ES[x] = ES_EXTRA[x];
  T.es = ES;

  var lang = "es";
  function t(k) { var d = T[lang] || ES; return (k in d) ? d[k] : ES[k]; }

  function setLang(l, save) {
    if (!T[l]) l = "es";
    lang = l;
    var d = T[l];
    document.documentElement.lang = l;
    document.title = d._title;
    var md = $('meta[name="description"]'); if (md) md.content = d._desc;
    $$("[data-i]").forEach(function (el) { var v = d[el.getAttribute("data-i")]; if (v != null) el.innerHTML = v; });
    $$("[data-al]").forEach(function (el) { var v = d[el.getAttribute("data-al")]; if (v != null) el.setAttribute("aria-label", v); });
    $$("[data-ia]").forEach(function (el) { var v = d[el.getAttribute("data-ia")]; if (v != null) el.setAttribute("alt", v); });
    $$(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-l") === l)); });
    var err = $("#err"); if (err && err.textContent) { err.textContent = ""; }
    if (save) { try { localStorage.setItem("rj-lang", l); } catch (e) { /* sin almacenamiento */ } }
    var out = $("#out"); if (out && !out.hidden) buildDraft();
    if (typeof ready !== "undefined" && ready) { syncMotionBtn(); sizeNet(); }
  }

  $$(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-l"), true); });
  });

  var start = "es";
  try {
    var q = new URLSearchParams(location.search).get("lang");
    var s = localStorage.getItem("rj-lang");
    if (q && T[q]) start = q; else if (s && T[s]) start = s;
  } catch (e) { /* nada */ }
  if (start !== "es") setLang(start, false);

  /* ---------- Menú móvil ---------- */
  var mb = $("#menuB"), mn = $("#mnav");
  function closeMenu() { if (!mn.hidden) { mn.hidden = true; mb.setAttribute("aria-expanded", "false"); } }
  if (mb && mn) {
    mb.addEventListener("click", function () {
      var open = mn.hidden; mn.hidden = !open; mb.setAttribute("aria-expanded", String(open));
      if (open) { var a = $("a", mn); if (a) a.focus(); }
    });
    $$("a", mn).forEach(function (a) { a.addEventListener("click", closeMenu); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !mn.hidden) { closeMenu(); mb.focus(); } });
    window.addEventListener("resize", function () { if (window.innerWidth >= 1000) closeMenu(); });
  }

  /* ---------- Sección activa en el menú ---------- */
  var links = $$(".nav a");
  if ("IntersectionObserver" in window && links.length) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (a) { a.removeAttribute("aria-current"); });
          map[en.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }


  /* ---------- Movimiento: rueda 3D de proyectos y fondo animado ---------- */
  var RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var motionOff = false, heroVisible = true, ready = false;
  var motionB = $("#motionB"), motionT = $("#motionT");
  function syncMotionBtn() {
    if (!motionB) return;
    motionB.setAttribute("aria-pressed", String(motionOff));
    motionT.textContent = t(motionOff ? "play" : "pause");
  }
  syncMotionBtn();
  if (motionB) motionB.addEventListener("click", function () { motionOff = !motionOff; syncMotionBtn(); kickRing(); kickNet(); });

  /* Rueda */
  var stage = $("#stage"), ring = $("#ring"), rcs = $$(".rc");
  var N = rcs.length, STEP = 360 / N, ang = 0, vel = 0, spd = 0, R = 300, CW = 150;
  var AUTO = -0.0065;                 /* grados por milisegundo: avanza solo, sin prisa */
  var frontEl = null, drag = null, hold = 0, hover = false, focusIn = false, target = null, last = 0, raf = 0, dragEnd = 0;

  function norm(a) { return ((a % 360) + 540) % 360 - 180; }
  function layout() {
    if (!ring) return;
    CW = rcs[0].offsetWidth || 150;
    R = Math.round((CW / 2 + CW * 0.17) / Math.tan(Math.PI / N));
    rcs.forEach(function (c, i) { c.style.transform = "rotateY(" + (i * STEP) + "deg) translateZ(" + R + "px)"; });
    render();
  }
  function render() {
    ring.style.transform = "translateZ(" + (-R) + "px) rotateY(" + ang.toFixed(3) + "deg)";
    for (var i = 0; i < N; i++) {
      var a = norm(i * STEP + ang), k = Math.cos(a * Math.PI / 180), c = rcs[i];
      var o = k <= 0.03 ? 0 : Math.min(1, 0.16 + 0.84 * Math.pow(k, 1.7));
      if (!c._ph) { c._ph = c.querySelector(".ph"); c._cap = c.querySelector(".cap"); }
      c._ph.style.setProperty("--dim", (1 - o).toFixed(3));
      var cv1 = k > 0.78 ? "1" : "0";
      if (c._cap.style.opacity !== cv1) c._cap.style.opacity = cv1;
      c.style.pointerEvents = Math.abs(a) < STEP * 0.55 ? "auto" : "none";
      var f = Math.abs(a) < STEP / 2;
      if (f !== c._f) {
        c._f = f; c.classList.toggle("front", f);
        c.tabIndex = f ? 0 : -1;
        if (f) { c.removeAttribute("aria-hidden"); frontEl = c; } else c.setAttribute("aria-hidden", "true");
      }
    }
  }
  function autoWanted() { return !(RM || motionOff || hover || focusIn || Date.now() < hold); }
  function frame(ts) {
    raf = 0;
    var dt = Math.min(48, ts - (last || ts)); last = ts;
    if (drag) { /* el ángulo lo marca el dedo o el ratón */ }
    else if (target !== null) {
      var d = target - ang; ang += d * Math.min(1, dt / 160); spd = 0; vel = 0;
      if (Math.abs(d) < 0.03) { ang = target; target = null; }
    } else if (Math.abs(vel) > 0.0005) {
      ang += vel * dt; vel *= Math.pow(0.94, dt / 16);
    } else {
      vel = 0;
      var want = autoWanted() ? AUTO : 0;
      spd += (want - spd) * Math.min(1, dt / 900);
      ang += spd * dt;
    }
    if (Math.abs(ang) > 3600) ang = norm(ang);
    render();
    var busy = drag || target !== null || Math.abs(vel) > 0.0005 || Math.abs(spd) > 0.00003 || !(RM || motionOff || hover || focusIn);
    if (busy && heroVisible && !document.hidden) raf = requestAnimationFrame(frame); else last = 0;
  }
  function kickRing() { if (ring && !raf) raf = requestAnimationFrame(frame); }

  if (stage && ring) {
    layout();
    stage.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      drag = { x: e.clientX, y: e.clientY, a: ang, lx: e.clientX, lt: performance.now(), v: 0, moved: false, id: e.pointerId };
      vel = 0; target = null; kickRing();
    });
    stage.addEventListener("pointermove", function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.x;
      if (!drag.moved) {
        if (Math.abs(dx) < 6) return;
        if (Math.abs(e.clientY - drag.y) > Math.abs(dx)) { drag = null; return; }
        drag.moved = true; stage.classList.add("drag");
        try { stage.setPointerCapture(e.pointerId); } catch (er) { /* nada */ }
      }
      var k = STEP / (CW * 1.25);
      ang = drag.a + dx * k;
      var now = performance.now(), dtm = now - drag.lt;
      if (dtm > 0) drag.v = drag.v * 0.5 + ((e.clientX - drag.lx) * k / dtm) * 0.5;
      drag.lx = e.clientX; drag.lt = now;
    });
    function endDrag() {
      if (!drag) return;
      if (drag.moved) {
        vel = RM ? 0 : Math.max(-0.5, Math.min(0.5, drag.v));
        dragEnd = performance.now(); stage.classList.remove("drag");
      }
      hold = Date.now() + 2600; drag = null; kickRing();
    }
    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);
    stage.addEventListener("lostpointercapture", endDrag);
    stage.addEventListener("click", function (e) {
      if (performance.now() - dragEnd < 350) { e.preventDefault(); e.stopPropagation(); return; }
      if (e.target.closest && e.target.closest(".rc")) return;
      var r = stage.getBoundingClientRect(), mid = r.left + r.width / 2;
      if (Math.abs(e.clientX - mid) < CW * 0.4) return;
      var base = target !== null ? target : Math.round(ang / STEP) * STEP;
      target = base + (e.clientX > mid ? -STEP : STEP);
      hold = Date.now() + 3000; kickRing();
    }, true);
    stage.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { hover = true; kickRing(); } });
    stage.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") { hover = false; hold = Date.now() + 600; kickRing(); } });
    stage.addEventListener("focusin", function (e) {
      focusIn = true;
      var i = rcs.indexOf(e.target);
      if (i > -1) target = ang - norm(i * STEP + ang);
      kickRing();
    });
    stage.addEventListener("focusout", function (e) {
      if (!stage.contains(e.relatedTarget)) { focusIn = false; hold = Date.now() + 1500; kickRing(); }
    });
    stage.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      var base = target !== null ? target : Math.round(ang / STEP) * STEP;
      target = base + (e.key === "ArrowRight" ? -STEP : STEP);
      if (document.activeElement && document.activeElement.classList.contains("rc")) {
        var fi = ((Math.round(-target / STEP) % N) + N) % N, nf = rcs[fi];
        nf.tabIndex = 0; nf.removeAttribute("aria-hidden");
        var keep = target; nf.focus({ preventScroll: true }); target = keep;
      }
      kickRing();
    });
    rcs.forEach(function (c) {
      c.addEventListener("click", function () {
        var el = document.querySelector(c.getAttribute("href"));
        if (!el) return;
        el.classList.remove("hl"); void el.offsetWidth; el.classList.add("hl");
        setTimeout(function () { el.classList.remove("hl"); }, 2200);
      });
    });
  }

  /* Fondo: lo que hacemos, conectado (web, pedidos, avisos, redes...) */
  var NL = {
    es: ["IA", "Reel", "Instagram", "Catálogo", "Web", "Cotización", "Correo", "Cita", "Hoja de cálculo", "Pedido", "Bandeja de ventas", "Panel", "Aviso al cliente", "WhatsApp"],
    de: ["KI", "Reel", "Instagram", "Katalog", "Website", "Angebot", "E-Mail", "Termin", "Tabelle", "Bestellung", "Verkaufseingang", "Dashboard", "Kundeninfo", "WhatsApp"],
    en: ["AI", "Reel", "Instagram", "Catalogue", "Website", "Quote", "Email", "Appointment", "Spreadsheet", "Order", "Sales inbox", "Dashboard", "Customer update", "WhatsApp"]
  };
  var POS = [[.05, .3], [.12, .08], [.3, .06], [.5, .16], [.06, .86], [.22, .95], [.4, .96], [.55, .9], [.7, .82], [.63, .06], [.83, .12], [.93, .91], [.96, .5], [.94, .72]];
  var POSM = [[.14, .57], [.5, .545], [.86, .57], [.08, .7], [.92, .7], [.08, .83], [.92, .83], [.3, .95], [.7, .95], [.12, .965], [.88, .965], [.5, .985], [.2, .6], [.8, .6]];
  var LINKS = [[0, 1], [1, 2], [2, 3], [3, 9], [9, 10], [10, 12], [12, 13], [4, 5], [5, 6], [4, 7], [7, 8], [8, 11], [10, 11], [4, 3]];
  var cv = $("#net"), cx = cv && cv.getContext && cv.getContext("2d");
  var W = 0, H = 0, DPR = 1, nodes = [], pk = [], nraf = 0, nlast = 0, small = false;

  function sizeNet() {
    if (!cx) return;
    var r = cv.getBoundingClientRect();
    DPR = Math.min(2, window.devicePixelRatio || 1); W = r.width; H = r.height; small = W < 760;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    cx.setTransform(DPR, 0, 0, DPR, 0, 0);
    var ht = $(".hero-t"), hr = cv.getBoundingClientRect();
    if (ht) { var b = ht.getBoundingClientRect(); EX = [b.left - hr.left - 16, b.top - hr.top - 12, b.right - hr.left + 16, b.bottom - hr.top + 12]; }
    measure(); drawNet(0);
  }
  var EX = null;
  function inEx(x, y, pad) { return EX && x > EX[0] - pad && x < EX[2] + pad && y > EX[1] - pad && y < EX[3] + pad; }
  function nodeOk(i) {
    var n = nodes[i]; if (!n) return false;
    var x = n.x * W, y = n.y * H;
    if (x - n.w / 2 < 4 || x + n.w / 2 > W - 4 || y < 14 || y > H - 14) return false;
    return !(EX && x + n.w / 2 > EX[0] && x - n.w / 2 < EX[2] && y + n.h / 2 + 6 > EX[1] && y - n.h / 2 - 6 < EX[3]);
  }
  function linkOk(l, i) {
    if (!nodeOk(l[0]) || !nodeOk(l[1])) return false;
    var a = [nodes[l[0]].x * W, nodes[l[0]].y * H], b = [nodes[l[1]].x * W, nodes[l[1]].y * H], c = ctrl(a, b, i);
    for (var s = 1; s < 12; s++) { var p = qpt(a, c, b, s / 12); if (inEx(p[0], p[1], 0)) return false; }
    return true;
  }
  function measure() {
    if (!cx) return;
    var labels = NL[lang] || NL.es, P = small ? POSM : POS;
    cx.font = (small ? "600 11px " : "600 12.5px ") + '"DM Sans", system-ui, sans-serif';
    nodes = labels.map(function (s, i) {
      var old = nodes[i] || {};
      return { s: s, x: P[i][0], y: P[i][1], w: cx.measureText(s).width + (small ? 24 : 28), h: small ? 24 : 28, ph: i * 1.7, pulse: old.pulse || 0 };
    });
    if (!pk.length) pk = LINKS.map(function () { return { p: -Math.random() * 3, dur: 2600 + Math.random() * 2400 }; });
    if (W) { nodes.forEach(function (n, i) { n.ok = nodeOk(i); }); LINKS.forEach(function (l, i) { l.ok = linkOk(l, i); }); }
  }
  function pos(n, t) { return [n.x * W, n.y * H + Math.sin(t * 0.0006 + n.ph) * (small ? 3 : 5)]; }
  function ctrl(a, b, i) {
    var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1];
    var s = (i % 2 ? 1 : -1) * 0.18;
    return [mx - dy * s, my + dx * s];
  }
  function qpt(a, c, b, t) { var u = 1 - t; return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]; }
  function pill(x, y, w, h) {
    var r = h / 2; cx.beginPath();
    cx.moveTo(x + r, y); cx.lineTo(x + w - r, y); cx.arc(x + w - r, y + r, r, -Math.PI / 2, Math.PI / 2);
    cx.lineTo(x + r, y + h); cx.arc(x + r, y + r, r, Math.PI / 2, Math.PI * 1.5); cx.closePath();
  }
  function drawNet(t) {
    if (!cx || !W) return;
    cx.clearRect(0, 0, W, H);
    var P = nodes.map(function (n) { return pos(n, t); });
    var live = !(RM || motionOff);
    cx.lineWidth = 1;
    LINKS.forEach(function (l, i) {
      if (!l.ok) return;
      var a = P[l[0]], b = P[l[1]], c = ctrl(a, b, i);
      cx.strokeStyle = "rgba(207,234,122,.16)";
      cx.beginPath(); cx.moveTo(a[0], a[1]); cx.quadraticCurveTo(c[0], c[1], b[0], b[1]); cx.stroke();
      var k = pk[i];
      if (live && k.p >= 0 && k.p <= 1) {
        for (var j = 4; j >= 0; j--) {
          var tt = Math.max(0, k.p - j * 0.025), pt = qpt(a, c, b, tt);
          cx.fillStyle = "rgba(207,234,122," + (0.9 - j * 0.18).toFixed(2) + ")";
          cx.beginPath(); cx.arc(pt[0], pt[1], j ? 2 : 3, 0, Math.PI * 2); cx.fill();
        }
        var hp = qpt(a, c, b, k.p);
        cx.fillStyle = "rgba(207,234,122,.14)"; cx.beginPath(); cx.arc(hp[0], hp[1], 10, 0, Math.PI * 2); cx.fill();
      }
    });
    cx.textBaseline = "middle"; cx.textAlign = "left";
    nodes.forEach(function (n, i) {
      if (!n.ok) return;
      var p = P[i], x = p[0] - n.w / 2, y = p[1] - n.h / 2, g = n.pulse;
      pill(x, y, n.w, n.h);
      cx.fillStyle = "rgba(10,33,25,.92)"; cx.fill();
      cx.strokeStyle = "rgba(207,234,122," + (0.22 + 0.6 * g).toFixed(2) + ")"; cx.stroke();
      cx.fillStyle = "rgba(207,234,122," + (0.55 + 0.45 * g).toFixed(2) + ")";
      cx.beginPath(); cx.arc(x + 12, p[1], 3, 0, Math.PI * 2); cx.fill();
      cx.fillStyle = "rgba(246,241,230," + (0.62 + 0.35 * g).toFixed(2) + ")";
      cx.fillText(n.s, x + (small ? 19 : 21), p[1] + 0.5);
    });
  }
  function netFrame(ts) {
    nraf = 0;
    var dt = Math.min(48, ts - (nlast || ts)); nlast = ts;
    pk.forEach(function (k, i) {
      k.p += dt / k.dur;
      if (k.p >= 1 && k.p - dt / k.dur < 1) { var n = nodes[LINKS[i][1]]; if (n) n.pulse = 1; }
      if (k.p > 1.04) { k.p = -(0.6 + Math.random() * 2.6); k.dur = 2600 + Math.random() * 2400; }
    });
    nodes.forEach(function (n) { n.pulse *= Math.pow(0.955, dt / 16); });
    drawNet(ts);
    if (!(RM || motionOff) && heroVisible && !document.hidden) nraf = requestAnimationFrame(netFrame); else nlast = 0;
  }
  function kickNet() { if (cx && !nraf) { if (RM || motionOff) drawNet(performance.now()); else nraf = requestAnimationFrame(netFrame); } }

  if (cx) {
    sizeNet();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); drawNet(performance.now()); });
  }
  var hero = $(".hero");
  if (hero && "IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { heroVisible = es[0].isIntersecting; if (heroVisible) { kickRing(); kickNet(); } }).observe(hero);
  }
  document.addEventListener("visibilitychange", function () { if (!document.hidden) { kickRing(); kickNet(); } });
  var rz = 0;
  window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(function () { layout(); sizeNet(); }, 120); });
  ready = true;
  kickRing(); kickNet();

  /* ---------- Copiar ---------- */
  function copy(text, btn) {
    var label = btn.innerHTML;
    function done(ok) {
      btn.textContent = ok ? t("_copied") : t("_copyFail");
      setTimeout(function () { btn.innerHTML = label; }, 2000);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallback(text)); });
    } else done(fallback(text));
  }
  function fallback(text) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    var ok = false; try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta); return ok;
  }
  var cm = $("#copyMail"); if (cm) cm.addEventListener("click", function () { copy(MAIL, cm); });

  /* ---------- Formulario: prepara un correo, no envía nada ---------- */
  var f = $("#form"); if (!f) return;
  var callBox = $("#callBox"), out = $("#out"), outT = $("#outT"), openMail = $("#openMail"), err = $("#err");
  var mailto = "";

  function tipo() { var r = $('input[name="tipo"]:checked', f); return r ? r.value : "cot"; }
  function syncTipo() { callBox.hidden = tipo() !== "llamada"; }
  $$('input[name="tipo"]', f).forEach(function (r) { r.addEventListener("change", syncTipo); });

  function choose(v) {
    var r = $('input[name="tipo"][value="' + v + '"]', f);
    if (r) { r.checked = true; syncTipo(); }
  }
  $$("[data-cot]").forEach(function (a) { a.addEventListener("click", function () { choose("cot"); }); });
  $$("[data-llamada]").forEach(function (a) { a.addEventListener("click", function () { choose("llamada"); }); });

  var fecha = $('input[name="fecha"]', f);
  if (fecha) { var d0 = new Date(); d0.setDate(d0.getDate() + 1); fecha.min = d0.toISOString().slice(0, 10); }

  function val(n) { var el = f.elements[n]; return el ? String(el.value || "").trim() : ""; }
  function radioText(n) { var r = $('input[name="' + n + '"]:checked', f); return r ? r.nextElementSibling.textContent.trim() : ""; }

  function buildDraft() {
    var b = t("_body"), lines = [b.hola, ""];
    lines.push(b.tipo + ": " + t("_tipo")[tipo()]);
    if (val("empresa")) lines.push(b.empresa + ": " + val("empresa"));
    var intr = $$('.chips input:checked', f).map(function (c) { return c.nextElementSibling.textContent.trim(); });
    if (intr.length) lines.push(b.interes + ": " + intr.join(", "));
    if (tipo() === "llamada") {
      if (val("fecha")) { var dt = new Date(val("fecha") + "T12:00:00"); lines.push(b.fecha + ": " + (isNaN(dt) ? val("fecha") : dt.toLocaleDateString({ es: "es-ES", de: "de-DE", en: "en-GB" }[lang], { weekday: "long", day: "numeric", month: "long", year: "numeric" }))); }
      var sl = f.elements.franja; if (sl) lines.push(b.franja + ": " + sl.options[sl.selectedIndex].text);
    }
    lines.push(b.idioma + ": " + radioText("idioma"));
    lines.push("", val("mensaje"), "", b.saludo + ",", val("nombre"), b.correo + ": " + val("correo"));
    var body = lines.join("\n");
    var subject = t("_subj")[tipo()] + " · " + val("nombre");
    var hd = { es: ["Para", "Asunto"], de: ["An", "Betreff"], en: ["To", "Subject"] }[lang];
    outT.value = hd[0] + ": " + MAIL + "\n" + hd[1] + ": " + subject + "\n\n" + body;
    mailto = "mailto:" + MAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    openMail.href = mailto;
  }

  function invalid(name, msg) {
    var el = f.elements[name];
    el.setAttribute("aria-invalid", "true");
    el.setAttribute("aria-describedby", "err");
    err.textContent = msg; el.focus();
    return false;
  }
  function check() {
    ["nombre", "correo", "mensaje"].forEach(function (n) { f.elements[n].removeAttribute("aria-invalid"); f.elements[n].removeAttribute("aria-describedby"); });
    err.textContent = "";
    var e = t("_err");
    if (!val("nombre")) return invalid("nombre", e.nombre);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val("correo"))) return invalid("correo", e.correo);
    if (val("mensaje").length < 3) return invalid("mensaje", e.mensaje);
    return true;
  }

  f.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!check()) return;
    buildDraft();
    out.hidden = false;
    window.location.href = mailto;
    setTimeout(function () { out.focus(); }, 60);
  });
  $("#copyMsg").addEventListener("click", function () { copy(outT.value, $("#copyMsg")); });
})();
