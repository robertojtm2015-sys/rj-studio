"use strict";
/* Demo de Instagram: una conversación simulada, iniciada por la bodega. No hay cuentas conectadas
   ni mensajes reales; los precios son de muestra. */
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const q = (s) => document.querySelector(s);
  let run = 0;
  const sleep = (ms, n) => new Promise((res, rej) => setTimeout(() => (n === run ? res() : rej("stop")), reduce ? 0 : ms));
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const id = () => (typeof estado !== "undefined" ? estado.empresa : "jlv");

  function bubble(box, who, html) {
    const d = document.createElement("div");
    d.className = "msg " + who;
    d.innerHTML = html;
    box.appendChild(d);
    box.scrollTop = box.scrollHeight;
    return d;
  }
  function typing(box) { const d = document.createElement("div"); d.className = "msg bot typing"; d.innerHTML = "<i></i><i></i><i></i>"; box.appendChild(d); return d; }

  const PREGUNTA = {
    jlv: "Hola, buenas. ¿A cuánto está la caja de aceite de la oferta?",
    milano: "Buenas, ¿cuánto cuesta el bulto de harina de maíz en oferta?",
  };

  async function escena() {
    const n = ++run, dm = q("#igDm");
    dm.innerHTML = "";
    const user = id() === "milano" ? "productosmilano.ve" : "comercializadorajlv";
    q("#igUser").textContent = user;
    q("#igAv").src = "img/logo-" + id() + ".webp";
    const p = P.find((x) => x.promo) || P[0];
    bubble(dm, "dm-head", "Mensaje directo · conversación simulada");
    await sleep(700, n);
    bubble(dm, "me", `<b>bodega_lamaria</b> (cliente ficticio)<br>${esc(PREGUNTA[id()] || PREGUNTA.jlv)}`);
    await sleep(600, n);
    const t = typing(dm); await sleep(1100, n); t.remove();
    const href = `?empresa=${id()}&producto=${p.id}&origen=instagram`;
    bubble(dm, "bot", `Respuesta simulada del asistente:<br><b>${esc(p.n)}</b> · ${esc(p.p)}<br><b>${usd(p.usd)} por ${unidad(p)}</b> (precio de muestra)${p.antes ? ` · antes ${usd(p.antes)}` : ""}<br>Disponibilidad y despacho los confirma ventas.<br><a class="btn primary sm" href="${href}" data-ver="${p.id}" data-origen="instagram">Ver ${esc(p.n.toLowerCase())} en la web</a>`);
  }
  const play = () => { escena().catch(() => {}); };

  function init() {
    if (!q("#igDm")) return;
    let visto = false;
    const io = new IntersectionObserver((en) => { if (en.some((x) => x.isIntersecting)) { visto = true; play(); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(q("#redes"));
    document.querySelectorAll(".switch [data-empresa]").forEach((b) => b.addEventListener("click", () => setTimeout(() => { if (visto) play(); }, 30)));
    q("#igReplay").addEventListener("click", play);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
