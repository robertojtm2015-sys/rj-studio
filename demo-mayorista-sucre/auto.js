"use strict";
/* Simulaciones de automatización. Todos los clientes, pedidos y cifras son de muestra. */
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const q = (s) => document.querySelector(s);
  const runs = { a: 0, b: 0 };

  const sleep = (ms, r) => new Promise((res, rej) => setTimeout(() => (r.n === runs[r.k] ? res() : rej("stop")), reduce ? 0 : ms));
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const precio = (nombre) => {
    const p = P.find((x) => (x.n || x[0] || "").startsWith(nombre));
    return p ? (p.usd != null ? p.usd : p[3]) : 0;
  };
  const tasa = () => (typeof estado !== "undefined" && estado.tasa) || 260;
  const emp = () => (typeof empresa === "function" ? empresa() : { nombre: "Comercializadora JLV", nombreCorto: "JLV", zonas: [["Carúpano"]] });
  const id = () => (typeof estado !== "undefined" ? estado.empresa : "jlv");
  const hora = (min) => { const d = new Date(); d.setHours(19, 42 + min, 0); return d.toLocaleTimeString("es-VE", { hour: "numeric", minute: "2-digit" }); };

  function bubble(box, who, html, t) {
    const d = document.createElement("div");
    d.className = "msg " + who;
    d.innerHTML = html + (t ? `<time>${t}</time>` : "");
    box.appendChild(d);
    box.scrollTop = box.scrollHeight;
    return d;
  }
  function typing(box) { const d = document.createElement("div"); d.className = "msg bot typing"; d.innerHTML = "<i></i><i></i><i></i>"; box.appendChild(d); box.scrollTop = box.scrollHeight; return d; }

  /* ---------- Panel ---------- */
  const zonasBase = () => emp().zonas.slice(0, 4).map(([z], i) => [z, [7, 5, 3, 2][i]]);
  let zonas = [];
  function pintarBarras() {
    const max = Math.max(...zonas.map((z) => z[1]));
    q("#pnBars").innerHTML = zonas.map(([z, n]) => `<li><span>${esc(z)}</span><i style="--w:${(n / max) * 100}%"></i><b>${n}</b></li>`).join("");
  }
  function resetPanel() {
    zonas = zonasBase();
    q("#kPed").textContent = "17"; q("#kVen").textContent = "$2.940"; q("#kRes").textContent = "1 min"; q("#kNew").textContent = "3";
    q("#pnLast").textContent = "—";
    q("#pnFecha").textContent = new Date().toLocaleDateString("es-VE", { weekday: "long", day: "numeric", month: "long" });
    pintarBarras();
  }
  function bump(el, v) { const e = q(el); e.textContent = v; e.classList.remove("bump"); void e.offsetWidth; e.classList.add("bump"); }

  /* ---------- Escena WhatsApp → Telegram → Panel ---------- */
  async function escenaPedido(r) {
    const wa = q("#waBody"), tg = q("#tgBody");
    wa.innerHTML = ""; tg.innerHTML = '<p class="tg-empty">Aquí llegan los pedidos nuevos.</p>';
    resetPanel();
    const e = emp(), zona = e.zonas[0][0], pref = id() === "milano" ? "PM" : "JLV";
    const ph = precio("Harina de maíz"), pa = precio("Aceite vegetal");
    const total = ph * 5 + pa * 2;
    const nro = pref + "-0" + (142 + Math.floor(Math.random() * 40));

    await sleep(700, r);
    bubble(wa, "me", "Buenas. ¿Tienen harina de maíz? ¿A cuánto el fardo?", hora(0));
    await sleep(900, r); let t = typing(wa); await sleep(1300, r); t.remove();
    bubble(wa, "bot", `¡Hola! Sí hay 🙌<br><b>Harina de maíz precocida</b> · fardo 20 × 1 kg<br>${usd(ph)} · ${bs(ph * tasa())} al BCV de hoy.<br>¿Cuántos fardos le mando?`, hora(0));
    await sleep(1500, r);
    bubble(wa, "me", "Mándame 5. Y 2 cajas de aceite.", hora(1));
    await sleep(800, r); t = typing(wa); await sleep(1400, r); t.remove();
    bubble(wa, "bot", `Perfecto. Su pedido:<br>• 5 fardos de harina · ${usd(ph * 5)}<br>• 2 cajas de aceite 12 × 1 L · ${usd(pa * 2)}<br><b>Total: ${usd(total)}</b> · ${bs(total * tasa())}<br>Despacho a <b>${esc(zona)}</b>: mañana.<div class="qr-btns"><span class="on">Confirmar</span><span>Agregar algo</span></div>`, hora(1));
    await sleep(1600, r);
    bubble(wa, "me", "Confirmar", hora(2));
    await sleep(700, r); t = typing(wa); await sleep(1000, r); t.remove();
    bubble(wa, "bot", `Listo ✅ Pedido <b>${nro}</b> confirmado.<br>El vendedor de ${esc(zona)} le escribe para el pago.`, hora(2));

    await sleep(900, r);
    tg.innerHTML = "";
    const card = bubble(tg, "tg", `<b>🧾 Pedido nuevo ${nro}</b><br>Bodega La Esquina (muestra) · ${esc(zona)}<br>5 fardos harina · 2 cajas aceite<br><b>Total ${usd(total)}</b><div class="tg-btn">Tomar pedido</div>`, hora(2));
    card.classList.add("flash");
    await sleep(1400, r);
    bubble(tg, "tg small", `✔ Tomado por el vendedor de ${esc(zona)}`, hora(3));
    await sleep(500, r);
    bubble(tg, "tg small", "📦 Almacén: pedido preparado para la ruta de mañana", hora(4));

    bump("#kPed", "18");
    bump("#kVen", usd(2940 + total).replace(/,\d\d$/, ""));
    zonas[0][1] += 1; pintarBarras();
    q("#pnLast").innerHTML = `<b>${nro}</b> · ${esc(zona)} · ${usd(total)} · vía WhatsApp`;
  }

  /* ---------- Escena Instagram ---------- */
  async function escenaIG(r) {
    const c = q("#igCom"), dm = q("#igDm");
    c.innerHTML = ""; dm.hidden = true; dm.innerHTML = "";
    const user = id() === "milano" ? "productosmilano.ve" : "comercializadorajlv";
    q("#igUser").textContent = user;
    await sleep(900, r);
    bubble(c, "com", "<b>bodega_lamaria</b> PRECIO");
    await sleep(1200, r);
    bubble(c, "com reply", `<b>${user}</b> ¡Listo! Te lo enviamos por mensaje directo 📩`);
    await sleep(1100, r);
    dm.hidden = false;
    bubble(dm, "dm-head", "Mensaje directo · respuesta automática");
    await sleep(400, r);
    bubble(dm, "bot", `Hola 👋 Aquí está la lista de precios de hoy, en $ y Bs.<br>Arme su pedido en un minuto 👉 <u>catálogo de ${esc(emp().nombreCorto)}</u><br>Despachamos a ${esc(emp().zonas.slice(0, 3).map((z) => z[0]).join(", "))} y más.`);
    await sleep(1600, r);
    bubble(c, "com", "<b>abasto_el_puerto</b> PRECIO 🙏");
    await sleep(1000, r);
    bubble(c, "com reply", `<b>${user}</b> ¡Enviado! Revisa tus mensajes 📩`);
  }

  async function play(k) {
    const r = { k, n: ++runs[k] };
    try { await (k === "a" ? escenaPedido(r) : escenaIG(r)); } catch (_) {}
  }

  function setAvatars() {
    const src = "img/logo-" + id() + ".webp";
    ["#waAv", "#igAv"].forEach((s) => { const i = q(s); if (i) i.src = src; });
  }

  /* ---------- Pedidos en vivo en la portada ---------- */
  const FEED = [["Bodega La Esquina", 0, "$173,50"], ["Abasto El Puerto", 1, "$96,20"], ["Panadería San José", 2, "$241,00"], ["Supermercado Central", 0, "$612,80"], ["Bodega Mi Rancho", 3, "$118,40"], ["Abasto La Fe", 1, "$84,90"]];
  let fi = 0;
  function feed() {
    const ul = q("#heroFeed"); if (!ul) return;
    const z = emp().zonas;
    const [n, zi, t] = FEED[fi++ % FEED.length];
    const li = document.createElement("li");
    li.innerHTML = `<span><b>${esc(n)}</b><small>${esc(z[zi % z.length][0])} · WhatsApp</small></span><em>${t}</em>`;
    ul.prepend(li);
    while (ul.children.length > 4) ul.lastElementChild.remove();
  }
  function startFeed() { for (let i = 0; i < 4; i++) feed(); if (!reduce) setInterval(feed, 3200); }

  function init() {
    startFeed();
    if (!q("#waBody")) return;
    setAvatars(); resetPanel();
    const started = { a: false, b: false };
    q("#simReplay").addEventListener("click", () => { setAvatars(); play("a"); });
    document.querySelectorAll(".switch [data-empresa]").forEach((b) => b.addEventListener("click", () => setTimeout(() => {
      setAvatars(); resetPanel(); q("#heroFeed").innerHTML = ""; for (let i = 0; i < 4; i++) feed();
      if (started.a) play("a"); if (started.b) play("b");
    }, 30)));
    [["#automatizacion", "a"], ["#redes", "b"]].forEach(([sel, k]) => {
      const io = new IntersectionObserver((en) => { if (en.some((x) => x.isIntersecting)) { started[k] = true; play(k); io.disconnect(); } }, { threshold: 0.3 });
      io.observe(q(sel));
    });
    const igR = q("#igReplay"); if (igR) igR.addEventListener("click", () => play("b"));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
