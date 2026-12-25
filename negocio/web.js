"use strict";
/* Proyecto de muestra «Marca y plan de negocio».
   Datos reales: BARRIOS, CIUDAD y la columna del sector en MES (fuentes al pie de cada parte).
   De muestra: INV, FIN, FIJOS y todo el simulador. */
const $ = id => document.getElementById(id);

/* id, habitantes, habitantes por km², edad media, x, y (esquema) */
const BARRIOS = [["Altlindenau", 19172, 8145, 36.8, 402, 88], ["Plagwitz", 17123, 10017, 38.7, 300, 312], ["Schleußig", 12506, 5978, 39.1, 466, 350], ["Kleinzschocher", 11039, 3647, 39.6, 232, 466], ["Lindenau", 8813, 9045, 36.0, 288, 168], ["Neulindenau", 8526, 3424, 44.2, 152, 186]];
const CIUDAD = [633592, 2145, 42.4];

const COLORES = [["#0C0908", 30, "#f5ece1", "12 9 8"], ["#F5ECE1", 26, "#1c1413", "245 236 225"], ["#9B1B30", 20, "#fff", "155 27 48"], ["#173F49", 12, "#fff", "23 63 73"], ["#D8743F", 12, "#0c0908", "216 116 63"]];

/* inversión inicial, financiación y costes fijos al mes, en euros */
const INV = [62000, 60000, 48000, 26000, 19000, 9000, 7000];
const TOTAL = INV.reduce((a, b) => a + b);
const FIN = [90000, TOTAL - 90000];
const FIJOS = { staff: 20000, rent: 4800, energy: 2700, ops: 3200, mkt: 900, maint: 2900 };
const FIJO = Object.values(FIJOS).reduce((a, b) => a + b);
const VAR = [.27, .03]; /* materia prima; consumibles y comisiones */
const DIAS = 360;
/* de 62 € con IVA, 46 son comida (7 %) y 16 bebida (19 %) */
const NETO = (46 / 1.07 + 16 / 1.19) / 62;
const ventas = (g, k) => g * k * NETO * DIAS / 12;
const resultado = (g, k) => ventas(g, k) * (1 - VAR[0] - VAR[1]) - FIJO;
const minimo = k => Math.ceil(FIJO / (k * NETO * DIAS / 12 * (1 - VAR[0] - VAR[1])));
/* mes a mes frente al sector: clave, importe con ventas v, % del sector */
const MES = [["staff", () => FIJOS.staff, 33.7], ["goods", v => v * VAR[0], 26.9], ["rent", () => FIJOS.rent, 9.1], ["ops", v => FIJOS.ops + v * VAR[1], 9.1], ["maint", () => FIJOS.maint, 7.1], ["energy", () => FIJOS.energy, 5.5], ["mkt", () => FIJOS.mkt, 1.4]];

const X = {
  es: {
    title: "Marca y plan de negocio | Demo de RJ Studio", copied: "Copiado: ", copy: "Copiar",
    col: [["Noche", "Fondo de la web y la carta"], ["Marfil", "Textos y papel"], ["Vino", "Botones y reservas"], ["Marea", "Lo que viene del mar"], ["Brasa", "Detalles de la leña"]],
    feed: ["Del mar", "De la leña", "Mesa para dos"],
    menu: [["Del mar", [["Salmón a la brasa", "Espárragos y granada", 34], ["Arroz marinero", "Mejillones, langostinos y calamar", 38], ["Pulpo y langostinos", "Para compartir, con limón", 42]]], ["De la leña", [["Costillas glaseadas", "Seis horas de horno", 46], ["Entrecot con espárragos", "Tomillo y zanahorias asadas", 54], ["Lomo a la leña", "Sellado a fuego vivo", 58]]]],
    seg: ["Habitantes", "Vecinos por km²", "Edad media"],
    cmp: ["Altlindenau y Plagwitz son los barrios con más gente", "Plagwitz es el barrio más poblado por km²", "Cinco de los seis barrios son más jóvenes que la ciudad"],
    city: "Leipzig, media", years: " años", water: ["Karl-Heine-Kanal", "Weiße Elster", "Centro"],
    finds: [["1,7", "personas viven de media en cada hogar de Plagwitz. En seis de cada diez vive una sola.", "Siete de las trece mesas son para dos, y la barra recibe a quien viene solo."], ["38,7", "años es la edad media en Plagwitz. En toda la ciudad es de 42,4.", "Publicidad en Instagram y reserva desde el celular."], ["10.017", "vecinos por km² en Plagwitz, casi cinco veces la media de la ciudad.", "Carteles en el barrio: muchos clientes pueden llegar a pie o en bici."], ["1.930 €", "netos al mes gana la persona típica de Leipzig: la mitad gana más y la mitad, menos.", "Cenar aquí es para una ocasión. Para entre semana, un menú de mediodía más económico."], ["2 millones", "de visitantes durmieron en Leipzig en 2025, 1,9 noches de media.", "Carta y reservas en varios idiomas, y ficha cuidada en los mapas."]],
    sc: ["Prudente", "Previsto", "Bueno"], win: "Al mes quedarían", lose: "Al mes faltarían", be: "Con este gasto por persona hacen falta {n} clientes al día para cubrir los costes.", beNo: "Con este gasto por persona harían falta {n} clientes al día: más de los que muestra este plan.",
    sum: ["Ventas sin IVA", "Costes", "Asientos ocupados al día"], zero: "ni gana ni pierde", now: "clientes", lineA: "Resultado al mes según los clientes al día",
    turn: n => (n * 100 / 46).toFixed(0) + " %",
    months: "Mes ", cal: [["Local y permisos", 1, 3], ["Obra y cocina", 2, 4], ["Marca y web", 2, 4], ["Equipo y pruebas", 4, 5], ["Campaña", 4, 6], ["Apertura", 6, 6]],
    inv: ["Cocina y parrilla de leña", "Reserva para los primeros meses", "Obra del local", "Mobiliario y vajilla", "Permisos y fianza del local", "Marca, web y apertura", "Primera compra de producto"],
    fin: ["Ahorros propios", "Préstamo"],
    cost: { staff: "Personal", goods: "Comida y bebida", rent: "Alquiler", ops: "Gestión, seguros y servicios", maint: "Mantenimiento, desgaste e intereses", energy: "Energía", mkt: "Publicidad" }, th: ["Gasto", "Al mes", "De las ventas", "Sector"], left: "Queda antes de impuestos"
  },
  de: {
    title: "Marke und Businessplan | Demo von RJ Studio", copied: "Kopiert: ", copy: "Kopieren",
    col: [["Nacht", "Hintergrund von Website und Karte"], ["Elfenbein", "Texte und Papier"], ["Wein", "Buttons und Reservierungen"], ["Flut", "Was aus dem Meer kommt"], ["Glut", "Details zum Holzfeuer"]],
    feed: ["Aus dem Meer", "Vom Feuer", "Tisch für zwei"],
    menu: [["Aus dem Meer", [["Gegrillter Lachs", "Spargel und Granatapfel", 34], ["Reis mit Meeresfrüchten", "Miesmuscheln, Garnelen, Kalmar", 38], ["Oktopus und Garnelen", "Zum Teilen, mit Zitrone", 42]]], ["Vom Holzfeuer", [["Glasierte Rippchen", "Sechs Stunden im Ofen", 46], ["Entrecôte mit Spargel", "Thymian und geröstete Karotten", 54], ["Rinderfilet", "Scharf angebraten", 58]]]],
    seg: ["Einwohner", "Einwohner je km²", "Durchschnittsalter"],
    cmp: ["In Altlindenau und Plagwitz leben die meisten Menschen", "Plagwitz ist am dichtesten besiedelt", "Fünf der sechs Ortsteile sind jünger als die Stadt"],
    city: "Leipzig gesamt", years: " Jahre", water: ["Karl-Heine-Kanal", "Weiße Elster", "Zentrum"],
    finds: [["1,7", "Personen leben im Schnitt in einem Plagwitzer Haushalt. In sechs von zehn lebt nur eine.", "Sieben der dreizehn Tische sind für zwei, und an der Bar sitzt man auch allein gut."], ["38,7", "Jahre beträgt das Durchschnittsalter in Plagwitz. In der ganzen Stadt sind es 42,4.", "Werbung auf Instagram und Reservierung per Handy."], ["10.017", "Einwohner je km² in Plagwitz, fast fünfmal so viele wie im Stadtdurchschnitt.", "Plakate im Viertel: Viele Gäste können zu Fuß oder mit dem Rad kommen."], ["1.930 €", "netto im Monat beträgt das mittlere Einkommen in Leipzig: Die Hälfte verdient mehr, die Hälfte weniger.", "Ein Abendessen hier ist etwas Besonderes. Für die Woche gibt es ein günstigeres Mittagsmenü."], ["2 Millionen", "Gäste übernachteten 2025 in Leipzig, im Schnitt 1,9 Nächte.", "Karte und Reservierung in mehreren Sprachen und ein gepflegter Eintrag in den Kartendiensten."]],
    sc: ["Vorsichtig", "Geplant", "Gut"], win: "Im Monat blieben übrig", lose: "Im Monat würden fehlen", be: "Bei diesen Ausgaben pro Person decken {n} Gäste am Tag die Kosten.", beNo: "Bei diesen Ausgaben pro Person wären {n} Gäste am Tag nötig: mehr, als dieser Plan zeigt.",
    sum: ["Umsatz ohne MwSt.", "Kosten", "Belegte Plätze am Tag"], zero: "kostendeckend", now: "Gäste", lineA: "Monatsergebnis nach Gästen pro Tag",
    turn: n => (n * 100 / 46).toFixed(0) + " %",
    months: "Monat ", cal: [["Lokal und Genehmigungen", 1, 3], ["Umbau und Küche", 2, 4], ["Marke und Website", 2, 4], ["Team und Probelauf", 4, 5], ["Kampagne", 4, 6], ["Eröffnung", 6, 6]],
    inv: ["Küche und Holzgrill", "Reserve für die ersten Monate", "Umbau", "Möbel und Geschirr", "Genehmigungen und Kaution", "Marke, Website und Eröffnung", "Erster Wareneinkauf"],
    fin: ["Eigene Mittel", "Darlehen"],
    cost: { staff: "Personal", goods: "Speisen und Getränke", rent: "Pacht", ops: "Verwaltung, Versicherung, Betrieb", maint: "Instandhaltung, Abschreibung, Zinsen", energy: "Energie", mkt: "Werbung" }, th: ["Ausgabe", "Im Monat", "Vom Umsatz", "Branche"], left: "Bleibt vor Steuern"
  },
  en: {
    title: "Brand and business plan | RJ Studio demo", copied: "Copied: ", copy: "Copy",
    col: [["Night", "Website and menu background"], ["Ivory", "Text and paper"], ["Wine", "Buttons and bookings"], ["Tide", "What comes from the sea"], ["Ember", "Wood-fire details"]],
    feed: ["From the sea", "From the fire", "Table for two"],
    menu: [["From the sea", [["Grilled salmon", "Asparagus and pomegranate", 34], ["Seafood rice", "Mussels, prawns and squid", 38], ["Octopus and prawns", "To share, with lemon", 42]]], ["From the fire", [["Glazed ribs", "Six hours in the oven", 46], ["Ribeye with asparagus", "Thyme and roasted carrots", 54], ["Wood-fired beef loin", "Seared over high heat", 58]]]],
    seg: ["Residents", "Residents per km²", "Average age"],
    cmp: ["Altlindenau and Plagwitz have the most residents", "Plagwitz is the most densely populated", "Five of the six districts are younger than the city"],
    city: "Leipzig overall", years: " years", water: ["Karl-Heine-Kanal", "Weiße Elster", "City centre"],
    finds: [["1.7", "people live in the average Plagwitz household. In six out of ten, just one.", "Seven of the thirteen tables are for two, and the bar suits people dining alone."], ["38.7", "years is the average age in Plagwitz. Across the city it is 42.4.", "Advertising on Instagram and booking on a phone."], ["10,017", "residents per km² in Plagwitz, almost five times the city average.", "Posters in the neighbourhood: many guests can come on foot or by bike."], ["€1,930", "a month after tax is the middle income in Leipzig: half earn more, half earn less.", "Dinner here is for an occasion. On weekdays, a more affordable lunch menu."], ["2 million", "visitors stayed overnight in Leipzig in 2025, for 1.9 nights on average.", "Menu and bookings in several languages, and a well-kept listing on maps."]],
    sc: ["Cautious", "Planned", "Good"], win: "Left over each month", lose: "Short each month", be: "At this spend per person, {n} guests a day cover the costs.", beNo: "At this spend per person it would take {n} guests a day: more than this plan shows.",
    sum: ["Sales before VAT", "Costs", "Seats filled per day"], zero: "break-even", now: "guests", lineA: "Monthly result by guests per day",
    turn: n => (n * 100 / 46).toFixed(0) + "%",
    months: "Month ", cal: [["Premises and permits", 1, 3], ["Building work and kitchen", 2, 4], ["Brand and website", 2, 4], ["Team and test runs", 4, 5], ["Campaign", 4, 6], ["Opening", 6, 6]],
    inv: ["Kitchen and wood grill", "Reserve for the first months", "Building work", "Furniture and tableware", "Permits and deposit", "Brand, website and opening", "First stock purchase"],
    fin: ["Own savings", "Loan"],
    cost: { staff: "Staff", goods: "Food and drink", rent: "Rent", ops: "Admin, insurance and services", maint: "Maintenance, wear and interest", energy: "Energy", mkt: "Advertising" }, th: ["Expense", "Per month", "Of sales", "Sector"], left: "Left before tax"
  }
};

/* textos fijos: el español está en el HTML */
const T = {
  de: {
    skip: "Zum Projekt", note: "Fiktives Restaurant, Beispielprojekt.", n1: "Visuelle Identität", n2: "Werbedesign", n3: "Marktstudie", n4: "Businessplan", n5: "Budget",
    h1: "Von der Idee zum Restaurant", lead: "So wird ein Geschäft vor der Eröffnung vorbereitet: Marke, Werbung, Kundschaft und Zahlen. Das Beispiel ist Marea y Leña, ein erfundenes Restaurant.", see: "Projekt ansehen", web: "Website des Restaurants öffnen",
    claim: "Vom Meer<br>und vom <i>Feuer</i>", menu: "Speisekarte",
    mT: "Visuelle Identität", mS: "Logo, Farben und Schriften, an denen man das Restaurant erkennt: an der Tür, auf der Karte und am Handy.", lg1: "Hauptlogo für Fassade, Karte und Website", lg2: "Monogramm M und L für kleine Flächen", lg3: "Auf Wein", lg4: "Auf einem Foto", palT: "Farbpalette", tyT: "Schriften", ty1: "für Name, Titel und Gerichte", tyX: "Fisch des Tages und Fleisch vom offenen Feuer, auf einer Terrasse am Wasser.", ty2: "zum Lesen: Texte, Preise und Buttons",
    pT: "Werbedesign", pS: "Dieselbe Marke überall, wo Gäste ihr begegnen: auf der Straße, in den sozialen Medien und am Tisch.", pc1: "Straßenplakat", pc2: "Instagram-Beiträge", pc3: "Story zur Eröffnung", pc4: "Speisekarte für den Tisch", pc5: "Visitenkarte", story: "Freitag ist Eröffnung", storyB: "Tisch reservieren", addr: "Paseo del Muelle 8<br>Täglich 12:00 bis 23:00",
    eT: "Marktstudie", eS: "Wo eröffnen, und für wen? Wir vergleichen sechs Ortsteile im Leipziger Westen, nah an den Kanälen. Diese Daten sind echt und amtlich, von 2025.", mapN: "Schema, nicht maßstabsgetreu. Die Kreisgröße zeigt die Einwohnerzahl.", fT: "Was die Daten sagen und was daraus folgt",
    todo: "<b>Was noch vor Ort zu prüfen wäre:</b> wie viele ähnliche Restaurants es in der Nähe gibt, wie viele Menschen zu jeder Uhrzeit vorbeikommen und welche Genehmigungen das Lokal hat.",
    src: 'Quellen: Stadt Leipzig, Amt für Statistik und Wahlen (<a href="https://statistik.leipzig.de/statdist/table.aspx?cat=2&amp;rub=1">Einwohner</a>, <a href="https://statistik.leipzig.de/statdist/table.aspx?cat=2&amp;rub=3&amp;obj=0">Alter</a>, <a href="https://statistik.leipzig.de/statdist/table.aspx?cat=2&amp;rub=9&amp;obj=0">Dichte</a> und <a href="https://statistik.leipzig.de/statdist/table_area.aspx?dist=51">Haushalte</a>, Stand 31.12.2025). Einkommen: Kommunale Bürgerumfrage 2025, laut <a href="https://www.l-iz.de/politik/kassensturz/2026/11/kommunale-burgerumfrage-leipzigs-statistikamt-auswertung-2025-677093">Leipziger Zeitung</a>. Tourismus: <a href="https://www.leipzig.travel/en/news/guest-statistics-2025">Leipzig Tourismus</a>, 2025. Die Dichte schließt Nebenwohnsitze ein.',
    bT: "Businessplan", bS: "Was verkauft wird, an wen und wie viele Gäste kommen müssen, damit sich das Restaurant trägt.", idea: "<div><dt>Das Angebot</dt><dd>Fisch des Tages und Fleisch vom Holzfeuer, mit offener Küche.</dd></div><div><dt>Für wen</dt><dd>Paare und kleine Gruppen aus dem Viertel sowie Gäste der Stadt.</dd></div><div><dt>Die Einnahmen</dt><dd>Tische mittags und abends, dazu Bestellungen zum Abholen.</dd></div><div><dt>Der Weg zum Gast</dt><dd>Instagram, Kartendienste, Plakate im Viertel und Reservierung per Handy.</dd></div>",
    sT: "Wie viele Gäste sind nötig?", sS: "Bewege die Regler und sieh dir das Ergebnis an. Alle Zahlen sind Beispiele.", gL: "Gäste am Tag", kL: "Ausgaben pro Person, mit MwSt.", simN: "46 Plätze, 360 Tage geöffnet. Vor Steuern und vor dem Gehalt der Inhaber. Bei mehr als 36 Gästen am Tag wäre mehr Personal nötig.", calT: "Sechs Monate bis zur Eröffnung",
    qT: "Budget des Unternehmens", qS: "Was die Eröffnung kostet, woher das Geld kommt und was jeder Monat kostet. Alle Zahlen sind Beispiele, ohne MwSt.", invL: "Für die Eröffnung nötig", mesT: "Jeder Monat im Branchenvergleich", mesS: "Bei 32 Gästen am Tag. Die letzte Spalte ist der echte Durchschnitt gepachteter Restaurants in Sachsen mit über 500.000 € Jahresumsatz.",
    warn: "<b>Worauf wir am meisten achten würden:</b> Dieser Plan setzt pro Platz rund viermal so viel um wie der Branchendurchschnitt, weil er hohe Preise und zwei volle Durchgänge annimmt. Vor der Investition müsste man prüfen, ob das Viertel mitzieht.",
    src2: 'Quelle der Branchenwerte: BBE Handelsberatung, <a href="https://www.ihk.de/blueprint/servlet/resource/blob/1909662/7a04b7803335f7ffa67c39386c85938f/betriebsvergleich-gastgewerbe-sachsen-2018-data.pdf">Betriebsvergleich Gastgewerbe Sachsen</a>, veröffentlicht von den IHKs, mit Zahlen von 2016. Mehrwertsteuer: 7 % auf Speisen und 19 % auf Getränke.',
    cT: "Du hast eine Geschäftsidee?", cS: "Wir bereiten das ganze Projekt vor oder nur den Teil, den du brauchst.", cB: "Angebot anfragen", foot: "Fiktives Restaurant, Demo von RJ Studio. Die Geschäftszahlen sind Beispiele, keine Prognose, und ersetzen keine Steuer- oder Rechtsberatung. Fotos von Unsplash.",
    langL: "Sprache", navL: "Teile des Projekts", lgA: "Aufbau des Monogramms", mapA: "Schema von sechs Leipziger Ortsteilen", segL: "Kennzahl", scL: "Szenario"
  },
  en: {
    skip: "Skip to the project", note: "Fictitious restaurant, sample project.", n1: "Visual identity", n2: "Advertising design", n3: "Market study", n4: "Business plan", n5: "Budget",
    h1: "From idea to restaurant", lead: "This is how a business gets ready before it opens: its brand, its advertising, its customers and its numbers. The example is Marea y Leña, an invented restaurant.", see: "See the project", web: "Open the restaurant website",
    claim: "From sea<br>and <i>fire</i>", menu: "Menu",
    mT: "Visual identity", mS: "The logo, colours and lettering that make the restaurant recognisable at the door, on the menu and on a phone.", lg1: "Main logo, for the façade, the menu and the website", lg2: "M and L monogram, for small spaces", lg3: "On wine", lg4: "On a photograph", palT: "Colour palette", tyT: "Lettering", ty1: "for the name, titles and dishes", tyX: "Catch of the day and meat over live fire, on a terrace by the water.", ty2: "for reading: text, prices and buttons",
    pT: "Advertising design", pS: "The same brand wherever guests come across it: on the street, on social media and at the table.", pc1: "Street poster", pc2: "Instagram posts", pc3: "Story for the opening", pc4: "Table menu", pc5: "Business card", story: "We open on Friday", storyB: "Book your table", addr: "Paseo del Muelle 8<br>Every day, 12:00 to 23:00",
    eT: "Market study", eS: "Where to open, and for whom? We compare six districts in the west of Leipzig, close to the canals. These figures are real and official, from 2025.", mapN: "Diagram, not to scale. Circle size shows the number of residents.", fT: "What the data says and what we decide from it",
    todo: "<b>What still needs checking on the street:</b> how many similar restaurants are nearby, how many people walk past at each hour and which permits the premises have.",
    src: 'Sources: Stadt Leipzig, Amt für Statistik und Wahlen (<a href="https://statistik.leipzig.de/statdist/table.aspx?cat=2&amp;rub=1">residents</a>, <a href="https://statistik.leipzig.de/statdist/table.aspx?cat=2&amp;rub=3&amp;obj=0">age</a>, <a href="https://statistik.leipzig.de/statdist/table.aspx?cat=2&amp;rub=9&amp;obj=0">density</a> and <a href="https://statistik.leipzig.de/statdist/table_area.aspx?dist=51">households</a>, as of 31/12/2025). Income: 2025 city survey, as reported by <a href="https://www.l-iz.de/politik/kassensturz/2026/11/kommunale-burgerumfrage-leipzigs-statistikamt-auswertung-2025-677093">Leipziger Zeitung</a>. Tourism: <a href="https://www.leipzig.travel/en/news/guest-statistics-2025">Leipzig Tourismus</a>, 2025. Density includes second homes.',
    bT: "Business plan", bS: "What is sold, to whom, and how many people need to come for the restaurant to support itself.", idea: "<div><dt>The offer</dt><dd>Catch of the day and wood-fired meat, with an open kitchen.</dd></div><div><dt>For whom</dt><dd>Couples and small groups from the area, and visitors to the city.</dd></div><div><dt>How it earns</dt><dd>Tables at lunch and dinner, plus orders for pickup.</dd></div><div><dt>How people find it</dt><dd>Instagram, maps, posters in the area and booking on a phone.</dd></div>",
    sT: "How many guests does it take?", sS: "Move the sliders and watch the result. Sample figures.", gL: "Guests per day", kL: "Spend per person, with VAT", simN: "46 seats, open 360 days. Before tax and the owner’s salary. Above 36 guests a day, more staff would be needed.", calT: "Six months to opening day",
    qT: "Business budget", qS: "What it costs to open, where the money comes from and what each month costs. These are sample figures, before VAT.", invL: "Needed to open", mesT: "Each month, compared with the sector", mesS: "With 32 guests a day. The last column is the real average for leased restaurants in Saxony with annual sales above €500,000.",
    warn: "<b>What we would watch most closely:</b> this plan sells about four times the sector average per seat, because prices are high and it fills two sittings. Before investing, you would need to test that the area responds.",
    src2: 'Sector source: BBE Handelsberatung, <a href="https://www.ihk.de/blueprint/servlet/resource/blob/1909662/7a04b7803335f7ffa67c39386c85938f/betriebsvergleich-gastgewerbe-sachsen-2018-data.pdf">Betriebsvergleich Gastgewerbe Sachsen</a>, published by the chambers of commerce (IHK), with 2016 accounts. German VAT: 7% on food and 19% on drinks.',
    cT: "Do you have a business idea?", cS: "We prepare the whole project or just the part you need.", cB: "Request a quote", foot: "Fictitious restaurant, demo by RJ Studio. The business figures are samples, not a forecast, and do not replace tax or legal advice. Photos from Unsplash.",
    langL: "Language", navL: "Parts of the project", lgA: "Monogram construction", mapA: "Diagram of six Leipzig districts", segL: "Figure", scL: "Scenario"
  },
  es: {}
};
document.querySelectorAll("[data-i]").forEach(e => T.es[e.dataset.i] = e.innerHTML);
document.querySelectorAll("[data-al]").forEach(e => T.es[e.dataset.al] = e.getAttribute("aria-label"));
T.es.mapA = "Esquema de seis barrios de Leipzig";

let L = "es", M = 1, G = 32, K = 62;
const num = (v, d = 0) => new Intl.NumberFormat(L === "en" ? "en-GB" : "de-DE", { minimumFractionDigits: d, maximumFractionDigits: d }).format(v);
const eur = v => L === "en" ? (v < 0 ? "−" : "") + "€" + num(Math.abs(v)) : num(v) + "\u00a0€";
const r10 = v => Math.round(v / 10) * 10;
const pct = v => num(v, 1) + (L === "en" ? "%" : "\u00a0%");
const logo = '<svg aria-hidden="true"><use href="#ml"/></svg>';
const foto = n => `<img src="../restaurante/img/${n}.webp" width="900" height="1000" alt="" loading="lazy">`;
const pulsa = (box, i) => [...box.children].forEach((b, k) => b.setAttribute("aria-pressed", k === i));

function marca(x) {
  $("pal").innerHTML = COLORES.map(([h, f, c, rgb], i) => `<li style="--f:${f}"><button type="button" data-h="${h}" style="background:${h};color:${c}"><span class="sr">${x.copy}</span><b>${x.col[i][0]}</b>${h}<br>RGB ${rgb}<br>${x.col[i][1]}</button></li>`).join("");
  const c = (t, bg, col) => `<div style="background:${bg};color:${col}">${t}</div>`, f = x.feed;
  $("feed").innerHTML = [`<div>${foto("pulpo")}</div>`, c(f[0], "#173f49", "#fff"), `<div>${foto("lomo")}</div>`, c(logo, "#f5ece1", "#9b1b30"), `<div>${foto("gambas")}</div>`, c(f[1], "#d8743f", "#0c0908"), `<div>${foto("tinto")}</div>`, c(f[2], "#9b1b30", "#fff"), `<div>${foto("salmon")}</div>`].join("");
  $("spread").innerHTML = `<div class="ph">${foto("salmon")}</div><div class="pg">${x.menu.map(([h, d]) => `<p class="h">${h}</p><dl>${d.map(([a, b, p]) => `<div><dt>${a}<small>${b}</small></dt><dd>${eur(p)}</dd></div>`).join("")}</dl>`).join("")}</div>`;
}

function mercado(x) {
  const val = b => b[M + 1], fmt = v => M === 2 ? num(v, 1) + x.years : num(v), top = Math.max(...BARRIOS.map(val)), low = Math.min(...BARRIOS.map(val));
  $("seg").innerHTML = x.seg.map((s, i) => `<button type="button" data-m="${i}" aria-pressed="${i === M}">${s}</button>`).join("");
  $("cmpT").textContent = x.cmp[M];
  /* más oscuro = más cerca de lo que busca el restaurante (más gente, más densidad, menos edad) */
  const w = b => { const t = (val(b) - low) / (top - low); return M === 2 ? 1 - t : t; };
  const mix = t => `color-mix(in srgb, #9b1b30 ${Math.round(18 + 82 * t)}%, #f5ece1)`;
  const row = (n, v, cls) => `<li class="${cls}"><span>${n}</span><span>${fmt(v)}</span><i style="--w:${v / Math.max(top, M ? CIUDAD[M] : 0) * 100}%"></i></li>`;
  $("bars").innerHTML = [...BARRIOS].sort((a, b) => M === 2 ? val(a) - val(b) : val(b) - val(a)).map(b => row(b[0], val(b), b[0] === "Plagwitz" ? "on" : "")).join("") + (M ? row(x.city, CIUDAD[M], "city") : "");
  $("map").innerHTML = `<path class="w" stroke-width="11" d="M372 540C396 470 404 430 392 372S388 270 420 226 480 200 560 206"/><text class="wt" x="462" y="238">${x.water[1]}</text>` +
    BARRIOS.map(b => { const r = Math.sqrt(b[1]) * .6, t = w(b), c = t > .42 ? "#fff" : "#1c1413"; return `<g class="d${b[0] === "Plagwitz" ? " on" : ""}"><circle cx="${b[4]}" cy="${b[5]}" r="${r}" style="fill:${mix(t)}"/><text x="${b[4]}" y="${b[5] + (b[0] === "Plagwitz" ? 12 : -4)}" fill="${c}" style="font-size:${b[0].length > 10 ? 15 : 17}px">${b[0]}</text><text class="v" x="${b[4]}" y="${b[5] + (b[0] === "Plagwitz" ? 40 : 24)}" fill="${c}">${M === 2 ? num(val(b), 1) : num(val(b))}</text></g>`; }).join("") +
    `<path class="w" stroke-width="6" d="M388 300C352 262 318 262 282 268S214 262 186 244"/><text class="wt" x="60" y="282">${x.water[0]}</text><text class="wt" x="492" y="188" style="fill:#1c1413">${x.water[2]} →</text>` +
    `<g transform="translate(300 266)"><circle r="15" fill="#0c0908" stroke="#f5ece1" stroke-width="2"/><use href="#ml" x="-9" y="-6" width="18" height="12" fill="#f5ece1"/></g>`;
  $("finds").innerHTML = x.finds.map(([n, a, b]) => `<li><strong>${n}</strong><p>${a}</p><p class="do">${b}</p></li>`).join("");
}

function simula() {
  const x = X[L], v = ventas(G, K), r = resultado(G, K), be = minimo(K);
  $("gO").textContent = G; $("kO").textContent = eur(K); $("g").value = G; $("k").value = K;
  $("rL").textContent = r < 0 ? x.lose : x.win; $("rV").textContent = eur(r10(Math.abs(r)));
  $("rB").textContent = (be > 46 ? x.beNo : x.be).replace("{n}", be);
  $("rD").innerHTML = [[x.sum[0], eur(r10(v))], [x.sum[1], eur(r10(v) - r10(r))], [x.sum[2], x.turn(G)]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("");
  pulsa($("sc"), K === 62 ? [26, 32, 36].indexOf(G) : -1);
  const s = $("line"), W = s.clientWidth || 500, H = 190, a = resultado(16, 50), b = resultado(36, 75), X0 = g => 8 + (g - 16) / 20 * (W - 16), Y = q => H - 26 - (q - a) / (b - a) * (H - 44);
  const z = Y(0), px = X0(G), py = Y(r);
  s.setAttribute("viewBox", `0 0 ${W} ${H}`); s.setAttribute("aria-label", x.lineA);
  s.innerHTML = `<path d="M0 ${z}H${W}" stroke="#ffffff80" stroke-dasharray="4 5"/><text x="0" y="${z - 8}">${x.zero}</text><path d="M${X0(16)} ${Y(resultado(16, K))}L${X0(36)} ${Y(resultado(36, K))}" stroke="#fff" stroke-width="2"/><path d="M${px} ${py}V${H - 22}" stroke="#ffffff66"/><circle cx="${px}" cy="${py}" r="9" fill="#d8743f" stroke="#fff" stroke-width="2"/><text x="${Math.min(Math.max(px, 40), W - 40)}" y="${H - 4}" text-anchor="middle">${G} ${x.now}</text>`;
}

function plan(x) {
  $("sc").innerHTML = x.sc.map((s, i) => `<button type="button" data-s="${[26, 32, 36][i]}">${s}</button>`).join("");
  $("cal").innerHTML = '<span class="m k" style="border:0"></span>' + [1, 2, 3, 4, 5, 6].map(m => `<span class="m"><span class="sr">${x.months}</span>${m}</span>`).join("") + x.cal.map(([n, a, b], i) => `<span class="t">${n}</span><span class="b${i === 5 ? " z" : ""}" data-a="${a}" data-b="${b}"><span class="sr">${x.months}${a}${b > a ? "–" + b : ""}</span></span>`).join("");
  ejes(); simula();
}
/* en computadora la primera columna lleva el nombre de cada tarea */
function ejes() { const o = innerWidth > 760 ? 1 : 0; document.querySelectorAll("#cal .b").forEach(e => { e.style.setProperty("--c", `${+e.dataset.a + o}/${+e.dataset.b + 1 + o}`); }); }

function presupuesto(x) {
  $("invV").textContent = eur(TOTAL);
  $("fin").innerHTML = `<div class="st" aria-hidden="true">${FIN.map(v => `<i style="flex:${v}"></i>`).join("")}</div>` + FIN.map((v, i) => `<p><i style="background:var(--${i ? "ember" : "ivory"})"></i>${x.fin[i]}<b>${eur(v)}</b></p>`).join("");
  $("invB").innerHTML = INV.map((v, i) => `<li><span>${x.inv[i]}</span><span>${eur(v)}</span><i style="--w:${v / INV[0] * 100}%"></i></li>`).join("");
  const v = ventas(32, 62), r = resultado(32, 62);
  $("tab").innerHTML = `<thead><tr>${x.th.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>` + MES.map(([k, f, s]) => `<tr><th scope="row">${x.cost[k]}</th><td>${eur(r10(f(v)))}</td><td>${pct(f(v) / v * 100)}</td><td>${pct(s)}</td></tr>`).join("") + `<tr class="t"><th scope="row">${x.left}</th><td>${eur(r10(r))}</td><td>${pct(r / v * 100)}</td><td>${pct(7.2)}</td></tr></tbody>`;
}

function pinta(l) {
  L = l; const x = X[l]; document.documentElement.lang = l; document.title = x.title;
  document.querySelectorAll("[data-i]").forEach(e => { const t = T[l][e.dataset.i] ?? T.es[e.dataset.i]; e.innerHTML = t; });
  document.querySelectorAll("[data-al]").forEach(e => e.setAttribute("aria-label", T[l][e.dataset.al]));
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === l));
  marca(x); mercado(x); plan(x); presupuesto(x);
}

document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.lang) { try { localStorage.setItem("rjLang", b.dataset.lang); } catch { } pinta(b.dataset.lang); }
  if (b.dataset.h) { const c = b.lastChild, t = X[L].col[COLORES.findIndex(y => y[0] === b.dataset.h)][1]; navigator.clipboard?.writeText(b.dataset.h).then(() => { c.textContent = $("cp").textContent = X[L].copied + b.dataset.h; setTimeout(() => c.textContent = t, 1600); }).catch(() => { }); }
  if (b.dataset.m) { M = +b.dataset.m; mercado(X[L]); $("seg").children[M].focus(); }
  if (b.dataset.s) { G = +b.dataset.s; K = 62; simula(); }
});
$("g").addEventListener("input", e => { G = +e.target.value; simula(); });
$("k").addEventListener("input", e => { K = +e.target.value; simula(); });
let ancho = 0; addEventListener("resize", () => { if (ancho !== innerWidth) { ancho = innerWidth; ejes(); simula(); } });
const links = [...document.querySelectorAll(".top a")];
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => {
    if (a.hash !== "#" + e.target.id) return a.removeAttribute("aria-current");
    a.setAttribute("aria-current", "true"); a.parentNode.scrollTo({ left: a.offsetLeft - 18, behavior: "smooth" });
  });
}), { rootMargin: "-45% 0px -50%" });
document.querySelectorAll("section[id]").forEach(s => io.observe(s));
let ini; try { ini = localStorage.getItem("rjLang"); } catch { }
ini = (ini || navigator.language || "es").slice(0, 2);
pinta(X[ini] ? ini : "es");
