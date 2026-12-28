"use strict";
/* Estilos de partida del generador de demos. Todos los platos, precios y fotos son de muestra.
   Plato: [foto, categoría, precio, [nombre, descripción] en es, de y en]. */
const ESTILOS = {
  criolla: {
    nom: "Comida venezolana y latina", letra: "caprasimo", color: "#ffc933", fondo: "o", noche: "11 46 37", portada: "parrilla-arepas", fuego: "patacon", sitios: ["terraza", "local"],
    lema: { es: "Arepas a la brasa, patacones y jugos hechos al momento.", de: "Arepas vom Grill, Patacones und frisch gemachte Säfte.", en: "Grilled arepas, patacones and juices made to order." },
    frase: { es: "Sabor de casa, hecho al momento", de: "Geschmack von zu Hause, frisch gemacht", en: "A taste of home, made to order" },
    cats: [{ es: "Para picar", de: "Kleinigkeiten", en: "Snacks" }, { es: "Platos fuertes", de: "Hauptgerichte", en: "Mains" }, { es: "Dulces y jugos", de: "Süßes und Säfte", en: "Sweets and juices" }],
    platos: [
      ["empanada", 0, 3, ["Empanada de carne", "Masa de maíz crujiente y carne guisada"], ["Empanada mit Fleisch", "Knuspriger Maisteig mit geschmortem Fleisch"], ["Beef empanada", "Crisp corn dough with slow-cooked beef"]],
      ["pastelitos", 0, 6, ["Pastelitos", "Ración para compartir, recién fritos"], ["Pastelitos", "Portion zum Teilen, frisch frittiert"], ["Pastelitos", "Freshly fried, to share"]],
      ["platano", 0, 4, ["Tostones finos", "Plátano verde crujiente"], ["Kochbananen-Chips", "Dünn und knusprig"], ["Plantain chips", "Thin and crunchy"]],
      ["patacon", 1, 9, ["Patacón de carne mechada", "Con repollo, tomate, queso y salsa de la casa"], ["Patacón mit Zupffleisch", "Mit Kohl, Tomate, Käse und Haussauce"], ["Shredded beef patacón", "With cabbage, tomato, cheese and house sauce"]],
      ["arepa", 1, 7, ["Arepa de pernil", "Pernil jugoso y queso blanco"], ["Arepa mit Schweinebraten", "Saftiger Braten und weißer Käse"], ["Roast pork arepa", "Juicy pork and white cheese"]],
      ["pescado", 1, 14, ["Pescado a la parrilla", "Con plátano frito, cebolla y limón"], ["Gegrillter Fisch", "Mit gebratener Kochbanane, Zwiebeln und Limette"], ["Grilled fish", "With fried plantain, onion and lime"]],
      ["tajadas", 2, 4, ["Tajadas caramelizadas", "Plátano maduro, dulce y dorado"], ["Karamellisierte Kochbanane", "Reif, süß und goldbraun"], ["Caramelised plantain", "Ripe, sweet and golden"]],
      ["tortapan", 2, 4, ["Torta de pan", "Con pasas y crema"], ["Brotkuchen", "Mit Rosinen und Creme"], ["Bread pudding cake", "With raisins and cream"]],
      ["parchita", 2, 3, ["Jugo de parchita", "Natural y bien frío"], ["Maracujasaft", "Frisch und gut gekühlt"], ["Passion fruit juice", "Fresh and ice cold"]]
    ]
  },
  mar: {
    nom: "Pescados, mariscos y parrilla", letra: "bodoni", color: "#9b1b30", fondo: "o", noche: "12 9 8", portada: "portada", fuego: "fuego", sitios: ["terraza", "salon"],
    lema: { es: "Pescado del día y carnes a fuego vivo.", de: "Fisch des Tages und Fleisch über offenem Feuer.", en: "Catch of the day and meat over open fire." },
    frase: { es: "La cocina, a la vista", de: "Die Küche im Blick", en: "The kitchen in full view" },
    cats: [{ es: "Para empezar", de: "Vorspeisen", en: "To start" }, { es: "Del mar", de: "Aus dem Meer", en: "From the sea" }, { es: "De la parrilla", de: "Vom Grill", en: "From the grill" }, { es: "Postres", de: "Desserts", en: "Desserts" }],
    platos: [
      ["tartar", 0, 14, ["Tartar de salmón", "Con aguacate, huevas y albahaca"], ["Lachstatar", "Mit Avocado, Rogen und Basilikum"], ["Salmon tartare", "With avocado, roe and basil"]],
      ["gambas", 0, 16, ["Langostinos a la sartén", "Mantequilla, ajo y pimienta negra"], ["Garnelen aus der Pfanne", "Butter, Knoblauch und schwarzer Pfeffer"], ["Pan-seared prawns", "Butter, garlic and black pepper"]],
      ["ensalada", 0, 9, ["Ensalada de nueces", "Queso fresco, aceitunas y cebolla morada"], ["Salat mit Walnüssen", "Frischkäse, Oliven und rote Zwiebeln"], ["Walnut salad", "Fresh cheese, olives and red onion"]],
      ["arroz", 1, 22, ["Arroz marinero", "Mejillones, langostinos y calamar"], ["Reis mit Meeresfrüchten", "Miesmuscheln, Garnelen und Kalmar"], ["Seafood rice", "Mussels, prawns and squid"]],
      ["pulpo", 1, 24, ["Pulpo y langostinos", "Para compartir, con limón"], ["Oktopus und Garnelen", "Zum Teilen, mit Zitrone"], ["Octopus and prawns", "To share, with lemon"]],
      ["salmon", 1, 19, ["Salmón a la brasa", "Espárragos, granada y cebolla encurtida"], ["Gegrillter Lachs", "Spargel, Granatapfel und eingelegte Zwiebeln"], ["Grilled salmon", "Asparagus, pomegranate and pickled onion"]],
      ["lomo", 2, 26, ["Lomo a la parrilla", "Sellado a fuego vivo y cortado al momento"], ["Rinderfilet vom Grill", "Scharf angebraten und frisch aufgeschnitten"], ["Grilled beef loin", "Seared over high heat and sliced to order"]],
      ["entrecot", 2, 24, ["Entrecot con espárragos", "Tomillo fresco y zanahorias asadas"], ["Entrecôte mit Spargel", "Frischer Thymian und geröstete Karotten"], ["Ribeye with asparagus", "Fresh thyme and roasted carrots"]],
      ["costillas", 2, 20, ["Costillas glaseadas", "Horneadas despacio, con salsa de la casa"], ["Glasierte Rippchen", "Langsam gegart, mit Haussauce"], ["Glazed ribs", "Slow-cooked, with house sauce"]],
      ["helado", 3, 7, ["Brownie con helado", "Vainilla y caramelo caliente"], ["Brownie mit Eis", "Vanille und warmes Karamell"], ["Brownie with ice cream", "Vanilla and warm caramel"]],
      ["tartaletas", 3, 7, ["Tartaletas de naranja", "Crema suave, moras y romero"], ["Orangentörtchen", "Feine Creme, Brombeeren und Rosmarin"], ["Orange tartlets", "Smooth cream, blackberries and rosemary"]],
      ["coctel", 3, 9, ["Cóctel ahumado", "Con hielo grande y piel de naranja"], ["Rauchiger Cocktail", "Mit großem Eiswürfel und Orangenschale"], ["Smoky cocktail", "With a large ice cube and orange peel"]]
    ]
  },
  pizza: {
    nom: "Pizzería y pasta", letra: "abril", color: "#c8231a", fondo: "o", noche: "20 9 7", portada: "horno", fuego: "fuegopizza", sitios: ["salon", "ventana"],
    lema: { es: "Pizza al horno de leña y pasta recién hecha.", de: "Pizza aus dem Holzofen und frische Pasta.", en: "Wood-fired pizza and fresh pasta." },
    frase: { es: "Del horno a tu mesa", de: "Vom Ofen auf den Tisch", en: "From the oven to your table" },
    cats: [{ es: "Pizzas", de: "Pizza", en: "Pizza" }, { es: "Pastas", de: "Pasta", en: "Pasta" }, { es: "Postres y vino", de: "Dessert und Wein", en: "Dessert and wine" }],
    platos: [
      ["margarita", 0, 10, ["Margarita", "Tomate, mozzarella y albahaca"], ["Margherita", "Tomate, Mozzarella und Basilikum"], ["Margherita", "Tomato, mozzarella and basil"]],
      ["pepperoni", 0, 12, ["Pepperoni", "Mozzarella y pepperoni crujiente"], ["Salami", "Mozzarella und knusprige Salami"], ["Pepperoni", "Mozzarella and crisp pepperoni"]],
      ["rucula", 0, 13, ["Rúcula y queso fresco", "Se termina al salir del horno"], ["Rucola und Frischkäse", "Nach dem Backen frisch belegt"], ["Rocket and fresh cheese", "Finished as it leaves the oven"]],
      ["bolonesa", 1, 12, ["Pasta a la boloñesa", "Carne guisada a fuego lento"], ["Pasta Bolognese", "Langsam geschmorte Fleischsauce"], ["Pasta bolognese", "Slow-cooked meat sauce"]],
      ["setas", 1, 13, ["Tagliatelle con setas", "Salvia y parmesano"], ["Tagliatelle mit Pilzen", "Salbei und Parmesan"], ["Mushroom tagliatelle", "Sage and parmesan"]],
      ["tomate", 1, 10, ["Espaguetis al tomate", "Salsa de la casa y hierbas"], ["Spaghetti mit Tomatensauce", "Haussauce und Kräuter"], ["Spaghetti with tomato", "House sauce and herbs"]],
      ["tiramisu", 2, 6, ["Tiramisú", "Café, mascarpone y cacao"], ["Tiramisu", "Kaffee, Mascarpone und Kakao"], ["Tiramisu", "Coffee, mascarpone and cocoa"]],
      ["queso", 2, 6, ["Tarta de queso", "Horneada y muy cremosa"], ["Käsekuchen", "Gebacken und sehr cremig"], ["Baked cheesecake", "Rich and creamy"]],
      ["tinto", 2, 5, ["Copa de tinto", "Selección de la semana"], ["Glas Rotwein", "Auswahl der Woche"], ["Glass of red", "Pick of the week"]]
    ]
  },
  cafe: {
    nom: "Café, panadería y desayunos", letra: "fraunces", color: "#8a4b1f", fondo: "c", noche: "31 19 13", portada: "croissant", fuego: "barra", sitios: ["ventana", "local"],
    lema: { es: "Desayunos, café de verdad y dulces del día.", de: "Frühstück, richtig guter Kaffee und Süßes des Tages.", en: "Breakfast, proper coffee and today's bakes." },
    frase: { es: "Tu café, hecho despacio", de: "Dein Kaffee, mit Ruhe gemacht", en: "Your coffee, made with care" },
    cats: [{ es: "Desayunos", de: "Frühstück", en: "Breakfast" }, { es: "Café y horno", de: "Kaffee und Gebäck", en: "Coffee and bakery" }, { es: "Dulces", de: "Süßes", en: "Sweets" }],
    platos: [
      ["huevos", 0, 9, ["Huevos con papas", "Tocineta, papas doradas y pan tostado"], ["Spiegeleier mit Kartoffeln", "Speck, Bratkartoffeln und Toast"], ["Eggs and potatoes", "Bacon, golden potatoes and toast"]],
      ["tostadas", 0, 8, ["Tostadas francesas", "Con mantequilla y sirope"], ["French Toast", "Mit Butter und Sirup"], ["French toast", "With butter and syrup"]],
      ["completo", 0, 12, ["Desayuno completo", "Huevo, tomates, tocineta y salchicha"], ["Großes Frühstück", "Ei, Tomaten, Speck und Würstchen"], ["Full breakfast", "Egg, tomatoes, bacon and sausage"]],
      ["capuchino", 1, 4, ["Capuchino", "Doble, con leche bien cremosa"], ["Cappuccino", "Doppelt, mit cremiger Milch"], ["Cappuccino", "Double shot, creamy milk"]],
      ["croissants", 1, 3, ["Croissants", "Horneados cada mañana"], ["Croissants", "Jeden Morgen gebacken"], ["Croissants", "Baked every morning"]],
      ["parchita", 1, 4, ["Jugo natural", "Fruta fresca del día"], ["Frischer Saft", "Mit Obst des Tages"], ["Fresh juice", "Today's fruit"]],
      ["chocolate", 2, 5, ["Torta de chocolate", "Húmeda, con chocolate amargo"], ["Schokoladenkuchen", "Saftig, mit dunkler Schokolade"], ["Chocolate cake", "Moist, with dark chocolate"]],
      ["queso", 2, 5, ["Tarta de queso", "Horneada y muy cremosa"], ["Käsekuchen", "Gebacken und sehr cremig"], ["Baked cheesecake", "Rich and creamy"]],
      ["tartaletas", 2, 5, ["Tartaletas de naranja", "Crema suave, moras y romero"], ["Orangentörtchen", "Feine Creme, Brombeeren und Rosmarin"], ["Orange tartlets", "Smooth cream, blackberries and rosemary"]]
    ]
  },
  burger: {
    nom: "Hamburguesas y comida rápida", letra: "anton", color: "#ffb400", fondo: "o", noche: "11 11 13", portada: "burger", fuego: "brasas", sitios: ["local", "salon"],
    lema: { es: "Hamburguesas a la brasa, papas y batidos.", de: "Burger vom Grill, Pommes und Shakes.", en: "Flame-grilled burgers, fries and shakes." },
    frase: { es: "A la brasa, como debe ser", de: "Vom Grill, wie es sein soll", en: "Over the fire, the way it should be" },
    cats: [{ es: "Hamburguesas", de: "Burger", en: "Burgers" }, { es: "Papas", de: "Pommes", en: "Fries" }, { es: "Batidos", de: "Shakes", en: "Shakes" }],
    platos: [
      ["clasica", 0, 9, ["La clásica", "Carne, queso, tomate y lechuga"], ["Der Klassiker", "Rindfleisch, Käse, Tomate und Salat"], ["The classic", "Beef, cheese, tomato and lettuce"]],
      ["aros", 0, 11, ["Con cebolla crujiente", "Pepinillos y cebolla morada"], ["Mit knuspriger Zwiebel", "Gewürzgurken und rote Zwiebeln"], ["Crispy onion", "Pickles and red onion"]],
      ["desmechada", 0, 11, ["Carne desmechada", "Con col morada y salsa ahumada"], ["Pulled Meat", "Mit Rotkohl und Rauchsauce"], ["Pulled meat", "With red cabbage and smoky sauce"]],
      ["papas", 1, 4, ["Papas de la casa", "Crujientes, con sal gruesa"], ["Hauspommes", "Knusprig, mit grobem Salz"], ["House fries", "Crisp, with coarse salt"]],
      ["papasqueso", 1, 5, ["Papas con queso", "Queso rallado y hierbas"], ["Pommes mit Käse", "Geriebener Käse und Kräuter"], ["Cheese fries", "Grated cheese and herbs"]],
      ["papassalsa", 1, 5, ["Papas con salsa", "Con salsa cremosa de la casa"], ["Pommes mit Dip", "Mit cremiger Haussauce"], ["Fries and dip", "With creamy house sauce"]],
      ["galleta", 2, 5, ["Batido de galleta", "Chocolate, crema y galleta"], ["Cookie-Shake", "Schokolade, Sahne und Keks"], ["Cookie shake", "Chocolate, cream and cookie"]],
      ["batido", 2, 5, ["Batido de chocolate", "Con crema batida"], ["Schoko-Shake", "Mit Schlagsahne"], ["Chocolate shake", "With whipped cream"]],
      ["fresa", 2, 5, ["Batido de fresa", "Con fruta natural"], ["Erdbeer-Shake", "Mit echten Früchten"], ["Strawberry shake", "With real fruit"]]
    ]
  }
};
const LETRAS = { caprasimo: ["Caprasimo", 400, "Alegre"], bodoni: ["Bodoni", 500, "Elegante"], abril: ["Abril", 400, "Clásica"], fraunces: ["Fraunces", 600, "Cálida"], anton: ["Anton", 400, "Fuerte"] };

/* La demo viaja dentro del propio enlace: nada se guarda en un servidor.
   Claves: n nombre, e estilo, c ciudad, a dirección, h horario, t lema, k color, b fondo (o/c), f letra, m moneda, l idioma, w contacto, d {plato: [nombre, descripción, precio]}, x [platos quitados] */
const DEMO = {
  aTexto: o => { let s = ""; new TextEncoder().encode(JSON.stringify(o)).forEach(b => { s += String.fromCharCode(b); }); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); },
  deTexto: s => { try { return DEMO.limpia(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0))))); } catch { return null; } },
  /* el enlace lo puede escribir cualquiera: solo pasan los valores esperados */
  limpia: o => {
    if (!o || typeof o !== "object") return null;
    const s = (v, n) => typeof v === "string" ? v.slice(0, n).trim() : "", e = Object.hasOwn(ESTILOS, o.e) ? o.e : "criolla", r = { n: s(o.n, 40), e };
    [["c", 40], ["a", 80], ["h", 80], ["t", 110]].forEach(([k, n]) => { if (s(o[k], n)) r[k] = s(o[k], n); });
    if (/^#[0-9a-f]{6}$/i.test(o.k)) r.k = o.k; if (o.b === "o" || o.b === "c") r.b = o.b; if (Object.hasOwn(LETRAS, o.f)) r.f = o.f;
    r.m = o.m === "€" ? "€" : "$"; r.l = ["es", "de", "en"].includes(o.l) ? o.l : "es";
    if (/^\d{8,15}$/.test(o.w)) r.w = o.w;
    const np = ESTILOS[e].platos.length;
    if (o.d && typeof o.d === "object") Object.entries(o.d).forEach(([i, v]) => { if (+i >= 0 && +i < np && Array.isArray(v)) (r.d ||= {})[+i] = [s(v[0], 50), s(v[1], 90), Number.isFinite(v[2]) ? Math.min(9999, Math.max(0, v[2])) : null]; });
    if (Array.isArray(o.x)) { const x = [...new Set(o.x.filter(i => Number.isInteger(i) && i >= 0 && i < np))]; if (x.length && x.length < np) r.x = x; }
    return r;
  },
  esc: s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])),
  precio: (v, m, l) => { const x = new Intl.NumberFormat(l, { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 }).format(v); return m === "$" ? "$" + x : l === "en" ? "€" + x : x + " €"; },
  /* blanco o casi negro, lo que mejor se lea sobre el color elegido */
  sobre: k => { const [r, g, b] = [1, 3, 5].map(i => { const c = parseInt(k.slice(i, i + 2), 16) / 255; return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b > .2 ? "#17110a" : "#ffffff"; }
};
