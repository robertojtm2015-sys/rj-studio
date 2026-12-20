"use strict";
/* Maqueta de demostración: todos los productos, precios, zonas y horarios son de muestra. */

const EMPRESAS = {
  jlv: {
    nombre: "Comercializadora JLV", h1: '<span class="pre">Comercializadora</span> JLV', nombreCorto: "Comercializadora JLV", sigla: "JLV",
    zona: "Carúpano · Estado Sucre",
    sobre: "Distribuidora mayorista de víveres, bebidas, lácteos y limpieza con marcas de alta preferencia, para bodegas, abastos, supermercados y panaderías del Estado Sucre.",
    rif: "",
    lema: "Líderes en la distribución de marcas de alta preferencia.",
    marcas: ["Coca-Cola", "Parmalat", "Treo", "Tu Cereal", "Del Corral"],
    zonas: [["Carúpano", "Lunes a sábado"], ["Río Caribe", "Martes y viernes"], ["El Pilar", "Miércoles"], ["Cariaco", "Jueves"], ["Tunapuy", "Lunes"], ["Guaca y Guatapanare", "Viernes"]],
    minimo: 100,
    ruta: [["Cariaco", 70, 300], ["Carúpano", 200, 200], ["Río Caribe", 320, 150], ["Tunapuy", 440, 128]],
  },
  milano: {
    nombre: "Productos Milano", h1: '<span class="pre">Productos</span> Milano', nombreCorto: "Productos Milano", sigla: "M",
    zona: "Carúpano · Cumaná · Oriente",
    sobre: "Distribuidor de víveres en el Oriente del país, con presencia en Carúpano y Cumaná, y una red de aliados que crece en todo el Estado Sucre.",
    rif: "Promilca C.A. · RIF J-30110502-8",
    lema: "Distribuidor #1 en el Oriente del país.",
    marcas: ["Maggi", "Savoy", "Toronto", "Parmalat", "Coca-Cola"],
    zonas: [["Carúpano", "Lunes a sábado"], ["Cumaná", "Lunes a sábado"], ["Cariaco", "Martes"], ["Río Caribe", "Jueves"], ["Cumanacoa", "Miércoles"], ["Margarita", "Por encargo"]],
    minimo: 150,
    ruta: [["Cumaná", 70, 300], ["Cariaco", 200, 200], ["Carúpano", 320, 150], ["Río Caribe", 440, 128]],
  },
};

const FOTO = [["1714842981153-ffeaf74e7a1a",0.5],["1686820740687-426a7b9b2043",0.5],["1612966893103-790e549a2ab1",0.5],["1474979266404-7eaacbcd87c5",0.5],["1634612831148-03a8550e1d52",0.5],["1647545401750-6dd5539879ac",0.5],["1633442496335-af4d20202da3",0.5],["1572171579626-e79450374587",0.5],["1629654613528-5d0a2e4166de",0.85],["1568657624422-1b8713e79461",0.5],["1616118132534-381148898bb4",0.5],["1600271886742-f049cd451bba",0.5],["1550583724-b2692b85b150",0.5],["1593095948071-474c5cc2989d",0.5],["1571212515416-fef01fc43637",0.5],["1587185717368-4d92f8de4ad2",0.5],["1558961363-fa8fdf82db35",0.5],["1506368197720-c242fdaa44dc",0.5],["1760997707695-f0b5527e5de9",0.5],["1623660053975-cf75a8be0908",0.5],["1582735689369-4fe89db7114c",0.5],["1600857544200-b2f666a9a2ec",0.5],["1624377225030-f0bb343eaa4d",0.5],["1764249453874-46864677b10e",0.5]];
const fotoUrl = (k, w, h) => `https://images.unsplash.com/photo-${FOTO[k][0]}?auto=format&fit=crop&crop=focalpoint&fp-x=.5&fp-y=${FOTO[k][1]}&w=${w}&h=${h}&q=72`;
const CATS = ["Todo", "Despensa", "Bebidas", "Lácteos", "Snacks", "Limpieza", "Mascotas"];
const TONO = { Despensa: "#FDEBD3", Bebidas: "#FBE0DE", Lácteos: "#E3EEFD", Snacks: "#FFF1C9", Limpieza: "#DDF4EC", Mascotas: "#EDE5FB" };
const P = [
  ["Harina de maíz precocida", "Fardo 20 × 1 kg", "Despensa", 21.5, "bolsa"],
  ["Arroz blanco tipo I", "Fardo 24 × 1 kg", "Despensa", 27.9, "bolsa"],
  ["Pasta larga", "Bulto 12 × 1 kg", "Despensa", 15.6, "paquete"],
  ["Aceite vegetal", "Caja 12 × 1 L", "Despensa", 33.0, "botella"],
  ["Azúcar refinada", "Fardo 10 × 1 kg", "Despensa", 11.8, "bolsa"],
  ["Caraotas negras", "Bulto 12 × 500 g", "Despensa", 13.2, "bolsa"],
  ["Sardinas en salsa de tomate", "Caja 24 × 170 g", "Despensa", 22.0, "lata"],
  ["Cubitos de pollo", "Exhibidor 24 × 8 un.", "Despensa", 18.4, "caja"],
  ["Refresco cola", "Paquete 12 × 1 L", "Bebidas", 14.9, "botella"],
  ["Refresco sabores", "Paquete 6 × 2 L", "Bebidas", 10.5, "botella"],
  ["Agua mineral", "Paquete 12 × 600 ml", "Bebidas", 5.4, "botella"],
  ["Jugo de durazno", "Caja 24 × 250 ml", "Bebidas", 12.0, "caja"],
  ["Leche UHT completa", "Caja 12 × 1 L", "Lácteos", 19.8, "caja"],
  ["Leche en polvo", "Bulto 12 × 400 g", "Lácteos", 46.5, "lata"],
  ["Yogur de fresa", "Bandeja 12 × 150 g", "Lácteos", 9.6, "frasco"],
  ["Margarina", "Caja 24 × 250 g", "Lácteos", 21.0, "frasco"],
  ["Galletas de chocolate", "Display 12 × 6 un.", "Snacks", 16.8, "paquete"],
  ["Cereal de maíz", "Caja 12 × 300 g", "Snacks", 24.0, "caja"],
  ["Papitas fritas", "Display 24 × 30 g", "Snacks", 11.5, "bolsa"],
  ["Chocolate con leche", "Display 12 × 30 g", "Snacks", 9.4, "paquete"],
  ["Detergente en polvo", "Bulto 12 × 900 g", "Limpieza", 25.5, "bolsa"],
  ["Jabón de tocador", "Caja 48 × 110 g", "Limpieza", 19.2, "caja"],
  ["Cloro", "Caja 12 × 1 L", "Limpieza", 9.9, "botella"],
  ["Alimento para perros", "Saco 1 × 15 kg", "Mascotas", 24.5, "bolsa"],
].map(([n, p, c, usd, f], i) => ({ id: "p" + i, n, p, c, usd, f }));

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
  document.body.dataset.empresa = estado.empresa;
  document.title = e.nombre + " · Catálogo mayorista (maqueta)";
  $("#titulo").innerHTML = e.h1;
  const fl = $("#ftLogo"); if (fl) { fl.src = estado.empresa === "jlv" ? "img/logo-jlv-wide.webp" : "img/logo-milano.webp"; fl.width = estado.empresa === "jlv" ? 120 : 58; }
  const li = $("#logoImg"); if (li) { li.src = estado.empresa === "jlv" ? "img/logo-jlv-wide.webp" : "img/logo-milano.webp"; li.width = estado.empresa === "jlv" ? 90 : 44; }
  document.querySelectorAll("[data-t]").forEach((el) => { el.textContent = e[el.dataset.t] ?? el.textContent; });
  document.querySelectorAll(".switch [data-empresa]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.empresa === estado.empresa)));
  $("#marcas").innerHTML = e.marcas.map((m) => `<li>${m}</li>`).join("");
  $("#zonas").innerHTML = e.zonas.map(([z, d]) => `<li><b>${z}</b><span>${d}</span></li>`).join("");
  document.querySelector('[data-t="nZonas"]').textContent = e.zonas.length;
  const opts = e.zonas.map(([z]) => `<option>${z}</option>`).join("");
  $("#zonaAliado").innerHTML = opts; $("#zonaPedido").innerHTML = opts;
  $("#minimoTxt").textContent = usd(e.minimo);
  $("#nProductos").textContent = P.length;
  pintarRuta(e.ruta);
  try { const u = new URL(location.href); u.searchParams.set("empresa", estado.empresa); history.replaceState(null, "", u); } catch (_) {}
  pintarPedido();
}

function pintarRuta(ruta) {
  const g = document.querySelector(".stops");
  g.innerHTML = ruta.map(([n, x, y], i) => `<circle class="halo" cx="${x}" cy="${y}" r="26"/><circle class="dot" cx="${x}" cy="${y}" r="7"/><text x="${x}" y="${y + (i % 2 ? -18 : 30)}" text-anchor="middle">${n}</text>`).join("");
}

function pintarCategorias() {
  $("#categorias").innerHTML = CATS.map((c) => `<button type="button" aria-pressed="${c === estado.cat}" data-cat="${c}">${c}</button>`).join("");
}

function pintarProductos() {
  const q = estado.q.trim().toLowerCase();
  const lista = P.filter((p) => (estado.cat === "Todo" || p.c === estado.cat) && (!q || (p.n + " " + p.p + " " + p.c).toLowerCase().includes(q)));
  $("#vacio").hidden = lista.length > 0;
  $("#productos").innerHTML = lista.map((p) => {
    const [a, b] = COLOR[p.c];
    const n = estado.carrito.get(p.id) || 0;
    return `<li class="card">
      <div class="thumb" style="--tone:${TONO[p.c]}"><span class="sample">Foto de muestra</span>
        <img src="${fotoUrl(+p.id.slice(1), 480, 360)}" srcset="${fotoUrl(+p.id.slice(1), 480, 360)} 1x, ${fotoUrl(+p.id.slice(1), 960, 720)} 2x" width="480" height="360" alt="" loading="lazy" decoding="async"></div>
      <div class="card-body">
        <h3>${p.n}</h3><span class="pres">${p.p}</span>
        <div class="price"><b>${usd(p.usd)}</b><span>${estado.tasa ? bs(p.usd * estado.tasa) : ""}</span></div>
        <div class="qty">
          <button type="button" data-menos="${p.id}" aria-label="Quitar un ${p.n}">−</button>
          <output aria-label="Cantidad de ${p.n}">${n}</output>
          <button type="button" class="add" data-mas="${p.id}" aria-label="Agregar un ${p.n}">${n ? "Agregar otro" : "Agregar"}</button>
        </div>
      </div></li>`;
  }).join("");
}

function total() { let t = 0; for (const [id, n] of estado.carrito) t += P.find((p) => p.id === id).usd * n; return t; }

function pintarPedido() {
  const items = [...estado.carrito].filter(([, n]) => n > 0);
  const unidades = items.reduce((s, [, n]) => s + n, 0);
  const badge = $("#badge"); badge.textContent = unidades;
  $("#lineas").innerHTML = items.map(([id, n]) => { const p = P.find((x) => x.id === id); return `<li><span class="n">${n} × ${p.n}</span><span class="s">${p.p}</span><span class="t">${usd(p.usd * n)}</span></li>`; }).join("");
  $("#pedidoVacio").hidden = items.length > 0;
  const t = total(), m = empresa().minimo, pct = Math.min(100, (t / m) * 100);
  $("#minimo").innerHTML = items.length ? (t >= m ? `<b>Pedido mínimo alcanzado.</b>` : `Te faltan <b>${usd(m - t)}</b> para el pedido mínimo de ${usd(m)}.`) + `<div class="bar" aria-hidden="true"><i style="width:${pct}%"></i></div>` : "";
  $("#totales").innerHTML = items.length ? `<span>Total</span><span><b>${usd(t)}</b>${estado.tasa ? `<br><span class="small">${bs(t * estado.tasa)}</span>` : ""}</span>` : "";
  $("#enviarPedido").disabled = !items.length || t < m;
}

function cambiar(id, d) {
  const n = Math.max(0, (estado.carrito.get(id) || 0) + d);
  if (n) estado.carrito.set(id, n); else estado.carrito.delete(id);
  pintarProductos(); pintarPedido();
  const b = $("#badge"); b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
}

function abrir() { $("#pedido").hidden = false; $("#scrim").hidden = false; $("#abrirPedido").setAttribute("aria-expanded", "true"); $("#cerrarPedido").focus(); }
function cerrar() { $("#pedido").hidden = true; $("#scrim").hidden = true; $("#abrirPedido").setAttribute("aria-expanded", "false"); $("#abrirPedido").focus(); }

function whatsapp(texto) { window.open("https://wa.me/?text=" + encodeURIComponent(texto), "_blank", "noopener"); }

async function cargarTasa() {
  try {
    const ctrl = new AbortController(); setTimeout(() => ctrl.abort(), 6000);
    const r = await fetch("https://ve.dolarapi.com/v1/dolares/oficial", { signal: ctrl.signal });
    const j = await r.json();
    const v = Number(j.promedio);
    if (!r.ok || !(v > 0)) throw new Error("sin tasa");
    estado.tasa = v; estado.tasaReal = true;
    const f = j.fechaActualizacion ? new Date(j.fechaActualizacion).toLocaleDateString("es-VE") : "hoy";
    $("#tasa").textContent = `Tasa BCV del ${f}: ${bs(v)} por $`;
  } catch (_) {
    estado.tasa = TASA_EJEMPLO; estado.tasaReal = false;
    $("#tasa").textContent = `Tasa de ejemplo: ${bs(TASA_EJEMPLO)} por $ (en la versión real se actualiza sola con el BCV)`;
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
  $("#buscar").addEventListener("input", (e) => { estado.q = e.target.value; pintarProductos(); });
  $("#productos").addEventListener("click", (e) => {
    const mas = e.target.closest("[data-mas]"), menos = e.target.closest("[data-menos]");
    if (mas) { cambiar(mas.dataset.mas, 1); document.querySelector(`[data-mas="${mas.dataset.mas}"]`)?.focus(); }
    if (menos) { cambiar(menos.dataset.menos, -1); document.querySelector(`[data-menos="${menos.dataset.menos}"]`)?.focus(); }
  });
  $("#abrirPedido").addEventListener("click", abrir);
  $("#cerrarPedido").addEventListener("click", cerrar);
  $("#scrim").addEventListener("click", cerrar);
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
