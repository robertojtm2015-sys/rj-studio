"use strict";
/* Web de ejemplo de «Marea y Leña». Dentro de la demo habla con el panel; abierta sola, el restaurante responde de forma simulada. */
const $ = id => document.getElementById(id), { esc } = MYL;
const TX = {
  es: {
    skip: "Ir a la carta", note: "Demo de RJ Studio.", noteA: "Ver por dentro", navL: "Principal", langL: "Idioma", dockL: "Accesos rápidos", carta: "Carta", lugar: "El lugar", visita: "Visítanos", msgs: "Mensajes", cart: "Tu pedido", cartS: "Pedido", bookS: "Reservar", book: "Reservar mesa", ordNow: "Hacer un pedido", check: "Ver disponibilidad", close: "Cerrar",
    h1: "Del mar|y de la *leña*", lead: "Pescado del día y carnes a fuego vivo, en una terraza junto al agua.", altT: "Uno de los platos de la casa", altS: "Plato servido en una mesa con copas", altF: "Cocinero salteando con una llama alta", fireT: "La cocina, a la vista", fireS: "Todo pasa por el fuego delante de ti.", now: ["Abierto ahora, hasta las 23:00", "Abrimos hoy a las 12:00", "Abrimos mañana a las 12:00"],
    menuT: "La carta", filtL: "Filtros", catL: "Secciones de la carta", veg: "Vegetariano", gf: "Sin gluten", allC: "Todo", add: "Añadir", addL: "Añadir {x}", off: "Agotado hoy", has: "Contiene", hasNo: "Sin alérgenos declarados", none: "No hay platos con esos filtros en esta sección.", fine: "Platos, precios y alérgenos de muestra.",
    placeT: "Elige tu rincón", zs: ["Vista al agua y atardecer", "Lámparas cálidas y cocina a la vista", "Un buen trago antes de cenar"], zb: "Reservar", visitT: "Te guardamos sitio", visitS: "Reserva en un minuto y recibe la confirmación por WhatsApp.", hoursT: "Horario", hours: "Todos los días, de 12:00 a 23:00", addrT: "Dirección", addr: "Paseo del Muelle 8, junto al agua", telT: "WhatsApp", tel: "Abrir los mensajes",
    foot: "Restaurante ficticio, demo de RJ Studio. No se guarda ni se envía nada. Fotos de Unsplash.",
    bookT: "Reserva tu mesa", ppl: "Personas", day: "Día", hour: "Hora", zoneS: "Lugar", zone: "¿Dónde te gusta más?", name: "¿A nombre de quién?", nameP: "Por ejemplo, Ana", nameE: "Escribe un nombre para la reserva.", hourE: "Elige una de las horas libres.", bookGo: "Confirmar reserva", less: "Menos", more: "Más",
    empty: "Todavía no has elegido nada.", how: "¿Cómo lo quieres?", tab: "Número de mesa", adr: "Dirección de entrega", adrP: "Una dirección inventada sirve", whereE: "Completa este dato.", ship: "Incluye {x} de envío", total: "Total", order: "Enviar pedido", oName: "Nombre", oNameE: "Escribe un nombre para el pedido.",
    sim: "WhatsApp simulado", quiet: "Aquí llegarán los mensajes del restaurante cuando reserves o hagas un pedido.", wait: "Esperando la respuesta del restaurante…", waitIn: "Ahora mira el lado del restaurante y acepta la solicitud."
  },
  de: {
    skip: "Zur Speisekarte", note: "Demo von RJ Studio.", noteA: "Hinter die Kulissen", navL: "Hauptmenü", langL: "Sprache", dockL: "Schnellzugriff", carta: "Karte", lugar: "Das Lokal", visita: "Besuch", msgs: "Nachrichten", cart: "Deine Bestellung", cartS: "Bestellung", bookS: "Reservieren", book: "Tisch reservieren", ordNow: "Bestellen", check: "Verfügbarkeit prüfen", close: "Schließen",
    h1: "Vom Meer|und vom *Feuer*", lead: "Fisch des Tages und Fleisch über offenem Feuer, auf einer Terrasse am Wasser.", altT: "Eines der Gerichte des Hauses", altS: "Angerichteter Teller auf einem Tisch mit Gläsern", altF: "Koch mit hoher Flamme in der Pfanne", fireT: "Die Küche im Blick", fireS: "Alles kommt vor deinen Augen übers Feuer.", now: ["Jetzt geöffnet, bis 23:00 Uhr", "Heute ab 12:00 Uhr geöffnet", "Morgen ab 12:00 Uhr geöffnet"],
    menuT: "Speisekarte", filtL: "Filter", catL: "Bereiche der Karte", veg: "Vegetarisch", gf: "Glutenfrei", allC: "Alles", add: "Hinzufügen", addL: "{x} hinzufügen", off: "Heute aus", has: "Enthält", hasNo: "Keine Allergene angegeben", none: "In diesem Bereich passt kein Gericht zu den Filtern.", fine: "Gerichte, Preise und Allergene sind Beispiele.",
    placeT: "Wähle deinen Platz", zs: ["Blick aufs Wasser und Sonnenuntergang", "Warme Lampen und offene Küche", "Ein guter Drink vor dem Essen"], zb: "Reservieren", visitT: "Dein Platz ist reserviert", visitS: "Reserviere in einer Minute und erhalte die Bestätigung per WhatsApp.", hoursT: "Öffnungszeiten", hours: "Täglich von 12:00 bis 23:00 Uhr", addrT: "Adresse", addr: "Paseo del Muelle 8, direkt am Wasser", telT: "WhatsApp", tel: "Nachrichten öffnen",
    foot: "Fiktives Restaurant, Demo von RJ Studio. Es wird nichts gespeichert oder gesendet. Fotos von Unsplash.",
    bookT: "Tisch reservieren", ppl: "Personen", day: "Tag", hour: "Uhrzeit", zoneS: "Platz", zone: "Wo sitzt du am liebsten?", name: "Auf welchen Namen?", nameP: "Zum Beispiel Ana", nameE: "Gib einen Namen für die Reservierung ein.", hourE: "Wähle eine freie Uhrzeit.", bookGo: "Reservierung bestätigen", less: "Weniger", more: "Mehr",
    empty: "Du hast noch nichts ausgewählt.", how: "Wie möchtest du es?", tab: "Tischnummer", adr: "Lieferadresse", adrP: "Eine erfundene Adresse genügt", whereE: "Bitte ausfüllen.", ship: "Inklusive {x} Lieferung", total: "Summe", order: "Bestellung senden", oName: "Name", oNameE: "Gib einen Namen für die Bestellung ein.",
    sim: "Simuliertes WhatsApp", quiet: "Hier erscheinen die Nachrichten des Restaurants, sobald du reservierst oder bestellst.", wait: "Warten auf die Antwort des Restaurants…", waitIn: "Wechsle jetzt zur Restaurantseite und nimm die Anfrage an."
  },
  en: {
    skip: "Go to the menu", note: "Demo by RJ Studio.", noteA: "See behind the scenes", navL: "Main", langL: "Language", dockL: "Quick access", carta: "Menu", lugar: "The place", visita: "Visit us", msgs: "Messages", cart: "Your order", cartS: "Order", bookS: "Book", book: "Book a table", ordNow: "Place an order", check: "Check availability", close: "Close",
    h1: "From the sea|and the *fire*", lead: "Catch of the day and meat over open fire, on a terrace by the water.", altT: "One of the house dishes", altS: "Plated dish on a table with glasses", altF: "Chef cooking over a tall flame", fireT: "The kitchen in full view", fireS: "Everything meets the fire right in front of you.", now: ["Open now, until 23:00", "Open today from 12:00", "Open tomorrow from 12:00"],
    menuT: "The menu", filtL: "Filters", catL: "Menu sections", veg: "Vegetarian", gf: "Gluten-free", allC: "All", add: "Add", addL: "Add {x}", off: "Sold out today", has: "Contains", hasNo: "No allergens declared", none: "No dishes match those filters in this section.", fine: "Sample dishes, prices and allergens.",
    placeT: "Pick your spot", zs: ["Water views and sunset", "Warm lamps and an open kitchen", "A good drink before dinner"], zb: "Book", visitT: "We'll save you a seat", visitS: "Book in a minute and get your confirmation on WhatsApp.", hoursT: "Opening hours", hours: "Every day, 12:00 to 23:00", addrT: "Address", addr: "Paseo del Muelle 8, by the water", telT: "WhatsApp", tel: "Open messages",
    foot: "Fictitious restaurant, a demo by RJ Studio. Nothing is saved or sent. Photos from Unsplash.",
    bookT: "Book your table", ppl: "People", day: "Day", hour: "Time", zoneS: "Area", zone: "Where would you like to sit?", name: "What name is it under?", nameP: "For example, Ana", nameE: "Enter a name for the booking.", hourE: "Choose one of the free times.", bookGo: "Confirm booking", less: "Fewer", more: "More",
    empty: "You haven't chosen anything yet.", how: "How would you like it?", tab: "Table number", adr: "Delivery address", adrP: "A made-up address is fine", whereE: "Please fill this in.", ship: "Includes {x} delivery", total: "Total", order: "Send order", oName: "Name", oNameE: "Enter a name for the order.",
    sim: "Simulated WhatsApp", quiet: "The restaurant's messages will appear here once you book or order.", wait: "Waiting for the restaurant to reply…", waitIn: "Now look at the restaurant's side and accept the request."
  }
};
let L = MYL.lang(), cat = "", inDemo = false, seen = 0, seq = 0, pushT;
const filt = { v: false, g: false }, cart = {}, chat = [], off = new Set();
let books = MYL.seeded();
const bk = { n: 2, day: MYL.first, h: "", zone: 0, name: "" }, od = { how: 0, where: "", name: "" };
const ZIMG = ["terraza", "salon", "coctel"];
const t = k => TX[L][k], M = () => MYL.tx[L], price = v => MYL.price(v, L);
/* scrollTo y no scrollIntoView: dentro de la demo, el segundo movería también la página de fuera */
const jump = id => scrollTo({ top: id === "inicio" ? 0 : $(id).getBoundingClientRect().top + scrollY - 60, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });

function drawText() {
  document.documentElement.lang = L;
  document.querySelectorAll("[data-i]").forEach(e => { e.textContent = t(e.dataset.i); });
  document.querySelectorAll("[data-al]").forEach(e => e.setAttribute("aria-label", t(e.dataset.al)));
  document.querySelectorAll("[data-alt]").forEach(e => { e.alt = t(e.dataset.alt); });
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === L));
  const hr = new Date().getHours();
  $("h1").innerHTML = t("h1").replace(/\*(.+?)\*/, "<i>$1</i>").replace("|", "<br>");
  $("now").textContent = t("now")[hr < 12 ? 1 : hr < 23 ? 0 : 2];
  $("zones").innerHTML = M().zones.map((z, i) => `<li><img src="img/${ZIMG[i]}.webp" width="1200" height="900" alt="" loading="lazy"><b>${z}</b><p>${t("zs")[i]}</p><button type="button" class="add" data-zone="${i}" aria-label="${t("zb")}: ${z}">${t("zb")}</button></li>`).join("");
}
function drawMenu() {
  $("cats").innerHTML = ["", ...MYL.cats].map(c => `<button type="button" class="chip" data-cat="${c}" aria-pressed="${c === cat}">${c ? M().cat[c] : t("allC")}</button>`).join("");
  const groups = MYL.cats.filter(c => !cat || c === cat).map((c, i) => {
    const d = MYL.menu.filter(m => m[1] === c && (!filt.v || m[3].includes("v")) && (!filt.g || m[3].includes("g")));
    return d.length ? `<h3>${M().cat[c]}</h3><ul class="dishes${i % 2 ? " alt" : ""}">${d.map(dish).join("")}</ul>` : "";
  }).join("");
  $("list").innerHTML = groups || `<p class="none">${t("none")}</p>`;
}
function dish([id, , p, , al]) {
  const [n, d] = M().dish[id], o = off.has(id);
  return `<li class="dish${o ? " off" : ""}"><span class="ph"><img src="img/${id}.webp" width="900" height="1000" alt="" loading="lazy">${o ? `<b>${t("off")}</b>` : ""}</span><div class="t"><span>${n}</span><span>${price(p)}</span></div><p>${d}</p><div class="a"><small>${al.length ? t("has") + ": " + al.map(a => M().all[a]).join(", ") : t("hasNo")}</small>${o ? "" : `<button type="button" class="add${cart[id] ? " has" : ""}" data-add="${id}" aria-label="${esc(MYL.fill(t("addL"), { x: n }))}">${t("add")}${cart[id] ? " · " + cart[id] : ""}</button>`}</div></li>`;
}

/* reserva */
const radios = (key, list) => list.map(([v, label, dis]) => `<button type="button" class="chip" id="${key}-${String(v).replace(":", "")}" role="radio" aria-checked="${bk[key] === v}" data-bk="${key}" data-v="${v}"${dis ? " disabled" : ""}>${label}</button>`).join("");
const okHour = h => MYL.open(bk.day, h) && !!MYL.free(books, bk.day, h, bk.n, bk.zone);
function drawBook(err) {
  const keep = document.activeElement?.id;
  if (bk.h && !okHour(bk.h)) bk.h = "";
  const zs = M().zones.map((z, i) => [i, `<img src="img/${ZIMG[i]}.webp" width="1200" height="900" alt=""><span>${z}</span>`, !MYL.tables.some(x => x[2] === i && x[1] >= bk.n)]);
  $("bookB").innerHTML = `<fieldset class="step"><legend>${t("ppl")}</legend><div class="qty"><button type="button" id="bkLess" data-n="-1" aria-label="${t("less")}"${bk.n < 2 ? " disabled" : ""}>−</button><b aria-live="polite">${bk.n}</b><button type="button" id="bkMore" data-n="1" aria-label="${t("more")}"${bk.n > 7 ? " disabled" : ""}>+</button></div></fieldset>
  <fieldset><legend>${t("day")}</legend><div class="days" role="radiogroup" aria-label="${t("day")}">${radios("day", [0, 1, 2, 3, 4, 5, 6].filter(i => i >= MYL.first).map(i => [i, MYL.day(i, L, "short")]))}</div></fieldset>
  <fieldset><legend>${t("zone")}</legend><div class="zn zp" role="radiogroup" aria-label="${t("zone")}">${radios("zone", zs)}</div></fieldset>
  <fieldset><legend>${t("hour")}</legend><div class="hrs" role="radiogroup" aria-label="${t("hour")}">${radios("h", MYL.slots.map(h => [h, h, !okHour(h)]))}</div>${err === "h" ? `<p class="err" role="alert">${t("hourE")}</p>` : ""}</fieldset>
  <label class="lb" for="bkName">${t("name")}</label><input id="bkName" autocomplete="off" maxlength="40" placeholder="${t("nameP")}" value="${esc(bk.name)}"${err === "name" ? ' aria-invalid="true" aria-describedby="bkErr"' : ""}>${err === "name" ? `<p class="err" id="bkErr" role="alert">${t("nameE")}</p>` : ""}`;
  $("bookGo").textContent = t("bookGo");
  $("pick").textContent = summary(); drawQuick();
  if (err === "name") $("bkName").focus(); else if (keep) { const k = $(keep); (k && !k.disabled ? k : $("bkMore")).focus({ preventScroll: true }); }
}

const summary = () => [`${bk.n} ${M().ppl[bk.n > 1 ? 1 : 0]}`, MYL.day(bk.day, L, "short"), bk.h, M().zones[bk.zone]].filter(Boolean).join(", ");
/* la reserva, siempre a la vista debajo de la portada */
function drawQuick() {
  const h = bk.h || MYL.slots.filter(okHour).sort((a, b) => Math.abs(MYL.min(a) - 1200) - Math.abs(MYL.min(b) - 1200))[0] || "–";
  $("quick").innerHTML = [["ppl", `${bk.n} ${M().ppl[bk.n > 1 ? 1 : 0]}`], ["day", MYL.day(bk.day, L, "short")], ["hour", h], ["zoneS", M().zones[bk.zone]]].map(([k, v]) => `<button type="button" class="q" data-open="book" data-h="${h}"><small>${t(k)}</small><b>${v}</b></button>`).join("") + `<button type="button" class="btn white" data-open="book" data-h="${h}">${t("check")}</button>`;
}

/* pedido */
const lines = () => Object.entries(cart).filter(([id, q]) => q && !off.has(id));
const total = () => lines().reduce((s, [id, q]) => s + q * MYL.menu.find(m => m[0] === id)[2], 0) + (od.how === 1 ? MYL.fee : 0);
function drawCart(err) {
  const keep = document.activeElement?.id, ls = lines();
  $("cartD").hidden = !ls.length;
  $("cartGo").textContent = `${t("order")} · ${price(total())}`;
  $("cartB").innerHTML = !ls.length ? `<p class="none">${t("empty")}</p><button type="button" class="btn ghost" data-menu>${t("ordNow")}</button>` : ls.map(([id, q]) => `<div class="row"><img src="img/${id}.webp" width="900" height="1000" alt=""><b>${M().dish[id][0]}</b><span>${price(q * MYL.menu.find(m => m[0] === id)[2])}</span><div class="qty"><button type="button" id="q-${id}" data-q="${id}" data-by="-1" aria-label="${t("less")}: ${M().dish[id][0]}">−</button><b>${q}</b><button type="button" id="p-${id}" data-q="${id}" data-by="1" aria-label="${t("more")}: ${M().dish[id][0]}">+</button></div></div>`).join("") +
    `<div class="sum"><span>${t("total")}${od.how === 1 ? `<small>${MYL.fill(t("ship"), { x: price(MYL.fee) })}</small>` : ""}</span><span>${price(total())}</span></div>
    <fieldset><legend>${t("how")}</legend><div class="zn" role="radiogroup" aria-label="${t("how")}">${M().how.map((h, i) => `<button type="button" class="chip" role="radio" id="how-${i}" aria-checked="${od.how === i}" data-how="${i}">${h}</button>`).join("")}</div></fieldset>
    ${od.how ? `<fieldset><label class="lb" for="odWhere">${t(od.how === 1 ? "adr" : "tab")}</label><input id="odWhere" autocomplete="off" maxlength="60" ${od.how === 2 ? 'inputmode="numeric" placeholder="5"' : `placeholder="${t("adrP")}"`} value="${esc(od.where)}"${err === "where" ? ' aria-invalid="true"' : ""}>${err === "where" ? `<p class="err" role="alert">${t("whereE")}</p>` : ""}</fieldset>` : ""}
    <label class="lb" for="odName">${t("oName")}</label><input id="odName" autocomplete="off" maxlength="40" placeholder="${t("nameP")}" value="${esc(od.name)}"${err === "name" ? ' aria-invalid="true"' : ""}>${err === "name" ? `<p class="err" role="alert">${t("oNameE")}</p>` : ""}`;
  if (err) $(err === "where" ? "odWhere" : "odName").focus(); else if (keep && $(keep)) $(keep).focus({ preventScroll: true });
}
function badges() {
  const q = lines().reduce((s, l) => s + l[1], 0), un = chat.filter(m => !m.me).length - seen;
  document.querySelectorAll("[data-open=cart] .n").forEach(e => { e.hidden = !q; e.textContent = q; });
  document.querySelectorAll("[data-open=chat] .n").forEach(e => { e.hidden = un < 1; e.textContent = un; });
}

/* mensajes */
function drawChat() {
  const last = chat[chat.length - 1];
  $("talk").innerHTML = !chat.length ? `<p class="wait">${t("quiet")}</p>` : chat.map((m, i) => `<div class="bub${m.me ? " me" : ""}">${esc(m.act ? M().act[m.act] : MYL.msg(m, L))}</div>${m.acts && !m.done ? `<div class="acs">${m.acts.map(a => `<button type="button" data-act="${a}" data-m="${i}">${M().act[a]}</button>`).join("")}</div>` : ""}`).join("") + (last.me && last.key ? `<p class="wait">${t(inDemo ? "waitIn" : "wait")}</p>` : "");
  $("talk").scrollTop = 1e6;
}
function receive(m) {
  chat.push(m); drawChat();
  if ($("chat").open) { seen = chat.filter(x => !x.me).length; badges(); return; }
  badges();
  $("pushT").textContent = MYL.msg(m, L).replace(/\n+/g, " ");
  /* el aviso tiene que quedar por encima de cualquier ventana abierta */
  (document.querySelector("dialog[open]") || document.body).append($("push"));
  $("push").hidden = false; clearTimeout(pushT); pushT = setTimeout(() => { $("push").hidden = true; }, 7000);
}
function send(kind, d) {
  const id = "c" + ++seq, p = kind === "res" ? { n: d.n, day: d.day, h: d.h, zone: d.zone, name: d.name } : { items: d.items, total: d.total, how: d.how, where: d.where, name: d.name };
  chat.push({ me: 1, key: kind === "res" ? "resOut" : "ordOut", p });
  open("chat");
  if (inDemo) tell({ t: kind, id, d }); else alone(kind, id, d);
}
function alone(kind, id, d) {
  if (kind === "res") {
    const tb = MYL.free(books, d.day, d.h, d.n, d.zone)[0];
    books.push({ ...d, id, table: tb, st: "ok" });
    setTimeout(() => receive({ key: "resOk", p: { ...d, table: tb } }), 2600);
  } else {
    setTimeout(() => receive({ key: "ordOk", p: { name: d.name, min: 25 } }), 2600);
    setTimeout(() => receive({ key: "ordReady" + d.how, p: { name: d.name } }), 9000);
    setTimeout(() => receive({ key: "ask", p: { name: d.name }, acts: ["good", "mid", "bad"] }), 15000);
  }
}
const tell = m => parent.postMessage({ myl: 1, ...m }, "*");
function open(id) {
  document.querySelectorAll("dialog[open]").forEach(d => d.close());
  $("push").hidden = true;
  if (id === "book") drawBook(); else if (id === "cart") drawCart(); else { seen = chat.filter(m => !m.me).length; badges(); }
  $(id).showModal();
  if (id === "chat") drawChat();
}

document.addEventListener("click", e => {
  const b = e.target.closest("button,a"); if (!b) { if (e.target.matches("dialog")) e.target.close(); return; }
  const d = b.dataset;
  const to = b.getAttribute("href");
  if (to?.startsWith("#")) { e.preventDefault(); jump(to.slice(1)); if (b.className === "skip") { $("carta").tabIndex = -1; $("carta").focus({ preventScroll: true }); } }
  else if (d.lang) { setLang(d.lang); try { localStorage.setItem("rjLang", L); } catch { /* sin almacenamiento */ } }
  else if (d.open) { if (d.h && d.h !== "–") bk.h = d.h; open(d.open); }
  else if ("menu" in d) { b.closest("dialog").close(); jump("carta"); }
  else if ("close" in d) b.closest("dialog").close();
  else if (d.zone) { bk.zone = +d.zone; bk.n = Math.min(bk.n, Math.max(...MYL.tables.filter(x => x[2] === bk.zone).map(x => x[1]))); open("book"); }
  else if ("cat" in d) { cat = d.cat; drawMenu(); document.querySelector(`[data-cat="${cat}"]`).focus({ preventScroll: true }); jump("carta"); }
  else if (d.f) { filt[d.f] = !filt[d.f]; b.setAttribute("aria-pressed", filt[d.f]); drawMenu(); }
  else if (d.add) { cart[d.add] = Math.min(20, (cart[d.add] || 0) + 1); drawMenu(); document.querySelector(`[data-add="${d.add}"]`).focus({ preventScroll: true }); badges(); }
  else if (d.n) { bk.n = Math.max(1, Math.min(8, bk.n + +d.n)); if (!MYL.tables.some(x => x[2] === bk.zone && x[1] >= bk.n)) bk.zone = 1; drawBook(); }
  else if (d.bk) { bk[d.bk] = d.bk === "h" ? d.v : +d.v; drawBook(); }
  else if (d.q) { cart[d.q] = Math.min(20, cart[d.q] + +d.by); drawCart(); drawMenu(); badges(); }
  else if (d.how) { od.how = +d.how; od.where = ""; drawCart(); }
  else if (d.act) {
    const m = chat[d.m]; m.done = 1; chat.push({ me: 1, act: d.act }); drawChat();
    if (inDemo && m.ref) tell({ t: "act", ref: m.ref, a: d.act }); else setTimeout(() => receive({ key: "thanks" }), 1200);
  }
  else if (b.id === "push") open("chat");
});
document.addEventListener("input", e => { const v = e.target.value; if (e.target.id === "bkName") bk.name = v; if (e.target.id === "odName") od.name = v; if (e.target.id === "odWhere") od.where = v; });
$("bookF").addEventListener("submit", e => {
  e.preventDefault(); bk.name = bk.name.trim();
  if (!bk.h) return drawBook("h"); if (!bk.name) return drawBook("name");
  send("res", { ...bk }); bk.h = "";
});
$("cartF").addEventListener("submit", e => {
  e.preventDefault(); od.name = od.name.trim(); od.where = od.where.trim();
  if (od.how && !od.where) return drawCart("where"); if (!od.name) return drawCart("name");
  send("ord", { items: lines(), total: total(), how: od.how, where: od.where, name: od.name });
  Object.keys(cart).forEach(k => delete cart[k]); drawMenu(); badges();
});
function setLang(l) { L = l; drawText(); drawMenu(); drawQuick(); drawChat(); if ($("book").open) drawBook(); if ($("cart").open) drawCart(); }

/* conexión con el panel de la demo */
addEventListener("message", e => {
  const m = e.data; if (e.source !== parent || parent === window || !m || m.myl !== 1) return;
  if (m.t === "ping") tell({ t: "lista" });
  if (m.t === "hola") { inDemo = true; document.documentElement.classList.add("in"); if (MYL.tx[m.lang]) setLang(m.lang); }
  if (!inDemo) return;
  if (m.t === "lang" && MYL.tx[m.lang]) setLang(m.lang);
  if (m.t === "books") { books = m.books; drawQuick(); if ($("book").open) drawBook(); }
  if (m.t === "off") { off.clear(); m.off.forEach(x => off.add(x)); drawMenu(); badges(); if ($("cart").open) drawCart(); }
  if (m.t === "msg") receive({ key: m.key, p: m.p, acts: m.acts, ref: m.ref });
  if (m.t === "open") { if (m.id === "menu") { document.querySelectorAll("dialog[open]").forEach(d => d.close()); jump("carta"); } else if (m.id === "sample") {
    /* pedido de ejemplo ya preparado, para probarlo con un toque */
    if (!lines().length) { ["arroz", "lomo"].filter(x => !off.has(x)).forEach(x => { cart[x] = 1; }); od.name ||= "Ana"; drawMenu(); badges(); }
    open("cart");
  } else open(m.id); }
});
drawText(); drawMenu(); drawQuick();
document.fonts.load("500 60px Bodoni").catch(() => {}).then(() => document.documentElement.classList.remove("preparing"));
if (parent !== window) tell({ t: "lista" });
