"use strict";
{
/* Pasar a true al publicar /ver/ en la web: activa el aviso correcto sobre enlaces y códigos QR. */
const PUBLICADO = false, WEB = "https://robertojtm2015-sys.github.io/rj-studio/ver/", RAIZ = "../", VISOR = "index.html";
const $ = id => document.getElementById(id), esc = DEMO.esc, LI = ["es", "de", "en"];
const ini = () => ({ n: "", c: "", e: "criolla", a: "", h: "", t: "", k: "", b: "", f: "", m: "$", l: "es", w: "", D: {}, X: {} });
let st = ini(), F = {}, yo = "", msjPropio = false, lote = [], tT, tP;
try { const g = JSON.parse(localStorage.getItem("rjDemo")); if (g && ESTILOS[g.st?.e]) { st = { ...ini(), ...g.st }; yo = g.yo || ""; } } catch { /* sin almacenamiento */ }

const E = () => ESTILOS[st.e], d = () => st.D[st.e] ||= {}, x = () => st.X[st.e] ||= [];
const tel = () => st.w.replace(/\D/g, "").replace(/^00/, "");
const cfg = () => DEMO.limpia({ n: st.n, e: st.e, c: st.c, a: st.a, h: st.h, t: st.t, k: st.k, b: st.b, f: st.f, m: st.m, l: st.l, w: tel(), d: d(), x: x() });
/* en el enlace solo va lo que cambia respecto al estilo */
const enlace = c => WEB + "#" + DEMO.aTexto(c);
const avisa = s => { $("toast").textContent = s; $("toast").hidden = false; clearTimeout(tT); tT = setTimeout(() => { $("toast").hidden = true; }, 4500); };
const copia = async (s, ok) => { try { await navigator.clipboard.writeText(s); avisa(ok); } catch { const a = document.createElement("textarea"); a.value = s; document.body.append(a); a.select(); const v = document.execCommand("copy"); a.remove(); avisa(v ? ok : "No se pudo copiar. Selecciona el texto y cópialo a mano."); } };

const FIRMA = { es: y => y ? `Soy ${y}, de RJ Studio.` : "Te escribo de RJ Studio.", de: y => y ? `Ich bin ${y} von RJ Studio.` : "Ich schreibe Ihnen von RJ Studio.", en: y => y ? `I'm ${y} from RJ Studio.` : "I'm writing from RJ Studio." };
const mensaje = c => ({
  es: `Hola. ${FIRMA.es(yo)} Preparé un ejemplo de cómo podría ser la web de ${c.n || "tu negocio"}, con carta, reservas y pedidos:\n${enlace(c)}\n\nPrueba a reservar una mesa y mira cómo te llegaría el aviso. Los platos, precios y fotos son de ejemplo; la real llevaría los tuyos.\n\n¿Qué le cambiarías?`,
  de: `Hallo. ${FIRMA.de(yo)} Ich habe ein Beispiel vorbereitet, wie die Website von ${c.n || "Ihrem Lokal"} aussehen könnte, mit Speisekarte, Reservierung und Bestellung:\n${enlace(c)}\n\nReservieren Sie zum Ausprobieren einen Tisch und sehen Sie, wie die Anfrage bei Ihnen ankommt. Gerichte, Preise und Fotos sind Beispiele; die echte Website zeigt Ihre eigenen.\n\nWas würden Sie ändern?`,
  en: `Hi. ${FIRMA.en(yo)} I made an example of what the website of ${c.n || "your restaurant"} could look like, with a menu, bookings and orders:\n${enlace(c)}\n\nTry booking a table and see how the request would reach you. Dishes, prices and photos are samples; the real one would show yours.\n\nWhat would you change?`
})[c.l];
const CARTA = {
  es: ["Así podría verse la web de tu negocio", n => `Hola:\n\nPreparé un ejemplo de web para ${n}. Escanea el código con tu celular, reserva una mesa y mira cómo te llegaría el aviso.\n\nLos platos, los precios y las fotos son de ejemplo. La web real llevaría tu carta y tus fotos, y no se publica nada sin tu aprobación.\n\nSi te gusta, escríbeme desde el botón del final de la página.`, "Escanea y pruébala", "Un saludo", "Propuesta de RJ Studio. No es la web oficial del negocio."],
  de: ["So könnte die Website Ihres Lokals aussehen", n => `Guten Tag,\n\nich habe ein Website-Beispiel für ${n} vorbereitet. Scannen Sie den Code mit dem Handy, reservieren Sie einen Tisch und sehen Sie, wie die Anfrage bei Ihnen ankommt.\n\nGerichte, Preise und Fotos sind Beispiele. Die echte Website zeigt Ihre Karte und Ihre Fotos, und nichts geht ohne Ihre Freigabe online.\n\nWenn es Ihnen gefällt, schreiben Sie mir über den Knopf am Ende der Seite.`, "Scannen und ausprobieren", "Mit freundlichen Grüßen", "Vorschlag von RJ Studio. Nicht die offizielle Website des Lokals."],
  en: ["What your restaurant's website could look like", n => `Hello,\n\nI made an example website for ${n}. Scan the code with your phone, book a table and see how the request would reach you.\n\nDishes, prices and photos are samples. The real website would show your menu and your photos, and nothing goes live without your approval.\n\nIf you like it, write to me using the button at the end of the page.`, "Scan and try it", "Kind regards", "A proposal by RJ Studio. Not the official website of the restaurant."]
};

/* ---------- formulario ---------- */
const CAMPOS = { n: "n", c: "c", a: "a", h: "h", t: "t", w: "w", l: "l", m: "m", b: "b", f0: "f" };
function pintaForm() {
  $("tipos").setAttribute("role", "radiogroup"); $("tipos").setAttribute("aria-label", "Tipo de cocina");
  $("tipos").innerHTML = Object.entries(ESTILOS).map(([k, s]) => `<button type="button" role="radio" aria-checked="${k === st.e}" data-e="${k}"><img src="${RAIZ}fotos/${s.portada}.webp" alt=""><span>${s.nom}</span></button>`).join("");
  $("f0").innerHTML = `<option value="">La del estilo</option>` + Object.entries(LETRAS).map(([k, v]) => `<option value="${k}">${v[2]}</option>`).join("");
  Object.entries(CAMPOS).forEach(([id, k]) => { $(id).value = st[k]; }); $("yo").value = yo;
  $("k").value = st.k || E().color; $("t").placeholder = E().lema[st.l];
  pintaPlatos(); pintaHuecos();
}
const hueco = (k, txt, clase = "") => `<div class="hu"><label for="u-${k}"><span class="im ${clase}">${F[k] ? `<img src="${F[k]}" alt="">` : k[0] === "d" ? `<img src="${RAIZ}fotos/${E().platos[+k.slice(1)][0]}.webp" alt="">` : "Elegir"}</span>${txt}</label><input type="file" id="u-${k}" data-foto="${k}" accept="image/*" class="oculto">${F[k] ? `<button type="button" class="quita" data-quita="${k}" aria-label="Quitar esta foto"></button>` : ""}</div>`;
const pintaHuecos = () => { $("huecos").innerHTML = hueco("cover", "Portada") + hueco("logo", "Logo", "lo") + hueco("p0", "Terraza") + hueco("p1", "Salón"); };
function pintaPlatos() {
  const li = LI.indexOf(st.l);
  $("platos").innerHTML = E().cats.map((c, ci) => `<h3>${c[st.l]}</h3>` + E().platos.map((p, i) => {
    if (p[1] !== ci) return ""; const o = d()[i] || [], [n, de] = p[3 + li], q = esc(o[0] || n);
    if (x().includes(i)) return `<div class="pl no"><span>${q}, quitado</span><button type="button" class="lnk" data-pon="${i}" aria-label="Volver a poner ${q}">Volver a poner</button></div>`;
    return `<div class="pl">${hueco("d" + i, `<span style="position:absolute;opacity:0;pointer-events:none">Foto de ${q}</span>`)}<div class="tx"><input id="pn-${i}" data-p="${i}" data-c="0" maxlength="50" aria-label="Plato" value="${q}"><input id="pd-${i}" data-p="${i}" data-c="1" maxlength="90" aria-label="Descripción de ${q}" value="${esc(o[0] ? o[1] || "" : o[1] || de)}" placeholder="Descripción"></div><input class="pr" id="pp-${i}" data-p="${i}" data-c="2" inputmode="decimal" maxlength="8" aria-label="Precio de ${q}" value="${String(o[2] ?? p[2]).replace(".", ",")}"><button type="button" class="fu" data-fuera="${i}" aria-label="Quitar ${q}">×</button></div>`;
  }).join("")).join("");
}
/* los cambios llegan a la vista previa sin recargarla */
let lista = false;
const manda = () => { if (lista) { const c = cfg(); $("fr").contentWindow.postMessage({ demo: 1, cfg: { ...c, n: c.n || "Tu restaurante" }, fotos: F }, "*"); } };
function cambia() {
  if (!msjPropio) $("msj").value = mensaje(cfg());
  try { localStorage.setItem("rjDemo", JSON.stringify({ st, yo })); } catch { /* sin almacenamiento */ }
  clearTimeout(tP); tP = setTimeout(manda, 200);
}
addEventListener("message", e => { if (e.source === $("fr").contentWindow && e.data?.demo === "lista") { lista = true; manda(); } });

/* reduce la foto y, de paso, le quita los datos ocultos (lugar, fecha) */
async function reduce(file, max, logo) {
  let src; try { src = await createImageBitmap(file, { imageOrientation: "from-image" }); } catch { src = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = URL.createObjectURL(file); }); }
  const e = Math.min(1, max / Math.max(src.width, src.height)), c = document.createElement("canvas"); c.width = Math.round(src.width * e); c.height = Math.round(src.height * e);
  c.getContext("2d").drawImage(src, 0, 0, c.width, c.height); return c.toDataURL(logo ? "image/png" : "image/jpeg", .8);
}
async function pon(files, k) {
  const vis = E().platos.map((_, i) => i).filter(i => !x().includes(i)), sitios = k ? [k] : ["cover", ...vis.map(i => "d" + i)].filter(s => !F[s]); let mal = 0, n = 0;
  for (const f of [...files].slice(0, sitios.length)) { const s = sitios[n]; try { F[s] = await reduce(f, s === "cover" || s[0] === "p" ? 1500 : s === "logo" ? 400 : 900, s === "logo"); n++; } catch { mal++; } }
  pintaHuecos(); pintaPlatos(); cambia();
  avisa(mal ? `${mal} ${mal > 1 ? "fotos no se pudieron" : "foto no se pudo"} abrir. Prueba con JPG o PNG.` : files.length > sitios.length ? `Entraron ${n} fotos. No quedan más huecos.` : n > 1 ? `${n} fotos añadidas.` : "Foto añadida.");
}

$("f").addEventListener("submit", e => e.preventDefault());
document.addEventListener("input", e => {
  const t = e.target;
  if (CAMPOS[t.id]) { st[CAMPOS[t.id]] = t.value; if (t.id === "n") { $("nE").hidden = true; t.removeAttribute("aria-invalid"); } if (t.id === "l") { pintaPlatos(); $("t").placeholder = E().lema[st.l]; } cambia(); }
  else if (t.id === "k") { st.k = t.value; cambia(); }
  else if (t.id === "yo") { yo = t.value.trim(); cambia(); }
  else if (t.id === "msj") msjPropio = t.value.trim() !== "";
  else if (t.dataset.p) {
    const i = +t.dataset.p, p = E().platos[i], base = p[3 + LI.indexOf(st.l)], o = d()[i] || ["", "", null];
    if (t.dataset.c === "0") { const eraBase = !o[0]; o[0] = t.value.trim() === base[0] ? "" : t.value.trim(); if (o[0] && eraBase && !o[1]) $("pd-" + i).value = ""; if (!o[0] && !o[1]) $("pd-" + i).value = base[1]; }
    if (t.dataset.c === "1") o[1] = !o[0] && t.value.trim() === base[1] ? "" : t.value.trim();
    if (t.dataset.c === "2") { const v = parseFloat(t.value.replace(",", ".")); o[2] = Number.isFinite(v) && v !== p[2] ? v : null; }
    if (o[0] || o[1] || o[2] != null) d()[i] = o; else delete d()[i]; cambia();
  }
});
document.addEventListener("change", e => {
  const t = e.target; if (t.type === "file" && t.files.length) { pon(t.files, t.dataset.foto); t.value = ""; }
  if (t.dataset.lt) { lote[t.dataset.lt].e = t.value; }
});
$("k").addEventListener("change", cambia);

document.addEventListener("click", async e => {
  const b = e.target.closest("button"); if (!b) return; const s = b.dataset;
  if (s.e) { st.e = s.e; pintaForm(); document.querySelector(`[data-e=${s.e}]`).focus({ preventScroll: true }); cambia(); }
  else if (s.quita) { delete F[s.quita]; pintaHuecos(); pintaPlatos(); $("u-" + s.quita)?.focus({ preventScroll: true }); cambia(); }
  else if (s.fuera) { if (x().length >= E().platos.length - 3) return avisa("Deja al menos tres platos para que la carta se vea bien."); x().push(+s.fuera); pintaPlatos(); document.querySelector(`[data-pon="${s.fuera}"]`).focus({ preventScroll: true }); cambia(); }
  else if (s.pon) { st.X[st.e] = x().filter(i => i !== +s.pon); pintaPlatos(); $("pn-" + s.pon).focus({ preventScroll: true }); cambia(); }
  else if (b.id === "kR") { st.k = ""; $("k").value = E().color; cambia(); }
  else if (b.id === "nueva") { if (!s.seguro) { s.seguro = 1; b.textContent = "¿Seguro? Se borra lo escrito. Toca otra vez"; setTimeout(() => { delete s.seguro; b.textContent = "Empezar una demo nueva"; }, 5000); return; } st = { ...ini(), l: st.l, m: st.m, w: st.w }; F = {}; msjPropio = false; pintaForm(); cambia(); scrollTo(0, 0); $("n").focus({ preventScroll: true }); }
  else if (s.v) { document.querySelectorAll("[data-v]").forEach(o => o.setAttribute("aria-pressed", o === b)); encaja(); }
  else if (b.id === "grande" || b.id === "flota") grande(!$("vista").classList.contains("gr"));
  else if (s.sal) { if (!st.n.trim()) { $("nE").hidden = false; $("n").setAttribute("aria-invalid", "true"); $("n").setAttribute("aria-describedby", "nE"); $("n").focus(); return; } await sale(s.sal, cfg(), F, b); }
  else if (s.li) { const c = lote[s.li]; if (s.a === "ver") { st = { ...ini(), ...c, D: {}, X: {}, w: st.w }; F = {}; msjPropio = false; pintaForm(); cambia(); pestana("uno"); scrollTo(0, 0); if (innerWidth <= 960) grande(true); } else await sale(s.a, { ...DEMO.limpia({ ...c, w: tel() }) }, {}, b); }
  else if (b.id === "hacer") prepara();
  else if (b.id === "todos") copia(["Negocio\tCiudad\tEnlace", ...lote.map(c => [c.n, c.c, enlace(DEMO.limpia({ ...c, w: tel() }))].join("\t"))].join("\n"), "Lista copiada. Se puede pegar en una hoja de cálculo.");
  else if (s.idea) copia(IDEAS[s.idea][3], "Texto copiado.");
  else if (b.role === "tab" || b.getAttribute("role") === "tab") pestana(b.id.slice(2));
});
document.querySelector(".tabs").addEventListener("keydown", e => { const m = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!m) return; const l = ["uno", "varios", "ideas"], i = l.findIndex(k => !$(k).hidden); const k = l[(i + m + 3) % 3]; pestana(k); $("t-" + k).focus(); });
addEventListener("keydown", e => { if (e.key === "Escape" && $("vista").classList.contains("gr")) grande(false); });
function pestana(k) { ["uno", "varios", "ideas"].forEach(o => { $(o).hidden = o !== k; $("t-" + o).setAttribute("aria-selected", o === k); $("t-" + o).tabIndex = o === k ? 0 : -1; }); encaja(); }
function grande(si) { $("vista").classList.toggle("gr", si); $("grande").textContent = si ? "Volver" : "Pantalla completa"; $("grande").setAttribute("aria-pressed", si); document.body.style.overflow = si ? "hidden" : ""; ["f", "flota"].forEach(i => { $(i).inert = si; }); encaja(); $(si ? "grande" : innerWidth <= 960 ? "flota" : "grande").focus({ preventScroll: true }); }
function encaja() {
  const m = $("marco"), W = m.clientWidth, H = m.clientHeight; if (!W) return;
  const pc = document.querySelector("[data-v=pc]").getAttribute("aria-pressed") === "true", w = pc ? 1280 : Math.min(390, W < 480 ? W : 390), e = pc ? Math.min(1, W / w) : Math.min(1, W / w), an = pc && W > 1280 ? W : w, h = Math.min(H / e, pc ? 1e5 : 844);
  Object.assign($("fr").style, { width: an + "px", height: h + "px", transform: `scale(${an > w ? 1 : e})`, left: Math.max(0, (W - an * e) / 2) + "px", top: Math.max(0, (H - h * e) / 2) + "px", borderRadius: W < 480 ? 0 : "" });
}
new ResizeObserver(encaja).observe($("marco"));

/* ---------- lo que se entrega ---------- */
const trae = async (u, como) => { const r = await fetch(RAIZ + u); if (!r.ok) throw Error(u); return como === "t" ? r.text() : new Promise(async (ok, no) => { const l = new FileReader(); l.onload = () => ok(l.result); l.onerror = no; l.readAsDataURL(await r.blob()); }); };
let baja = null; const enArtefacto = !!window.claude?.use; if (enArtefacto) window.claude.use("downloads").then(x => { baja = x; });
async function guarda(nombre, blob) {
  if (enArtefacto) { if (!baja) { avisa("Las descargas no están disponibles en esta vista. Abre la página en claude.ai."); return; } await baja.save({ filename: nombre, data: blob }); avisa("Archivo guardado."); return; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nombre; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); avisa("Archivo descargado.");
}
const nom = c => c.n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "demo";
const NO_PUB = " Funcionará cuando publiquemos la página.";
async function sale(que, c, f, b) {
  if (que === "enlace") return copia(enlace(c), "Enlace copiado." + (PUBLICADO ? "" : NO_PUB));
  if (que === "mensaje") return copia(b.dataset.li ? mensaje(c) : $("msj").value, "Mensaje copiado." + (PUBLICADO ? "" : " El enlace que lleva" + NO_PUB.replace(" F", " f")));
  const antes = b.textContent; b.disabled = true; b.textContent = "Preparando…";
  try {
    if (que === "archivo") await guarda(`demo-${nom(c)}.html`, new Blob([await archivo(c, f)], { type: "text/html" }));
    if (que === "imagen") await guarda(`imagen-${nom(c)}.png`, await dibuja(c, f, false));
    if (que === "carta") await guarda(`carta-${nom(c)}.png`, await dibuja(c, f, true));
  } catch (err) { if (!/declin|cancel|abort/i.test(err?.code + err?.name + err?.message)) { console.error(err); avisa("No se pudo preparar. Revisa la conexión y prueba otra vez."); } }
  finally { b.disabled = false; b.textContent = antes; }
}
/* un solo archivo con todo dentro */
async function archivo(c, f) {
  const s = ESTILOS[c.e], letra = c.f || s.letra, ids = [...new Set([!f.cover && s.portada, !f.fire && s.fuego, ...s.sitios.filter((_, i) => !f["p" + i]), ...s.platos.filter((_, i) => !c.x?.includes(i) && !f["d" + i]).map(p => p[0])].filter(Boolean))];
  let [html, css, datos, demo, ...im] = await Promise.all([trae(VISOR, "t"), trae("demo.css", "t"), trae("datos.js", "t"), trae("demo.js", "t"), ...ids.map(i => trae(`fotos/${i}.webp`))]);
  css = css.replace(/@font-face\{[^}]*fonts\/(\w+)\.woff2[^}]*\}\n?/g, (m, n) => n === letra ? m : "").replace(/@font-face\{[^}]*?\/figtree[^}]*\}/g, m => m);
  for (const u of new Set([...css.matchAll(/fonts\/[\w-]+\.woff2/g)].map(m => m[0]))) { const da = await trae(u); css = css.split(u).join(da.replace(/^data:[^;]*/, "data:font/woff2")); }
  const j = o => JSON.stringify(o).replace(/</g, "\\u003c"), fotos = Object.fromEntries(ids.map((i, k) => [i, im[k].replace(/^data:[^;]*/, "data:image/webp")]));
  return html.replace(/<link rel="icon"[^>]*>\n?/, "").replace(/<title>[^<]*<\/title>/, () => `<title>${esc(c.n)} | Propuesta de RJ Studio</title>`).replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${css}</style>`)
    .replace(/<script src="datos.js"><\/script>/, () => `<script>window.DEMO_CFG=${j(c)};window.DEMO_PROPIAS=${j(f)};window.DEMO_FOTOS=${j(fotos)};</script><script>${datos}</script>`).replace(/<script src="demo.js"><\/script>/, () => `<script>${demo}</script>`);
}
const cargaImg = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
const cubre = (g, im, X, Y, W, H) => { const e = Math.max(W / im.width, H / im.height), w = W / e, h = H / e; g.drawImage(im, (im.width - w) / 2, (im.height - h) / 2, w, h, X, Y, W, H); };
function lineas(g, txt, W) { const r = []; for (const p of txt.split("\n")) { let l = ""; for (const w of p.split(" ")) { if (l && g.measureText(l + " " + w).width > W) { r.push(l); l = w; } else l = l ? l + " " + w : w; } r.push(l); } return r; }
const letraDe = async c => { const k = c.f || ESTILOS[c.e].letra, [, peso] = LETRAS[k], u = await trae(`fonts/${k}.woff2`), ff = new FontFace("Marca-" + k, `url(${u.replace(/^data:[^;]*/, "data:font/woff2")})`, { weight: String(peso) }); await ff.load(); document.fonts.add(ff); return [`"Marca-${k}"`, peso]; };
/* portada del negocio, la misma en la imagen y en la carta */
function portada(g, im, c, [fam, peso], X, Y, W, H, logo) {
  const s = ESTILOS[c.e], nr = s.noche.split(" ").join(","), color = c.k || s.color; g.save(); g.beginPath(); g.rect(X, Y, W, H); g.clip(); cubre(g, im, X, Y, W, H);
  const gr = g.createLinearGradient(0, Y, 0, Y + H); [[0, .25], [.35, .3], [.7, .9], [1, 1]].forEach(([p, a]) => gr.addColorStop(p, `rgba(${nr},${a})`)); g.fillStyle = gr; g.fillRect(X, Y, W, H);
  g.textAlign = "center"; g.textBaseline = "alphabetic"; g.fillStyle = "#fff"; let z = W * .15, ls;
  do { g.font = `${peso} ${z}px ${fam}`; ls = lineas(g, c.n, W * .86); z *= .94; } while (ls.length > 2 || ls.some(l => g.measureText(l).width > W * .88));
  z /= .94; const bt = W * .085, yb = Y + H - W * .07 - bt, yl = yb - W * .055, l = c.t || s.lema[c.l]; g.font = `400 ${W * .036}px Dm`; const sub = lineas(g, l, W * .68); sub.forEach((q, i) => g.fillText(q, X + W / 2, yl - (sub.length - 1 - i) * W * .048));
  g.font = `${peso} ${z}px ${fam}`; const y0 = yl - sub.length * W * .048 - W * .03; ls.forEach((q, i) => g.fillText(q, X + W / 2, y0 - (ls.length - 1 - i) * z * .98));
  if (logo) { const k = W * .13, e = Math.min(k / logo.width, k / logo.height); g.drawImage(logo, X + W * .05, Y + W * .05, logo.width * e, logo.height * e); }
  const t = { es: ["Reservar mesa", "Hacer un pedido"], de: ["Tisch reservieren", "Bestellen"], en: ["Book a table", "Place an order"] }[c.l], bw = W * .37; g.font = `600 ${W * .034}px Dm`; g.textBaseline = "middle";
  g.fillStyle = color; g.fillRect(X + W / 2 - bw - W * .012, yb, bw, bt); g.fillStyle = DEMO.sobre(color); g.fillText(t[0], X + W / 2 - bw / 2 - W * .012, yb + bt / 2);
  g.strokeStyle = "#fff"; g.lineWidth = W * .002; g.strokeRect(X + W / 2 + W * .012, yb, bw, bt); g.fillStyle = "#fff"; g.fillText(t[1], X + W / 2 + bw / 2 + W * .012, yb + bt / 2); g.restore();
}
async function dibuja(c, f, carta) {
  const s = ESTILOS[c.e]; await Promise.all([document.fonts.load("400 20px Dm"), document.fonts.load("600 20px Dm"), document.fonts.load("500 20px Fr")]);
  const [im, logo, le] = await Promise.all([cargaImg(f.cover || await trae(`fotos/${s.portada}.webp`)), f.logo ? cargaImg(f.logo) : null, letraDe(c)]);
  const cv = document.createElement("canvas"), g = cv.getContext("2d"), T = CARTA[c.l];
  if (!carta) {
    cv.width = 1080; cv.height = 1350; portada(g, im, c, le, 0, 0, 1080, 1210, logo);
    g.fillStyle = "#1b4d3e"; g.fillRect(0, 1210, 1080, 140); g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; let z = 42; do { g.font = `500 ${z--}px Fr`; } while (g.measureText(T[0]).width > 980); g.fillText(T[0], 540, 1262); g.font = "400 25px Dm"; g.fillText(T[4], 540, 1312);
  } else {
    /* A4 a 300 puntos por pulgada; se dibuja en una hoja de 1240 × 1754 al doble */
    cv.width = 2480; cv.height = 3508; g.scale(2, 2); g.fillStyle = "#fff"; g.fillRect(0, 0, 1240, 1754);
    portada(g, im, c, le, 0, 0, 1240, 800, logo);
    g.fillStyle = "#15191c"; g.textAlign = "left"; g.textBaseline = "top"; g.font = "500 50px Fr"; let y = 860; lineas(g, T[0], 1040).forEach(l => { g.fillText(l, 100, y); y += 58; });
    y += 22; g.font = "400 27px Dm"; const top = y; lineas(g, T[1](c.n), 610).forEach(l => { g.fillText(l, 100, y); y += l ? 39 : 24; });
    y += 34; g.fillText(T[3], 100, y); g.font = "600 27px Dm"; g.fillText((yo ? yo + ", " : "") + "RJ Studio", 100, y + 40);
    const q = qrcode(0, "M"); q.addData(enlace(c)); q.make(); const n = q.getModuleCount(), px = 360 / n; g.fillStyle = "#000"; for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) g.fillRect(780 + k * px, top + 6 + r * px, px + .3, px + .3);
    g.textAlign = "center"; g.fillStyle = "#1b4d3e"; g.font = "600 27px Dm"; g.fillText(T[2], 960, top + 392);
    g.fillStyle = "#4b545b"; g.font = "400 20px Dm"; g.textAlign = "left"; g.fillText(T[4], 100, 1680);
  }
  return new Promise(ok => cv.toBlob(ok, "image/png"));
}

/* ---------- varios a la vez ---------- */
const adivina = n => { n = n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); return /pizz|forno|pasta|trattor|ristor|italia|napol/.test(n) ? "pizza" : /cafe|coffee|kaffee|panader|pasteler|backer|desayun|brunch|bakery/.test(n) ? "cafe" : /burg|hambur|grill house|fast|perro/.test(n) ? "burger" : /marisc|pesca|mar\b|marin|parrill|asad|carne|steak|fisch|ostr|playa|brasa/.test(n) ? "mar" : "criolla"; };
function prepara() {
  const v = new Set(); lote = $("lista").value.split("\n").map(l => { const [n, ...r] = l.split(/[,|\t;]/).map(q => q.trim()); return { n: (n || "").slice(0, 40), c: (r[0] || "").slice(0, 40), e: adivina(n || ""), l: $("vl").value, m: $("vm").value }; }).filter(c => c.n && !v.has(c.n.toLowerCase() + c.c) && v.add(c.n.toLowerCase() + c.c)).slice(0, 100);
  $("res").innerHTML = !lote.length ? `<p class="err">Escribe al menos un negocio.</p>` : `<div class="todo"><h2>${lote.length} ${lote.length > 1 ? "demos preparadas" : "demo preparada"}</h2><button type="button" class="b" id="todos">Copiar la lista con enlaces</button></div>${PUBLICADO ? "" : `<p class="aviso">Los enlaces y los códigos QR empezarán a funcionar cuando la página esté publicada.</p>`}` + lote.map((c, i) => `<div class="ng"><div><b>${esc(c.n)}</b><small>${esc(c.c)}</small></div><select data-lt="${i}" id="lt-${i}" aria-label="Tipo de cocina de ${esc(c.n)}">${Object.entries(ESTILOS).map(([k, s]) => `<option value="${k}"${k === c.e ? " selected" : ""}>${s.nom}</option>`).join("")}</select><div class="ac">${[["ver", "Ver y editar"], ["enlace", "Enlace"], ["mensaje", "Mensaje"], ["imagen", "Imagen"], ["carta", "Carta QR"]].map(([a, t]) => `<button type="button" class="b sec" data-li="${i}" data-a="${a}" aria-label="${t}: ${esc(c.n)}">${t}</button>`).join("")}</div></div>`).join("");
}

/* ---------- ideas ---------- */
const IDEAS = [
  ["La demo hecha en la mesa", "Venezuela, con la persona que visita", "Al llegar, se piden dos platos conocidos y una foto. En unos minutos el dueño ve su negocio en el celular, reserva una mesa y acepta la reserva desde su lado. Ese momento explica más que cualquier folleto.", "Buenas tardes. Hago webs para restaurantes. ¿Me dice sus dos platos más pedidos? Le enseño ahora mismo cómo se verían en su propia página, sin compromiso."],
  ["«Escribe el nombre de tu restaurante»", "Instagram, para todas las zonas", "En lugar de escribirles tú, te lo piden ellos. Quien comenta ya mostró interés, así que puedes contestarle. Publica cada demo solo si el dueño acepta.", "¿Tienes un restaurante, un café o una arepera?\n\nEscribe su nombre en los comentarios y te enseño cómo se vería su web, con carta, reservas y pedidos. Gratis y sin compromiso.\n\n¿Conoces a alguien que tenga uno? Etiquétalo."],
  ["Quien ya entra a los restaurantes", "Contadores, imprentas de cartas, proveedores, repartidores", "Una sola persona así conoce a decenas de dueños y ya tiene su confianza. Pregúntale por tres negocios, prepárale las tres demos y que las enseñe. Acuerda antes la comisión, y que no prometa precios ni plazos.", "Tú conoces a muchos dueños de restaurantes. Dime tres a los que les vendría bien una web con reservas y te preparo una demo de cada uno para que se la enseñes. Si alguno contrata, tienes tu comisión."],
  ["Una calle, un día", "Zonas con muchos restaurantes juntos", "Apunta los negocios de una misma calle, pega la lista en «Varios a la vez» y sal con todas las demos preparadas. Empieza por los que no tienen web.", "Estoy visitando los restaurantes de esta calle y preparé un ejemplo de web para el suyo. ¿Tiene un minuto para verlo?"],
  ["Una carta con su nombre", "Leipzig y resto de Alemania", "Allí no se puede escribir por correo ni por mensaje a quien no lo ha pedido, pero una carta en papel sí. El dueño escanea el código y prueba su demo. Envíalas cuando el negocio esté registrado y la web tenga el aviso legal.", ""],
  ["Cada dueño presenta a dos", "Después de cada trabajo entregado", "Pídelo el día que la web queda publicada, que es cuando más contentos están. Prepara las dos demos ese mismo día.", "Me alegra que te guste. ¿Conoces a dos dueños a los que también les serviría? Dime sus nombres y les preparo un ejemplo para que se lo enseñes tú."]
];
$("il").innerHTML = IDEAS.map(([t, z, p, m], i) => `<li><h3>${t}</h3><small>${z}</small><p>${p}</p>${m ? `<blockquote>${m}</blockquote><button type="button" class="b sec" data-idea="${i}" aria-label="Copiar el texto: ${t}">Copiar el texto</button>` : ""}</li>`).join("");
$("noPub").hidden = PUBLICADO;

/* al actualizar la página dentro de claude.ai no se pierde lo que se estaba haciendo */
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ st, F, yo, li: $("lista").value }));
const arranca = g => { if (g?.st && ESTILOS[g.st.e]) { st = { ...ini(), ...g.st }; F = g.F || {}; yo = g.yo || ""; $("lista").value = g.li || ""; } pintaForm(); cambia(); encaja(); };
if (hot?.ready) hot.ready(arranca); else arranca(hot?.data);
$("fr").src = RAIZ + VISOR;
}
