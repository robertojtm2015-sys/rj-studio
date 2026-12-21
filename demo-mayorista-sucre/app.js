"use strict";
/* Maqueta de demostración: todos los productos, precios, zonas y horarios son de muestra. */

const EMPRESAS = {
  jlv: {
    nombre: "Comercializadora JLV", nombreCorto: "Comercializadora JLV", sigla: "JLV",
    h1: "Distribución mayorista|desde Carúpano",
    /* Marcas que aparecen claramente en publicaciones propias de @comercializadorajlv (revisado el 21/12/2026).
       Sin logos: no hay archivos oficiales autorizados. Coca-Cola queda pendiente: no se pudo abrir la publicación. */
    redes: [
      { n: "Parmalat", post: "https://www.instagram.com/p/Ddlm9eukSLh/", prod: "Chichero Parmalat Deslactosado" },
      { n: "Nevada", post: "https://www.instagram.com/p/Ddln1gYRhuM/", prod: "Aguas saborizadas gasificadas Nevada" },
      { n: "Tang", post: "https://www.instagram.com/reel/DZw95pixfdx/", prod: "Tang Té de Durazno" },
      { n: "Vaseline", post: "https://www.instagram.com/reel/DbBFo6DO_ja/", prod: "Crema Vaseline" },
    ],
    zona: "Mayorista · Carúpano, Estado Sucre",
    linea: "Víveres, bebidas, lácteos y limpieza por caja y por bulto, para bodegas, abastos y comercios del Estado Sucre.",
    sobre: "Comercializadora JLV es una distribuidora con sede en Carúpano que atiende comercios del Estado Sucre.",
    rif: "",
    logo: "img/logo-jlv-wide.webp", logoW: 82,
    lineaCorta: "Víveres, bebidas y limpieza por caja y por bulto.",
    promo: { id: "p0", usd: 24.9, corto: "Aceite vegetal · 12 × 1 L", post: "Aceite vegetal<br>caja de 12", ficha: "el aceite vegetal" },
    destacados: ["p1", "p3", "p13"], zonaDemo: "Carúpano",
    foto: { img: "portada-jlv", w: 1440, alt: "Imagen de muestra generada con IA: estanterías con cajas de despacho y muelles de carga" },
    fotoEmpresa: null,
    /* Lista de referencia para validar con la empresa. Solo se publica una marca cuando
       la relación está confirmada (confirmada: true); con logo solo si hay archivo oficial autorizado. */
    marcas: [["Coca-Cola"], ["Parmalat"], ["Treo"], ["Tu Cereal"], ["Del Corral"]].map(([n]) => ({ n, confirmada: false, logo: null })),
    datos: [["Sede", "Carúpano, Estado Sucre"], ["Presencia confirmada", "Carúpano y Cumaná", "Según sus publicaciones públicas"], ["Instagram", "@comercializadorajlv"], ["Dirección, RIF y teléfono", "Por confirmar con la empresa"]],
    zonas: [
      ["Carúpano", "base", [1, 2, 3, 4, 5, 6], "Sede en Carúpano (perfil de la empresa en LinkedIn e Instagram: «Estado Sucre»)."],
      ["Cumaná", "ok", [2, 5], "La empresa publica actividades y sorteos con comercios de Cumaná."],
      ["Río Caribe", "tbc", [2, 5]], ["El Pilar", "tbc", [3]], ["Tunapuy", "tbc", [3]], ["Casanay", "tbc", [4]], ["Cariaco", "tbc", [4]],
    ],
    minimo: 100,
  },
  milano: {
    nombre: "Productos Milano", nombreCorto: "Productos Milano", sigla: "M",
    h1: "Compra al mayor|para tu negocio",
    /* Pendiente: no se pudieron abrir las publicaciones de @productosmilano.ve para comprobar marcas. */
    redes: [],
    zona: "Mayorista · Oriente de Venezuela",
    linea: "Víveres, bebidas, lácteos y limpieza por caja y por bulto, con despacho desde Carúpano y Cumaná y presencia en Margarita (zonas y días de muestra).",
    sobre: "Productos Milano (Promilca C.A.) distribuye desde Carúpano y Cumaná y tiene presencia en la Isla de Margarita. Se presenta como «Distribuidor #1 en el Oriente del país».",
    rif: "Promilca C.A. · RIF J-30110502-8",
    logo: "img/logo-milano.webp", logoW: 42,
    lineaCorta: "Víveres por caja y por bulto: Carúpano, Cumaná y Margarita (zonas de muestra).",
    promo: { id: "p2", usd: 20.4, corto: "Harina de maíz · 20 × 1 kg", post: "Harina de maíz<br>bulto de 20", ficha: "la harina de maíz precocida" },
    destacados: ["p15", "p0", "p20"], zonaDemo: "Cumaná",
    foto: { img: "portada-milano", w: 1600, alt: "Imagen de muestra generada con IA: bulto de harina de maíz abierto entre cajas y surtido de víveres" },
    fotoEmpresa: { src: "img/surtido-milano-800.webp", srcset: "img/surtido-milano-800.webp 800w, img/surtido-milano-1200.webp 1200w", alt: "Imagen de muestra generada con IA: estanterías altas con paletas de víveres", pie: "Imagen de muestra generada con IA para ilustrar el surtido. No muestra instalaciones reales de la empresa." },
    marcas: [["Nestlé"], ["Maggi"], ["Savoy"], ["Rosal"], ["Ronco"], ["La Campiña"]].map(([n]) => ({ n, confirmada: false, logo: null })),
    datos: [["Razón social", "Promilca C.A. · RIF J-30110502-8"], ["Almacén en Carúpano", "Calle Monagas, edificio Promilca, sector Mercado Principal"], ["Presencia", "Carúpano, Cumaná e Isla de Margarita", "Según sus perfiles públicos"], ["Instagram", "@productosmilano.ve · @productosmilanomargarita"]],
    zonas: [
      ["Carúpano", "base", [1, 2, 3, 4, 5, 6], "Almacén en la calle Monagas, edificio Promilca, sector Mercado Principal."],
      ["Cumaná", "base", [1, 2, 3, 4, 5, 6], "Ubicación indicada en su perfil de Instagram."],
      ["Porlamar", "ok", [3, 6], "Presencia en la isla confirmada: cuenta @productosmilanomargarita con el mismo RIF. El punto exacto del depósito se confirma con la empresa."],
      ["Pampatar", "tbc", [3, 6]], ["La Asunción", "tbc", [3]], ["Juan Griego", "tbc", [6]], ["Punta de Piedras", "tbc", [3]],
      ["Río Caribe", "tbc", [4]], ["Casanay", "tbc", [2]], ["Cariaco", "tbc", [2]], ["El Pilar", "tbc", [5]], ["Cumanacoa", "tbc", [3]],
    ],
    minimo: 150,
  },
};

/* Poblaciones: coordenadas aproximadas del casco urbano; habitantes = proyección INE 2019 del municipio (base censo 2011). */
const PUEBLOS = {
  "Carúpano": { ll: [-63.2539, 10.6652], mun: "Bermúdez", hab: 165059, lab: [-10, -14, "end"] },
  "Cumaná": { ll: [-64.1675, 10.4564], mun: "Sucre", hab: 444503, lab: [0, 34, "middle"] },
  "Río Caribe": { ll: [-63.1094, 10.6996], mun: "Arismendi", hab: 55969, lab: [6, -14, "start"] },
  "El Pilar": { ll: [-63.1531, 10.5414], mun: "Benítez", hab: 37062, lab: [-12, 20, "end"] },
  "Tunapuy": { ll: [-63.1066, 10.5734], mun: "Libertador", hab: 11372, lab: [12, 5, "start"] },
  "Casanay": { ll: [-63.4130, 10.5020], mun: "Andrés Eloy Blanco", hab: 31342, lab: [0, 26, "middle"] },
  "Cariaco": { ll: [-63.5530, 10.4926], mun: "Ribero", hab: 72035, lab: [0, -18, "middle"] },
  "Cumanacoa": { ll: [-63.9200, 10.2500], mun: "Montes", hab: 63421, lab: [14, 5, "start"] },
  "Porlamar": { ll: [-63.8500, 10.9577], mun: "Mariño (Nueva Esparta)", hab: 126518, lab: [4, 22, "start"], isla: 1 },
  "Pampatar": { ll: [-63.7975, 11.0000], mun: "Maneiro (Nueva Esparta)", hab: 63248, lab: [10, 5, "start"], isla: 1 },
  "La Asunción": { ll: [-63.8628, 11.0333], mun: "Arismendi (Nueva Esparta)", hab: 35621, lab: [6, -12, "start"], isla: 1 },
  "Juan Griego": { ll: [-63.9653, 11.0817], mun: "Marcano (Nueva Esparta)", hab: 44867, lab: [-10, -8, "end"], isla: 1 },
  "Punta de Piedras": { ll: [-64.0975, 10.9006], mun: "Tubores (Nueva Esparta)", hab: 45587, lab: [-4, 20, "start"], isla: 1 },
};
const MAPA = { L0: -64.75, B1: 11.25, K: 300, C: Math.cos(10.5 * Math.PI / 180) };
const xy = ([lon, lat]) => [(lon - MAPA.L0) * MAPA.K * MAPA.C, (MAPA.B1 - lat) * MAPA.K];
const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const FERIADOS = ["12-24", "12-25", "12-31", "01-01"];
const ESTADOS = { base: "Sede", ok: "Confirmada", tbc: "Por confirmar" };
const fmtN = (n) => n.toLocaleString("es-VE");

/* Servicios para el buscador del encabezado. */
const SERVICIOS = [
  ["Cómo pedir", "Arma tu pedido y prepara el mensaje de WhatsApp", "#como-pedir", "whatsapp pedido chat mensaje comprar vendedor"],
  ["Días de entrega por pueblo", "Elige tu pueblo y mira cuándo llega", "#despacho", "entrega despacho cuando llega dia ruta camion envio"],
  ["Mapa de cobertura", "Dónde despachamos en Sucre y Margarita", "#despacho", "mapa cobertura zona pueblos municipios"],
  ["Tasa BCV del día", "Precios en $ y en Bs", "#catalogo", "tasa bcv dolar bolivares precio cambio"],
  ["Ofertas al mayor", "La oferta de muestra y los productos destacados", "#ofertas", "oferta ofertas promocion descuento destacados"],
  ["Demo de Instagram", "Para la presentación: de una promoción a un pedido", "#propuesta", "instagram precio promocion redes demo"],
  ["Quiero ser cliente", "Prepara un mensaje para ventas", "#aliados", "aliado registro bodega abasto panaderia cliente nuevo"],
  ["Sobre la empresa", "Sede, presencia y datos públicos", "#empresa", "empresa quienes somos sede contacto rif"],
  ["Pedido mínimo", "Monto mínimo por despacho", "#como-pedir", "minimo pedido monto"],
];
const sinTilde = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const CATS = ["Todo", "Despensa", "Enlatados", "Lácteos y huevos", "Panadería", "Bebidas", "Limpieza", "Cuidado personal"];
const TONO = { "Despensa": "#F6EFE4", "Enlatados": "#EEF1F4", "Lácteos y huevos": "#EAF2FC", "Panadería": "#F8F0E3", "Bebidas": "#E6F4FA", "Limpieza": "#E8F5EC", "Cuidado personal": "#EEF0FA" };
const P = [
  ["Aceite vegetal", "Caja 12 × 1 L", "Despensa", 26.4, "aceite"],
  ["Arroz blanco", "Bulto 24 × 1 kg", "Despensa", 25.9, "arroz"],
  ["Harina de maíz precocida", "Bulto 20 × 1 kg", "Despensa", 21.5, "harinamaiz"],
  ["Caraotas negras", "Bulto 24 × 1 kg", "Despensa", 38.4, "caraotas"],
  ["Lentejas", "Bulto 24 × 1 kg", "Despensa", 33.6, "lentejas"],
  ["Espaguetis", "Bulto 24 × 1 kg", "Despensa", 22.8, "espaguetis"],
  ["Harina de trigo", "Bulto 20 × 1 kg", "Despensa", 19.6, "harina"],
  ["Azúcar blanca", "Bulto 20 × 1 kg", "Despensa", 21.0, "azucar"],
  ["Sal fina", "Bulto 24 × 1 kg", "Despensa", 9.6, "sal"],
  ["Café molido", "Caja 20 × 500 g", "Despensa", 62.0, "cafe"],
  ["Avena en hojuelas", "Caja 12 × 400 g", "Despensa", 18.0, "avena"],
  ["Salsa de tomate", "Caja 24 × 397 g", "Despensa", 21.6, "salsa"],
  ["Atún en aceite", "Caja 48 × 170 g", "Enlatados", 57.6, "atun"],
  ["Sardinas en aceite", "Caja 50 × 170 g", "Enlatados", 30.0, "sardinas"],
  ["Vegetales mixtos", "Caja 24 × 400 g", "Enlatados", 26.4, "vegetales"],
  ["Leche entera UHT", "Caja 12 × 1 L", "Lácteos y huevos", 19.8, "leche"],
  ["Leche en polvo", "Bulto 24 × 400 g", "Lácteos y huevos", 92.0, "lechepolvo"],
  ["Huevos frescos", "Caja 12 cartones × 12", "Lácteos y huevos", 21.0, "huevos"],
  ["Pan de molde blanco", "Paquete 10 × 500 g", "Panadería", 19.0, "pan"],
  ["Galletas de soda", "Caja 24 × 200 g", "Panadería", 19.2, "galletas"],
  ["Refresco cola", "Paquete 6 × 2 L", "Bebidas", 10.5, "refresco"],
  ["Agua mineral", "Paquete 12 × 600 ml", "Bebidas", 5.4, "agua"],
  ["Jugo de durazno", "Caja 12 × 1 L", "Bebidas", 16.8, "jugo"],
  ["Lavaplatos líquido", "Caja 12 × 500 ml", "Limpieza", 16.8, "detergente"],
  ["Cloro", "Caja 12 × 1 L", "Limpieza", 9.9, "cloro"],
  ["Papel higiénico", "Bulto 12 × 4 rollos", "Cuidado personal", 23.4, "papel"],
  ["Jabón de tocador", "Caja 48 × 110 g", "Cuidado personal", 19.2, "jabon"],
  ["Crema dental", "Caja 24 × 100 ml", "Cuidado personal", 26.4, "crema"],
].map(([n, p, c, usd, f], i) => ({ id: "p" + i, n, p: p.replace(/^(Caja|Bulto|Paquete) (\d+)/, "$1 de $2"), c, usd, f }));
/* Cada marca tiene su propia promoción de muestra (la del ejemplo de Instagram). */
P.forEach((p) => { p.base = p.usd; });
function aplicarPromo(e) {
  P.forEach((p) => { p.usd = p.base; delete p.antes; delete p.promo; });
  const p = P.find((x) => x.id === e.promo.id); p.antes = p.base; p.usd = e.promo.usd; p.promo = true;
  return p;
}
const UNIDAD = { Caja: ["caja", "cajas"], Bulto: ["bulto", "bultos"], Paquete: ["paquete", "paquetes"] };
const unidad = (p, n = 1) => { const u = UNIDAD[p.p.split(" ")[0]] || ["unidad", "unidades"]; return n === 1 ? u[0] : u[1]; };

const FORMAS = {
  bolsa: '<path d="M30 22h60l8 82a6 6 0 0 1-6 6H28a6 6 0 0 1-6-6z" fill="var(--a)"/><path d="M30 22l6-10h48l6 10" fill="none" stroke="var(--b)" stroke-width="5"/><rect x="36" y="50" width="48" height="30" rx="6" fill="#fff" opacity=".85"/>',
  botella: '<path d="M50 10h20v14c10 6 14 14 14 24v54a8 8 0 0 1-8 8H44a8 8 0 0 1-8-8V48c0-10 4-18 14-24z" fill="var(--a)"/><rect x="48" y="4" width="24" height="10" rx="3" fill="var(--b)"/><rect x="36" y="56" width="48" height="24" fill="#fff" opacity=".85"/>',
  caja: '<path d="M20 34l40-16 40 16v62l-40 16-40-16z" fill="var(--a)"/><path d="M20 34l40 16 40-16M60 50v62" fill="none" stroke="var(--b)" stroke-width="4"/><rect x="28" y="56" width="24" height="18" rx="3" fill="#fff" opacity=".85" transform="skewY(20) translate(0 -20)"/>',
  lata: '<rect x="30" y="20" width="60" height="84" rx="10" fill="var(--a)"/><ellipse cx="60" cy="22" rx="30" ry="8" fill="var(--b)"/><rect x="30" y="50" width="60" height="26" fill="#fff" opacity=".85"/>',
  frasco: '<rect x="28" y="30" width="64" height="74" rx="14" fill="var(--a)"/><rect x="34" y="16" width="52" height="16" rx="5" fill="var(--b)"/><rect x="36" y="56" width="48" height="24" rx="6" fill="#fff" opacity=".85"/>',
  paquete: '<rect x="14" y="34" width="92" height="56" rx="12" fill="var(--a)"/><path d="M14 46h92M14 78h92" stroke="var(--b)" stroke-width="5"/><rect x="38" y="52" width="44" height="20" rx="5" fill="#fff" opacity=".85"/>',
};
const COLOR = { Despensa: ["#E9862B", "#9C4F0F"], Bebidas: ["#D8352B", "#7E1A14"], Lácteos: ["#3A7BE0", "#1C4A99"], Snacks: ["#E9B526", "#8A6405"], Limpieza: ["#21A07D", "#0E5E48"], Mascotas: ["#8A5BD6", "#4D2C8C"] };

const $ = (s) => document.querySelector(s);
const usd = (v) => "$" + v.toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const bs = (v) => "Bs " + v.toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const estado = { empresa: "jlv", cat: "Todo", q: "", carrito: new Map(), tasa: null, tasaReal: false };
const TASA_EJEMPLO = 260; // tasa de ejemplo si no se puede consultar el BCV

function empresa() { return EMPRESAS[estado.empresa]; }

function aplicarEmpresa(id) {
  estado.empresa = EMPRESAS[id] ? id : "jlv";
  const e = empresa();
  const pr = aplicarPromo(e);
  document.body.dataset.empresa = estado.empresa;
  $("#promoImg").src = `img/p/${pr.f}.webp`; $("#t-promo").textContent = pr.n; $("#promoPres").textContent = pr.p;
  $("#promoPrecio").textContent = `${usd(pr.usd)} por ${unidad(pr)}`;
  $("#hoName").textContent = `${pr.n} · ${pr.p}`; $("#hoShort").innerHTML = e.promo.corto.split(" · ").map((x) => `<span class="nw">${x}</span>`).join(" · "); $("#hoPrice").textContent = `${usd(pr.usd)} por ${unidad(pr)}`; $("#promoAntes").textContent = usd(pr.antes);
  $("#igProd").innerHTML = e.promo.post; $("#igFicha").textContent = e.promo.ficha;
  $("#igPost").setAttribute("aria-label", "Publicación de muestra: promoción de " + pr.n.toLowerCase());
  document.querySelectorAll("[data-promo]").forEach((b) => { b.dataset.ver = pr.id; });
  document.title = e.nombre + " · Distribución mayorista (demo)";
  $("#titulo").innerHTML = e.h1.split("|").map((l) => `<span class="l">${l}</span>`).join(" ");
  $("#redesMarcas").hidden = !e.redes.length;
  $("#redesLista").innerHTML = e.redes.map((m) => `<li><a href="${m.post}" target="_blank" rel="noopener" title="${m.prod} (publicación en Instagram)">${m.n}<span class="visually-hidden">: ${m.prod}, abre la publicación en Instagram</span></a></li>`).join("");
  const li = $("#logoImg"); li.src = e.logo; li.width = e.logoW; li.alt = e.nombre + ", inicio";
  const fl = $("#ftLogo"); fl.src = e.logo; fl.width = estado.empresa === "jlv" ? 98 : 48;
  document.querySelectorAll("[data-t]").forEach((el) => { el.textContent = e[el.dataset.t] ?? el.textContent; });
  document.querySelectorAll(".switch [data-empresa]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.empresa === estado.empresa)));
  const opts = e.zonas.map(([z]) => `<option>${z}</option>`).join("");
  $("#zonaAliado").innerHTML = opts; $("#etaZona").innerHTML = opts;
  $("#heroZona").innerHTML = opts + '<option value="otra">Otra zona</option>';
  estado.zona = e.zonaDemo; estado.origen = "Web"; borrador = null;
  const hi = $("#heroImg"); hi.src = `img/${e.foto.img}-800.webp`; hi.srcset = `img/${e.foto.img}-800.webp 800w, img/${e.foto.img}-${e.foto.w}.webp ${e.foto.w}w`; hi.alt = e.foto.alt;
  $("#heroSrcM").srcset = `img/${e.foto.img}-movil-720.webp 720w, img/${e.foto.img}-movil-1080.webp 1080w`;
  const cf = $("#coFoto"); cf.hidden = !e.fotoEmpresa;
  cf.innerHTML = e.fotoEmpresa ? `<img src="${e.fotoEmpresa.src}" srcset="${e.fotoEmpresa.srcset}" sizes="(min-width: 960px) 560px, 100vw" alt="${e.fotoEmpresa.alt}" width="1200" height="900" loading="lazy"><figcaption>${e.fotoEmpresa.pie}</figcaption>` : "";
  $("#coDatos").innerHTML = e.datos.map(([k, v, n]) => `<div><dt>${k}</dt><dd>${v}${n ? `<small>${n}</small>` : ""}</dd></div>`).join("");
  $("#destacados").innerHTML = e.destacados.map((i) => P.find((x) => x.id === i)).map((p) => `<li><button type="button" data-ver="${p.id}"><img src="img/p/${p.f}.webp" width="160" height="160" alt=""><span>${p.n}</span><b>${usd(p.usd)}</b><small>por ${unidad(p)}</small></button></li>`).join("");
  $("#heroZona").value = e.zonaDemo;
  pintarProximos();
  const conf = e.marcas.filter((m) => m.confirmada);
  $("#marcasSec").hidden = !conf.length;
  $("#marcas").innerHTML = conf.map((m) => m.logo ? `<li class="logo-m"><img src="${m.logo}" alt="${m.n}" height="36" loading="lazy"></li>` : `<li>${m.n}</li>`).join("");
  $("#minimoTxt").textContent = usd(e.minimo); $("#minimoPaso").textContent = usd(e.minimo);
  pintarMapa(e);
  try { const u = new URL(location.href); u.searchParams.set("empresa", estado.empresa); history.replaceState(null, "", u); } catch (_) {}
  pintarPedido();
}

/* «Próximos despachos»: primero la zona elegida, luego las demás rutas (continente e isla por separado). */
const TAG_MUESTRA = '<span class="tag t-sample">Horario de muestra</span>';
const TAG_TBC = '<span class="tag t-tbc">Zona por confirmar</span>';
function pintarProximos() {
  const e = empresa(), t = estado.zona;
  let h;
  if (t === "otra") {
    h = `<p class="ps-zona">Otra zona</p><p>Esa zona no está en esta demo. Envía tu solicitud y ventas te dice si pueden despachar y qué día.</p>`;
  } else {
    const z = e.zonas.find((x) => x[0] === t);
    const [, s, d] = z, r = proximaEntrega(d);
    h = `<p class="ps-zona">${t} <span class="ps-tags">${TAG_MUESTRA}${s === "tbc" ? TAG_TBC : ""}</span></p>
      <dl class="ps-dl">${r ? `<div><dt>Próximo despacho</dt><dd>${fecha(r.d)}</dd></div><div><dt>Hora límite para pedir</dt><dd>${fecha(r.cierre)}, 3:00 p. m.</dd></div>` : `<div><dt>Próximo despacho</dt><dd>Consúltalo con ventas</dd></div>`}<div><dt>Días de ruta</dt><dd>${diasTxt(d)}</dd></div></dl>
      <p class="ps-note">${s === "tbc" ? "La empresa todavía no confirmó esta zona: ventas te dirá si llega y cuándo. " : ""}No es una entrega garantizada: ventas confirma cada despacho.</p>`;
  }
  $("#proxSel").innerHTML = h;
  const otras = e.zonas.filter((z) => z[0] !== t);
  const grupo = (titulo, lista) => lista.length ? `<div class="pr-grupo"><h3>${titulo}</h3><ul class="week-list">${lista.map(([z, s, d]) => `<li><button type="button" data-zona="${z}"><b>${z}</b><span>${diasTxt(d)}</span>${s === "tbc" ? TAG_TBC : ""}</button></li>`).join("")}</ul></div>` : "";
  const isla = otras.filter((z) => PUEBLOS[z[0]].isla), tierra = otras.filter((z) => !PUEBLOS[z[0]].isla);
  $("#proxRutas").innerHTML = isla.length ? grupo("Otras rutas · Estado Sucre", tierra) + grupo("Isla de Margarita (ferry desde Cumaná)", isla) : grupo("Otras rutas", tierra);
}
function fijarZona(t, mover) {
  estado.zona = t;
  $("#heroZona").value = t;
  pintarProximos();
  if (t !== "otra") elegirZona(t, !!mover);
  pintarZonaPedido();
}

function diasTxt(d) {
  if (d.length === 6) return "lunes a sábado";
  return d.map((n) => DIAS[n]).join(" y ");
}

function pintarMapa(e) {
  const bases = e.zonas.filter((z) => z[1] === "base" && !PUEBLOS[z[0]].isla).map((z) => z[0]);
  const dist = (a, b) => { const [x1, y1] = xy(PUEBLOS[a].ll), [x2, y2] = xy(PUEBLOS[b].ll); return Math.hypot(x1 - x2, y1 - y2); };
  MAPA.near = (t) => bases.slice().sort((x, y) => dist(t, x) - dist(t, y))[0];
  MAPA.e = e; MAPA.pos = bases[0]; MAPA.cur = null;
  const ultimas = e.zonas.filter((z) => z[1] !== "base").map(([t, s]) => { const L = rutas(t); return L.length ? `<path class="lk ${s}" data-z="${t}" pathLength="100" d="${L[L.length - 1].d}"/>` : ""; });
  const mar = e.zonas.some((z) => PUEBLOS[z[0]].isla) ? `<path class="lk ok sea-r" pathLength="100" d="${marD()}"/>` : "";
  $("#mapa .links").innerHTML = mar + ultimas.join("");
  const pdp = e.zonas.some((z) => PUEBLOS[z[0]].isla) && !e.zonas.some((z) => z[0] === "Punta de Piedras");
  $("#mapa .port").innerHTML = "";
  if (pdp) { const [x, y] = xy(PUEBLOS["Punta de Piedras"].ll); $("#mapa .port").innerHTML = `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5"/><text x="${(x - 8).toFixed(0)}" y="${(y + 15).toFixed(0)}" text-anchor="end">Ferry · Punta de Piedras</text>`; }
  $("#mapa .towns").innerHTML = e.zonas.map(([t, s]) => {
    const p = PUEBLOS[t], [x, y] = xy(p.ll), r = 5 + Math.sqrt(p.hab) / 75, [dx, dy, an] = p.lab;
    return `<g class="tw ${s}" data-z="${t}"><circle class="pop" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"/><circle class="pin" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${s === "base" ? 6 : 4}"/><text x="${(x + dx).toFixed(0)}" y="${(y + dy).toFixed(0)}" text-anchor="${an}">${t}</text></g>`;
  }).join("");
  let fl = $("#mapa .fleet");
  if (!fl) { fl = document.createElementNS("http://www.w3.org/2000/svg", "g"); fl.setAttribute("class", "fleet"); $("#mapa").appendChild(fl); }
  fl.innerHTML = `<g class="trips"></g><g class="truck" opacity="0"><g class="tk"><ellipse class="sh" cx="0" cy="6" rx="15" ry="2.6"/><rect class="box" x="-15" y="-10" width="19" height="13" rx="2"/><rect class="stripe" x="-15" y="-3" width="19" height="2.2"/><path class="cab" d="M5 -6.5h5.6l4.4 4.6V3H5z"/><path class="win" d="M7 -5h3l2.6 2.8H7z"/><circle class="wh" cx="-9.5" cy="3.6" r="2.7"/><circle class="wh" cx="9" cy="3.6" r="2.7"/><g class="bt"><path class="wake" d="M-26 6q4 -3 8 0t8 0t8 0"/><path class="hull" d="M-16 -1h32l-5 8h-22z"/><rect class="deck" x="-9" y="-8" width="15" height="7" rx="1.5"/><rect class="win2" x="-6.5" y="-6" width="3" height="2.6" rx=".6"/><rect class="win2" x="-1.5" y="-6" width="3" height="2.6" rx=".6"/><path class="stack" d="M7 -12h3.4v11H7z"/><path class="band" d="M-16 -1h32l-1 1.8h-30z"/></g></g></g>`;
  $("#zonas").innerHTML = e.zonas.map(([t, s, d]) => `<li><button type="button" data-z="${t}" aria-pressed="false"><b>${t}</b><span>${diasTxt(d)}</span><i class="st ${s}">${ESTADOS[s]}</i></button></li>`).join("");
  $("#mapa .supply")?.remove();
  encuadre();
  elegirZona(e.zonaDemo || e.zonas[0][0], false);
  MAPA.visto = false; intro();
}

/* Ruta de abastecimiento (ilustrativa): la mercancía entra por el oeste hasta Cumaná;
   de ahí cruza en ferry a Margarita (si la empresa atiende la isla) y sigue por tierra a Carúpano,
   que reparte a los pueblos cercanos. */
function pintarAbasto(e) {
  const m = $("#mapa"); let g = m.querySelector(".supply");
  if (!g) { g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.setAttribute("class", "supply"); m.insertBefore(g, m.querySelector(".towns")); }
  const cu = xy(PUEBLOS["Cumaná"].ll), ca = xy(PUEBLOS["Carúpano"].ll), vx = m.viewBox.baseVal.x, ini = [vx + 2, cu[1] + 76];
  const tramos = [
    { d: suave([ini, [(ini[0] + cu[0]) / 2, cu[1] + 52], [cu[0] - 14, cu[1] + 20], cu]), t: [0, .34], c: "in" },
    { d: viaTierra("Cumaná", "Carúpano"), t: [.36, .78], c: "land" },
  ];
  if (e.zonas.some((z) => PUEBLOS[z[0]].isla)) tramos.push({ d: marD(), t: [.36, .7], c: "sea" });
  let h = tramos.map((s, i) => `<path id="ab${i}" class="ab ${s.c}" d="${s.d}"/>`).join("");
  if (!quieto()) h += tramos.map((s, i) => [0, .5, 1, 1.5].map((o) => {
    const [a0, a1] = s.t;
    return `<circle class="ab-dot ${s.c}" r="3.2" opacity="0"><animateMotion dur="7s" begin="${o}s" repeatCount="indefinite" calcMode="linear" keyPoints="0;0;1;1" keyTimes="0;${a0};${a1};1"><mpath href="#ab${i}"/></animateMotion><animate attributeName="opacity" dur="7s" begin="${o}s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;${a0};${(a0 + .02).toFixed(2)};${(a1 - .02).toFixed(2)};${a1};1"/></circle>`;
  }).join("")).join("");
  g.innerHTML = h;
}

const quieto = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
let viaje = 0;

function intro() {
  const m = $("#mapa"); if (!m) return;
  const go = () => {
    if (MAPA.visto) return; MAPA.visto = true;
    if (quieto()) return;
    m.querySelectorAll(".tw").forEach((g, i) => g.animate([{ opacity: 0, transform: "scale(.3)" }, { opacity: 1, transform: "none" }], { duration: 700, delay: 120 + i * 90, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }));
    m.querySelectorAll(".links .lk").forEach((p, i) => p.animate([{ strokeDasharray: "100 100", strokeDashoffset: 100 }, { strokeDasharray: "100 100", strokeDashoffset: 0 }], { duration: 1100, delay: 400 + i * 110, easing: "cubic-bezier(.65,0,.35,1)", fill: "backwards" }));
    arrancarTour(1500);
  };
  MAPA.esperando = true;
  if (MAPA.io) MAPA.io.disconnect();
  MAPA.io = new IntersectionObserver((en) => {
    MAPA.vis = en[en.length - 1].isIntersecting;
    if (!MAPA.vis) return;
    if (!MAPA.visto) go(); else if (MAPA.esperando) arrancarTour(300);
  }, { threshold: 0.2 });
  MAPA.io.observe(m);
}

/* Recorrido continuo: el camión (o el ferry) visita todas las zonas, una tras otra, sin parar.
   Solo se detiene si el mapa no está a la vista, si la persona lo pausa o si pidió menos movimiento. */
MAPA.cadena = 0; MAPA.k = 0;
function arrancarTour(espera) { const c = ++MAPA.cadena; setTimeout(() => siguiente(c), espera); }
function siguiente(c) {
  if (c !== MAPA.cadena) return;
  if (!MAPA.vis || MAPA.pausa || quieto()) { MAPA.esperando = true; return; }
  MAPA.esperando = false;
  const zs = MAPA.e.zonas;
  if (zs.length < 2) return;
  let t = zs[MAPA.k++ % zs.length][0];
  if (t === MAPA.pos) t = zs[MAPA.k++ % zs.length][0];
  conducir(t, () => setTimeout(() => siguiente(c), 80));
}

/* Trazo suave por varios puntos (Catmull-Rom a curvas de Bézier). */
function suave(P) {
  let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}
/* Por tierra entre Cumaná y los pueblos del este se bordea el golfo de Cariaco por el sur (vía nacional). */
function viaTierra(a, b) {
  const A = xy(PUEBLOS[a].ll), B = xy(PUEBLOS[b].ll), cu = xy(PUEBLOS["Cumaná"].ll), ca = xy(PUEBLOS["Cariaco"].ll);
  const sur = [(cu[0] + ca[0]) / 2, Math.max(cu[1], ca[1]) + 30];
  const cruza = (P, Q) => (P === "Cumaná" && xy(PUEBLOS[Q].ll)[0] > ca[0] - 5);
  if (cruza(a, b)) return suave(b === "Cariaco" ? [A, sur, B] : [A, sur, ca, B]);
  if (cruza(b, a)) return suave(a === "Cariaco" ? [A, sur, B] : [A, ca, sur, B]);
  return curva(A, B);
}
const curva = ([x1, y1], [x2, y2]) => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) * 0.18; return `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`; };
function marD(rev) {
  let [x1, y1] = xy(PUEBLOS["Cumaná"].ll), [x2, y2] = xy(PUEBLOS["Punta de Piedras"].ll), [ax, ay] = xy([-64.36, 10.5]), [bx, by] = xy([-64.30, 10.80]);
  if (rev) { [x1, y1, x2, y2, ax, ay, bx, by] = [x2, y2, x1, y1, bx, by, ax, ay]; }
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} C${ax.toFixed(1)} ${ay.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}
/* Tramos: a la isla siempre en ferry Cumaná → Punta de Piedras; en tierra, en camión. */
function rutas(t) {
  const p = PUEBLOS[t];
  if (p.isla) {
    const L = [{ d: marD(), barco: true }];
    if (t !== "Punta de Piedras") L.push({ d: curva(xy(PUEBLOS["Punta de Piedras"].ll), xy(p.ll)) });
    return L;
  }
  const b = MAPA.near(t);
  return !b || b === t ? [] : [{ d: viaTierra(b, t) }];
}

/* Ruta del vehículo desde donde está ahora hasta el próximo pueblo: en tierra va en camión;
   para cruzar a Margarita (o volver) pasa por Cumaná y toma el ferry hasta Punta de Piedras. */
function rutaDesde(de, a) {
  if (!de || de === a) return [];
  const P1 = PUEBLOS[de], P2 = PUEBLOS[a], L = [];
  const c = (x, y) => { if (x !== y) L.push({ d: viaTierra(x, y) }); };
  if (!!P1.isla === !!P2.isla) { c(de, a); return L; }
  if (!P1.isla) { c(de, "Cumaná"); L.push({ d: marD(false), barco: true }); c("Punta de Piedras", a); }
  else { c(de, "Punta de Piedras"); L.push({ d: marD(true), barco: true }); c("Cumaná", a); }
  return L;
}

function conducir(t, fin) {
  const m = $("#mapa"), trips = m.querySelector(".trips"), truck = m.querySelector(".truck"), tk = m.querySelector(".tk");
  const id = ++viaje, legs = rutaDesde(MAPA.pos, t);
  /* Si el vehículo quedó a mitad de camino (la persona eligió otro pueblo), sale desde donde está. */
  if (MAPA.cur && !quieto()) {
    const ini = legs.length ? legs[0].d.match(/^M([\d.-]+) ([\d.-]+)/).slice(1).map(Number) : xy(PUEBLOS[t].ll);
    if (Math.hypot(ini[0] - MAPA.cur[0], ini[1] - MAPA.cur[1]) > 4) legs.unshift({ d: curva(MAPA.cur, ini), barco: MAPA.enBarco });
  }
  m.querySelectorAll(".tw").forEach((g) => g.classList.remove("llega"));
  trips.innerHTML = legs.map((l) => `<path class="trip" pathLength="100" d="${l.d}"/>`).join("");
  if (!legs.length || quieto()) { if (quieto()) truck.setAttribute("opacity", "0"); MAPA.pos = t; trips.querySelectorAll(".trip").forEach((p) => p.style.strokeDashoffset = 0); pulso(t); if (fin) setTimeout(() => { if (id === viaje) fin(); }, 1200); return; }
  const ease = (x) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const tramo = (i) => {
    if (id !== viaje) return;
    const trip = trips.children[i], barco = !!legs[i].barco, L = trip.getTotalLength();
    const dur = Math.max(1700, Math.min(3000, 900 + L * (barco ? 6 : 4.6))), t0 = performance.now();
    trip.animate([{ strokeDashoffset: 100 }, { strokeDashoffset: 0 }], { duration: dur, easing: "cubic-bezier(.65,0,.35,1)", fill: "forwards" });
    truck.classList.toggle("boat", barco);
    truck.setAttribute("opacity", "1");
    const paso = (now) => {
      if (id !== viaje) return;
      const k = Math.min(1, (now - t0) / dur), d = ease(k) * L;
      const p = trip.getPointAtLength(d), q = trip.getPointAtLength(Math.min(L, d + 2)), r = trip.getPointAtLength(Math.max(0, d - 2));
      const dx = q.x - r.x, dy = q.y - r.y, izq = dx < 0;
      let ang = Math.atan2(dy, Math.abs(dx)) * 180 / Math.PI; ang = Math.max(-28, Math.min(28, ang));
      const salto = barco ? Math.sin(now / 160) * 1.4 : Math.sin(k * Math.PI) * -6;
      if (barco) ang = Math.sin(now / 230) * 4;
      truck.setAttribute("transform", `translate(${p.x.toFixed(1)} ${(p.y + salto).toFixed(1)})`);
      MAPA.cur = [p.x, p.y]; MAPA.enBarco = barco;
      tk.setAttribute("transform", `scale(${izq ? -1 : 1} 1) rotate(${(izq ? -ang : ang).toFixed(1)})`);
      if (k < 1) return requestAnimationFrame(paso);
      if (i + 1 < legs.length) return setTimeout(() => tramo(i + 1), 60);
      MAPA.pos = t;
      pulso(t);
      setTimeout(() => { if (id === viaje && fin) fin(); }, 200);
    };
    requestAnimationFrame(paso);
  };
  tramo(0);
}

function pulso(t) {
  const g = $(`#mapa .tw[data-z="${CSS.escape(t)}"]`); if (!g) return;
  g.classList.remove("llega"); void g.getBBox(); g.classList.add("llega");
}

function encuadre() {
  const m = $("#mapa"); if (!m) return;
  const vb = matchMedia("(max-width: 760px)").matches ? "96 30 496 300" : "0 0 885 390";
  if (m.getAttribute("viewBox") !== vb || !m.querySelector(".supply")) { m.setAttribute("viewBox", vb); if (MAPA.e) pintarAbasto(MAPA.e); }
}
addEventListener("resize", encuadre);

function horaVE() {
  const n = new Date();
  return new Date(n.getTime() + n.getTimezoneOffset() * 60000 - 4 * 3600000);
}

function proximaEntrega(dias) {
  const ahora = horaVE();
  for (let i = 1; i < 21; i++) {
    const d = new Date(ahora); d.setDate(d.getDate() + i);
    const md = String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    if (!dias.includes(d.getDay()) || FERIADOS.includes(md)) continue;
    const cierre = new Date(d); cierre.setDate(cierre.getDate() - 1); cierre.setHours(15, 0, 0, 0);
    if (cierre.getDay() === 0) cierre.setDate(cierre.getDate() - 1);
    if (ahora < cierre) return { d, cierre };
  }
  return null;
}

const fecha = (d) => `${DIAS[d.getDay()]} ${d.getDate()} de ${d.toLocaleDateString("es-VE", { month: "long" })}`;

function elegirZona(t, mover = true) {
  const e = EMPRESAS[estado.empresa], z = e.zonas.find((x) => x[0] === t);
  if (!z) return;
  const [, s, d, nota] = z, p = PUEBLOS[t], r = proximaEntrega(d);
  $("#etaZona").value = t;
  $("#etaCuando").innerHTML = r ? `<b>${t}:</b> si pides ahora, llega el <b>${fecha(r.d)}</b>.` : "Consulta la próxima fecha con un vendedor.";
  $("#etaCierre").textContent = r ? `Hora límite: ${fecha(r.cierre)}, 3:00 p. m.` : "";
  $("#etaMun").textContent = p.mun.replace(" (Nueva Esparta)", ", Nueva Esparta");
  $("#etaDias").textContent = diasTxt(d);
  $("#etaFuente").textContent = (p.isla ? "Llega en ferry desde Cumaná hasta Punta de Piedras y sigue en camión por la isla. " : "") + (s === "tbc" ? "Zona probable por cercanía, por confirmar con la empresa." : nota) + " Días y horas de muestra.";
  document.querySelectorAll("#mapa .tw").forEach((g) => g.classList.toggle("on", g.dataset.z === t));
  document.querySelectorAll("#mapa .mu").forEach((g) => g.classList.toggle("on", g.dataset.n === p.mun));
  document.querySelectorAll("#zonas button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.z === t)));
  if (mover) { MAPA.cadena++; conducir(t, () => arrancarTour(2200)); }
  estado.zona = t; $("#heroZona").value = t; pintarProximos(); pintarZonaPedido();
}

function pintarCategorias() {
  $("#categorias").innerHTML = CATS.map((c) => `<button type="button" aria-pressed="${c === estado.cat}" data-cat="${c}">${c}</button>`).join("");
}

function precioHTML(p) {
  return `<b>${usd(p.usd)} <small>por ${unidad(p)}</small></b>${p.antes ? `<s>${usd(p.antes)}</s>` : ""}<span>${estado.tasa ? "≈ " + bs(p.usd * estado.tasa) : ""}</span>`;
}
function accionHTML(p) {
  const n = estado.carrito.get(p.id) || 0;
  if (!n) return `<button type="button" class="btn primary add" data-mas="${p.id}" aria-label="Agregar ${p.n}, ${p.p}">Agregar</button>`;
  return `<div class="stepper"><button type="button" data-menos="${p.id}" aria-label="Quitar uno: ${p.n}">−</button><output aria-label="Cantidad de ${p.n}">${n}</output><button type="button" data-mas="${p.id}" aria-label="Agregar otro: ${p.n}">+</button></div>`;
}
function subHTML(p) {
  const n = estado.carrito.get(p.id) || 0;
  return `<p class="sub"${n ? "" : " hidden"}><span>Subtotal de este producto</span><b>${usd(p.usd * n)}</b><small>${n} ${unidad(p, n)} × ${usd(p.usd)} · en tu pedido</small></p>`;
}
function pintarProductos() {
  const q = sinTilde(estado.q.trim());
  const lista = [...P].sort((x, y) => (y.promo ? 1 : 0) - (x.promo ? 1 : 0)).filter((p) => (estado.cat === "Todo" || p.c === estado.cat) && (!q || sinTilde(p.n + " " + p.p + " " + p.c).includes(q)));
  $("#vacio").hidden = lista.length > 0;
  $("#vacioQ").textContent = estado.q.trim() ? `«${estado.q.trim()}»` : "productos en esta categoría";
  $("#conteo").textContent = lista.length ? `${lista.length} ${lista.length === 1 ? "producto" : "productos"}${estado.cat !== "Todo" ? " en " + estado.cat : ""} · precios de muestra` : "";
  $("#productos").innerHTML = lista.map((p) => `<li class="card" id="prod-${p.id}">
      <div class="thumb"><span class="sample">Muestra</span>${p.promo ? '<span class="sample offer">Promoción</span>' : ""}
        <img src="img/p/${p.f}.webp" width="640" height="640" alt="" loading="lazy" decoding="async"></div>
      <div class="card-body">
        <h3>${p.n}</h3><span class="pres">${p.p}</span>
        <div class="price">${precioHTML(p)}</div>
        <div class="act">${accionHTML(p)}${subHTML(p)}</div>
      </div></li>`).join("");
}

function total() { let t = 0; for (const [id, n] of estado.carrito) t += P.find((p) => p.id === id).usd * n; return t; }

function itemsPedido() { return [...estado.carrito].filter(([, n]) => n > 0).map(([id, n]) => ({ p: P.find((x) => x.id === id), n })); }
function pintarPedido() {
  const items = itemsPedido();
  const unidades = items.reduce((s, x) => s + x.n, 0);
  $("#badge").textContent = unidades;
  $("#abrirPedido").setAttribute("aria-label", `Pedido: ${unidades} ${unidades === 1 ? "producto" : "productos"}`);
  $("#lineas").innerHTML = items.map(({ p, n }) => `<li><span class="n">${p.n}</span><span class="t">${usd(p.usd * n)}</span><span class="s">${n} ${unidad(p, n)} · ${p.p} · ${usd(p.usd)} por ${unidad(p)}</span>${accionHTML(p)}</li>`).join("");
  $("#pedidoVacio").hidden = items.length > 0 || paso === "recibida";
  const t = total(), m = empresa().minimo, pct = Math.min(100, (t / m) * 100);
  $("#minimo").innerHTML = items.length ? (t >= m ? `<b>Pedido mínimo de muestra alcanzado.</b>` : `Te faltan <b>${usd(m - t)}</b> para el pedido mínimo de muestra (${usd(m)}). Puedes enviar la solicitud igual: ventas te dirá si se puede despachar.`) + `<div class="bar" aria-hidden="true"><i style="width:${pct}%"></i></div>` : "";
  $("#totales").innerHTML = items.length ? `<span>Total de la solicitud</span><span><b>${usd(t)}</b>${estado.tasa ? `<br><span class="small">≈ ${bs(t * estado.tasa)}</span>` : ""}</span>` : "";
  if (!items.length && paso !== "recibida") paso = "carrito";
  mostrarPaso();
  /* Barra fija con el total, para revisar el pedido sin buscar el carrito. */
  const bar = $("#barraPedido");
  bar.hidden = !items.length || !$("#pedido").hidden || document.body.classList.contains("modo-ventas");
  document.body.classList.toggle("con-barra", !bar.hidden);
  $("#cbTxt").innerHTML = `${unidades} ${unidades === 1 ? "unidad" : "unidades"} · <b>${usd(t)}</b>`;
}

/* ---------- Solicitud (sin cuenta) ---------- */
let paso = "carrito", borrador = null, enviando = false;
function mostrarPaso() {
  const hay = itemsPedido().length > 0;
  $("#lineas").hidden = paso !== "carrito";
  $("#minimo").hidden = $("#totales").hidden = !(paso === "carrito" || paso === "datos");
  $("#aSolicitud").hidden = !(paso === "carrito" && hay);
  $("#formPedido").hidden = paso !== "datos";
  $("#resumen").hidden = paso !== "resumen";
  $("#recibida").hidden = paso !== "recibida";
  $("#t-pedido").textContent = { carrito: "Tu pedido", datos: "Tu solicitud", resumen: "Revisa tu solicitud", recibida: "Solicitud guardada (demo)" }[paso];
}
function irPaso(p, foco) { paso = p; pintarPedido(); const el = foco && $(foco); if (el) el.focus(); }
function pintarCanal() {
  const f = $("#formPedido"); if (!f) return;
  const ig = estado.origen === "Instagram";
  $("#canalIG").hidden = !ig;
  if (!ig && f.canal.value === "instagram") f.querySelector("[name=canal][value=whatsapp]").checked = true;
  const c = f.canal.value;
  $("#fTel").hidden = c !== "whatsapp"; $("#fMail").hidden = c !== "correo"; $("#fIG").hidden = c !== "instagram";
}
function pintarZonaPedido() {
  const e = empresa(), z = estado.zona, el = $("#ofZona");
  if (!el) return;
  if (z && z !== "otra") el.innerHTML = `<p class="of-z">Zona de despacho: <b>${z}</b>${e.zonas.find((x) => x[0] === z)[1] === "tbc" ? " " + TAG_TBC : ""} <button type="button" class="link-btn" id="cambiarZona">Cambiar</button></p>`;
  else el.innerHTML = `<label>Zona de despacho<select name="zona" required><option value="">Elige tu zona</option>${e.zonas.map(([n]) => `<option>${n}</option>`).join("")}</select></label>`;
}
const CLAVE = () => "rjdemo-solicitudes-" + estado.empresa;
let memoria = {};
function leerSolicitudes() { try { return JSON.parse(localStorage.getItem(CLAVE()) || "[]"); } catch (_) { return memoria[CLAVE()] || []; } }
function guardarSolicitudes(l) { memoria[CLAVE()] = l; try { localStorage.setItem(CLAVE(), JSON.stringify(l)); return true; } catch (_) { return false; } }
const PREFIJO = { jlv: "JLV", milano: "MIL" };
function pintarResumen() {
  const b = borrador, e = empresa();
  $("#resumen").innerHTML = `<h3 class="of-h">Resumen antes de enviar</h3>
    <ul class="sum-l">${b.items.map((x) => `<li><span>${x.n} ${x.u} · ${x.nombre}<small>${x.pres} · ${usd(x.usd)} por ${x.u1}</small></span><b>${usd(x.usd * x.n)}</b></li>`).join("")}</ul>
    <p class="sum-t"><span>Total de la solicitud (muestra)</span><b>${usd(b.total)}</b></p>
    <dl class="sum-d"><div><dt>Negocio</dt><dd>${esc(b.negocio)}</dd></div><div><dt>Contacto</dt><dd>${esc(b.contacto)}</dd></div><div><dt>Te avisamos por</dt><dd>${CANAL[b.canal]} · ${esc(b.destino)}</dd></div><div><dt>Zona</dt><dd>${b.zona}${b.tbc ? " " + TAG_TBC : ""}</dd></div><div><dt>Origen</dt><dd>${b.origen}</dd></div></dl>
    <p class="small">Esto es una <b>solicitud</b>, no un pedido confirmado: ventas revisa disponibilidad, precio y despacho, y te confirma. En esta demo no se envía a nadie.</p>
    <button type="button" class="btn primary wide" id="enviarSolicitud">Enviar solicitud</button>
    <button type="button" class="link-btn" id="editarSolicitud">Editar datos</button>`;
}
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function enviarSolicitud() {
  if (enviando || !borrador) return;
  enviando = true;
  const btn = $("#enviarSolicitud"); if (btn) { btn.disabled = true; btn.textContent = "Enviando…"; }
  const lista = leerSolicitudes();
  let s = lista.find((x) => x.borrador === borrador.id);
  if (!s) {
    const n = lista.reduce((m, x) => Math.max(m, x.num || 0), 0) + 1;
    s = { ...borrador, borrador: borrador.id, num: n, ref: `${PREFIJO[estado.empresa]}-${String(n).padStart(4, "0")}`, estado: "Nueva", fecha: new Date().toISOString() };
    lista.unshift(s);
  }
  const av = emitirAviso(s, "recibida");
  const persistio = guardarSolicitudes(lista);
  estado.carrito.clear(); estado.origen = "Web";
  pintarProductos();
  const cn = CANAL[s.canal].toLowerCase(), cnTxt = s.canal === "correo" ? "por correo" : s.canal === "whatsapp" ? "por WhatsApp" : "en Instagram";
  $("#recibida").innerHTML = `<dl class="rc-dl">
      <div><dt>Referencia</dt><dd>${s.ref}</dd></div>
      <div><dt>Total estimado</dt><dd>${usd(s.total)}</dd></div>
      <div><dt>Te avisamos por</dt><dd>${CANAL[s.canal]} · ${esc(s.destino)}</dd></div>
    </dl>
    <p class="rc-pend">Ventas aún debe confirmar disponibilidad y despacho.</p>
    <div class="av-cli">${av.estado === "enviado" ? `Así se vería el aviso ${cnTxt}.` : `<b>No se pudo enviar el aviso ${cnTxt}</b> (simulado). Tu solicitud sí quedó guardada; ventas lo reintentará o te contactará.`}
      <details><summary>Vista previa del aviso</summary>${previaHTML(av)}</details></div>
    <p class="demo-note"><b>Modo demo:</b> se guardó ${persistio ? "solo en este navegador" : "solo mientras esta página esté abierta"}. Ningún vendedor ni otro dispositivo la recibió.</p>
    <a class="btn secondary wide" href="#ventas" id="irVentas">Ver bandeja de ventas (demo)</a>
    <button type="button" class="link-btn" id="seguir">Seguir comprando</button>`;
  borrador = null;
  setTimeout(() => { enviando = false; }, 400);
  /* Evita que el segundo toque de un doble toque active un botón de la pantalla siguiente. */
  const rc = $("#recibida"); rc.classList.add("bloqueo"); setTimeout(() => rc.classList.remove("bloqueo"), 700);
  irPaso("recibida", "#recibida");
}

/* ---------- Bandeja de ventas (demo, solo este navegador) ---------- */
const SIG = { "Nueva": ["En revisión", "Pasar a «En revisión»"], "En revisión": ["Confirmada", "Confirmar pedido"], "Con problema": ["Confirmada", "Confirmar pedido"] };
const CANAL = { whatsapp: "WhatsApp", correo: "Correo", instagram: "Instagram" };
const MOTIVOS = {
  stock: ["Falta stock", (s) => `No tenemos stock suficiente de uno de los productos de tu solicitud ${s.ref}.`, "Responde a este mensaje para decirnos si prefieres esperar la reposición, cambiar la cantidad o elegir otro producto."],
  zona: ["Zona no confirmada", (s) => `Todavía no confirmamos despacho a ${s.zona} para tu solicitud ${s.ref}.`, "Responde para coordinar: podemos proponerte un punto de entrega cercano o avisarte cuando la ruta esté confirmada."],
  despacho: ["Cambió el despacho", (s) => `Cambió el día de despacho para ${s.zona}; tu solicitud ${s.ref} no sale en la fecha prevista.`, "Responde para confirmar si te sirve la nueva fecha que te propondrá ventas."],
};
function textoAviso(s, tipo, motivo) {
  const em = empresa(), lin = s.items.map((x) => `• ${x.n} ${x.u} · ${x.nombre} (${x.pres}): ${usd(x.usd * x.n)}`).join("\n");
  const z = em.zonas.find((x) => x[0] === s.zona), r = z ? proximaEntrega(z[2]) : null;
  if (tipo === "recibida") return { asunto: `Recibimos tu solicitud ${s.ref}`, cuerpo: `Hola ${s.contacto}, recibimos tu solicitud ${s.ref} para ${s.negocio}.\n\n${lin}\nTotal de la solicitud: ${usd(s.total)} (precios de muestra)\nZona: ${s.zona}\n\nTodavía no es un pedido confirmado: ventas revisa disponibilidad y despacho y te confirma por este mismo medio.\n\n${em.nombre} (demo)` };
  if (tipo === "confirmado") return { asunto: `Pedido confirmado ${s.ref}`, cuerpo: `Hola ${s.contacto}, ventas confirmó tu pedido ${s.ref}.\n\nConfirmado:\n${lin}\nTotal: ${usd(s.total)}\nDespacho: ${s.zona}${r ? `, ${fecha(r.d)}` : ""} (fecha de muestra)\n\nSiguiente paso: un vendedor te contactará para coordinar el pago y la hora de entrega.\n\n${em.nombre} (demo)` };
  const m = MOTIVOS[motivo];
  return { asunto: `Hay un problema con tu solicitud ${s.ref}`, cuerpo: `Hola ${s.contacto}. ${m[1](s)}\n\nQué hacer: ${m[2]}\n\nTu solicitud sigue guardada; no tienes que hacerla de nuevo.\n\n${em.nombre} (demo)` };
}
/* Un aviso por evento: si ya existe, no se crea otro. Nunca cambia de canal. */
function emitirAviso(s, tipo, motivo) {
  s.avisos = s.avisos || [];
  const key = tipo === "problema" ? "problema-" + motivo : tipo;
  let av = s.avisos.find((x) => x.key === key);
  if (av) return av;
  const falla = leerFallo();
  if (falla) fijarFallo(false);
  const t = textoAviso(s, tipo, motivo);
  av = { key, tipo, motivo: motivo || null, canal: s.canal, destino: s.destino, asunto: t.asunto, cuerpo: t.cuerpo, estado: falla ? "no-enviado" : "enviado", intentos: 1, fecha: new Date().toISOString() };
  if (tipo === "confirmado") s.avisos.forEach((x) => { if (x.estado === "no-enviado") { x.estado = "obsoleto"; x.nota = "El pedido ya se confirmó: este aviso no se reintenta. Lo vigente es el aviso de confirmación."; } });
  s.avisos.push(av);
  return av;
}
function leerFallo() { try { return localStorage.getItem("rjdemo-fallo") === "1"; } catch (_) { return !!memoria.fallo; } }
function fijarFallo(v) { memoria.fallo = v; try { localStorage.setItem("rjdemo-fallo", v ? "1" : "0"); } catch (_) {} const c = $("#simFallo"); if (c) c.checked = v; }
const NOMBRE_AVISO = { recibida: "Solicitud recibida", confirmado: "Pedido confirmado", problema: "Hay un problema" };
function previaHTML(av) {
  return `<div class="av-prev"><span class="meta">${CANAL[av.canal]} · Para: ${esc(av.destino)}${av.canal === "correo" ? ` · Asunto: ${esc(av.asunto)}` : ""}</span>${esc(av.cuerpo)}</div>`;
}
const manualAbierto = new Set();
function avisoHTML(s, av) {
  const k = s.ref + "|" + av.key;
  const st = av.estado === "enviado" ? `<span class="av-st av-ok">Enviado (simulado)</span>` : av.estado === "obsoleto" ? `<span class="av-st av-old">No enviado · ya no aplica</span>` : `<span class="av-st av-fail">Aviso no enviado</span>`;
  let acc = "";
  if (av.estado === "no-enviado") acc = `<div class="av-acc"><button type="button" class="btn primary sm" data-reintentar="${k}">Reintentar envío por ${CANAL[av.canal]}</button><button type="button" class="btn secondary sm" data-manual="${k}" aria-expanded="${manualAbierto.has(k)}">Contactar manualmente</button></div>
    ${manualAbierto.has(k) ? `<div class="manual"><label for="mt-${s.ref}-${av.key}">Mensaje listo para copiar (${CANAL[av.canal]} · ${esc(av.destino)})</label><textarea id="mt-${s.ref}-${av.key}" readonly rows="7">${esc(av.cuerpo)}</textarea><button type="button" class="btn secondary sm" data-copiar="${s.ref}-${av.key}">Copiar mensaje</button><p class="small" aria-live="polite" id="cp-${s.ref}-${av.key}">En la demo no se abre ninguna app y el aviso sigue como no enviado.</p></div>` : ""}
    <p class="small">El pedido sigue guardado. Reintentar usa el mismo canal que eligió el cliente.</p>`;
  if (av.estado === "obsoleto") acc = `<p class="small">${av.nota}</p>`;
  return `<div class="av"><div class="av-h"><b>${NOMBRE_AVISO[av.tipo]}${av.motivo ? ": " + MOTIVOS[av.motivo][0].toLowerCase() : ""}</b>${st}${av.intentos > 1 ? `<span class="small">${av.intentos} intentos</span>` : ""}</div>
    <details><summary>Vista previa del aviso</summary>${previaHTML(av)}</details>${acc}</div>`;
}
function pintarBandeja() {
  const l = leerSolicitudes();
  $("#bandeja").innerHTML = l.length ? l.map((s) => `<article class="sol" data-ref="${s.ref}">
      <header><h2 class="sol-ref">${s.ref}</h2><span class="est est-${s.estado === "Nueva" ? "nueva" : s.estado === "En revisión" ? "rev" : s.estado === "Con problema" ? "prob" : "ok"}">${s.estado}</span>${s.origen === "Instagram" ? '<span class="tag t-ig">Origen: Instagram</span>' : '<span class="tag">Origen: web</span>'}</header>
      <p class="sol-neg">${esc(s.negocio)} <small>· ${esc(s.contacto)} · datos ficticios</small></p>
      <p class="sol-c">Contacto preferido: <b>${CANAL[s.canal]}</b> · ${esc(s.destino)}</p>
      <p class="sol-z">Zona: <b>${s.zona}</b>${s.tbc ? " " + TAG_TBC : ""}</p>
      <ul>${s.items.map((x) => `<li>${x.n} ${x.u} · ${x.nombre} (${x.pres}) <b>${usd(x.usd * x.n)}</b></li>`).join("")}</ul>
      <p class="sol-t">Total: <b>${usd(s.total)}</b></p>
      ${SIG[s.estado] ? `<button type="button" class="btn ${s.estado === "Nueva" ? "secondary" : "primary"} sm" data-avanzar="${s.ref}">${SIG[s.estado][1]}</button>` : '<p class="small">Confirmada por ventas en la demo.</p>'}
      ${s.estado !== "Confirmada" ? `<div class="prob"><label class="visually-hidden" for="mot-${s.ref}">Motivo del problema</label><select id="mot-${s.ref}">${Object.entries(MOTIVOS).map(([k, m]) => `<option value="${k}">${m[0]}</option>`).join("")}</select><button type="button" class="btn secondary sm" data-problema="${s.ref}">Avisar un problema</button></div>` : ""}
      ${(s.avisos || []).length ? `<div class="avisos"><h3>Avisos al cliente</h3>${s.avisos.map((av) => avisoHTML(s, av)).join("")}</div>` : ""}
    </article>`).join("") : `<p class="empty-sales">Todavía no hay solicitudes de prueba en este navegador. Agrega productos y envía una solicitud desde «Tu pedido».</p>`;
}
function modoVentas() {
  const on = location.hash === "#ventas";
  document.body.classList.toggle("modo-ventas", on);
  $("#ventas").hidden = !on;
  if (on) { fijarFallo(leerFallo()); pintarBandeja(); cerrar(false); scrollTo(0, 0); $("#t-ventas").focus(); }
  pintarPedido();
}

function cambiar(id, d) {
  const n = Math.max(0, (estado.carrito.get(id) || 0) + d);
  if (n) estado.carrito.set(id, n); else estado.carrito.delete(id);
  const c = document.getElementById("prod-" + id);
  if (c) c.querySelector(".act").innerHTML = accionHTML(P.find((x) => x.id === id)) + subHTML(P.find((x) => x.id === id));
  else pintarProductos();
  pintarPedido();
  const b = $("#badge"); b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
}

function abrir() { if (paso === "recibida") paso = "carrito"; $("#pedido").hidden = false; $("#scrim").hidden = false; $("#abrirPedido").setAttribute("aria-expanded", "true"); pintarPedido(); $("#cerrarPedido").focus(); }
function cerrar(foco = true) { $("#pedido").hidden = true; $("#scrim").hidden = true; $("#abrirPedido").setAttribute("aria-expanded", "false"); if (paso === "recibida") paso = "carrito"; pintarPedido(); if (foco) $("#abrirPedido").focus(); }

function verProducto(id, desdeIG) {
  if (desdeIG) estado.origen = "Instagram";
  if (location.hash === "#ventas") history.pushState(null, "", location.pathname + location.search), modoVentas();
  estado.cat = "Todo"; estado.q = ""; $("#buscar").value = ""; pintarCategorias(); pintarProductos();
  const c = document.getElementById("prod-" + id); if (!c) return;
  c.scrollIntoView({ behavior: quieto() ? "auto" : "smooth", block: "center" });
  c.classList.remove("flash"); void c.offsetWidth; c.classList.add("flash");
  setTimeout(() => c.querySelector("[data-mas]")?.focus({ preventScroll: true }), quieto() ? 0 : 600);
}

function whatsapp(texto) { window.open("https://wa.me/?text=" + encodeURIComponent(texto), "_blank", "noopener"); }

function tasaHTML(v, nota) {
  return `<span class="rate-ic" aria-hidden="true">$</span><span class="rate-val"><b>1 USD = ${bs(v)}</b><small>${nota}</small></span><span class="rate-tag">Precios en dólares y bolívares</span>`;
}
async function cargarTasa() {
  try {
    const ctrl = new AbortController(); setTimeout(() => ctrl.abort(), 6000);
    const r = await fetch("https://ve.dolarapi.com/v1/dolares/oficial", { signal: ctrl.signal });
    const j = await r.json();
    const v = Number(j.promedio);
    if (!r.ok || !(v > 0)) throw new Error("sin tasa");
    estado.tasa = v; estado.tasaReal = true;
    const f = j.fechaActualizacion ? new Date(j.fechaActualizacion).toLocaleDateString("es-VE") : "hoy";
    $("#tasa").innerHTML = tasaHTML(v, `Tasa oficial BCV del ${f}`);
  } catch (_) {
    estado.tasa = TASA_EJEMPLO; estado.tasaReal = false;
    $("#tasa").innerHTML = tasaHTML(TASA_EJEMPLO, "Tasa de ejemplo · en la versión real se actualiza sola con el BCV");
  }
  pintarProductos(); pintarPedido();
}

document.addEventListener("DOMContentLoaded", () => {
  let inicial = "jlv";
  try { inicial = new URL(location.href).searchParams.get("empresa") || "jlv"; } catch (_) {}
  aplicarEmpresa(inicial);
  pintarCategorias(); pintarProductos(); cargarTasa();

  document.querySelector(".switch").addEventListener("click", (e) => { const b = e.target.closest("[data-empresa]"); if (b) aplicarEmpresa(b.dataset.empresa); });
  $("#categorias").addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (!b) return; estado.cat = b.dataset.cat; pintarCategorias(); pintarProductos(); });
  /* Menú móvil: las mismas secciones que la navegación de escritorio. */
  const ob = $("#abrirOpciones"), op = $("#opciones");
  $("#optsList").innerHTML = [...document.querySelectorAll(".main-nav a")].map((l) => `<li><a href="${l.getAttribute("href")}">${l.textContent}</a></li>`).join("");
  const cerrarOp = (foco) => { op.hidden = true; ob.setAttribute("aria-expanded", "false"); if (foco) ob.focus(); };
  ob.addEventListener("click", (e) => { e.stopPropagation(); const abrir = op.hidden; op.hidden = !abrir; ob.setAttribute("aria-expanded", String(abrir)); if (abrir) op.querySelector("a")?.focus(); });
  op.addEventListener("click", (e) => { if (e.target.closest("a")) cerrarOp(false); });
  document.addEventListener("click", (e) => { if (!op.hidden && !op.contains(e.target) && !ob.contains(e.target)) cerrarOp(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !op.hidden) cerrarOp(true); });
  /* Navegación de escritorio: marca la sección visible. */
  const nl = [...document.querySelectorAll(".main-nav a")];
  const io2 = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) nl.forEach((l) => l.setAttribute("aria-current", String(l.getAttribute("href") === "#" + x.target.id))); }), { rootMargin: "-40% 0px -55% 0px" });
  nl.forEach((l) => { const s = document.querySelector(l.getAttribute("href")); if (s) io2.observe(s); });

  /* Consulta de despacho de la portada. */
  $("#consulta").addEventListener("submit", (ev) => {
    ev.preventDefault(); fijarZona($("#heroZona").value, false);
    $("#proximos").scrollIntoView({ behavior: quieto() ? "auto" : "smooth", block: "start" });
    $("#t-semana").focus({ preventScroll: true });
  });
  $("#proxRutas").addEventListener("click", (e) => { const b = e.target.closest("[data-zona]"); if (!b) return; fijarZona(b.dataset.zona, false); $("#proxSel").scrollIntoView({ behavior: quieto() ? "auto" : "smooth", block: "nearest" }); });

  /* Ir a la ficha exacta de un producto (oferta, destacados o enlace de la conversación de Instagram). */
  document.addEventListener("click", (ev) => {
    const v = ev.target.closest("[data-ver]"); if (!v) return;
    ev.preventDefault();
    verProducto(v.dataset.ver, v.dataset.origen === "instagram");
  });
  $("#verTodos").addEventListener("click", () => { estado.cat = "Todo"; estado.q = ""; $("#buscar").value = ""; pintarCategorias(); pintarProductos(); $("#buscar").focus(); });
  $("#verPedido").addEventListener("click", abrir);
  $("#irProductos").addEventListener("click", () => cerrar(false));
  $("#lineas").addEventListener("click", (e) => {
    const mas = e.target.closest("[data-mas]"), menos = e.target.closest("[data-menos]");
    const id = mas ? mas.dataset.mas : menos ? menos.dataset.menos : null; if (!id) return;
    cambiar(id, mas ? 1 : -1);
    (document.querySelector(`#lineas [data-${mas ? "mas" : "menos"}="${id}"]`) || $("#cerrarPedido")).focus();
  });

  $("#mapaPausa").addEventListener("click", (ev) => {
    MAPA.pausa = !MAPA.pausa;
    ev.currentTarget.setAttribute("aria-pressed", String(MAPA.pausa));
    ev.currentTarget.textContent = MAPA.pausa ? "Reanudar animación" : "Pausar animación";
    if (MAPA.pausa) { MAPA.cadena++; $("#mapa").pauseAnimations(); } else { arrancarTour(200); $("#mapa").unpauseAnimations(); }
  });
  $("#etaZona").addEventListener("change", (e) => { MAPA.tocado = true; elegirZona(e.target.value); });
  $("#zonas").addEventListener("click", (e) => { const b = e.target.closest("[data-z]"); if (b) { MAPA.tocado = true; elegirZona(b.dataset.z); } });
  $("#mapa").addEventListener("click", (e) => { const g = e.target.closest(".tw"); if (g) { MAPA.tocado = true; elegirZona(g.dataset.z); } });
  const dlg = $("#buscador"), fq = $("#fdQ");
  const buscar = () => {
    const q = sinTilde(fq.value.trim()), e = EMPRESAS[estado.empresa];
    const prods = P.filter((p) => !q || sinTilde(p.n + " " + p.p + " " + p.c).includes(q)).slice(0, q ? 8 : 4);
    const servs = SERVICIOS.filter((s) => !q || sinTilde(s.join(" ")).includes(q)).slice(0, q ? 6 : 4);
    const pueblos = q ? e.zonas.filter((z) => sinTilde(z[0] + " " + PUEBLOS[z[0]].mun).includes(q)).slice(0, 5) : [];
    let html = "";
    if (prods.length) html += `<h3>Productos</h3><ul class="fd-list">${prods.map((p) => `<li class="fd-p"><img src="img/p/${p.f}.webp" width="56" height="56" alt=""><div><b>${p.n}</b><span>${p.p} · ${usd(p.usd)}${estado.tasa ? " · " + bs(p.usd * estado.tasa) : ""}</span></div><button type="button" class="btn primary sm" data-fadd="${p.id}" aria-label="Agregar ${p.n} al pedido">Agregar</button></li>`).join("")}</ul>`;
    if (servs.length) html += `<h3>Secciones</h3><ul class="fd-list">${servs.map((s) => `<li><a class="fd-s" href="${s[2]}" data-fgo><b>${s[0]}</b><span>${s[1]}</span></a></li>`).join("")}</ul>`;
    if (pueblos.length) html += `<h3>Zonas</h3><ul class="fd-list">${pueblos.map((z) => `<li><a class="fd-s" href="#despacho" data-fz="${z[0]}" data-fgo><b>${z[0]}</b><span>Despacho: ${diasTxt(z[2])}</span></a></li>`).join("")}</ul>`;
    $("#fdRes").innerHTML = html || `<p class="fd-empty">No encontramos «${fq.value.replace(/[<>&]/g, "")}». Prueba con otra palabra, como «arroz» o «aceite».</p>`;
  };
  $("#abrirBuscador").addEventListener("click", () => { buscar(); dlg.showModal(); fq.focus(); });
  $("#cerrarBuscador").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  fq.addEventListener("input", buscar);
  fq.addEventListener("keydown", (e) => { if (e.key === "Enter") { const q = fq.value; dlg.close(); estado.q = q; $("#buscar").value = q; pintarProductos(); $("#catalogo").scrollIntoView({ behavior: quieto() ? "auto" : "smooth" }); } });
  $("#fdRes").addEventListener("click", (e) => {
    const add = e.target.closest("[data-fadd]");
    if (add) { cambiar(add.dataset.fadd, 1); add.textContent = "Agregado ✓"; setTimeout(() => { add.textContent = "Agregar"; }, 1200); return; }
    const go = e.target.closest("[data-fgo]");
    if (go) { if (go.dataset.fz) { MAPA.tocado = true; elegirZona(go.dataset.fz); } dlg.close(); }
  });
  $("#buscar").addEventListener("input", (e) => { estado.q = e.target.value; pintarProductos(); });
  $("#productos").addEventListener("click", (e) => {
    const mas = e.target.closest("[data-mas]"), menos = e.target.closest("[data-menos]");
    const id = mas ? mas.dataset.mas : menos ? menos.dataset.menos : null; if (!id) return;
    cambiar(id, mas ? 1 : -1);
    const c = document.getElementById("prod-" + id);
    (c?.querySelector(mas ? "[data-mas]" : "[data-menos]") || c?.querySelector("[data-mas]"))?.focus();
  });
  $("#abrirPedido").addEventListener("click", abrir);
  $("#cerrarPedido").addEventListener("click", () => cerrar());
  $("#scrim").addEventListener("click", () => cerrar());
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#pedido").hidden) cerrar(); });

  $("#aSolicitud").addEventListener("click", () => { pintarZonaPedido(); pintarCanal(); irPaso("datos", "#formPedido [name=negocio]"); });
  $("#datosEjemplo").addEventListener("click", () => {
    const f = $("#formPedido");
    f.negocio.value = estado.empresa === "jlv" ? "Bodega La Esquina (ficticia)" : "Abasto El Mercadito (ficticio)";
    f.contacto.value = estado.empresa === "jlv" ? "María Pérez (ficticia)" : "José Rodríguez (ficticio)";
    f.tel.value = "0414-000-0000";
    f.mail.value = estado.empresa === "jlv" ? "compras@bodega-la-esquina.test" : "compras@el-mercadito.test";
    $("#ofErr").textContent = "";
  });
  $("#formPedido").addEventListener("change", (e) => { if (e.target.name === "canal") pintarCanal(); });
  $("#formPedido").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target, err = $("#ofErr");
    const zonaSel = f.querySelector("[name=zona]");
    const canal = f.canal.value;
    const campo = canal === "whatsapp" ? "tel" : canal === "correo" ? "mail" : null;
    let falta = ["negocio", "contacto"].find((k) => !f[k].value.trim()) || (campo && !f[campo].value.trim() ? campo : null) || (zonaSel && !zonaSel.value ? "zona" : null);
    if (!falta && campo === "mail" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.mail.value.trim())) falta = "mailMal";
    if (falta) { err.textContent = { negocio: "Escribe el nombre del negocio.", contacto: "Escribe un nombre de contacto.", tel: "Escribe tu número de WhatsApp.", mail: "Escribe tu correo.", mailMal: "Revisa el correo: falta algo (ejemplo: nombre@dominio.com).", zona: "Elige tu zona de despacho." }[falta]; (f[falta === "mailMal" ? "mail" : falta] || zonaSel).focus(); return; }
    err.textContent = "";
    if (zonaSel) { estado.zona = zonaSel.value; $("#heroZona").value = estado.zona; pintarProximos(); }
    const z = empresa().zonas.find((x) => x[0] === estado.zona);
    borrador = {
      id: "b" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      negocio: f.negocio.value.trim(), contacto: f.contacto.value.trim(),
      canal, destino: canal === "whatsapp" ? f.tel.value.trim() : canal === "correo" ? f.mail.value.trim() : "@bodega_lamaria (conversación simulada)",
      zona: estado.zona, tbc: !!z && z[1] === "tbc", origen: estado.origen,
      items: itemsPedido().map(({ p, n }) => ({ id: p.id, nombre: p.n, pres: p.p, n, u: unidad(p, n), u1: unidad(p), usd: p.usd })),
    };
    borrador.total = Math.round(borrador.items.reduce((s, x) => s + x.usd * x.n, 0) * 100) / 100;
    pintarResumen();
    irPaso("resumen", "#enviarSolicitud");
  });
  $("#pedido").addEventListener("click", (e) => {
    const id = e.target.id;
    if (id === "volverCarrito") irPaso("carrito", "#cerrarPedido");
    else if (id === "cambiarZona") { estado.zona = null; pintarZonaPedido(); $("#formPedido [name=zona]").focus(); }
    else if (id === "enviarSolicitud") enviarSolicitud();
    else if (id === "editarSolicitud") irPaso("datos", "#formPedido [name=negocio]");
    else if (id === "seguir") { paso = "carrito"; cerrar(false); }
    else if (id === "irVentas") { paso = "carrito"; }
  });
  $("#cbBtn").addEventListener("click", abrir);
  $("#borrarDemo").addEventListener("click", () => { guardarSolicitudes([]); pintarBandeja(); });
  $("#simFallo").addEventListener("change", (e) => fijarFallo(e.target.checked));
  /* Un doble toque cuenta como una sola acción: se ignoran toques a menos de 450 ms de la acción anterior. */
  let ultimaAccion = 0, ultimaClave = "";
  $("#bandeja").addEventListener("click", (e) => {
    const cp = e.target.closest("[data-copiar]");
    if (cp) { const ta = document.getElementById("mt-" + cp.dataset.copiar), out = document.getElementById("cp-" + cp.dataset.copiar); ta.select();
      const ok = () => { out.textContent = "Mensaje copiado. El aviso sigue como no enviado."; };
      try { navigator.clipboard.writeText(ta.value).then(ok, () => { out.textContent = "Selecciona el texto y cópialo con el menú del teléfono."; }); } catch (_) { out.textContent = "Selecciona el texto y cópialo con el menú del teléfono."; }
      return; }
    const ma = e.target.closest("[data-manual]");
    if (ma) { const k = ma.dataset.manual; manualAbierto.has(k) ? manualAbierto.delete(k) : manualAbierto.add(k); pintarBandeja(); const [ref, key] = k.split("|"); document.getElementById(`mt-${ref}-${key}`)?.focus(); return; }
    const pr = e.target.closest("[data-problema]"), re = e.target.closest("[data-reintentar]"), b = e.target.closest("[data-avanzar]");
    if (!pr && !re && !b) return;
    /* Solo se ignora el segundo toque sobre la misma acción (misma solicitud y mismo botón): otro botón responde enseguida. */
    const clave = pr ? "p" + pr.dataset.problema : re ? "r" + re.dataset.reintentar : "a" + b.dataset.avanzar, ahora = performance.now();
    if (clave === ultimaClave && ahora - ultimaAccion < 450) return; ultimaAccion = ahora; ultimaClave = clave;
    if (pr || re) {
      const l = leerSolicitudes();
      if (pr) { const s = l.find((x) => x.ref === pr.dataset.problema); emitirAviso(s, "problema", $("#mot-" + s.ref).value); s.estado = "Con problema"; }
      else { const [ref, key] = re.dataset.reintentar.split("|"); const av = l.find((x) => x.ref === ref).avisos.find((x) => x.key === key);
        if (av.estado === "no-enviado") { av.intentos += 1; const falla = leerFallo(); if (falla) fijarFallo(false); av.estado = falla ? "no-enviado" : "enviado"; manualAbierto.delete(re.dataset.reintentar); } }
      guardarSolicitudes(l); pintarBandeja(); return;
    }
    const l = leerSolicitudes(), s = l.find((x) => x.ref === b.dataset.avanzar);
    if (s && SIG[s.estado]) { s.estado = SIG[s.estado][0]; if (s.estado === "Confirmada") emitirAviso(s, "confirmado"); guardarSolicitudes(l); pintarBandeja(); const nb = document.querySelector(`.sol[data-ref="${s.ref}"] [data-avanzar]`) || document.querySelector(`.sol[data-ref="${s.ref}"]`); nb?.focus?.(); }
  });
  /* Globo de atención al cliente */
  const cf = $("#contacto"), cfb = $("#cfBtn"), cfp = $("#cfPanel");
  const cfCerrar = (foco) => { cfp.hidden = true; cfb.setAttribute("aria-expanded", "false"); if (foco) cfb.focus(); };
  cfb.addEventListener("click", (e) => { e.stopPropagation(); const ab = cfp.hidden; cfp.hidden = !ab; cfb.setAttribute("aria-expanded", String(ab)); if (ab) cfp.querySelector(".cf-op").focus(); });
  cfp.addEventListener("click", (e) => { const op = e.target.closest(".cf-op"); if (!op) return; cfCerrar(false); if (op.dataset.cf === "pedido") abrir(); });
  document.addEventListener("click", (e) => { if (!cfp.hidden && !cf.contains(e.target)) cfCerrar(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !cfp.hidden) cfCerrar(true); });
  /* Si el globo taparía un botón de la portada, se aparta hasta que el botón deja de estar debajo. */
  const choca = () => { const r = cfb.getBoundingClientRect(); return [...document.querySelectorAll("#consulta button, #heroZona, .hero .btn.secondary, #redesLista a")].some((el) => { const q = el.getBoundingClientRect(); return q.width && q.left < r.right + 6 && q.right > r.left - 6 && q.top < r.bottom + 6 && q.bottom > r.top - 6; }); };
  let cfRaf = 0; const cfRevisar = () => { cancelAnimationFrame(cfRaf); cfRaf = requestAnimationFrame(() => { cf.classList.remove("oculto"); if (cfp.hidden && choca()) cf.classList.add("oculto"); }); };
  addEventListener("scroll", cfRevisar, { passive: true }); addEventListener("resize", cfRevisar); cfRevisar();
  addEventListener("hashchange", modoVentas);
  modoVentas();
  /* Enlace directo a un producto: ?producto=p0 (y &origen=instagram desde la conversación simulada). */
  try { const u = new URL(location.href), pid = u.searchParams.get("producto"); if (pid) setTimeout(() => verProducto(pid, u.searchParams.get("origen") === "instagram"), 300); } catch (_) {}

  $("#formAliado").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target), msg = $("#msgAliado");
    if (!f.get("nombre") || !f.get("negocio")) { msg.textContent = "Escribe tu nombre y el de tu negocio."; return; }
    msg.textContent = "Abriendo WhatsApp…";
    whatsapp(`Hola ${empresa().nombre}, quiero ser cliente.\n\nNombre: ${f.get("nombre")}\nNegocio: ${f.get("negocio")} (${f.get("tipo")})\nZona: ${f.get("zona")}`);
  });
});
