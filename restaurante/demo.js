"use strict";
/* Panel del restaurante de la demo. Todo ocurre en el navegador: no se guarda ni se envía nada. */
const $ = id => document.getElementById(id), { esc, fill } = MYL;
const TX = {
  es: {
    skip: "Ir a la demo", langL: "Idioma", cta: "Pedir presupuesto", call: "Solicitar una llamada", h1: "La mesa se reserva sola. Tú, a la cocina.",
    lead: "Carta, reservas, pedidos y WhatsApp conectados, para restaurantes y cafés. Haz de cliente en el celular y mira cómo le llega al restaurante.", tryL: "Pruébalo", t1: "Reservar una mesa", t2: "Hacer un pedido", t3: "Agotar un plato",
    simL: "Demo interactiva", swL: "Lado de la demo", sideC: "Cliente", sideR: "Restaurante", cliT: "El celular del cliente", cliF: "Web del restaurante en el celular del cliente", resT: "El restaurante por dentro", tabL: "Panel del restaurante", note: "Restaurante, clientes, precios y ventas ficticios. No se envía ningún mensaje real.",
    k: ["reservas hoy", "personas hoy", "pedidos abiertos", "ventas de hoy"], tabs: { wa: "Avisos", bk: "Mesas", ck: "Cocina", mn: "Carta", au: "Automático" },
    waH: "Así llegan al WhatsApp del restaurante. Con «Aceptar», el cliente recibe la respuesta al momento.", newR: "Reserva nueva", newO: "Pedido nuevo", ok: "Aceptar", alt: "Proponer otra hora", no: "Rechazar", mins: "Aceptar, {m} min", full: "No queda mesa a esa hora",
    st: { new: "Por aceptar", alt: "Esperando respuesta", ok: "Confirmada", come: "Viene seguro", no: "Cancelada", cook: "En cocina", ready: "Listo", done: "Entregado", noO: "Rechazado" }, tableW: "Mesa {t}", altW: "Propuesta: {d}, {h}",
    lunch: "Almuerzo", dinner: "Cena", seats: "{n} pers.", rem: "Enviar los recordatorios de este día", remH: "En la versión real salen solos, unas horas antes.", noB: "Sin reservas en este turno.",
    kc: ["Por aceptar", "En cocina", "Listo"], toReady: "Está listo", toDone: "Entregado", noK: "Nada por ahora.",
    mnH: "Si se acaba un plato, apágalo aquí: desaparece de los pedidos en la web al momento.", offW: "Agotado", onW: "Disponible",
    au: [["Confirmar reservas al instante", "Si hay mesa libre, el cliente recibe la confirmación sin que nadie toque nada."], ["Aceptar pedidos al instante", "Entran directos a cocina, con 25 minutos de espera."], ["Preguntar qué tal estuvo", "Al entregar un pedido, el cliente recibe una pregunta corta."]],
    logT: "Lo que hizo el sistema", l: { start: "Agenda y cocina del día preparadas", resIn: "Reserva de {name} recibida", ordIn: "Pedido de {name} recibido", resOk: "{name} tiene la mesa {table}: confirmación enviada", autoRes: "Confirmación automática para {name}, mesa {table}", resAlt: "Otra hora propuesta a {name}: {h}", resNo: "Respuesta enviada a {name}", ordOk: "Pedido de {name} en cocina, {min} min", autoOrd: "Pedido de {name} aceptado automáticamente", ordNo: "Respuesta enviada a {name}", ready: "Aviso de pedido listo para {name}", done: "Pedido de {name} entregado", rem: "Recordatorios enviados: {c}", come: "{name} confirmó que viene", gone: "{name} canceló: mesa {table} libre otra vez", off: "«{x}» agotado: retirado de los pedidos", on: "«{x}» vuelve a la carta", rate: "{name} opinó: {x}", autoOn: "Regla activada: {x}", autoOff: "Regla desactivada: {x}" },
    goR: "Ha llegado al restaurante. Ver", goC: "El cliente ya tiene respuesta. Ver",
    incT: "Qué puede llevar tu restaurante", inc: [["Web con tu carta", "Fotos, precios, alérgenos y filtros. Se cambia una vez y queda al día en todas partes."], ["Reservas en línea", "El cliente ve solo las horas con mesa libre y elige dónde sentarse."], ["Pedidos sin intermediarios", "Para recoger, a domicilio o desde la mesa, directos a tu cocina."], ["Avisos por WhatsApp", "Reservas y pedidos llegan al instante, para aceptarlos con un toque."], ["Plano de mesas", "Quién viene, a qué hora y dónde se sienta, sin cuaderno."], ["Pantalla de cocina", "Cada pedido avanza de «nuevo» a «listo», y el cliente se entera."], ["Recordatorios", "Un mensaje antes de la reserva; si alguien cancela, la mesa se libera."], ["Informe mensual", "Reservas, platos más pedidos y horas fuertes, para planificar mejor."]],
    webT: "Entra como un cliente", webS: "Mira la web en grande: la carta con filtros, los rincones del restaurante y la reserva. Con tu nombre, tus platos y tus fotos quedaría así de completa.", webB: "Abrir la web completa", altM: "Plato servido en una mesa con copas",
    howT: "Cómo se pone en marcha", how: [["Hablamos de tu día a día", "Me cuentas cómo recibes hoy las reservas y los pedidos, y qué te quita más tiempo."], ["Preparo un ejemplo con tu marca", "Ves tu carta, tus mesas y tus mensajes antes de publicar nada."], ["Lo conectamos y lo probamos", "Hacemos reservas y pedidos de prueba, y tu equipo aprende a usarlo."]],
    faqT: "Antes de empezar", faq: [["¿Sirve para un café pequeño?", "Sí. Puedes empezar solo con la carta y las reservas, y añadir los pedidos o la cocina cuando haga falta."], ["¿Puedo decidir yo cada reserva?", "Sí. Eliges qué se confirma automáticamente y qué quieres aceptar a mano."], ["¿Los mensajes de WhatsApp tienen costo?", "El envío automático necesita una cuenta de WhatsApp para empresas, y Meta puede cobrar por algunos mensajes. Lo revisamos en tu presupuesto."], ["¿Reemplaza la caja registradora?", "No. Organiza reservas, pedidos y avisos. El cobro y las facturas siguen en tu caja."]],
    endT: "¿Lo preparamos para tu restaurante?", endS: "Cuéntame qué tipo de local tienes y cómo manejas hoy las reservas y los pedidos. Te respondo con una propuesta a tu medida.", foot: "Demo creada por RJ Studio, una marca de CAEX Groups. Fotos de muestra de Unsplash.", back: "Volver al portafolio"
  },
  de: {
    skip: "Zur Demo", langL: "Sprache", cta: "Angebot anfragen", call: "Gespräch anfragen", h1: "Die Tische füllen sich. Du kochst in Ruhe.",
    lead: "Speisekarte, Reservierungen, Bestellungen und WhatsApp in einem System, für Restaurants und Cafés. Spiel den Gast am Handy und sieh, wie es im Restaurant ankommt.", tryL: "Ausprobieren", t1: "Tisch reservieren", t2: "Etwas bestellen", t3: "Gericht ausverkaufen",
    simL: "Interaktive Demo", swL: "Seite der Demo", sideC: "Gast", sideR: "Restaurant", cliT: "Das Handy des Gastes", cliF: "Restaurant-Website auf dem Handy des Gastes", resT: "Das Restaurant von innen", tabL: "Restaurant-Bereich", note: "Restaurant, Gäste, Preise und Umsätze sind fiktiv. Es werden keine echten Nachrichten gesendet.",
    k: ["Tische heute", "Gäste heute", "offene Bestellungen", "Umsatz heute"], tabs: { wa: "Eingang", bk: "Tische", ck: "Küche", mn: "Karte", au: "Automatik" },
    waH: "So kommt es im WhatsApp des Restaurants an. Mit „Annehmen“ bekommt der Gast sofort eine Antwort.", newR: "Neue Reservierung", newO: "Neue Bestellung", ok: "Annehmen", alt: "Andere Uhrzeit", no: "Ablehnen", mins: "Annehmen, {m} Min.", full: "Um diese Zeit ist kein Tisch frei",
    st: { new: "Offen", alt: "Wartet auf Antwort", ok: "Bestätigt", come: "Kommt sicher", no: "Storniert", cook: "In der Küche", ready: "Fertig", done: "Übergeben", noO: "Abgelehnt" }, tableW: "Tisch {t}", altW: "Vorschlag: {d}, {h} Uhr",
    lunch: "Mittag", dinner: "Abend", seats: "{n} Pers.", rem: "Erinnerungen für diesen Tag senden", remH: "In der echten Version gehen sie einige Stunden vorher automatisch raus.", noB: "Keine Reservierungen in dieser Schicht.",
    kc: ["Offen", "In der Küche", "Fertig"], toReady: "Ist fertig", toDone: "Übergeben", noK: "Gerade nichts.",
    mnH: "Ist ein Gericht aus, schalte es hier ab: Auf der Website kann es sofort nicht mehr bestellt werden.", offW: "Ausverkauft", onW: "Verfügbar",
    au: [["Reservierungen sofort bestätigen", "Ist ein Tisch frei, bekommt der Gast die Bestätigung, ohne dass jemand etwas tun muss."], ["Bestellungen sofort annehmen", "Sie gehen direkt in die Küche, mit 25 Minuten Wartezeit."], ["Nach der Zufriedenheit fragen", "Nach der Übergabe bekommt der Gast eine kurze Frage."]],
    logT: "Was das System erledigt hat", l: { start: "Reservierungen und Küche für heute vorbereitet", resIn: "Reservierung von {name} eingegangen", ordIn: "Bestellung von {name} eingegangen", resOk: "{name} hat Tisch {table}: Bestätigung gesendet", autoRes: "Automatisch bestätigt: {name}, Tisch {table}", resAlt: "{name} andere Uhrzeit vorgeschlagen: {h}", resNo: "Antwort an {name} gesendet", ordOk: "Bestellung von {name} in der Küche, {min} Min.", autoOrd: "Bestellung von {name} automatisch angenommen", ordNo: "Antwort an {name} gesendet", ready: "{name} informiert: Bestellung fertig", done: "Bestellung von {name} übergeben", rem: "Erinnerungen gesendet: {c}", come: "{name} kommt sicher", gone: "{name} hat storniert: Tisch {table} wieder frei", off: "„{x}“ ausverkauft: nicht mehr bestellbar", on: "„{x}“ ist wieder auf der Karte", rate: "Rückmeldung von {name}: {x}", autoOn: "Regel aktiviert: {x}", autoOff: "Regel deaktiviert: {x}" },
    goR: "Im Restaurant angekommen. Ansehen", goC: "Der Gast hat eine Antwort. Ansehen",
    incT: "Was dein Restaurant bekommen kann", inc: [["Website mit Speisekarte", "Fotos, Preise, Allergene und Filter. Einmal geändert, überall aktuell."], ["Online-Reservierung", "Gäste sehen nur Zeiten mit freiem Tisch und wählen ihren Platz."], ["Bestellungen ohne Vermittler", "Zur Abholung, Lieferung oder vom Tisch, direkt in deine Küche."], ["Hinweise per WhatsApp", "Reservierungen und Bestellungen kommen sofort an, annehmen mit einem Tippen."], ["Tischplan", "Wer kommt wann und sitzt wo, ganz ohne Notizbuch."], ["Küchenanzeige", "Jede Bestellung wandert von „neu“ zu „fertig“, und der Gast erfährt es."], ["Erinnerungen", "Eine Nachricht vor dem Besuch; sagt jemand ab, wird der Tisch frei."], ["Monatsbericht", "Reservierungen, beliebte Gerichte und Stoßzeiten für eine bessere Planung."]],
    webT: "Schau dich als Gast um", webS: "Sieh dir die Website in voller Größe an: Karte mit Filtern, die Bereiche des Restaurants und die Reservierung. Mit deinem Namen, deinen Gerichten und deinen Fotos.", webB: "Ganze Website öffnen", altM: "Angerichteter Teller auf einem Tisch mit Gläsern",
    howT: "So geht es los", how: [["Wir sprechen über deinen Alltag", "Du erzählst, wie Reservierungen und Bestellungen heute ankommen und was am meisten Zeit kostet."], ["Ich baue ein Beispiel mit deiner Marke", "Du siehst Karte, Tische und Nachrichten, bevor etwas online geht."], ["Wir verbinden und testen alles", "Wir machen Probereservierungen und -bestellungen, und dein Team lernt das System kennen."]],
    faqT: "Bevor es losgeht", faq: [["Lohnt sich das für ein kleines Café?", "Ja. Du kannst nur mit Karte und Reservierungen starten und Bestellungen oder Küche später ergänzen."], ["Kann ich jede Reservierung selbst entscheiden?", "Ja. Du legst fest, was automatisch bestätigt wird und was du von Hand annimmst."], ["Kosten WhatsApp-Nachrichten etwas?", "Für den automatischen Versand braucht es ein WhatsApp-Unternehmenskonto, und Meta kann einzelne Nachrichten berechnen. Das klären wir im Angebot."], ["Ersetzt es die Kasse?", "Nein. Es organisiert Reservierungen, Bestellungen und Nachrichten. Bezahlung und Belege bleiben in deiner Kasse."]],
    endT: "Bauen wir es für dein Restaurant?", endS: "Erzähl mir, was für ein Lokal du hast und wie Reservierungen und Bestellungen heute laufen. Du bekommst einen passenden Vorschlag.", foot: "Demo von RJ Studio, einer Marke von CAEX Groups. Beispielfotos von Unsplash.", back: "Zurück zum Portfolio"
  },
  en: {
    skip: "Go to the demo", langL: "Language", cta: "Request a quote", call: "Request a call", h1: "Tables book themselves. You run the kitchen.",
    lead: "Menu, bookings, orders and WhatsApp working together, for restaurants and cafés. Play the guest on the phone and watch it reach the restaurant.", tryL: "Try it", t1: "Book a table", t2: "Place an order", t3: "Sell out a dish",
    simL: "Interactive demo", swL: "Side of the demo", sideC: "Guest", sideR: "Restaurant", cliT: "The guest's phone", cliF: "Restaurant website on the guest's phone", resT: "Inside the restaurant", tabL: "Restaurant panel", note: "Fictitious restaurant, guests, prices and sales. No real messages are sent.",
    k: ["bookings today", "guests today", "open orders", "sales today"], tabs: { wa: "Inbox", bk: "Tables", ck: "Kitchen", mn: "Menu", au: "Automatic" },
    waH: "This is how it reaches the restaurant's WhatsApp. Tap “Accept” and the guest gets an answer right away.", newR: "New booking", newO: "New order", ok: "Accept", alt: "Suggest another time", no: "Decline", mins: "Accept, {m} min", full: "No table left at that time",
    st: { new: "To accept", alt: "Waiting for reply", ok: "Confirmed", come: "Definitely coming", no: "Cancelled", cook: "In the kitchen", ready: "Ready", done: "Delivered", noO: "Declined" }, tableW: "Table {t}", altW: "Suggested: {d}, {h}",
    lunch: "Lunch", dinner: "Dinner", seats: "seats {n}", rem: "Send this day's reminders", remH: "In the real version they go out by themselves, a few hours before.", noB: "No bookings for this service.",
    kc: ["To accept", "In the kitchen", "Ready"], toReady: "It's ready", toDone: "Delivered", noK: "Nothing right now.",
    mnH: "When a dish runs out, switch it off here: guests can't order it on the website any more.", offW: "Sold out", onW: "Available",
    au: [["Confirm bookings instantly", "If a table is free, the guest gets the confirmation without anyone lifting a finger."], ["Accept orders instantly", "They go straight to the kitchen, with a 25-minute wait."], ["Ask how it was", "Once an order is delivered, the guest gets one short question."]],
    logT: "What the system did", l: { start: "Today's bookings and kitchen prepared", resIn: "Booking from {name} received", ordIn: "Order from {name} received", resOk: "{name} has table {table}: confirmation sent", autoRes: "Automatic confirmation for {name}, table {table}", resAlt: "Another time suggested to {name}: {h}", resNo: "Reply sent to {name}", ordOk: "{name}'s order in the kitchen, {min} min", autoOrd: "{name}'s order accepted automatically", ordNo: "Reply sent to {name}", ready: "{name} told the order is ready", done: "{name}'s order delivered", rem: "Reminders sent: {c}", come: "{name} confirmed they're coming", gone: "{name} cancelled: table {table} is free again", off: "“{x}” sold out: no longer available to order", on: "“{x}” is back on the menu", rate: "Feedback from {name}: {x}", autoOn: "Rule switched on: {x}", autoOff: "Rule switched off: {x}" },
    goR: "It reached the restaurant. View", goC: "The guest has an answer. View",
    incT: "What your restaurant can have", inc: [["Website with your menu", "Photos, prices, allergens and filters. Change it once and it's up to date everywhere."], ["Online bookings", "Guests see only times with a free table and choose where to sit."], ["Orders with no middleman", "Pickup, delivery or from the table, straight to your kitchen."], ["WhatsApp alerts", "Bookings and orders arrive instantly, ready to accept with one tap."], ["Table plan", "Who's coming, when and where they sit, without a notebook."], ["Kitchen screen", "Each order moves from “new” to “ready”, and the guest is told."], ["Reminders", "A message before the visit; if someone cancels, the table opens up."], ["Monthly report", "Bookings, favourite dishes and busy hours, to plan better."]],
    webT: "Step in as a guest", webS: "See the website full size: the menu with filters, the corners of the restaurant and the booking. Picture it with your name, your dishes and your photos.", webB: "Open the full website", altM: "Plated dish on a table with glasses",
    howT: "How it gets started", how: [["We talk about your day", "You tell me how bookings and orders reach you today and what takes up the most time."], ["I prepare an example with your brand", "You see your menu, tables and messages before anything goes live."], ["We connect it and test it", "We make test bookings and orders, and your team learns to use it."]],
    faqT: "Before you start", faq: [["Does it work for a small café?", "Yes. You can start with just the menu and bookings, and add orders or the kitchen when you need them."], ["Can I decide on every booking myself?", "Yes. You choose what gets confirmed automatically and what you accept by hand."], ["Do WhatsApp messages cost anything?", "Automatic sending needs a WhatsApp business account, and Meta may charge for some messages. We go over it in your quote."], ["Does it replace the till?", "No. It organises bookings, orders and messages. Payments and receipts stay in your till."]],
    endT: "Shall we build it for your restaurant?", endS: "Tell me what kind of place you have and how you handle bookings and orders today. I'll reply with a proposal that fits.", foot: "Demo by RJ Studio, a CAEX Groups brand. Sample photos from Unsplash.", back: "Back to the portfolio"
  }
};
let L = MYL.lang(), tab = "wa", planDay = MYL.first, dinner = true, toastT;
const t = k => TX[L][k], M = () => MYL.tx[L], price = v => MYL.price(v, L), Up = s => s[0].toUpperCase() + s.slice(1);
const books = MYL.seeded(), off = new Set(), auto = [false, false, true], log = [];
const orders = [{ id: "o1", items: [["salmon", 1], ["tinto", 2]], total: 58, how: 0, name: "Nora", st: "cook", min: 20 }, { id: "o2", items: [["costillas", 2]], total: 98, how: 1, where: "Av. del Puerto 12", name: "Marcos", st: "ready", min: 30 }];
const inbox = [];
{ const d = MYL.first + 1, r = { id: "d1", day: d, h: "21:00", n: 4, zone: 1, name: "Diego", st: "new" }; books.push(r); inbox.push(r); }
const find = id => books.concat(orders).find(x => x.id === id);
const clock = () => new Date().toTimeString().slice(0, 5);

/* celular */
const fr = $("fr"); let ready = false; const queue = [];
const tell = m => { if (ready) fr.contentWindow.postMessage({ myl: 1, ...m }, "*"); else queue.push(m); };
const sync = () => tell({ t: "books", books });
/* solo quien usa el celular de la demo recibe mensajes; los clientes de muestra no */
const say = (r, key, p, acts) => { if (r.live) { tell({ t: "msg", key, p: { name: r.name, ...p }, acts, ref: r.id }); nudge("c"); } };
const note = (k, p = {}) => { log.unshift([clock(), k, p]); drawLog(); };

function drawLog() {
  $("log").innerHTML = log.slice(0, 3).map(([h, k, p]) => { const q = { ...p }; if (p.dish) q.x = M().dish[p.dish][0]; if (p.act) q.x = M().act[p.act]; if (p.rule != null) q.x = t("au")[p.rule][0]; return `<li><time>${h}</time><span>${esc(fill(t("l")[k], q))}</span></li>`; }).join("");
}
function drawText() {
  document.documentElement.lang = L;
  document.querySelectorAll("[data-i]").forEach(e => { e.textContent = t(e.dataset.i); });
  document.querySelectorAll("[data-al]").forEach(e => e.setAttribute("aria-label", t(e.dataset.al)));
  document.querySelectorAll("[data-alt]").forEach(e => { e.alt = t(e.dataset.alt); });
  fr.title = t("cliF");
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === L));
  $("inc").innerHTML = t("inc").map(([a, b]) => `<li><b>${a}</b><p>${b}</p></li>`).join("");
  $("how").innerHTML = t("how").map(([a, b]) => `<li><b>${a}</b><p>${b}</p></li>`).join("");
  $("faq").innerHTML = t("faq").map(([a, b]) => `<details><summary>${a}</summary><p>${b}</p></details>`).join("");
}
const st = r => { const k = r.items && r.st === "no" ? "noO" : r.st; return `<span class="st${r.st === "new" || r.st === "alt" ? " w" : r.st === "no" ? " x" : ""}">${t("st")[k]}</span>`; };
const op = (a, id, label, c = "") => `<button type="button" class="op ${c}" data-op="${a}" data-id="${id}">${label}</button>`;
function text(r) {
  const w = MYL.words(r, L);
  return esc(r.items ? `${w.list}\n${w.how} · ${w.tot}` : `${w.pp} · ${Up(w.d)}, ${r.h}\n${w.z}${r.table && r.st !== "alt" ? " · " + fill(t("tableW"), { t: r.table }) : ""}${r.st === "alt" ? "\n" + fill(t("altW"), { d: MYL.day(r.alt.day, L), h: r.alt.h }) : ""}`);
}
function card(r) {
  const canSeat = r.items || r.st !== "new" || MYL.free(books, r.day, r.h, r.n, r.zone);
  const ops = r.st !== "new" ? "" : r.items ? op("ok", r.id, fill(t("mins"), { m: 25 }), "ok") + op("ok40", r.id, "40 min") + op("no", r.id, t("no"), "pl") : (canSeat ? op("ok", r.id, t("ok"), "ok") : "") + op("alt", r.id, t("alt")) + op("no", r.id, t("no"), "pl");
  return `<article class="card${r.st === "new" ? " new" : ""}"><div class="h"><b>${esc(r.name)}</b>${st(r)}</div><p>${r.st === "new" ? `<strong>${t(r.items ? "newO" : "newR")}</strong>\n` : ""}${text(r)}${canSeat ? "" : "\n" + t("full")}</p>${ops ? `<div class="ops">${ops}</div>` : ""}</article>`;
}
const VIEW = {
  wa: () => `<p class="hint">${t("waH")}</p>` + inbox.map(card).join(""),
  bk: () => {
    const now = books.filter(b => b.day === planDay && b.table && b.st !== "no" && (MYL.min(b.h) > 1020) === dinner).sort((a, b) => MYL.min(a.h) - MYL.min(b.h));
    const zone = z => `<div class="zone"><h3>${M().zones[z]}</h3><div class="tb">${MYL.tables.filter(x => x[2] === z).map(([id, n]) => { const b = now.find(y => y.table === id); return `<div class="t${b ? b.live ? " me" : " on" : ""}"><b>${id}</b>${b ? `<span>${esc(b.name)}</span><span>${b.h}</span>` : `<span>${fill(t("seats"), { n })}</span>`}</div>`; }).join("")}</div></div>`;
    return `<div class="chips">${[0, 1, 2, 3, 4, 5, 6].map(i => `<button type="button" class="chip d" data-day="${i}" aria-pressed="${i === planDay}">${MYL.day(i, L, "short")}</button>`).join("")}</div><div class="chips"><button type="button" class="chip" data-meal="0" aria-pressed="${!dinner}">${t("lunch")}</button><button type="button" class="chip" data-meal="1" aria-pressed="${dinner}">${t("dinner")}</button></div><div class="plan">${zone(0)}${zone(1)}${zone(2)}</div>` +
      (now.length ? `<button type="button" class="op ok wide" data-rem>${t("rem")}</button><p class="hint">${t("remH")}</p>` + now.map(b => `<div class="li"><b>${b.h}</b><span>${esc(b.name)}<small>${b.n} ${M().ppl[b.n > 1 ? 1 : 0]} · ${fill(t("tableW"), { t: b.table })}</small></span>${st(b)}</div>`).join("") : `<p class="hint">${t("noB")}</p>`);
  },
  ck: () => `<div class="kan">${["new", "cook", "ready"].map((s, i) => { const l = orders.filter(o => o.st === s); return `<section><h3>${t("kc")[i]} (${l.length})</h3>${l.map(o => `<article class="card${s === "new" ? " new" : ""}"><div class="h"><b>${esc(o.name)}</b></div><p>${text(o)}</p><div class="ops">${s === "new" ? op("ok", o.id, fill(t("mins"), { m: 25 }), "ok") : s === "cook" ? op("ready", o.id, t("toReady"), "ok") : op("done", o.id, t("toDone"), "ok")}</div></article>`).join("") || `<p class="no">${t("noK")}</p>`}</section>`; }).join("")}</div>`,
  mn: () => `<p class="hint">${t("mnH")}</p>` + MYL.menu.map(([id, , p]) => `<button type="button" class="tog" role="switch" aria-checked="${!off.has(id)}" data-off="${id}"><img src="web/img/${id}.webp" width="900" height="1000" alt="" loading="lazy"><span><b>${M().dish[id][0]}</b><small>${price(p)} · ${t(off.has(id) ? "offW" : "onW")}</small></span><i></i></button>`).join(""),
  au: () => t("au").map(([a, b], i) => `<button type="button" class="tog a" role="switch" aria-checked="${auto[i]}" data-auto="${i}"><span><b>${a}</b><small>${b}</small></span><i></i></button>`).join("")
};
function draw() {
  const today = books.filter(b => b.day === 0 && b.table && b.st !== "no"), wait = inbox.filter(r => r.st === "new").length, a = document.activeElement?.dataset || {};
  const sales = orders.filter(o => ["cook", "ready", "done"].includes(o.st)).reduce((s, o) => s + o.total, 0);
  $("kpi").innerHTML = [today.length, today.reduce((s, b) => s + b.n, 0), orders.filter(o => ["new", "cook", "ready"].includes(o.st)).length, new Intl.NumberFormat(L, { style: "currency", currency: L === "es" ? "USD" : "EUR", currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 }).format(sales)].map((v, i) => `<div><dt>${t("k")[i]}</dt><dd>${v}</dd></div>`).join("");
  $("tabs").innerHTML = Object.entries(t("tabs")).map(([k, v]) => `<button type="button" role="tab" id="tab-${k}" aria-controls="body" aria-selected="${k === tab}" tabindex="${k === tab ? 0 : -1}" data-tab="${k}">${v}${k === "wa" && wait ? `<span class="n">${wait}</span>` : ""}</button>`).join("");
  $("body").innerHTML = VIEW[tab](); $("body").setAttribute("aria-labelledby", "tab-" + tab);
  /* devuelve el foco al mismo control después de redibujar */
  const k = ["tab", "day", "meal", "off", "auto", "id"].find(x => x in a);
  if (k) (document.querySelector(`.panel [data-${k}="${a[k]}"]`) || $("body")).focus({ preventScroll: true }); else if ("rem" in a) $("body").focus({ preventScroll: true });
}
const side = () => $("duo").dataset.side;
const small = () => matchMedia("(max-width:860px)").matches;
function setSide(s) {
  $("duo").dataset.side = s; $("toast").hidden = true;
  document.querySelectorAll(".sw [data-side]").forEach(b => { const on = b.dataset.side === s; b.setAttribute("aria-pressed", on); if (on) b.querySelector(".n").hidden = true; });
}
/* en el celular solo se ve un lado: avisa cuando pasa algo en el otro */
function nudge(s) {
  if (!small() || side() === s) return;
  const n = document.querySelector(`.sw [data-side=${s}] .n`); n.hidden = false; n.textContent = "1";
  const b = $("toast"); b.textContent = t(s === "r" ? "goR" : "goC"); b.dataset.side = s; b.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { b.hidden = true; }, 9000);
}

const DO = {
  ok(r, min = 25, byRule) {
    if (r.items) { r.st = "cook"; r.min = min; note(byRule ? "autoOrd" : "ordOk", { name: r.name, min }); say(r, "ordOk", { min }); return; }
    const tb = MYL.free(books, r.day, r.h, r.n, r.zone); if (!tb) return;
    r.table = tb[0]; r.st = "ok"; planDay = r.day; dinner = MYL.min(r.h) > 1020;
    note(byRule ? "autoRes" : "resOk", r); say(r, "resOk", { n: r.n, day: r.day, h: r.h, zone: r.zone, table: r.table }); sync();
  },
  ok40(r) { DO.ok(r, 40); },
  alt(r) {
    const all = [0, 1, 2, 3, 4, 5, 6].filter(d => d >= r.day).flatMap(d => MYL.slots.map(h => ({ day: d, h }))).filter(x => !(x.day === r.day && x.h === r.h) && MYL.open(x.day, x.h) && MYL.free(books, x.day, x.h, r.n, r.zone));
    const same = all.filter(x => x.day === r.day).sort((a, b) => Math.abs(MYL.min(a.h) - MYL.min(r.h)) - Math.abs(MYL.min(b.h) - MYL.min(r.h)));
    const x = same[0] || all[0]; if (!x) return DO.no(r);
    r.alt = x; r.st = "alt"; note("resAlt", { name: r.name, h: x.h }); say(r, "resAlt", { h0: r.h, day: x.day, h: x.h }, ["yes", "no"]);
    if (!r.live) setTimeout(() => { ACT.yes(r); draw(); }, 2500);
  },
  no(r) { r.st = "no"; note(r.items ? "ordNo" : "resNo", r); say(r, r.items ? "ordNo" : "resNo", {}); },
  ready(r) { r.st = "ready"; note("ready", r); say(r, "ordReady" + r.how, {}); },
  done(r) { r.st = "done"; note("done", r); if (auto[2]) say(r, "ask", {}, ["good", "mid", "bad"]); }
};
/* respuestas del cliente a los botones del chat */
const ACT = {
  yes(r) { r.day = r.alt.day; r.h = r.alt.h; if (MYL.free(books, r.day, r.h, r.n, r.zone)) DO.ok(r); else DO.alt(r); },
  no(r) { r.st = "no"; note("resNo", r); say(r, "resBye", {}); },
  come(r) { if (r.st === "no") return; r.st = "come"; note("come", r); say(r, "remOk", { table: r.table }); },
  cancel(r) { if (r.st === "no") return; r.st = "no"; note("gone", r); say(r, "remNo", {}); sync(); }
};
function remind() {
  const l = books.filter(b => b.day === planDay && b.st === "ok" && (MYL.min(b.h) > 1020) === dinner);
  note("rem", { c: l.length });
  l.forEach((b, i) => { if (b.live) say(b, "remind", { day: b.day, h: b.h }, ["come", "cancel"]); else setTimeout(() => { if (b.st === "ok") { b.st = "come"; draw(); } }, 900 + i * 500); });
}

document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.lang) { L = d.lang; try { localStorage.setItem("rjLang", L); } catch { /* sin almacenamiento */ } drawText(); drawLog(); draw(); tell({ t: "lang", lang: L }); }
  else if (d.go) {
    if (d.go === "off") { tab = "mn"; draw(); setSide("r"); } else { setSide("c"); tell(d.go === "book" ? { t: "open", id: "book" } : { t: "open", id: "menu" }); }
    $("demo").scrollIntoView();
  }
  else if (d.side) { setSide(d.side); if (d.side === "r" && inbox.some(r => r.st === "new")) { tab = "wa"; draw(); } if (d.side === "c" && b.id === "toast") tell({ t: "open", id: "chat" }); }
  else if (d.tab) { tab = d.tab; draw(); $("body").scrollTop = 0; }
  else if (d.op) { DO[d.op](find(d.id)); draw(); }
  else if (d.day) { planDay = +d.day; draw(); }
  else if (d.meal) { dinner = d.meal === "1"; draw(); }
  else if ("rem" in d) { remind(); draw(); }
  else if (d.off) { const was = off.delete(d.off); if (!was) off.add(d.off); note(was ? "on" : "off", { dish: d.off }); tell({ t: "off", off: [...off] }); draw(); }
  else if (d.auto) { auto[d.auto] = !auto[d.auto]; note(auto[d.auto] ? "autoOn" : "autoOff", { rule: +d.auto }); draw(); }
});
$("tabs").addEventListener("keydown", e => {
  const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!by) return;
  const k = Object.keys(VIEW); tab = k[(k.indexOf(tab) + by + k.length) % k.length]; draw(); $("tab-" + tab).focus();
});
addEventListener("message", e => {
  const m = e.data; if (e.source !== fr.contentWindow || !m || m.myl !== 1) return;
  if (m.t === "lista") { ready = true; tell({ t: "hola", lang: L }); sync(); tell({ t: "off", off: [...off] }); queue.splice(0).forEach(tell); return; }
  if (m.t === "res" || m.t === "ord") {
    const r = { ...m.d, id: m.id, st: "new", live: true, table: undefined }; (m.t === "res" ? books : orders).push(r); inbox.unshift(r); tab = "wa";
    note(m.t === "res" ? "resIn" : "ordIn", r); nudge("r"); draw(); $("body").scrollTop = 0;
    if (auto[m.t === "res" ? 0 : 1]) setTimeout(() => { if (r.st === "new") { DO.ok(r, 25, true); draw(); } }, 1300);
  }
  if (m.t === "act") {
    const r = find(m.ref); if (!r) return;
    if (ACT[m.a]) ACT[m.a](r); else { note("rate", { name: r.name, act: m.a }); say(r, "thanks", {}); }
    draw();
  }
});
drawText(); note("start"); draw(); tell({ t: "off", off: [] });
/* si el celular cargó antes que este archivo, se le pide que vuelva a saludar */
fr.contentWindow.postMessage({ myl: 1, t: "ping" }, "*");
