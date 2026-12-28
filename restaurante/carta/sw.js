"use strict";
/* Guarda la carta en el teléfono. Con internet trae la última; si la red falla o tarda más de 3 segundos, abre la guardada. */
const CAJA = "marea-carta", CARTA = "./";
let guardada = false; // la última carta entregada salió del teléfono

const traer = async () => {
  const r = await fetch(CARTA, { cache: "no-cache" });
  if (!r.ok) throw new Error(r.status);
  return r;
};
/* Primero las fotos y las letras, al final la página: si algo no llega, se queda la carta anterior completa. */
const guardar = async r => {
  const caja = await caches.open(CAJA), txt = await r.clone().text();
  const usa = [...new Set(txt.match(/(?:img|\.\.\/fonts)\/[\w.-]+\.(?:webp|woff2)/g))].map(u => new URL(u, self.registration.scope).href);
  await Promise.all(usa.map(async u => { if (!await caja.match(u)) await caja.add(u); }));
  await caja.put(CARTA, r);
  const vale = new Set([...usa, self.registration.scope]);
  for (const q of await caja.keys()) if (!vale.has(q.url)) await caja.delete(q);
};

self.addEventListener("install", ev => ev.waitUntil(traer().then(guardar).then(() => self.skipWaiting())));
self.addEventListener("activate", ev => ev.waitUntil(self.clients.claim()));
self.addEventListener("fetch", ev => {
  if (ev.request.method !== "GET") return;
  if (ev.request.mode !== "navigate") {
    ev.respondWith(caches.match(ev.request, { cacheName: CAJA }).then(r => r || fetch(ev.request)));
    return;
  }
  const red = traer();
  ev.waitUntil(red.then(r => guardar(r.clone())).catch(() => { }));
  ev.respondWith((async () => {
    const copia = await caches.match(CARTA, { cacheName: CAJA });
    guardada = false;
    if (!copia) return red;
    const espera = new Promise((_, no) => setTimeout(no, 3000));
    try { return await Promise.race([red, espera]); } catch { guardada = true; return copia; }
  })());
});
self.addEventListener("message", ev => ev.source.postMessage({ guardada }));
