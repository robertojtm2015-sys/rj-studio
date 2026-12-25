"use strict";
/* Datos y textos que comparten la web de «Marea y Leña» y el panel. Restaurante ficticio: todo es de muestra. */
const MYL = {
  /* id, categoría, precio, etiquetas (v = vegetariano, g = sin gluten), alérgenos */
  menu: [
    ["tartar", "ent", 24, "g", ["pes"]], ["gambas", "ent", 28, "g", ["cru"]], ["ensalada", "ent", 18, "vg", ["lac", "fru"]],
    ["arroz", "mar", 38, "g", ["cru", "mol"]], ["salmon", "mar", 34, "g", ["pes"]], ["pulpo", "mar", 42, "g", ["mol", "cru"]],
    ["lomo", "len", 58, "g", []], ["entrecot", "len", 54, "g", []], ["costillas", "len", 46, "", ["mos"]],
    ["tartaletas", "pos", 14, "v", ["glu", "lac", "hue"]], ["helado", "pos", 12, "v", ["glu", "lac", "hue"]], ["chocolate", "pos", 13, "v", ["glu", "lac", "hue"]],
    ["coctel", "beb", 16, "vg", []], ["mojito", "beb", 14, "vg", []], ["tinto", "beb", 12, "vg", ["sul"]]
  ],
  cats: ["ent", "mar", "len", "pos", "beb"],
  zones: ["terraza", "salon", "barra"],
  tables: [["T1", 2, 0], ["T2", 2, 0], ["T3", 4, 0], ["T4", 6, 0], ["S1", 2, 1], ["S2", 2, 1], ["S3", 4, 1], ["S4", 4, 1], ["S5", 6, 1], ["S6", 8, 1], ["B1", 2, 2], ["B2", 2, 2], ["B3", 2, 2]],
  slots: ["12:30", "13:00", "13:30", "14:00", "14:30", "19:00", "19:30", "20:00", "20:30", "21:00"],
  fee: 6
};
/* reservas de muestra por día: hora, personas, mesa, nombre */
MYL.seed = [
  [["13:00", 2, "S1", "Lucía"], ["14:00", 4, "S3", "Andrés"], ["19:30", 4, "T3", "Marta"], ["20:00", 6, "S5", "Familia Rivas"], ["20:30", 2, "B1", "Jonas"]],
  [["13:30", 4, "S4", "Elena"], ["19:30", 2, "T1", "Pablo"], ["20:00", 2, "T2", "Nora"], ["20:00", 4, "T3", "Tomás"], ["20:30", 6, "T4", "Grupo Vela"], ["21:00", 2, "B2", "Inés"]],
  [["12:30", 8, "S6", "Familia Soto"], ["14:00", 2, "T1", "Greta"], ["20:00", 4, "S3", "Hugo"]],
  [["19:00", 2, "S2", "Carla"], ["20:30", 4, "T3", "Bruno"]],
  [["13:00", 6, "S5", "Oficina Norte"], ["20:00", 2, "T2", "Sara"]],
  [["20:00", 2, "B1", "Leo"], ["20:30", 2, "T1", "Irene"]],
  [["14:00", 4, "S4", "Daniel"], ["19:30", 6, "T4", "Cumple de Alma"], ["20:30", 2, "S1", "Mia"]]
];
MYL.min = h => +h.slice(0, 2) * 60 + +h.slice(3);
/* cada mesa queda ocupada dos horas; devuelve la mesa más pequeña que sirve, o undefined */
MYL.free = (list, day, h, n, zone) => MYL.tables.filter(t => t[1] >= n && (zone == null || t[2] === zone) && !list.some(b => b.table === t[0] && b.day === day && b.st !== "no" && Math.abs(MYL.min(b.h) - MYL.min(h)) < 120)).sort((a, b) => a[1] - b[1])[0];
MYL.seeded = () => MYL.seed.flatMap((d, i) => d.map((b, j) => ({ id: "s" + i + j, day: i, h: b[0], n: b[1], table: b[2], name: b[3], zone: MYL.tables.find(t => t[0] === b[2])[2], st: "ok" })));
/* horas de hoy que todavía no han pasado */
MYL.open = (day, h) => day > 0 || MYL.min(h) > new Date().getHours() * 60 + new Date().getMinutes() + 20;
MYL.first = MYL.slots.some(h => MYL.open(0, h)) ? 0 : 1;
MYL.esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
MYL.date = i => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + i); return d; };
MYL.day = (i, l, w = "long") => i < 2 ? MYL.tx[l].rel[i] : new Intl.DateTimeFormat(l, w === "long" ? { weekday: "long", day: "numeric", month: "long" } : { weekday: "short", day: "numeric" }).format(MYL.date(i));
MYL.price = (v, l) => l === "es" ? "$" + v : l === "de" ? v + " €" : "€" + v;
MYL.fill = (s, p) => s.replace(/\{(\w+)\}/g, (_, k) => p[k] ?? "");
/* convierte los datos de una reserva o un pedido en palabras del idioma actual */
MYL.words = (p, l) => {
  const t = MYL.tx[l], o = { ...p };
  if (p.day != null) o.d = MYL.day(p.day, l);
  if (p.zone != null) o.z = t.zones[p.zone];
  if (p.n) o.pp = p.n + " " + t.ppl[p.n > 1 ? 1 : 0];
  if (p.items) { o.list = p.items.map(([id, q]) => q + " × " + t.dish[id][0]).join("\n"); o.tot = MYL.price(p.total, l); o.how = t.how[p.how] + (p.where ? ": " + p.where : ""); }
  return o;
};
MYL.msg = (m, l) => MYL.fill(MYL.tx[l].msg[m.key], MYL.words(m.p || {}, l));
MYL.lang = () => { let l; try { l = localStorage.getItem("rjLang"); } catch { } l = (l || navigator.language || "es").slice(0, 2); return MYL.tx[l] ? l : "es"; };

MYL.tx = {
  es: {
    rel: ["hoy", "mañana"], zones: ["Terraza", "Salón", "Barra"], ppl: ["persona", "personas"], how: ["Recoger", "A domicilio", "En la mesa"],
    cat: { ent: "Para empezar", mar: "Del mar", len: "De la leña", pos: "Postres", beb: "Bebidas" },
    all: { glu: "gluten", lac: "leche", hue: "huevo", pes: "pescado", cru: "crustáceos", mol: "moluscos", fru: "frutos secos", mos: "mostaza", sul: "sulfitos" },
    dish: {
      tartar: ["Tartar de salmón", "Con aguacate, huevas y albahaca"], gambas: ["Langostinos a la sartén", "Mantequilla, ajo y pimienta negra"], ensalada: ["Ensalada de nueces", "Queso fresco, aceitunas y cebolla morada"],
      arroz: ["Arroz marinero", "Mejillones, langostinos y calamar, al estilo paella"], salmon: ["Salmón a la brasa", "Espárragos, granada y cebolla encurtida"], pulpo: ["Pulpo y langostinos", "A la leña, para compartir, con limón"],
      lomo: ["Lomo a la leña", "Sellado a fuego vivo y cortado al momento"], entrecot: ["Entrecot con espárragos", "Tomillo fresco y zanahorias asadas"], costillas: ["Costillas glaseadas", "Seis horas de horno y salsa de la casa"],
      tartaletas: ["Tartaletas de naranja", "Crema suave, moras y romero"], helado: ["Brownie con helado", "Vainilla y caramelo caliente"], chocolate: ["Torta de chocolate", "Húmeda, con chocolate amargo"],
      coctel: ["Whisky ahumado", "Con hielo grande y piel de naranja"], mojito: ["Mojito", "Hierbabuena, lima y soda"], tinto: ["Copa de tinto", "Selección de la semana"]
    },
    msg: {
      resOut: "Hola, quisiera reservar una mesa:\n{pp}, {d} a las {h}\n{z}\nA nombre de {name}", resOk: "¡Mesa confirmada, {name}!\n{pp}, {d} a las {h}\n{z}, mesa {table}\n\nTe la recordamos antes de venir.", resNo: "Hola, {name}. Lo sentimos, a esa hora no podemos recibirte. ¿Pruebas con otro día?",
      resAlt: "Hola, {name}. A las {h0} no podemos recibirte, pero tenemos mesa {d} a las {h}. ¿Te sirve?", resBye: "Entendido. Cuando quieras, aquí estamos.", remind: "Hola, {name}. Te esperamos {d} a las {h}. ¿Vienes?", remOk: "¡Perfecto! Tu mesa {table} te espera.", remNo: "Reserva cancelada. Gracias por avisar: la mesa ya está libre para otra persona.",
      ordOut: "Hola, quisiera pedir:\n{list}\n\n{how}\nTotal: {tot}\nA nombre de {name}", ordOk: "¡Pedido aceptado, {name}!\nEstará listo en unos {min} minutos.", ordNo: "Hola, {name}. Ahora mismo no podemos preparar tu pedido. Disculpa las molestias.", ordReady0: "{name}, tu pedido está listo. Ya puedes pasar a recogerlo.", ordReady1: "{name}, tu pedido va en camino.", ordReady2: "{name}, tu pedido ya va a la mesa.",
      ask: "¡Gracias por elegirnos, {name}! ¿Qué tal estuvo todo?", thanks: "Gracias por contárnoslo. ¡Hasta pronto!"
    },
    act: { yes: "Sí, me sirve", no: "No, gracias", come: "Sí, voy", cancel: "No puedo ir", good: "Muy rico", mid: "Bien", bad: "Puede mejorar" }
  },
  de: {
    rel: ["heute", "morgen"], zones: ["Terrasse", "Gastraum", "Bar"], ppl: ["Person", "Personen"], how: ["Abholung", "Lieferung", "Am Tisch"],
    cat: { ent: "Vorspeisen", mar: "Aus dem Meer", len: "Vom Holzfeuer", pos: "Desserts", beb: "Getränke" },
    all: { glu: "Gluten", lac: "Milch", hue: "Ei", pes: "Fisch", cru: "Krebstiere", mol: "Weichtiere", fru: "Schalenfrüchte", mos: "Senf", sul: "Sulfite" },
    dish: {
      tartar: ["Lachstatar", "Mit Avocado, Rogen und Basilikum"], gambas: ["Garnelen aus der Pfanne", "Butter, Knoblauch und schwarzer Pfeffer"], ensalada: ["Salat mit Walnüssen", "Frischkäse, Oliven und rote Zwiebeln"],
      arroz: ["Reis mit Meeresfrüchten", "Miesmuscheln, Garnelen und Kalmar, nach Paella-Art"], salmon: ["Gegrillter Lachs", "Spargel, Granatapfel und eingelegte Zwiebeln"], pulpo: ["Oktopus und Garnelen", "Vom Holzfeuer, zum Teilen, mit Zitrone"],
      lomo: ["Rinderfilet vom Holzfeuer", "Scharf angebraten und frisch aufgeschnitten"], entrecot: ["Entrecôte mit Spargel", "Frischer Thymian und geröstete Karotten"], costillas: ["Glasierte Rippchen", "Sechs Stunden im Ofen, mit Haussauce"],
      tartaletas: ["Orangentörtchen", "Feine Creme, Brombeeren und Rosmarin"], helado: ["Brownie mit Eis", "Vanille und warmes Karamell"], chocolate: ["Schokoladenkuchen", "Saftig, mit dunkler Schokolade"],
      coctel: ["Rauchiger Whisky", "Mit großem Eiswürfel und Orangenschale"], mojito: ["Mojito", "Minze, Limette und Soda"], tinto: ["Glas Rotwein", "Auswahl der Woche"]
    },
    msg: {
      resOut: "Hallo, ich möchte einen Tisch reservieren:\n{pp}, {d} um {h} Uhr\n{z}\nAuf den Namen {name}", resOk: "Tisch bestätigt, {name}!\n{pp}, {d} um {h} Uhr\n{z}, Tisch {table}\n\nWir erinnern dich vorher daran.", resNo: "Hallo {name}, um diese Zeit können wir dich leider nicht empfangen. Passt ein anderer Tag?",
      resAlt: "Hallo {name}, um {h0} Uhr geht es leider nicht, aber {d} um {h} Uhr ist ein Tisch frei. Passt das?", resBye: "Alles klar. Wir freuen uns auf ein anderes Mal.", remind: "Hallo {name}, wir erwarten dich {d} um {h} Uhr. Kommst du?", remOk: "Perfekt! Dein Tisch {table} ist bereit.", remNo: "Reservierung storniert. Danke für die Nachricht: Der Tisch ist wieder frei.",
      ordOut: "Hallo, ich möchte bestellen:\n{list}\n\n{how}\nSumme: {tot}\nAuf den Namen {name}", ordOk: "Bestellung angenommen, {name}!\nFertig in etwa {min} Minuten.", ordNo: "Hallo {name}, wir können deine Bestellung gerade leider nicht zubereiten.", ordReady0: "{name}, deine Bestellung ist fertig. Du kannst sie abholen.", ordReady1: "{name}, deine Bestellung ist unterwegs.", ordReady2: "{name}, deine Bestellung kommt an den Tisch.",
      ask: "Danke für deinen Besuch, {name}! Wie war alles?", thanks: "Danke für deine Rückmeldung. Bis bald!"
    },
    act: { yes: "Ja, passt", no: "Nein, danke", come: "Ja, ich komme", cancel: "Ich kann nicht", good: "Sehr lecker", mid: "Gut", bad: "Ausbaufähig" }
  },
  en: {
    rel: ["today", "tomorrow"], zones: ["Terrace", "Dining room", "Bar"], ppl: ["person", "people"], how: ["Pickup", "Delivery", "At the table"],
    cat: { ent: "To start", mar: "From the sea", len: "From the fire", pos: "Desserts", beb: "Drinks" },
    all: { glu: "gluten", lac: "milk", hue: "egg", pes: "fish", cru: "crustaceans", mol: "molluscs", fru: "nuts", mos: "mustard", sul: "sulphites" },
    dish: {
      tartar: ["Salmon tartare", "With avocado, roe and basil"], gambas: ["Pan-seared prawns", "Butter, garlic and black pepper"], ensalada: ["Walnut salad", "Fresh cheese, olives and red onion"],
      arroz: ["Seafood rice", "Mussels, prawns and squid, paella style"], salmon: ["Grilled salmon", "Asparagus, pomegranate and pickled onion"], pulpo: ["Octopus and prawns", "Wood-fired, to share, with lemon"],
      lomo: ["Wood-fired beef loin", "Seared over high heat and sliced to order"], entrecot: ["Ribeye with asparagus", "Fresh thyme and roasted carrots"], costillas: ["Glazed ribs", "Six hours in the oven, with house sauce"],
      tartaletas: ["Orange tartlets", "Smooth cream, blackberries and rosemary"], helado: ["Brownie with ice cream", "Vanilla and warm caramel"], chocolate: ["Chocolate cake", "Moist, with dark chocolate"],
      coctel: ["Smoky whisky", "With a large ice cube and orange peel"], mojito: ["Mojito", "Mint, lime and soda"], tinto: ["Glass of red", "Pick of the week"]
    },
    msg: {
      resOut: "Hi, I'd like to book a table:\n{pp}, {d} at {h}\n{z}\nUnder the name {name}", resOk: "Table confirmed, {name}!\n{pp}, {d} at {h}\n{z}, table {table}\n\nWe'll remind you before you come.", resNo: "Hi {name}, sorry, we can't host you at that time. Would another day work?",
      resAlt: "Hi {name}, we can't host you at {h0}, but we have a table {d} at {h}. Does that work?", resBye: "Understood. We're here whenever you like.", remind: "Hi {name}, we're expecting you {d} at {h}. Are you coming?", remOk: "Perfect! Table {table} is waiting for you.", remNo: "Booking cancelled. Thanks for telling us: the table is free again.",
      ordOut: "Hi, I'd like to order:\n{list}\n\n{how}\nTotal: {tot}\nUnder the name {name}", ordOk: "Order accepted, {name}!\nReady in about {min} minutes.", ordNo: "Hi {name}, we can't prepare your order right now. Sorry about that.", ordReady0: "{name}, your order is ready to pick up.", ordReady1: "{name}, your order is on its way.", ordReady2: "{name}, your order is coming to your table.",
      ask: "Thanks for choosing us, {name}! How was everything?", thanks: "Thanks for telling us. See you soon!"
    },
    act: { yes: "Yes, that works", no: "No, thanks", come: "Yes, I'm coming", cancel: "I can't make it", good: "Delicious", mid: "Good", bad: "Could be better" }
  }
};
