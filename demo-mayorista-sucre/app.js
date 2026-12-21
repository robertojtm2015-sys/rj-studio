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
    escena: { img: "escena-jlv", alt: "Ilustración de muestra: cajas de mercancía en la acera, listas para cargar en la carretilla" },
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
    escena: { img: "escena-milano", alt: "Ilustración de muestra: productos en el mostrador y un pedido en cajas listo para salir" },
    fotoEmpresa: null,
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
  $("#zonaAliado").innerHTML = opts; $("#zonaPedido").innerHTML = opts; $("#etaZona").innerHTML = opts;
  $("#heroZona").innerHTML = opts + '<option value="otra">Otra zona</option>';
  $("#heroRes").innerHTML = "";
  $("#semana").innerHTML = e.zonas.slice(0, 6).map(([z, s, d]) => `<li><b>${z}</b><span>${diasTxt(d)}</span>${s === "tbc" ? '<i class="tbc">por confirmar</i>' : ""}</li>`).join("");
  const hi = $("#heroImg"); hi.src = `img/${e.escena.img}-800.webp`; hi.srcset = `img/${e.escena.img}-800.webp 800w, img/${e.escena.img}-1600.webp 1600w`; hi.alt = e.escena.alt;
  const cf = $("#coFoto"); cf.hidden = !e.fotoEmpresa;
  cf.innerHTML = e.fotoEmpresa ? `<img src="${e.fotoEmpresa.src}" alt="${e.fotoEmpresa.alt}" width="1200" height="800" loading="lazy"><figcaption>${e.fotoEmpresa.pie}</figcaption>` : "";
  $("#coDatos").innerHTML = e.datos.map(([k, v, n]) => `<div><dt>${k}</dt><dd>${v}${n ? `<small>${n}</small>` : ""}</dd></div>`).join("");
  $("#destacados").innerHTML = e.destacados.map((i) => P.find((x) => x.id === i)).map((p) => `<li><button type="button" data-ver="${p.id}"><img src="img/p/${p.f}.webp" width="160" height="160" alt=""><span>${p.n}</span><b>${usd(p.usd)}</b><small>por ${unidad(p)}</small></button></li>`).join("");
  $("#heroZona").value = e.zonaDemo;
  const conf = e.marcas.filter((m) => m.confirmada);
  $("#marcasSec").hidden = !conf.length;
  $("#marcas").innerHTML = conf.map((m) => m.logo ? `<li class="logo-m"><img src="${m.logo}" alt="${m.n}" height="36" loading="lazy"></li>` : `<li>${m.n}</li>`).join("");
  $("#minimoTxt").textContent = usd(e.minimo); $("#minimoPaso").textContent = usd(e.minimo);
  pintarMapa(e);
  try { const u = new URL(location.href); u.searchParams.set("empresa", estado.empresa); history.replaceState(null, "", u); } catch (_) {}
  pintarPedido();
}

/* Respuesta en texto para la consulta de despacho de la portada. */
function respuestaZona(t) {
  if (t === "otra") return `<div class="zr no"><p class="zr-h">Esa zona no está en esta demo.</p><p>En la versión real, un vendedor te confirma si despachan a tu zona y qué día.</p><p class="small"><a href="#aliados">Preparar un mensaje para ventas</a></p></div>`;
  const z = empresa().zonas.find((x) => x[0] === t); if (!z) return "";
  const [, s, d] = z, r = proximaEntrega(d);
  return `<div class="zr"><p class="zr-h">${t}${s === "tbc" ? " · zona por confirmar con la empresa" : ""}</p><dl>
    <dt>Días de despacho</dt><dd>${diasTxt(d)}</dd>
    ${r ? `<dt>Próximo despacho</dt><dd>${fecha(r.d)}</dd><dt>Hora límite</dt><dd>${fecha(r.cierre)}, 3:00 p. m.</dd>` : ""}</dl>
    <p class="small">Días y horas de muestra. <a href="#despacho">Ver todas las zonas</a></p></div>`;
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

function pintarPedido() {
  const items = [...estado.carrito].filter(([, n]) => n > 0);
  const unidades = items.reduce((s, [, n]) => s + n, 0);
  $("#badge").textContent = unidades;
  $("#abrirPedido").setAttribute("aria-label", `Pedido: ${unidades} ${unidades === 1 ? "producto" : "productos"}`);
  $("#lineas").innerHTML = items.map(([id, n]) => { const p = P.find((x) => x.id === id); return `<li><span class="n">${p.n}</span><span class="t">${usd(p.usd * n)}</span><span class="s">${n} ${unidad(p, n)} · ${p.p} · ${usd(p.usd)} por ${unidad(p)}</span>${accionHTML(p)}</li>`; }).join("");
  $("#pedidoVacio").hidden = items.length > 0;
  $("#formPedido").hidden = !items.length;
  const t = total(), m = empresa().minimo, pct = Math.min(100, (t / m) * 100);
  $("#minimo").innerHTML = items.length ? (t >= m ? `<b>Pedido mínimo alcanzado.</b>` : `Te faltan <b>${usd(m - t)}</b> para el pedido mínimo de ${usd(m)} (muestra).`) + `<div class="bar" aria-hidden="true"><i style="width:${pct}%"></i></div>` : "";
  $("#totales").innerHTML = items.length ? `<span>Total de muestra</span><span><b>${usd(t)}</b>${estado.tasa ? `<br><span class="small">${bs(t * estado.tasa)}</span>` : ""}</span>` : "";
  $("#enviarPedido").disabled = !items.length || t < m;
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

function abrir() { $("#pedido").hidden = false; $("#scrim").hidden = false; $("#abrirPedido").setAttribute("aria-expanded", "true"); $("#cerrarPedido").focus(); }
function cerrar(foco = true) { $("#pedido").hidden = true; $("#scrim").hidden = true; $("#abrirPedido").setAttribute("aria-expanded", "false"); if (foco) $("#abrirPedido").focus(); }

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
  $("#consulta").addEventListener("submit", (ev) => { ev.preventDefault(); const z = $("#heroZona").value; $("#heroRes").innerHTML = respuestaZona(z); if (z !== "otra") elegirZona(z, false); });

  /* Ir a la ficha de un producto (desde la promoción o la demo de Instagram). */
  document.addEventListener("click", (ev) => {
    const v = ev.target.closest("[data-ver]"); if (!v) return;
    estado.cat = "Todo"; estado.q = ""; $("#buscar").value = ""; pintarCategorias(); pintarProductos();
    const c = document.getElementById("prod-" + v.dataset.ver); if (!c) return;
    c.scrollIntoView({ behavior: quieto() ? "auto" : "smooth", block: "center" });
    c.classList.remove("flash"); void c.offsetWidth; c.classList.add("flash");
    setTimeout(() => c.querySelector("[data-mas]")?.focus({ preventScroll: true }), quieto() ? 0 : 600);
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

  $("#formPedido").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target), em = empresa(), t = total();
    if (!f.get("negocio")) { e.target.negocio.focus(); return; }
    const lineas = [...estado.carrito].map(([id, n]) => { const p = P.find((x) => x.id === id); return `• ${n} × ${p.n} (${p.p}): ${usd(p.usd * n)}`; });
    const tasaTxt = estado.tasa ? `\nEquivale a ${bs(t * estado.tasa)} (${estado.tasaReal ? "tasa BCV" : "tasa de ejemplo"} ${bs(estado.tasa)})` : "";
    whatsapp(`Hola ${em.nombre}, quiero hacer este pedido:\n\n${lineas.join("\n")}\n\nTotal: ${usd(t)}${tasaTxt}\n\nNegocio: ${f.get("negocio")}\nZona: ${f.get("zona")}\nPago: ${f.get("pago")}`);
  });

  $("#formAliado").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target), msg = $("#msgAliado");
    if (!f.get("nombre") || !f.get("negocio")) { msg.textContent = "Escribe tu nombre y el de tu negocio."; return; }
    msg.textContent = "Abriendo WhatsApp…";
    whatsapp(`Hola ${empresa().nombre}, quiero ser cliente.\n\nNombre: ${f.get("nombre")}\nNegocio: ${f.get("negocio")} (${f.get("tipo")})\nZona: ${f.get("zona")}`);
  });
});
