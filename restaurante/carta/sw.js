"use strict";
/* Guarda la carta en el teléfono. Con internet trae la última; si la red falla o tarda más de 3 segundos, abre la guardada. */
const CAJA = "marea-carta", CARTA = "./";
let guardada = false; // la última carta entregada salió del teléfono

const traer = async () => {
  const r = await fetch(CARTA, { cache: "no-cache" });
  if (!r.ok) throw new Error(r.status);
  await (await caches.open(CAJA)).put(CARTA, r.clone());
  return r;
};

self.addEventListener("install", ev => ev.waitUntil(traer().then(() => self.skipWaiting())));
self.addEventListener("activate", ev => ev.waitUntil(self.clients.claim()));
self.addEventListener("fetch", ev => {
  if (ev.request.mode !== "navigate") return;
  const red = traer();
  ev.waitUntil(red.catch(() => { }));
  ev.respondWith((async () => {
    const copia = await (await caches.open(CAJA)).match(CARTA);
    guardada = false;
    if (!copia) return red;
    const espera = new Promise((_, no) => setTimeout(no, 3000));
    try { return await Promise.race([red, espera]); } catch { guardada = true; return copia; }
  })());
});
self.addEventListener("message", ev => ev.source.postMessage({ guardada }));
