"use strict";
/* Demo de salud de RJ Studio. Todo ocurre en el navegador: no se guarda ni se envía nada. */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const IC = {
  tooth: '<path d="M12 6.5C10 4.5 5 4 5 9c0 3 1.5 4 2 7 .4 2.5.9 4.5 2 4.5 1.5 0 1-5 3-5s1.5 5 3 5c1.1 0 1.6-2 2-4.5.5-3 2-4 2-7 0-5-5-4.5-7-2.5Z"/>',
  steth: '<path d="M6 4H4.5v5a4.5 4.5 0 0 0 9 0V4H12M9 13.5V16a5 5 0 0 0 10 0v-2"/><circle cx="19" cy="12" r="2"/>',
  child: '<circle cx="12" cy="12" r="8"/><path d="M12 4c-1.5 1.5-1 3 .5 3M9 11v.5M15 11v.5M9 15c1.8 1.6 4.2 1.6 6 0"/>',
  mind: '<path d="M9 20v-3H7c-1 0-1.5-.5-1.5-1.5V13L4 12l1.5-2.5A6.5 6.5 0 1 1 16 15.5V20"/><path d="M12 12.5S9 10.8 9 9a1.6 1.6 0 0 1 3-.8A1.6 1.6 0 0 1 15 9c0 1.8-3 3.5-3 3.5Z"/>',
  build: '<path d="M5 20V6l7-2.5L19 6v14M3 20h18M12 8v5M9.5 10.5h5M10 20v-3.5h4V20"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8.5 3v4M15.5 3v4M9 15l2 2 4-4"/>',
  bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15ZM10 20.5h4"/>',
  list: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 12.5h8M8 16h5"/>',
  web: '<rect x="3.5" y="5" width="17" height="14" rx="3"/><path d="M3.5 9.5h17M6.5 7.2h.1"/>',
  calc: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3M4 7.5V17a2.5 2.5 0 0 0 2.5 2.5H20V8H6.5M16 13.8h.1"/>',
  chart: '<path d="M4 20h16M7 16v-4M12 16V6M17 16v-7"/>',
  back: '<path d="M14.5 6 8.5 12l6 6"/>',
  check: '<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'
};
const svg = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;

/* áreas: [icono, servicios [minutos, precio de muestra en USD]] */
const AREAS = [["tooth", [[45, 30], [60, 45], [30, 20]]], ["steth", [[30, 30], [20, 20], [30, 35]]], ["child", [[30, 30], [30, 25], [20, 15]]], ["mind", [[50, 30], [60, 40], [50, 30]]], ["build", [[30, 35], [30, 40], [45, 30]]]];
const TX = {
  es: {
    skip: "Ir a la demo", note: "Demo con datos ficticios. No se envía ningún mensaje real.", brand: "Tu clínica", langL: "Idioma", cta: "Pedir presupuesto", call: "Solicitar una llamada",
    h1: "Tus pacientes agendan. Tu recepción respira.", lead: "Citas en línea, agenda ordenada y recordatorios por WhatsApp para odontólogos, médicos y clínicas. Pruébalo: reserva en el celular y mira cómo llega a recepción.",
    areaL: "Especialidad", simL: "Demo interactiva", patT: "Lo que ve el paciente", recT: "Lo que ve recepción", dayL: "Día",
    areas: [["Odontología", ["Limpieza y revisión", "Restauración", "Consulta de ortodoncia"]], ["Medicina general", ["Primera consulta", "Consulta de control", "Chequeo general"]], ["Pediatría", ["Primera consulta", "Control de niño sano", "Revisión de seguimiento"]], ["Psicología", ["Sesión individual", "Sesión de pareja", "Sesión en línea"]], ["Clínica", ["Medicina interna", "Cardiología", "Odontología"]]],
    pick: "¿Qué necesitas?", pickS: "Toca un servicio", min: "min", from: "Precios de muestra, en dólares", when: "Elige día y hora", freeT: "Horas libres", who: "¿A nombre de quién?", name: "Nombre", nameP: "Por ejemplo, Ana", priv: "Aquí solo pedimos tu nombre. Los detalles de salud se hablan en consulta.", book: "Reservar cita", next: "Continuar", backL: "Volver", guest: "Paciente de muestra",
    waS: "Mensajes simulados", m1: "Hola, {n}. Tu cita quedó reservada:\n{s}\n{d}, {h}\n\nTe la recordaremos un día antes.", m2: "Hola, {n}. Te recordamos tu cita de mañana a las {h}. ¿Puedes venir?", yes: "Sí, confirmo", chg: "Necesito cambiarla", m3: "¡Gracias! Tu cita está confirmada. Te esperamos.", m4: "Sin problema. Recepción te propondrá otra hora.", again: "Reservar otra cita", now: "Ahora pulsa «Enviar los recordatorios del día» en recepción.",
    k: ["citas", "confirmadas", "por confirmar"], st: { new: "Reservada", sent: "Recordatorio enviado", ok: "Confirmada", ask: "Pide otro día" }, remind: "Enviar los recordatorios del día", remindS: "En la versión real salen automáticamente un día antes de cada cita.", done: "Recordatorios enviados",
    logT: "Lo que hizo el sistema", l0: "Agenda del día preparada", l1: "Cita de {n} anotada: {d}, {h}", l2: "{c} recordatorios enviados", l3: "{n} confirmó su cita", l4: "{n} pide otro día: aviso a recepción",
    incT: "Qué puede llevar tu proyecto", inc: [["web", "Web de tu consultorio", "Tus servicios, tu equipo y tu ubicación, pensada para el celular y para internet lento."], ["cal", "Citas en línea", "El paciente ve solo las horas libres y reserva en cualquier momento."], ["bell", "Recordatorios por WhatsApp", "Un aviso antes de cada cita, con la opción de confirmar o pedir un cambio."], ["list", "Agenda de recepción", "Todas las citas en un solo lugar, sin copiarlas a mano en un cuaderno."], ["calc", "Precios en dólares y bolívares", "Muestra precios de referencia o recibe solicitudes de presupuesto."], ["chart", "Informe mensual", "Citas atendidas, confirmadas y canceladas, para organizar mejor el mes."]],
    howT: "Cómo se pone en marcha", how: [["Hablamos de tu día a día", "Me cuentas cómo recibes las citas hoy y qué te quita más tiempo."], ["Preparo un ejemplo con tu marca", "Ves tu web y tu agenda antes de publicar nada."], ["Lo conectamos y lo probamos", "Hacemos citas de prueba y tu equipo aprende a usarlo."]],
    faqT: "Antes de empezar", faq: [["¿Sirve para un consultorio pequeño?", "Sí. Se puede empezar solo con la web y las citas, y añadir el resto cuando haga falta."], ["¿Reemplaza la historia clínica?", "No. Organiza citas y avisos. Los diagnósticos y la historia clínica quedan fuera de este sistema."], ["¿Los mensajes de WhatsApp tienen costo?", "El envío automático necesita una cuenta de WhatsApp para empresas, y Meta puede cobrar por algunos mensajes. Lo revisamos en tu presupuesto."], ["¿Funciona fuera de Venezuela?", "Sí. Se adapta la moneda, el idioma y las normas de privacidad de cada país."]],
    webT: "Así puede verse tu web", webS: "Servicios, equipo, citas en línea, cotizador y contacto, con espacio para tu nombre, tu logo y tus fotos. Tócala como si fueras un paciente.", webB: "Abrir la web de ejemplo", altD: "Web de ejemplo en computadora", altM: "La misma web en el celular",
    endT: "¿Lo preparamos para tu consultorio?", endS: "Cuéntame qué especialidad tienes y cómo manejas hoy tus citas. Te respondo con una propuesta a tu medida.", foot: "Demo creada por RJ Studio, una marca de CAEX Groups", back: "Volver al portafolio"
  },
  de: {
    skip: "Zur Demo", note: "Demo mit fiktiven Daten. Es werden keine echten Nachrichten gesendet.", brand: "Deine Praxis", langL: "Sprache", cta: "Angebot anfragen", call: "Gespräch anfragen",
    h1: "Patienten buchen online. Dein Empfang atmet auf.", lead: "Online-Termine, ein übersichtlicher Kalender und Erinnerungen per WhatsApp für Zahnarztpraxen, Arztpraxen und Kliniken. Probier es aus: Buche am Handy und sieh, wie der Termin am Empfang ankommt.",
    areaL: "Fachgebiet", simL: "Interaktive Demo", patT: "Das sieht der Patient", recT: "Das sieht der Empfang", dayL: "Tag",
    areas: [["Zahnmedizin", ["Reinigung und Kontrolle", "Füllung", "Kieferorthopädie-Beratung"]], ["Allgemeinmedizin", ["Erstgespräch", "Kontrolltermin", "Check-up"]], ["Kindermedizin", ["Erstgespräch", "Vorsorgeuntersuchung", "Nachkontrolle"]], ["Psychologie", ["Einzelsitzung", "Paarsitzung", "Online-Sitzung"]], ["Klinik", ["Innere Medizin", "Kardiologie", "Zahnmedizin"]]],
    pick: "Was brauchst du?", pickS: "Tippe auf eine Leistung", min: "Min.", from: "Beispielpreise in US-Dollar", when: "Tag und Uhrzeit wählen", freeT: "Freie Zeiten", who: "Auf welchen Namen?", name: "Name", nameP: "Zum Beispiel Ana", priv: "Hier fragen wir nur nach dem Namen. Gesundheitliche Details besprichst du in der Praxis.", book: "Termin buchen", next: "Weiter", backL: "Zurück", guest: "Beispielpatient",
    waS: "Simulierte Nachrichten", m1: "Hallo {n}, dein Termin ist gebucht:\n{s}\n{d}, {h}\n\nWir erinnern dich einen Tag vorher.", m2: "Hallo {n}, wir erinnern dich an deinen Termin morgen um {h}. Kannst du kommen?", yes: "Ja, ich komme", chg: "Ich muss verschieben", m3: "Danke! Dein Termin ist bestätigt. Bis dann.", m4: "Kein Problem. Der Empfang schlägt dir eine andere Zeit vor.", again: "Weiteren Termin buchen", now: "Tippe jetzt am Empfang auf „Erinnerungen für den Tag senden“.",
    k: ["Termine", "bestätigt", "offen"], st: { new: "Gebucht", sent: "Erinnerung gesendet", ok: "Bestätigt", ask: "Möchte verschieben" }, remind: "Erinnerungen für den Tag senden", remindS: "In der echten Version gehen sie automatisch einen Tag vor jedem Termin raus.", done: "Erinnerungen gesendet",
    logT: "Das hat das System erledigt", l0: "Tagesplan vorbereitet", l1: "Termin von {n} eingetragen: {d}, {h}", l2: "{c} Erinnerungen gesendet", l3: "{n} hat den Termin bestätigt", l4: "{n} möchte verschieben: Empfang informiert",
    incT: "Das kann dein Projekt enthalten", inc: [["web", "Website für deine Praxis", "Leistungen, Team und Standort, gemacht für das Handy und langsames Internet."], ["cal", "Online-Termine", "Patienten sehen nur freie Zeiten und buchen, wann sie möchten."], ["bell", "Erinnerungen per WhatsApp", "Ein Hinweis vor jedem Termin, mit der Möglichkeit zu bestätigen oder zu verschieben."], ["list", "Kalender für den Empfang", "Alle Termine an einem Ort, ohne sie von Hand abzuschreiben."], ["calc", "Preise in Dollar und Bolívar", "Zeige Richtpreise oder erhalte Angebotsanfragen."], ["chart", "Monatsbericht", "Wahrgenommene, bestätigte und abgesagte Termine, damit du den Monat besser planst."]],
    howT: "So geht es los", how: [["Wir sprechen über deinen Alltag", "Du erzählst mir, wie Termine heute ankommen und was am meisten Zeit kostet."], ["Ich bereite ein Beispiel in deinem Design vor", "Du siehst Website und Kalender, bevor etwas online geht."], ["Wir verbinden und testen alles", "Wir buchen Testtermine, und dein Team lernt den Umgang damit."]],
    faqT: "Bevor es losgeht", faq: [["Lohnt sich das für eine kleine Praxis?", "Ja. Du kannst nur mit Website und Terminen starten und den Rest später ergänzen."], ["Ersetzt es die Patientenakte?", "Nein. Es organisiert Termine und Nachrichten. Diagnosen und Patientenakten bleiben außerhalb dieses Systems."], ["Kosten die WhatsApp-Nachrichten etwas?", "Für den automatischen Versand braucht es ein WhatsApp-Konto für Unternehmen, und Meta kann für manche Nachrichten Gebühren berechnen. Das klären wir im Angebot."], ["Funktioniert es auch außerhalb Venezuelas?", "Ja. Währung, Sprache und Datenschutzregeln werden an das jeweilige Land angepasst."]],
    webT: "So kann deine Website aussehen", webS: "Leistungen, Team, Online-Termine, Preisrechner und Kontakt, mit Platz für deinen Namen, dein Logo und deine Fotos. Das Beispiel ist auf Spanisch, deine Website bekommt deine Sprache.", webB: "Beispiel-Website öffnen", altD: "Beispiel-Website am Computer", altM: "Dieselbe Website auf dem Handy",
    endT: "Bereiten wir es für deine Praxis vor?", endS: "Erzähl mir von deinem Fachgebiet und wie du Termine heute verwaltest. Ich antworte mit einem passenden Vorschlag.", foot: "Demo von RJ Studio, einer Marke von CAEX Groups", back: "Zurück zum Portfolio"
  },
  en: {
    skip: "Go to the demo", note: "Demo with made-up data. No real messages are sent.", brand: "Your clinic", langL: "Language", cta: "Request a quote", call: "Request a call",
    h1: "Patients book. Your front desk breathes.", lead: "Online appointments, a tidy schedule and WhatsApp reminders for dentists, doctors and clinics. Try it: book on the phone and watch it reach the front desk.",
    areaL: "Specialty", simL: "Interactive demo", patT: "What the patient sees", recT: "What the front desk sees", dayL: "Day",
    areas: [["Dentistry", ["Cleaning and check-up", "Filling", "Orthodontic consultation"]], ["General medicine", ["First visit", "Follow-up visit", "General check-up"]], ["Paediatrics", ["First visit", "Well-child visit", "Follow-up check"]], ["Psychology", ["Individual session", "Couples session", "Online session"]], ["Clinic", ["Internal medicine", "Cardiology", "Dentistry"]]],
    pick: "What do you need?", pickS: "Tap a service", min: "min", from: "Sample prices, in US dollars", when: "Choose a day and time", freeT: "Available times", who: "Who is it for?", name: "Name", nameP: "For example, Ana", priv: "We only ask for your name here. Health details are discussed at the visit.", book: "Book appointment", next: "Continue", backL: "Back", guest: "Sample patient",
    waS: "Simulated messages", m1: "Hello {n}, your appointment is booked:\n{s}\n{d}, {h}\n\nWe will remind you one day before.", m2: "Hello {n}, a reminder of your appointment tomorrow at {h}. Can you make it?", yes: "Yes, I confirm", chg: "I need to change it", m3: "Thank you! Your appointment is confirmed. See you then.", m4: "No problem. The front desk will suggest another time.", again: "Book another appointment", now: "Now press “Send the day’s reminders” at the front desk.",
    k: ["appointments", "confirmed", "to confirm"], st: { new: "Booked", sent: "Reminder sent", ok: "Confirmed", ask: "Wants another day" }, remind: "Send the day’s reminders", remindS: "In the real version they go out automatically one day before each appointment.", done: "Reminders sent",
    logT: "What the system did", l0: "Day’s schedule prepared", l1: "{n}’s appointment recorded: {d}, {h}", l2: "{c} reminders sent", l3: "{n} confirmed the appointment", l4: "{n} wants another day: front desk notified",
    incT: "What your project can include", inc: [["web", "A website for your practice", "Your services, team and location, built for phones and slow internet."], ["cal", "Online appointments", "Patients see only the free times and book whenever they like."], ["bell", "WhatsApp reminders", "A notice before each appointment, with the option to confirm or ask for a change."], ["list", "Front desk schedule", "Every appointment in one place, with no copying into a notebook."], ["calc", "Prices in dollars and bolívares", "Show reference prices or receive quote requests."], ["chart", "Monthly report", "Attended, confirmed and cancelled appointments, to plan the month better."]],
    howT: "How we get started", how: [["We talk about your day", "You tell me how appointments come in today and what takes up most of your time."], ["I prepare an example with your branding", "You see your website and schedule before anything goes live."], ["We connect it and test it", "We make test bookings and your team learns to use it."]],
    faqT: "Before you start", faq: [["Does it suit a small practice?", "Yes. You can start with just the website and appointments, and add the rest when you need it."], ["Does it replace medical records?", "No. It organises appointments and notices. Diagnoses and medical records stay outside this system."], ["Do WhatsApp messages cost anything?", "Automatic sending needs a WhatsApp business account, and Meta may charge for some messages. We go over that in your quote."], ["Does it work outside Venezuela?", "Yes. Currency, language and privacy rules are adapted to each country."]],
    webT: "What your website can look like", webS: "Services, team, online appointments, price estimator and contact, with room for your name, logo and photos. The example is in Spanish; yours will be in your language.", webB: "Open the example website", altD: "Example website on a computer", altM: "The same website on a phone",
    endT: "Shall we set it up for your practice?", endS: "Tell me your specialty and how you handle appointments today. I will reply with a proposal made for you.", foot: "Demo by RJ Studio, a CAEX Groups brand", back: "Back to the portfolio"
  }
};

let L = "es";
try { const s = localStorage.getItem("rjLang"); if (TX[s]) L = s; else { const n = (navigator.language || "").slice(0, 2); if (TX[n]) L = n; } } catch (e) { /* sin almacenamiento */ }
const t = k => TX[L][k];
const fill = (s, o) => s.replace(/\{(\w)\}/g, (_, k) => o[k]);

/* los próximos cinco días laborables */
const DAYS = []; { const d = new Date(); d.setHours(0, 0, 0, 0); while (DAYS.length < 5) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) DAYS.push(new Date(d)); } }
const HOURS = ["08:00", "09:00", "10:00", "11:00", "14:00", "15:00"];
const PEOPLE = ["Luis", "Carmen", "José", "Daniela", "Pedro", "Elena", "Marcos", "Sofía", "Andrés", "Lucía"];
const TAKEN = [[0, 2, 5], [1, 3], [0, 1, 4], [2, 4], [0, 3, 5]];
const dShort = d => d.toLocaleDateString(L, { weekday: "short" }).replace(".", "");
const dLong = d => d.toLocaleDateString(L, { weekday: "long", day: "numeric", month: "long" });

let area = 0, day = 0, appts, log, step, pick, chat, mine, sent, gen = 0;
function reset() {
  gen++; day = 0; sent = new Set(); mine = null; chat = []; step = 0; pick = { s: 0, d: 0, h: null, n: "" };
  let p = area; appts = TAKEN.flatMap((hs, d) => hs.map((h, i) => ({ d, h, s: (i + d) % 3, n: PEOPLE[p++ % PEOPLE.length], st: "new" })));
  log = [["l0", {}]];
}
const free = (d, h) => !appts.some(a => a.d === d && a.h === h && a.st !== "ask");
const data = a => ({ n: a.n || t("guest"), s: t("areas")[area][1][a.s], d: dLong(DAYS[a.d]), h: HOURS[a.h] });

function drawPhone(focus) {
  const A = AREAS[area], T = t("areas")[area], el = $("phone");
  const head = (h, s, back) => `<div class="ph">${back ? `<button type="button" data-back aria-label="${t("backL")}">${svg("back")}</button>` : ""}<b tabindex="-1">${h}<small>${s}</small></b></div>`;
  el.classList.toggle("wa", step === 3);
  if (step === 0) el.innerHTML = head(t("pick"), T[0]) + `<div class="pb">${T[1].map((s, i) => `<button type="button" class="svc" data-s="${i}"><b>${s}</b><em>$${A[1][i][1]}</em><span>${A[1][i][0]} ${t("min")}</span></button>`).join("")}<p class="tiny">${t("from")}</p></div>`;
  if (step === 1) el.innerHTML = head(t("when"), T[1][pick.s], 1) + `<div class="pb"><div class="dd">${DAYS.map((d, i) => `<button type="button" data-d="${i}" aria-pressed="${i === pick.d}">${dShort(d)}<b>${d.getDate()}</b></button>`).join("")}</div><p class="lab">${t("freeT")}</p><div class="tt">${HOURS.map((h, i) => `<button type="button" data-h="${i}" aria-pressed="${i === pick.h}"${free(pick.d, i) ? "" : " disabled"}>${h}</button>`).join("")}</div><button type="button" class="btn red" data-next${pick.h === null ? " disabled" : ""}>${t("next")}</button></div>`;
  if (step === 2) { const x = data(pick); el.innerHTML = head(t("who"), T[0], 1) + `<form class="pb"><div class="sum"><b>${x.s}</b>${x.d}, ${x.h}</div><label class="lab" for="nm">${t("name")}</label><input id="nm" maxlength="24" autocomplete="off" placeholder="${t("nameP")}" value="${esc(pick.n)}"><p class="tiny">${t("priv")}</p><button class="btn red">${t("book")}</button></form>`; }
  if (step === 3) {
    const x = data(mine);
    el.innerHTML = `<div class="ph">${svg("steth")}<b tabindex="-1">${t("brand")}<small>${t("waS")}</small></b></div><div class="pb">${chat.map(c => `<p class="bub${c === "yes" || c === "chg" ? " me" : ""}">${esc(fill(t(c), x))}</p>`).join("")}${mine.st === "sent" ? `<div class="rep"><button type="button" data-r="yes">${t("yes")}</button><button type="button" data-r="chg">${t("chg")}</button></div>` : ""}${mine.st === "new" ? `<p class="tiny">${t("now")}</p>` : ""}<button type="button" class="again" data-again>${t("again")}</button></div>`;
    const b = el.querySelector(".pb"); b.scrollTop = b.scrollHeight;
  }
  if (focus) { const h = el.querySelector(".ph b"); if (h) h.focus({ preventScroll: true }); }
}
function drawPanel() {
  $("days").innerHTML = DAYS.map((d, i) => `<button type="button" data-day="${i}" aria-pressed="${i === day}">${dShort(d)} ${d.getDate()}</button>`).join("");
  const l = appts.filter(a => a.d === day).sort((a, b) => a.h - b.h), ok = l.filter(a => a.st === "ok").length;
  $("kpi").innerHTML = [l.length, ok, l.length - ok].map((n, i) => `<div><dt>${t("k")[i]}</dt><dd>${n}</dd></div>`).join("");
  $("list").innerHTML = l.map(a => { const x = data(a); return `<li${a.fresh ? ' class="new"' : ""}><time>${x.h}</time><div><b>${esc(x.n)}</b><span>${x.s}</span></div><span class="st ${a.st}">${t("st")[a.st]}</span></li>`; }).join("");
  appts.forEach(a => { a.fresh = 0; });
  const r = $("remind"), left = l.some(a => a.st === "new"); r.disabled = !left; r.textContent = left ? t("remind") : t("done");
  $("log").innerHTML = log.map(([k, a, c]) => `<li>${svg("check")}<span>${esc(fill(t(k), a ? { ...(a.n !== undefined ? data(a) : {}), c } : {}))}</span></li>`).join("");
}
function drawAll() {
  document.documentElement.lang = L;
  document.querySelectorAll("[data-i]").forEach(e => { e.textContent = t(e.dataset.i); });
  document.querySelectorAll("[data-alt]").forEach(e => { e.alt = t(e.dataset.alt); });
  document.querySelectorAll("[data-al]").forEach(e => e.setAttribute("aria-label", t(e.dataset.al)));
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === L));
  $("areas").innerHTML = t("areas").map(([n], i) => `<button type="button" data-area="${i}" aria-pressed="${i === area}">${svg(AREAS[i][0])}${n}</button>`).join("");
  $("inc").innerHTML = t("inc").map(([i, h, p]) => `<li>${svg(i)}<h3>${h}</h3><p>${p}</p></li>`).join("");
  $("how").innerHTML = t("how").map(([b, s]) => `<li><b>${b}</b><span>${s}</span></li>`).join("");
  $("faq").innerHTML = t("faq").map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("");
  drawPhone(); drawPanel();
}
function answer(a, yes) {
  a.st = yes ? "ok" : "ask"; log.unshift([yes ? "l3" : "l4", a]);
  if (a === mine) { chat.push(yes ? "yes" : "chg", yes ? "m3" : "m4"); if (step === 3) drawPhone(); }
  drawPanel();
}
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.lang) { L = d.lang; try { localStorage.setItem("rjLang", L); } catch (x) { /* sin almacenamiento */ } drawAll(); }
  else if (d.area) { area = +d.area; reset(); drawAll(); $("areas").children[area].focus({ preventScroll: true }); }
  else if (d.day) { day = +d.day; drawPanel(); $("days").children[day].focus({ preventScroll: true }); }
  else if (d.s) { pick.s = +d.s; pick.h = null; step = 1; drawPhone(1); }
  else if (d.d) { pick.d = +d.d; pick.h = null; drawPhone(); $("phone").querySelector(`[data-d="${pick.d}"]`).focus(); }
  else if (d.h) { pick.h = +d.h; drawPhone(); $("phone").querySelector(`[data-h="${pick.h}"]`).focus(); }
  else if ("next" in d) { step = 2; drawPhone(1); }
  else if ("back" in d) { step--; drawPhone(1); }
  else if ("again" in d) { pick = { s: 0, d: 0, h: null, n: "" }; step = 0; drawPhone(1); }
  else if (d.r) { answer(mine, d.r === "yes"); $("phone").querySelector(".ph b").focus({ preventScroll: true }); }
  else if (b.id === "remind") {
    const l = appts.filter(a => a.d === day && a.st === "new"), g = gen;
    l.forEach(a => { a.st = "sent"; if (a === mine) { chat.push("m2"); if (step === 3) drawPhone(); } });
    log.unshift(["l2", {}, l.length]); drawPanel();
    /* los pacientes de muestra contestan; la cita propia la contesta quien prueba la demo */
    l.filter(a => a !== mine).forEach((a, i) => setTimeout(() => { if (g === gen && a.st === "sent") answer(a, i !== 1); }, 1100 * (i + 1)));
  }
});
document.addEventListener("submit", e => {
  e.preventDefault(); pick.n = $("nm").value.trim();
  if (!free(pick.d, pick.h)) { step = 1; pick.h = null; drawPhone(1); return; }
  mine = { ...pick, st: "new", fresh: 1 };
  appts = appts.filter(a => !(a.d === mine.d && a.h === mine.h)); appts.push(mine);
  day = mine.d; chat = ["m1"]; step = 3; log.unshift(["l1", mine]); drawPhone(1); drawPanel();
});
reset(); drawAll();
