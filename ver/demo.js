"use strict";
/* Pinta la demo de un negocio. Los datos llegan por el enlace (#…), por el archivo descargado (window.DEMO_CFG) o por el generador (mensaje).
   Todo ocurre en el navegador: no se guarda ni se envía nada. */
{
const TX = {
  es: {
    skip: "Ir a la carta", note: "Propuesta de RJ Studio. No es la web oficial.", noteA: "Ver lo que recibe el negocio", langL: "Idioma", navL: "Principal", dockL: "Accesos rápidos", carta: "Carta", lugar: "El lugar", visita: "Visítanos", msgs: "Mensajes", cart: "Tu pedido", cartS: "Pedido", bookS: "Reservar", book: "Reservar mesa", ordNow: "Hacer un pedido", check: "Ver disponibilidad", close: "Cerrar",
    menuT: "La carta", catL: "Secciones de la carta", allC: "Todo", add: "Añadir", addL: "Añadir {x}", off: "Agotado hoy", fine: "Platos, precios y fotos de ejemplo. Aquí irá la carta real de {n}.",
    placeT: "Elige tu rincón", zones: ["Terraza", "Salón"], zs: ["Al aire libre", "En el interior"], fineP: "Fotos de ejemplo. Aquí irán las de tu local.", visitT: "Te guardamos sitio", visitS: "Reserva en un minuto y recibe la confirmación por WhatsApp.", hoursT: "Horario", addrT: "Dirección", tel: "Abrir los mensajes",
    foot: "Ejemplo creado por RJ Studio para {n}. Las reservas, los pedidos y los mensajes son simulados: no se guarda ni se envía nada. Fotos de muestra de Unsplash.",
    bookT: "Reserva tu mesa", ppl: "Personas", day: "Día", hour: "Hora", zone: "¿Dónde te gusta más?", name: "¿A nombre de quién?", nameP: "Por ejemplo, Ana", nameE: "Escribe un nombre.", hourE: "Elige una de las horas libres.", bookGo: "Confirmar reserva", less: "Menos", more: "Más",
    empty: "Todavía no has elegido nada.", how: ["Recoger", "A domicilio", "En la mesa"], howL: "¿Cómo lo quieres?", tab: "Número de mesa", adr: "Dirección de entrega", adrP: "Una dirección inventada sirve", whereE: "Completa este dato.", total: "Total", order: "Enviar pedido",
    sim: "WhatsApp simulado", quiet: "Aquí llegarán los mensajes del negocio cuando reserves o hagas un pedido.", wait: "Ahora ponte del otro lado y acepta la solicitud.", waitB: "Ver lo que recibe el negocio",
    pers: ["persona", "personas"], rel: ["hoy", "mañana"],
    ownT: "Así te llega a ti", ownS: "Vista del negocio, simulada", kp: ["reservas hoy", "personas hoy", "por aceptar"], none: "Aún no hay solicitudes nuevas. Haz una reserva o un pedido como cliente y aparecerá aquí.", tryB: "Reservar como cliente", newR: "Reserva nueva", newO: "Pedido nuevo", ok: "Aceptar", alt: "Proponer otra hora", no: "Rechazar", rdy: "Está listo", dlv: "Entregado", st: { new: "Por aceptar", ok: "Confirmada", okO: "En cocina", rdy: "Listo", dlv: "Entregado", no: "Rechazada", alt: "Otra hora propuesta" }, auto: ["Confirmar al instante", "El cliente recibe la respuesta sin que nadie toque nada."], soldT: "¿Se acabó un plato?", soldS: "Apágalo aquí y deja de poder pedirse en la web.", seeC: "Ver la respuesta que recibió el cliente",
    m: { resOut: "Hola, quisiera reservar una mesa:\n{pp}, {d} a las {h}\n{z}\nA nombre de {name}", resOk: "¡Mesa confirmada, {name}!\n{pp}, {d} a las {h}\n{z}\n\nTe la recordamos antes de venir.", resNo: "Hola, {name}. Lo sentimos, a esa hora no podemos recibirte. ¿Pruebas con otro día?", resAlt: "Hola, {name}. A las {h} no podemos recibirte, pero tenemos mesa a las {h2}. ¿Te sirve?", ordOut: "Hola, quisiera pedir:\n{list}\n\n{how}\nTotal: {tot}\nA nombre de {name}", ordOk: "¡Pedido aceptado, {name}!\nEstará listo en unos 25 minutos.", ordNo: "Hola, {name}. Ahora mismo no podemos preparar tu pedido. Disculpa las molestias.", rdy0: "{name}, tu pedido está listo. Ya puedes pasar a recogerlo.", rdy1: "{name}, tu pedido va en camino.", rdy2: "{name}, tu pedido ya va a la mesa.", ask: "¡Gracias por elegirnos, {name}! ¿Qué tal estuvo todo?", yes: "Sí, me sirve", nope: "No, gracias", good: "Muy rico", bad: "Puede mejorar", bye: "Entendido. Cuando quieras, aquí estamos.", thx: "Gracias por contárnoslo. ¡Hasta pronto!" },
    propT: "¿La quieres para {n}?", propS: "Esto es solo un ejemplo. La versión real lleva tu carta, tus fotos y tus horarios, y no se publica nada sin tu aprobación.", propB: "Hablar con RJ Studio", propC: "Ver más trabajos", wa: "Hola, vi el ejemplo de web para {n} y me gustaría saber más.",
    pide: "Este enlace está incompleto", pideS: "Pide de nuevo el enlace a quien te lo envió. Mientras tanto, puedes ver nuestros trabajos.", pideB: "Ver RJ Studio"
  },
  de: {
    skip: "Zur Speisekarte", note: "Vorschlag von RJ Studio. Nicht die offizielle Website.", noteA: "Ansicht des Lokals", langL: "Sprache", navL: "Hauptmenü", dockL: "Schnellzugriff", carta: "Karte", lugar: "Das Lokal", visita: "Besuch", msgs: "Nachrichten", cart: "Deine Bestellung", cartS: "Bestellung", bookS: "Reservieren", book: "Tisch reservieren", ordNow: "Bestellen", check: "Verfügbarkeit prüfen", close: "Schließen",
    menuT: "Speisekarte", catL: "Bereiche der Karte", allC: "Alles", add: "Hinzufügen", addL: "{x} hinzufügen", off: "Heute aus", fine: "Gerichte, Preise und Fotos sind Beispiele. Hier kommt die echte Karte von {n} hin.",
    placeT: "Wähle deinen Platz", zones: ["Terrasse", "Gastraum"], zs: ["Im Freien", "Drinnen"], fineP: "Beispielfotos. Hier kommen die Fotos deines Lokals hin.", visitT: "Dein Platz ist reserviert", visitS: "Reserviere in einer Minute und erhalte die Bestätigung per WhatsApp.", hoursT: "Öffnungszeiten", addrT: "Adresse", tel: "Nachrichten öffnen",
    foot: "Beispiel von RJ Studio für {n}. Reservierungen, Bestellungen und Nachrichten sind simuliert: Es wird nichts gespeichert oder gesendet. Beispielfotos von Unsplash.",
    bookT: "Tisch reservieren", ppl: "Personen", day: "Tag", hour: "Uhrzeit", zone: "Wo sitzt du am liebsten?", name: "Auf welchen Namen?", nameP: "Zum Beispiel Ana", nameE: "Bitte einen Namen eingeben.", hourE: "Wähle eine freie Uhrzeit.", bookGo: "Reservierung bestätigen", less: "Weniger", more: "Mehr",
    empty: "Du hast noch nichts ausgewählt.", how: ["Abholung", "Lieferung", "Am Tisch"], howL: "Wie möchtest du es?", tab: "Tischnummer", adr: "Lieferadresse", adrP: "Eine erfundene Adresse genügt", whereE: "Bitte ausfüllen.", total: "Summe", order: "Bestellung senden",
    sim: "Simuliertes WhatsApp", quiet: "Hier erscheinen die Nachrichten des Lokals, sobald du reservierst oder bestellst.", wait: "Wechsle jetzt die Seite und nimm die Anfrage an.", waitB: "Ansicht des Lokals öffnen",
    pers: ["Person", "Personen"], rel: ["heute", "morgen"],
    ownT: "So kommt es bei dir an", ownS: "Ansicht des Lokals, simuliert", kp: ["Reservierungen heute", "Gäste heute", "offen"], none: "Noch keine neuen Anfragen. Reserviere oder bestelle als Gast, dann erscheint es hier.", tryB: "Als Gast reservieren", newR: "Neue Reservierung", newO: "Neue Bestellung", ok: "Annehmen", alt: "Andere Uhrzeit", no: "Ablehnen", rdy: "Ist fertig", dlv: "Übergeben", st: { new: "Offen", ok: "Bestätigt", okO: "In der Küche", rdy: "Fertig", dlv: "Übergeben", no: "Abgelehnt", alt: "Andere Uhrzeit vorgeschlagen" }, auto: ["Sofort bestätigen", "Der Gast bekommt die Antwort, ohne dass jemand etwas tun muss."], soldT: "Ist ein Gericht aus?", soldS: "Schalte es hier ab, dann kann es online niemand mehr bestellen.", seeC: "Antwort ansehen, die der Gast bekam",
    m: { resOut: "Hallo, ich möchte einen Tisch reservieren:\n{pp}, {d} um {h} Uhr\n{z}\nAuf den Namen {name}", resOk: "Tisch bestätigt, {name}!\n{pp}, {d} um {h} Uhr\n{z}\n\nWir erinnern dich vorher daran.", resNo: "Hallo {name}, um diese Zeit können wir dich leider nicht empfangen. Passt ein anderer Tag?", resAlt: "Hallo {name}, um {h} Uhr geht es leider nicht, aber um {h2} Uhr ist ein Tisch frei. Passt das?", ordOut: "Hallo, ich möchte bestellen:\n{list}\n\n{how}\nSumme: {tot}\nAuf den Namen {name}", ordOk: "Bestellung angenommen, {name}!\nFertig in etwa 25 Minuten.", ordNo: "Hallo {name}, wir können deine Bestellung gerade leider nicht zubereiten.", rdy0: "{name}, deine Bestellung ist fertig. Du kannst sie abholen.", rdy1: "{name}, deine Bestellung ist unterwegs.", rdy2: "{name}, deine Bestellung kommt an den Tisch.", ask: "Danke für deinen Besuch, {name}! Wie war alles?", yes: "Ja, passt", nope: "Nein, danke", good: "Sehr lecker", bad: "Ausbaufähig", bye: "Alles klar. Wir freuen uns auf ein anderes Mal.", thx: "Danke für deine Rückmeldung. Bis bald!" },
    propT: "So etwas für {n}?", propS: "Das ist nur ein Beispiel. Die echte Version zeigt deine Karte, deine Fotos und deine Zeiten, und nichts geht ohne deine Freigabe online.", propB: "Mit RJ Studio sprechen", propC: "Weitere Arbeiten ansehen", wa: "Hallo, ich habe das Website-Beispiel für {n} gesehen und möchte mehr erfahren.",
    pide: "Dieser Link ist unvollständig", pideS: "Bitte lass dir den Link noch einmal schicken. In der Zwischenzeit kannst du unsere Arbeiten ansehen.", pideB: "RJ Studio ansehen"
  },
  en: {
    skip: "Go to the menu", note: "A proposal by RJ Studio. Not the official website.", noteA: "See the owner's side", langL: "Language", navL: "Main", dockL: "Quick access", carta: "Menu", lugar: "The place", visita: "Visit us", msgs: "Messages", cart: "Your order", cartS: "Order", bookS: "Book", book: "Book a table", ordNow: "Place an order", check: "Check availability", close: "Close",
    menuT: "The menu", catL: "Menu sections", allC: "All", add: "Add", addL: "Add {x}", off: "Sold out today", fine: "Sample dishes, prices and photos. The real menu of {n} goes here.",
    placeT: "Pick your spot", zones: ["Terrace", "Dining room"], zs: ["Outdoors", "Indoors"], fineP: "Sample photos. Pictures of your place go here.", visitT: "We'll save you a seat", visitS: "Book in a minute and get your confirmation on WhatsApp.", hoursT: "Opening hours", addrT: "Address", tel: "Open messages",
    foot: "Example made by RJ Studio for {n}. Bookings, orders and messages are simulated: nothing is saved or sent. Sample photos from Unsplash.",
    bookT: "Book your table", ppl: "People", day: "Day", hour: "Time", zone: "Where would you like to sit?", name: "What name is it under?", nameP: "For example, Ana", nameE: "Enter a name.", hourE: "Choose one of the free times.", bookGo: "Confirm booking", less: "Fewer", more: "More",
    empty: "You haven't chosen anything yet.", how: ["Pickup", "Delivery", "At the table"], howL: "How would you like it?", tab: "Table number", adr: "Delivery address", adrP: "A made-up address is fine", whereE: "Please fill this in.", total: "Total", order: "Send order",
    sim: "Simulated WhatsApp", quiet: "The restaurant's messages will appear here once you book or order.", wait: "Now switch sides and accept the request.", waitB: "See the owner's side",
    pers: ["person", "people"], rel: ["today", "tomorrow"],
    ownT: "How it reaches you", ownS: "Owner's view, simulated", kp: ["bookings today", "guests today", "to accept"], none: "No new requests yet. Book or order as a guest and it will appear here.", tryB: "Book as a guest", newR: "New booking", newO: "New order", ok: "Accept", alt: "Suggest another time", no: "Decline", rdy: "It's ready", dlv: "Delivered", st: { new: "To accept", ok: "Confirmed", okO: "In the kitchen", rdy: "Ready", dlv: "Delivered", no: "Declined", alt: "Another time suggested" }, auto: ["Confirm instantly", "The guest gets the reply without anyone lifting a finger."], soldT: "Run out of a dish?", soldS: "Switch it off here and nobody can order it online.", seeC: "See the reply the guest received",
    m: { resOut: "Hi, I'd like to book a table:\n{pp}, {d} at {h}\n{z}\nUnder the name {name}", resOk: "Table confirmed, {name}!\n{pp}, {d} at {h}\n{z}\n\nWe'll remind you before you come.", resNo: "Hi {name}, sorry, we can't host you at that time. Would another day work?", resAlt: "Hi {name}, we can't host you at {h}, but we have a table at {h2}. Does that work?", ordOut: "Hi, I'd like to order:\n{list}\n\n{how}\nTotal: {tot}\nUnder the name {name}", ordOk: "Order accepted, {name}!\nReady in about 25 minutes.", ordNo: "Hi {name}, we can't prepare your order right now. Sorry about that.", rdy0: "{name}, your order is ready to pick up.", rdy1: "{name}, your order is on its way.", rdy2: "{name}, your order is coming to your table.", ask: "Thanks for choosing us, {name}! How was everything?", yes: "Yes, that works", nope: "No, thanks", good: "Delicious", bad: "Could be better", bye: "Understood. We're here whenever you like.", thx: "Thanks for telling us. See you soon!" },
    propT: "Want this for {n}?", propS: "This is only an example. The real version has your menu, your photos and your hours, and nothing goes live without your approval.", propB: "Talk to RJ Studio", propC: "See more work", wa: "Hi, I saw the example website for {n} and would like to know more.",
    pide: "This link is incomplete", pideS: "Please ask for the link again. In the meantime, you can see our work.", pideB: "See RJ Studio"
  }
};
const RJ = "https://robertojtm2015-sys.github.io/rj-studio/", HORAS = ["12:30", "13:00", "13:30", "14:00", "19:00", "19:30", "20:00", "20:30"];
const $ = id => document.getElementById(id), esc = DEMO.esc, fill = (s, p) => s.replace(/\{(\w+)\}/g, (_, k) => p[k] ?? "");
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const IC = { chat: svg("M4 19.500 5.300 15A8 8 0 1 1 9 18.600Z"), cart: svg("M5 9h14l-1.200 10.500H6.200ZM9 9V7a3 3 0 0 1 6 0v2"), menu: svg("M7 3v7a2.500 2.500 0 0 0 5 0V3M9.500 12.500V21M17 21V3c-2.500 1.500-3.500 4.500-3.500 8.500H17"), cal: svg("M5 5h14v15H5ZM5 10h14M8.500 3v4M15.500 3v4"), pin: svg("M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21ZM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z") };

let C, F = {}, S, L = "es", cat = "", cart = {}, chat = [], seen = 0, off = new Set(), reqs = [], auto = false, seq = 0, pushT;
const bk = { n: 2, day: 0, h: "", zone: 0, name: "" }, od = { how: 0, where: "", name: "" };
const t = k => TX[L][k], tn = k => esc(fill(t(k), { n: C.n || "…" })), price = v => DEMO.precio(v, C.m, L);
/* foto propia si la hay; si no, la de muestra */
const foto = (own, id) => esc(F[own] || (window.DEMO_FOTOS?.[id] ?? `fotos/${id}.webp`));
const plato = i => { const p = S.platos[i], own = C.d?.[i] || [], tx = p[3 + ["es", "de", "en"].indexOf(L)]; return { i, cat: p[1], img: foto("d" + i, p[0]), n: own[0] || tx[0], d: own[0] ? own[1] || "" : own[1] || tx[1], p: own[2] ?? p[2] }; };
const platos = () => S.platos.map((_, i) => i).filter(i => !C.x?.includes(i)).map(plato);
const mono = () => `<span class="mono" aria-hidden="true">${F.logo ? `<img src="${esc(F.logo)}" alt="">` : esc((C.n || "?")[0].toUpperCase())}</span>`;
const dia = (i, w) => i < 2 ? t("rel")[i] : (() => { const d = new Date(); d.setDate(d.getDate() + i); return new Intl.DateTimeFormat(L, w ? { weekday: "long", day: "numeric", month: "long" } : { weekday: "short", day: "numeric" }).format(d); })();
const pp = n => `${n} ${t("pers")[n > 1 ? 1 : 0]}`;
/* horas ocupadas de muestra, siempre las mismas para cada día */
const libre = (h, d = bk.day) => { const i = HORAS.indexOf(h), now = new Date(); return (i * 3 + d * 5) % 7 !== 0 && (d > 0 || +h.slice(0, 2) * 60 + +h.slice(3) > now.getHours() * 60 + now.getMinutes() + 20); };
const primer = () => HORAS.some(h => libre(h, 0)) ? 0 : 1;
const jump = id => scrollTo({ top: id === "inicio" ? 0 : $(id).getBoundingClientRect().top + scrollY - 60, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });

function pinta() {
  const r = document.documentElement, color = C.k || S.color, letra = LETRAS[C.f || S.letra], n = C.n || "…";
  r.lang = L; r.classList.toggle("claro", (C.b || S.fondo) === "c");
  const largo = Math.max(...n.split(/\s+/).map(w => w.length), n.length / 2.4), anc = letra[0] === "Anton" ? 1.35 : 1;
  Object.entries({ "--nr": S.noche, "--wine": color, "--on": DEMO.sobre(color), "--tit": letra[0], "--tw": letra[1], "--h1": Math.min(12, 78 / largo * anc) + "vw", "--h1m": Math.min(21, 138 / largo * anc) + "vw" }).forEach(([k, v]) => r.style.setProperty(k, v));
  document.title = `${n} | ${t("note")}`;
  const wm = `${F.logo ? `<img src="${esc(F.logo)}" alt="">` : ""}<span>${esc(n)}</span>`, contacto = C.w ? `https://wa.me/${C.w}?text=${encodeURIComponent(fill(t("wa"), { n }))}` : RJ + "#contacto";
  $("app").innerHTML = `
<aside class="note" aria-label="RJ Studio"><div class="wrap"><p><span>${t("note")}</span> <button type="button" class="lnk" data-open="own">${t("noteA")}</button></p><div class="langs" role="group" aria-label="${t("langL")}">${["es", "de", "en"].map(l => `<button type="button" data-lang="${l}" aria-pressed="${l === L}">${l.toUpperCase()}</button>`).join("")}</div></div></aside>
<header><div class="wrap bar"><a class="wm" href="#inicio">${wm}</a>
  <nav aria-label="${t("navL")}"><a href="#carta">${t("carta")}</a><a href="#lugar">${t("lugar")}</a><a href="#visita">${t("visita")}</a></nav>
  <button type="button" class="ico" data-open="chat" aria-label="${t("msgs")}">${IC.chat}<span>${t("msgs")}</span><i class="n" hidden></i></button><button type="button" class="ico" data-open="cart" aria-label="${t("cart")}">${IC.cart}<span>${t("cart")}</span><i class="n" hidden></i></button>
  <button type="button" class="btn hot top" data-open="book"><span class="lg">${t("book")}</span><span class="xs">${t("bookS")}</span></button></div></header>
<main>
  <section class="hero" id="inicio"><picture><img src="${foto("cover", S.portada)}" alt=""></picture><div class="wrap"><h1>${esc(n)}</h1><p class="lead">${esc(C.t || S.lema[L])}</p>
    <div class="acts"><button type="button" class="btn hot" data-open="book">${t("book")}</button><a class="btn ghost" href="#carta">${t("ordNow")}</a></div>${C.c || C.a ? `<p class="donde">${IC.pin}<span>${esc(C.a || C.c)}</span></p>` : ""}</div></section>
  <section class="quick" aria-label="${t("book")}"><div class="wrap" id="quick"></div></section>
  <section class="menu" id="carta"><div class="wrap"><h2>${t("menuT")}</h2><div class="cats" id="cats" role="group" aria-label="${t("catL")}"></div><div id="list"></div><p class="fine">${tn("fine")}</p></div></section>
  <section class="fire"><img src="${foto("fire", S.fuego)}" width="1600" height="1200" alt="" loading="lazy"><div class="wrap"><h2>${S.frase[L]}</h2></div></section>
  <section class="place" id="lugar"><div class="wrap"><h2>${t("placeT")}</h2><ul>${t("zones").map((z, i) => `<li><img src="${foto("p" + i, S.sitios[i])}" width="900" height="900" alt="" loading="lazy"><b>${z}</b><p>${t("zs")[i]}</p><button type="button" class="add" data-zone="${i}" aria-label="${t("bookS")}: ${z}">${t("bookS")}</button></li>`).join("")}</ul>${F.p0 && F.p1 ? "" : `<p class="fine">${t("fineP")}</p>`}</div></section>
  <section class="visit" id="visita"><img src="${platos().at(-2)?.img || platos()[0].img}" width="900" height="900" alt="" loading="lazy"><div><h2>${t("visitT")}</h2><p>${t("visitS")}</p><button type="button" class="btn white" data-open="book">${t("book")}</button>
    <dl>${C.h ? `<div><dt>${t("hoursT")}</dt><dd>${esc(C.h)}</dd></div>` : ""}${C.a || C.c ? `<div><dt>${t("addrT")}</dt><dd>${esc([C.a, C.c].filter(Boolean).join(", "))}</dd></div>` : ""}<div><dt>WhatsApp</dt><dd><button type="button" class="lnk" data-open="chat">${t("tel")}</button></dd></div></dl></div></section>
  <section class="prop"><div class="wrap"><h2>${tn("propT")}</h2><p>${t("propS")}</p><div class="acts"><a class="btn hot" href="${esc(contacto)}" target="_blank" rel="noopener">${t("propB")}</a><a class="btn ghost" href="${RJ}" target="_blank" rel="noopener">${t("propC")}</a></div></div></section>
</main>
<footer><div class="wrap"><span>${tn("foot")}</span></div></footer>
<nav class="dock" aria-label="${t("dockL")}"><a href="#carta">${IC.menu}<span>${t("carta")}</span></a><button type="button" data-open="book">${IC.cal}<span>${t("bookS")}</span></button><button type="button" data-open="cart">${IC.cart}<span>${t("cartS")}</span><i class="n" hidden></i></button><button type="button" data-open="chat">${IC.chat}<span>${t("msgs")}</span><i class="n" hidden></i></button></nav>
<dialog id="book" aria-labelledby="bookT"><form id="bookF" novalidate><div class="dh"><h2 id="bookT" tabindex="-1" autofocus>${t("bookT")}</h2>${equis()}</div><div class="db" id="bookB"></div><div class="df"><p class="pick" id="pick" aria-live="polite"></p><button type="submit" class="btn hot">${t("bookGo")}</button></div></form></dialog>
<dialog id="cart" aria-labelledby="cartT"><form id="cartF" novalidate><div class="dh"><h2 id="cartT" tabindex="-1" autofocus>${t("cart")}</h2>${equis()}</div><div class="db" id="cartB"></div><div class="df" id="cartD"><button type="submit" class="btn hot" id="cartGo"></button></div></form></dialog>
<dialog id="chat" aria-labelledby="chatT"><div class="dh"><button type="button" class="x" data-close aria-label="${t("close")}">‹</button>${mono()}<div><h2 id="chatT" tabindex="-1" autofocus>${esc(n)}</h2><small>${t("sim")}</small></div></div><div class="db talk" id="talk" aria-live="polite" tabindex="0"></div></dialog>
<dialog id="own" aria-labelledby="ownT"><div class="dh"><div style="margin-right:auto"><h2 id="ownT" tabindex="-1" autofocus>${t("ownT")}</h2><small>${t("ownS")}</small></div>${equis()}</div><div class="db" id="ownB"></div><div class="df"><button type="button" class="btn" id="ownGo"></button></div></dialog>
<button type="button" class="push" id="push" hidden>${mono()}<span><b>${esc(n)}</b><span id="pushT"></span></span></button>`;
  carta(); rapida(); marcas();
}
const equis = () => `<button type="button" class="x" data-close aria-label="${t("close")}">×</button>`;
function carta() {
  const ps = platos(), cs = S.cats.map((c, i) => [i, c[L], ps.filter(p => p.cat === i)]).filter(c => c[2].length);
  if (cat !== "" && !cs.some(c => c[0] === +cat)) cat = "";
  $("cats").innerHTML = [["", t("allC")], ...cs].map(c => `<button type="button" class="chip" data-cat="${c[0]}" aria-pressed="${String(c[0]) === String(cat)}">${c[1]}</button>`).join("");
  $("list").innerHTML = cs.filter(c => cat === "" || c[0] === +cat).map((c, k) => `<h3>${c[1]}</h3><ul class="dishes${k % 2 ? " alt" : ""}">${c[2].map(p => { const o = off.has(p.i); return `<li class="dish${o ? " off" : ""}"><span class="ph"><img src="${p.img}" width="900" height="900" alt="" loading="lazy">${o ? `<b>${t("off")}</b>` : ""}</span><div class="t"><span>${esc(p.n)}</span><span>${price(p.p)}</span></div><p>${esc(p.d)}</p><div class="a">${o ? "" : `<button type="button" class="add${cart[p.i] ? " has" : ""}" data-add="${p.i}" aria-label="${esc(fill(t("addL"), { x: p.n }))}">${t("add")}${cart[p.i] ? " · " + cart[p.i] : ""}</button>`}</div></li>`; }).join("")}</ul>`).join("");
}
const rapida = () => { const h = bk.h || HORAS.filter(x => libre(x)).at(-2) || "20:00"; $("quick").innerHTML = [["ppl", pp(bk.n)], ["day", dia(bk.day)], ["hour", h]].map(([k, v]) => `<button type="button" class="q" data-open="book" data-h="${h}"><small>${t(k)}</small><b>${v}</b></button>`).join("") + `<button type="button" class="btn hot" data-open="book" data-h="${h}">${t("check")}</button>`; };

const radio = (key, list) => list.map(([v, label, dis]) => `<button type="button" class="chip" id="${key}-${String(v).replace(":", "")}" role="radio" aria-checked="${bk[key] === v}" data-bk="${key}" data-v="${v}"${dis ? " disabled" : ""}>${label}</button>`).join("");
const campo = (id, label, v, ph, err, extra = "") => `<label class="lb" for="${id}">${label}</label><input id="${id}" autocomplete="off" maxlength="40" placeholder="${ph}" value="${esc(v)}" ${extra}${err ? ` aria-invalid="true" aria-describedby="${id}E"` : ""}>${err ? `<p class="err" id="${id}E" role="alert">${err}</p>` : ""}`;
function reserva(err) {
  const keep = document.activeElement?.id;
  if (bk.h && !libre(bk.h)) bk.h = "";
  $("bookB").innerHTML = `<fieldset class="step"><legend>${t("ppl")}</legend><div class="qty"><button type="button" id="bkL" data-n="-1" aria-label="${t("less")}"${bk.n < 2 ? " disabled" : ""}>−</button><b aria-live="polite">${bk.n}</b><button type="button" id="bkM" data-n="1" aria-label="${t("more")}"${bk.n > 7 ? " disabled" : ""}>+</button></div></fieldset>
  <fieldset><legend>${t("day")}</legend><div class="days" role="radiogroup" aria-label="${t("day")}">${radio("day", [0, 1, 2, 3, 4, 5, 6].filter(i => i >= primer()).map(i => [i, dia(i)]))}</div></fieldset>
  <fieldset><legend>${t("zone")}</legend><div class="zn zp" role="radiogroup" aria-label="${t("zone")}">${radio("zone", t("zones").map((z, i) => [i, `<img src="${foto("p" + i, S.sitios[i])}" alt=""><span>${z}</span>`]))}</div></fieldset>
  <fieldset><legend>${t("hour")}</legend><div class="hrs" style="grid-template-columns:repeat(4,minmax(0,1fr))" role="radiogroup" aria-label="${t("hour")}">${radio("h", HORAS.map(h => [h, h, !libre(h)]))}</div>${err === "h" ? `<p class="err" role="alert">${t("hourE")}</p>` : ""}</fieldset>${campo("bkName", t("name"), bk.name, t("nameP"), err === "name" && t("nameE"))}`;
  $("pick").textContent = [pp(bk.n), dia(bk.day), bk.h, t("zones")[bk.zone]].filter(Boolean).join(", "); rapida();
  if (err === "name") $("bkName").focus(); else if (keep) { const k = $(keep); (k && !k.disabled ? k : $("bkM"))?.focus({ preventScroll: true }); }
}
const lineas = () => platos().filter(p => cart[p.i] && !off.has(p.i)).map(p => ({ ...p, q: cart[p.i] }));
const total = () => lineas().reduce((s, p) => s + p.q * p.p, 0);
function pedido(err) {
  const keep = document.activeElement?.id, ls = lineas(); $("cartD").hidden = !ls.length; $("cartGo").textContent = `${t("order")} · ${price(total())}`;
  $("cartB").innerHTML = !ls.length ? `<p class="none">${t("empty")}</p><button type="button" class="btn hot" data-menu>${t("carta")}</button>` : ls.map(p => `<div class="row"><img src="${p.img}" alt=""><b>${esc(p.n)}</b><span>${price(p.q * p.p)}</span><div class="qty"><button type="button" id="q-${p.i}" data-q="${p.i}" data-by="-1" aria-label="${t("less")}: ${esc(p.n)}">−</button><b>${p.q}</b><button type="button" id="p-${p.i}" data-q="${p.i}" data-by="1" aria-label="${t("more")}: ${esc(p.n)}">+</button></div></div>`).join("") + `<div class="sum"><span>${t("total")}</span><span>${price(total())}</span></div>
  <fieldset><legend>${t("howL")}</legend><div class="zn tres" role="radiogroup" aria-label="${t("howL")}">${t("how").map((h, i) => `<button type="button" class="chip" role="radio" id="how-${i}" aria-checked="${od.how === i}" data-how="${i}">${h}</button>`).join("")}</div></fieldset>
  ${od.how ? `<fieldset>${campo("odWhere", t(od.how === 1 ? "adr" : "tab"), od.where, od.how === 1 ? t("adrP") : "5", err === "where" && t("whereE"))}</fieldset>` : ""}${campo("odName", t("name"), od.name, t("nameP"), err === "name" && t("nameE"))}`;
  if (err) $(err === "where" ? "odWhere" : "odName").focus(); else if (keep) $(keep)?.focus({ preventScroll: true });
}
function marcas() {
  const q = lineas().reduce((s, p) => s + p.q, 0), un = chat.filter(m => !m.me).length - seen;
  [["cart", q], ["chat", un]].forEach(([k, v]) => document.querySelectorAll(`[data-open=${k}] .n`).forEach(e => { e.hidden = v < 1; e.textContent = v; }));
}
/* mensajes simulados */
const datos = r => ({ name: r.name, pp: r.n ? pp(r.n) : "", d: r.day != null ? dia(r.day, 1) : "", h: r.h, h2: r.h2, z: r.zone != null ? t("zones")[r.zone] : "", list: r.items?.map(([q, i]) => `${q} × ${plato(i).n}`).join("\n"), how: r.items ? t("how")[r.how] + (r.where ? ": " + r.where : "") : "", tot: r.items ? price(r.total) : "" });
const texto = m => fill(t("m")[m.k], m.r ? datos(m.r) : {});
function charla() {
  const last = chat.at(-1);
  $("talk").innerHTML = !chat.length ? `<p class="wait">${t("quiet")}</p>` : chat.map((m, i) => `<div class="bub${m.me ? " me" : ""}">${esc(texto(m))}</div>${m.acts && !m.done ? `<div class="acs">${m.acts.map(a => `<button type="button" data-act="${a}" data-m="${i}">${t("m")[a]}</button>`).join("")}</div>` : ""}`).join("") + (last.r?.st === "new" && last.me && !auto ? `<p class="wait">${t("wait")}</p><button type="button" class="ver" data-open="own">${t("waitB")}</button>` : "");
  $("talk").scrollTop = 1e6;
}
function recibe(k, r, acts) {
  chat.push({ k, r: r && { ...r }, ref: r, acts });
  if ($("chat").open) { charla(); seen = chat.filter(m => !m.me).length; marcas(); return; }
  marcas(); if ($("own").open) return;
  $("pushT").textContent = texto(chat.at(-1)).replace(/\n+/g, " "); (document.querySelector("dialog[open]") || document.body).append($("push")); $("push").hidden = false; clearTimeout(pushT); pushT = setTimeout(() => { $("push").hidden = true; }, 7000);
}
function envia(r) {
  r.id = ++seq; r.st = "new"; reqs.unshift(r); chat.push({ me: 1, k: r.items ? "ordOut" : "resOut", r }); abre("chat");
  if (auto) setTimeout(() => { if (r.st === "new") hace("ok", r); }, 1500);
}
/* el lado del negocio */
const hace = (a, r) => {
  if (a === "ok") { r.st = "ok"; recibe(r.items ? "ordOk" : "resOk", r); }
  if (a === "no") { r.st = "no"; recibe(r.items ? "ordNo" : "resNo", r); }
  if (a === "alt") { const o = HORAS.filter(h => h !== r.h && libre(h, r.day)).sort((x, y) => Math.abs(parseInt(x) - parseInt(r.h)) - Math.abs(parseInt(y) - parseInt(r.h)))[0]; if (!o) return hace("no", r); r.st = "alt"; r.h2 = o; recibe("resAlt", r, ["yes", "nope"]); }
  if (a === "rdy") { r.st = "rdy"; recibe("rdy" + r.how, r); }
  if (a === "dlv") { r.st = "dlv"; recibe("ask", r, ["good", "bad"]); }
};
function dueno() {
  const nuevas = reqs.filter(r => r.st === "new").length, hoy = reqs.filter(r => !r.items && r.day === 0 && r.st === "ok"), b = (a, r, c = "") => `<button type="button" class="${c}" data-op="${a}" data-id="${r.id}">${t(a)}</button>`, a = document.activeElement?.dataset || {};
  $("ownB").innerHTML = `<dl class="kp">${[4 + hoy.length, 13 + hoy.reduce((s, r) => s + r.n, 0), nuevas].map((v, i) => `<div><dt>${t("kp")[i]}</dt><dd>${v}</dd></div>`).join("")}</dl>` +
    (reqs.length ? reqs.map(r => { const d = datos(r), ops = r.st === "new" ? b("ok", r, "ok") + (r.items ? "" : b("alt", r)) + b("no", r) : r.items && r.st === "ok" ? b("rdy", r, "ok") : r.st === "rdy" ? b("dlv", r, "ok") : ""; return `<article class="tar${r.st === "new" ? " new" : ""}"><div class="h"><span>${esc(r.name)}</span><small>${t("st")[r.items && r.st === "ok" ? "okO" : r.st]}</small></div><p>${r.st === "new" ? t(r.items ? "newO" : "newR") + "\n" : ""}${esc(r.items ? `${d.list}\n${d.how} · ${d.tot}` : `${d.pp}, ${d.d}, ${r.h}\n${d.z}`)}</p>${ops ? `<div class="ops">${ops}</div>` : ""}</article>`; }).join("") : `<p class="none">${t("none")}</p>`) +
    `<button type="button" class="sw" role="switch" aria-checked="${auto}" data-auto><span><b>${t("auto")[0]}</b><small>${t("auto")[1]}</small></span><i></i></button><h3>${t("soldT")}</h3><p>${t("soldS")}</p>` + platos().map(p => `<button type="button" class="sw" role="switch" aria-checked="${!off.has(p.i)}" data-off="${p.i}"><b>${esc(p.n)}</b><i></i></button>`).join("");
  $("ownGo").textContent = chat.some(m => !m.me) ? t("seeC") : t("tryB"); $("ownGo").dataset.open = chat.some(m => !m.me) ? "chat" : "book";
  const k = "auto" in a ? "[data-auto]" : a.off ? `[data-off="${a.off}"]` : a.id ? `[data-id="${a.id}"]` : ""; if (k) ($("ownB").querySelector(k) || $("ownGo")).focus({ preventScroll: true });
}
function abre(id) {
  document.querySelectorAll("dialog[open]").forEach(d => d.close()); $("push").hidden = true;
  if (id === "book") reserva(); else if (id === "cart") pedido(); else if (id === "own") dueno(); else { seen = chat.filter(m => !m.me).length; marcas(); }
  $(id).showModal(); if (id === "chat") charla(); else $(id).querySelector(".db").scrollTop = 0;
}

document.addEventListener("click", e => {
  if (!C) return;
  const b = e.target.closest("button,a"); if (!b) { if (e.target.matches("dialog")) e.target.close(); return; }
  const d = b.dataset, to = b.getAttribute("href");
  if (to?.startsWith("#")) { e.preventDefault(); jump(to.slice(1)); if (b.className === "skip") { $("carta").tabIndex = -1; $("carta").focus({ preventScroll: true }); } }
  else if (d.lang) { L = d.lang; const y = scrollY; pinta(); scrollTo({ top: y, behavior: "instant" }); document.querySelector(`[data-lang=${L}]`).focus({ preventScroll: true }); }
  else if (d.open) { if (d.h && libre(d.h)) bk.h = d.h; abre(d.open); }
  else if ("menu" in d) { b.closest("dialog").close(); jump("carta"); }
  else if ("close" in d) b.closest("dialog").close();
  else if (d.zone) { bk.zone = +d.zone; abre("book"); }
  else if ("cat" in d) { cat = d.cat; carta(); document.querySelector(`[data-cat="${cat}"]`).focus({ preventScroll: true }); jump("carta"); }
  else if (d.add) { cart[d.add] = Math.min(20, (cart[d.add] || 0) + 1); carta(); document.querySelector(`[data-add="${d.add}"]`).focus({ preventScroll: true }); marcas(); }
  else if (d.n) { bk.n = Math.max(1, Math.min(8, bk.n + +d.n)); reserva(); }
  else if (d.bk) { bk[d.bk] = d.bk === "h" ? d.v : +d.v; reserva(); }
  else if (d.q) { cart[d.q] = Math.min(20, cart[d.q] + +d.by); pedido(); carta(); marcas(); }
  else if (d.how) { od.how = +d.how; od.where = ""; pedido(); }
  else if (d.op) { hace(d.op, reqs.find(r => r.id === +d.id)); dueno(); }
  else if ("auto" in d) { auto = !auto; if (auto) reqs.filter(r => r.st === "new").forEach(r => hace("ok", r)); dueno(); }
  else if (d.off) { if (!off.delete(+d.off)) off.add(+d.off); carta(); marcas(); dueno(); }
  else if (d.act) {
    const m = chat[d.m], r = m.ref; m.done = 1; chat.push({ me: 1, k: d.act }); charla();
    setTimeout(() => { if (d.act === "yes") { r.h = r.h2; hace("ok", r); } else if (d.act === "nope") { r.st = "no"; recibe("bye"); } else recibe("thx"); }, 1200);
  }
  else if (b.id === "push") abre("chat");
});
document.addEventListener("input", e => { const v = e.target.value; if (e.target.id === "bkName") bk.name = v; if (e.target.id === "odName") od.name = v; if (e.target.id === "odWhere") od.where = v; });
document.addEventListener("submit", e => {
  e.preventDefault();
  if (e.target.id === "bookF") { bk.name = bk.name.trim(); if (!bk.h) return reserva("h"); if (!bk.name) return reserva("name"); envia({ ...bk }); bk.h = ""; rapida(); }
  else { od.name = od.name.trim(); od.where = od.where.trim(); if (od.how && !od.where) return pedido("where"); if (!od.name) return pedido("name"); const r = { items: lineas().map(p => [p.q, p.i]), total: total(), how: od.how, where: od.where, name: od.name }; cart = {}; carta(); envia(r); marcas(); }
});

function empieza(cfg, fotos) {
  const antes = C, y = scrollY; C = cfg; F = fotos || {}; S = ESTILOS[C.e]; if (antes?.l !== C.l) L = C.l;
  if (antes?.e !== C.e) { cart = {}; chat = []; reqs = []; off = new Set(); seen = 0; cat = ""; bk.h = ""; }
  bk.day = Math.max(bk.day, primer()); pinta(); if (antes) scrollTo({ top: y, behavior: "instant" });
}
function falta() {
  const l = (navigator.language || "es").slice(0, 2); L = TX[l] ? l : "es"; document.documentElement.lang = L;
  $("app").innerHTML = `<main class="pide"><h1>${t("pide")}</h1><p>${t("pideS")}</p><div class="acts"><a class="btn hot" href="${RJ}">${t("pideB")}</a></div></main>`;
}
/* el generador manda los cambios mientras se escribe */
addEventListener("message", e => { if (parent === window || e.source !== parent || e.data?.demo !== 1) return; const c = DEMO.limpia(e.data.cfg); if (c) { const f = {}; Object.entries(e.data.fotos || {}).forEach(([k, v]) => { if (/^data:image\/(jpeg|png|webp);base64,/.test(v)) f[k] = v; }); empieza(c, f); } });
const inicio = () => { const c = window.DEMO_CFG ? DEMO.limpia(window.DEMO_CFG) : location.hash.length > 8 ? DEMO.deTexto(location.hash.slice(1)) : null; if (c) empieza(c, window.DEMO_PROPIAS); else if (parent !== window) parent.postMessage({ demo: "lista" }, "*"); else falta(); };
addEventListener("hashchange", () => { if (location.hash.length > 40) inicio(); });
inicio();
}
