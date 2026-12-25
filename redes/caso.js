{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
document.documentElement.classList.add('js');
const ANCHO = matchMedia('(min-width:960px) and (min-height:560px)'), QUIETO = matchMedia('(prefers-reduced-motion:reduce)');
let pausa = QUIETO.matches;

// ---- contenido ----
const CUENTAS = [
  { k: 'vl', n: 'Venezolanos en Leipzig', a: '@venezolanos_en_leipzig_', f: '#FFCC29', c: '#0E2A5C', d: 'Planes, historia y servicios para el paisano de aquí.', p: 'saluda' },
  { k: 'll', n: 'Latinos en Leipzig', a: '@latinos_en_leipzig_', f: '#EF6F4F', c: '#1C0A04', d: 'La ciudad en español: agenda, lugares y vida diaria.', p: 'explica' },
  { k: 'la', n: 'Latinos en Alemania', a: '@latinos_en_alemania__', f: '#14213D', c: '#FFFFFF', d: 'Trámites y derechos, explicados sin enredos.', p: 'jarra' },
  { k: 'ca', n: 'Chamos en Alemania', a: '@chamos_en_alemania', f: '#3FD0C3', c: '#0B3B3F', d: 'Venezolanos de todas las edades, con humor.', p: 'celebra' }];
const REELS = [
  { v: 'nieve', t: '¿Quién quita la nieve?', d: 'Latinos en Leipzig, 12 de enero' },
  { v: 'papel', t: 'Este papel ¡no lo botes!', d: 'Latinos en Alemania, 15 de enero', son: 1 },
  { v: 'reyes', t: 'Los Reyes Magos', d: 'Latinos en Alemania, 5 de enero' }];
const PASOS = [
  ['Busca', 'Reúne noticias, planes y dudas de la gente.', 0], ['Elige', 'Se decide qué merece salir y en qué cuenta.', 1], ['Comprueba', 'Cada dato lleva su fuente y su fecha.', 0], ['Escribe', 'Una versión distinta por cuenta, con su tono.', 0],
  ['Dibuja', 'Carrusel, historia o reel con la paleta de la marca.', 0], ['Aprueba', 'Tú das el visto bueno, o lo delegas y puedes pausarlo.', 1], ['Publica', 'Sale sola a la hora elegida.', 0], ['Responde', 'Contesta lo frecuente y avisa si hace falta una persona.', 0], ['Decide', 'Con las métricas se planea la semana siguiente.', 1]];
$('#cols').innerHTML = CUENTAS.map((q, i) => `<article class="cta" style="--n:${i};background:${q.f};color:${q.c}"><h3>${q.n}</h3><p>${q.a}</p><p>${q.d}</p><div class="fo">${[1, 2, 3].map((n) => `<img src="posts/${q.k}-${n}.webp" width="560" height="700" alt="Publicación de ${q.n}" loading="lazy">`).join('')}</div></article>`).join('');
$('#fon').innerHTML = REELS.map((r, i) => `<figure style="--n:${i + 1}"><div class="m"><video src="vid/${r.v}.mp4" poster="img/${r.v}.webp" width="432" height="768" muted loop playsinline preload="none" aria-label="Fragmento del reel ${r.t}"></video>${r.son ? '<button type="button" id="oir">Ver con sonido</button>' : ''}</div><figcaption><b>${r.t}</b>${r.d}</figcaption></figure>`).join('');
$('#vias').innerHTML = PASOS.map((p, i) => `<li class="${p[2] ? 'u' : ''}" style="--c:${i + 1};--n:${i}"><span class="q">${i + 1} · ${p[2] ? 'Persona' : 'Sistema'}</span><b>${p[0]}</b>${p[1]}</li>`).join('');
$('#uni').innerHTML = ['h'.repeat(229), 'c'.repeat(61), 'rrrr'].join('').split('').map((k) => `<i class="${k}"></i>`).join('');
$$('.p .txt').forEach((t) => [...t.children].forEach((e, i) => e.style.setProperty('--n', i))); $$('.serv li').forEach((e, i) => e.style.setProperty('--n', i + 2));

// ---- avatar en vivo ----
let mx = 0, my = 0, sx = 0, sy = 0, cuenta = 0;
addEventListener('pointermove', (e) => { mx = (e.clientX / innerWidth - 0.5) * 2; my = (e.clientY / innerHeight - 0.5) * 2; });
const YO = { color: '#C2334D', estilo: 'capas', ropa: 'polar', exp: 'alegre', gesto: 'saluda' };
const ENV = '0005657326866666759975799877788878999987521058677888887777777314646763377675410000588888777786444757552000000100';
const voz = $('#voz'), boca = () => (voz.paused ? 0 : +(ENV[Math.floor(voz.currentTime * 30)] || 0) / 11);
let lentos = 0, nivel = ANCHO.matches ? 0 : 1; // si el equipo va lento, baja la nitidez por pasos
const NITIDEZ = [1.1, 0.8, 0.6, 0.45];
// el personaje solo, de pie sobre el color de la página, con su sombra en el suelo
function dePie(cv, op) { const c = cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 1000, 1240); c.save(); c.translate(500, 1192); c.scale(1, 0.09); const s = c.createRadialGradient(0, 0, 10, 0, 0, 270); s.addColorStop(0, 'rgba(0,0,0,.45)'); s.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = s; c.fillRect(-280, -280, 560, 560); c.restore(); c.setTransform(1.15, 0, 0, 1.15, 40, -196); Personaje.pinta(c, { estilo: 'capas', fondo: false, Z: NITIDEZ[nivel], ...op }); }
const ESCENAS = {
  cv1: (cv, t) => dePie(cv, { t, pose: CUENTAS[cuenta].p, mira: [sx, sy] }),
  cv2: (cv, t) => { const c = cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); Personaje.pinta(c, { t, estilo: YO.estilo, color: YO.color, ropa: YO.ropa, pose: YO.gesto, exp: voz.paused ? YO.exp : 'alegre', boca: boca(), mira: [sx * 0.7, sy * 0.7], Z: Math.min(1, NITIDEZ[nivel]) }); },
  cv4: (cv, t) => dePie(cv, { t, pose: 'saluda', exp: 'guino' }) };
{ const c = $('#cv3').getContext('2d'); c.setTransform(1.12, 0, 0, 1.04, -140, 330); Personaje.pinta(c, { estilo: 'foto', fondo: false, pose: 'explica', exp: 'sorpresa', quieto: true, Z: 1 }); }
Personaje.alCargar(() => { toca = 1; });
const vis = new Set(); let ult = 0, toca = 1, coste = 0;
const verCv = new IntersectionObserver((l) => l.forEach((e) => { e.isIntersecting ? vis.add(e.target.id) : vis.delete(e.target.id); toca = 1; }), { threshold: 0.02 });
Object.keys(ESCENAS).forEach((id) => verCv.observe($('#' + id)));
const T0 = 2; let reloj = T0;
function bucle(ms) { requestAnimationFrame(bucle); const d = ms - ult; if (d < Math.max(80, coste * 3)) return; // 12 dibujos por segundo ult = ms; const mueve = !pausa || !voz.paused; if (!mueve && !toca) return; toca = 0; if (mueve) reloj += Math.min(d, 80) / 1000; sx += (mx - sx) * 0.14; sy += (my - sy) * 0.14;
  const a = performance.now(); for (const id of vis) ESCENAS[id]($('#' + id), reloj); const g = coste = performance.now() - a; if (g > 40 && nivel < 3 && ++lentos > 24) { lentos = 0; nivel++; } }
addEventListener('load', () => requestAnimationFrame(bucle));

// ---- portada ----
$('#bandas').innerHTML = CUENTAS.map((q, i) => `<button type="button" data-i="${i}" style="background:${q.f};color:${q.c}">${q.n}</button>`).join('');
const bandas = $$('#bandas button'); let mano = 0;
const pon = (i) => { cuenta = i; toca = 1; bandas.forEach((b, n) => b.setAttribute('aria-pressed', n === i)); };
bandas.forEach((b, i) => { b.onclick = b.onpointerenter = () => { mano = Date.now(); pon(i); }; }); pon(0);
setInterval(() => { if (!pausa && vis.has('cv1') && Date.now() - mano > 5000) pon((cuenta + 1) % 4); }, 2600);

// ---- configurador ----
const COL = ['#C2334D', '#E2611C', '#D9A514', '#2F8F5B', '#137C86', '#2B57B8', '#6B3FA0', '#2B2F36'], NOM = ['Rojo', 'Naranja', 'Amarillo', 'Verde', 'Turquesa', 'Azul', 'Morado', 'Negro'];
const OPC = { estilo: ['Estilo', { cartel: 'Cartel', capas: 'Papel', foto: 'Con foto' }], ropa: ['Ropa', { polar: 'Polar crema', marca: 'Tu color' }], exp: ['Expresión', { alegre: 'Natural', sorpresa: 'Sorpresa', piensa: 'Duda', guino: 'Guiño', miedo: 'Susto' }], gesto: ['Gesto', { saluda: 'Saluda', explica: 'Explica', senala: 'Señala', celebra: 'Celebra', jarra: 'En jarra' }] };
$('#ctl').innerHTML = `<fieldset class="co"><legend>Color de tu marca</legend><div class="f">${COL.map((c, i) => `<button type="button" data-k="color" data-v="${c}" style="--c:${c}" aria-label="${NOM[i]}"></button>`).join('')}<label for="libre"><input type="color" id="libre" value="#C2334D">El tuyo</label></div></fieldset>` + Object.entries(OPC).map(([k, [n, o]]) => `<fieldset><legend>${n}</legend><div class="f">${Object.entries(o).map(([v, t]) => `<button type="button" data-k="${k}" data-v="${v}">${t}</button>`).join('')}</div></fieldset>`).join('');
const osc = (h, k) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(h.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const fondo = (h) => { let k = 0.62; const lum = (c) => [1, 3, 5].reduce((s, i, n) => s + [0.2126, 0.7152, 0.0722][n] * (parseInt(c.slice(i, i + 2), 16) / 255) ** 2.2, 0); while (lum(osc(h, k)) > 0.1 && k > 0.1) k -= 0.03; return osc(h, k); };
const aplica = () => { $$('#ctl button').forEach((b) => b.setAttribute('aria-pressed', YO[b.dataset.k] === b.dataset.v)); $('#avatar').style.setProperty('--g', fondo(YO.color)); $('#avatar').classList.toggle('foto', YO.estilo === 'foto'); toca = 1; };
$('#ctl').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { YO[b.dataset.k] = b.dataset.v; if (b.dataset.k === 'color') $('#libre').value = b.dataset.v; aplica(); } });
$('#libre').addEventListener('input', (e) => { YO.color = e.target.value; aplica(); }); aplica();
$('#hablar').onclick = () => { calla(); voz.currentTime = 0; voz.play().catch(() => {}); };
voz.onended = () => { toca = 1; };

// ---- capas ----
const pila = $('#pila'), sep = $('#sep'); let anim = 0;
const capa = (v) => { pila.style.setProperty('--k', v / 100); };
sep.oninput = () => { anim++; capa(+sep.value); };
function abre() { if (pausa) return; const yo = ++anim, a = performance.now(); (function f(n) { if (yo !== anim) return; const x = Math.min(1, Math.max(0, (n - a - 500) / 1700)), v = 100 * (1 - Math.pow(1 - x, 4)); sep.value = v; capa(v); if (x < 1) requestAnimationFrame(f); })(a); }

// ---- reels ----
const vids = $$('#fon video'), oir = $('#oir'), vp = vids[1];
function calla() { if (!vp.muted) { vp.muted = true; vp.src = 'vid/papel.mp4'; vp.loop = true; oir.textContent = 'Ver con sonido'; if (!pausa) vp.play().catch(() => {}); } }
oir.onclick = () => { if (!vp.muted) return calla(); voz.pause(); vp.src = 'vid/papel-voz.mp4'; vp.muted = false; vp.loop = false; vp.play().catch(() => {}); oir.textContent = 'Quitar sonido'; };
vp.onended = calla;
const verV = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting && !pausa) e.target.play().catch(() => {}); else { if (e.target === vp) calla(); e.target.pause(); } }), { threshold: 0.35 });
vids.forEach((v) => verV.observe(v));

// ---- recorrido ----
const pista = $('#pista'), secs = $$('.p'), NOMB = ['Inicio', 'Cuentas', 'Avatar', 'Capas', 'Reels', 'Proceso', 'Resultados', 'Contacto'];
$('#ind').innerHTML = NOMB.map((n, i) => `<button type="button" data-i="${i}">${n}</button>`).join('');
let act = 0;
const ir = (i) => { i = Math.max(0, Math.min(secs.length - 1, i)); if (ANCHO.matches) pista.scrollTo({ left: secs[i].offsetLeft, behavior: pausa ? 'auto' : 'smooth' }); else secs[i].scrollIntoView({ behavior: pausa ? 'auto' : 'smooth' }); };
const marca = (i) => { act = i; document.body.classList.toggle('claro', i === 1 || i === 6); $$('#ind button').forEach((b, n) => b.setAttribute('aria-current', n === i)); $('#ant').disabled = !i; $('#sig').disabled = i === secs.length - 1; };
$('#ind').onclick = (e) => { const b = e.target.closest('button'); if (b) ir(+b.dataset.i); }; $('#ant').onclick = () => ir(act - 1); $('#sig').onclick = () => ir(act + 1); marca(0);
$$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); ir(secs.findIndex((s) => '#' + s.id === a.getAttribute('href'))); }));
const verS = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { if (!e.target.classList.contains('on')) { e.target.classList.add('on'); if (e.target.id === 'capas') abre(); } } }), { threshold: 0.12 }); secs.forEach((s) => verS.observe(s)); secs[0].classList.add('on');
pista.addEventListener('scroll', () => { const i = Math.round(pista.scrollLeft / innerWidth); if (i !== act) { marca(i); } }, { passive: true });
let rueda = 0; pista.addEventListener('wheel', (e) => { if (!ANCHO.matches || Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.ctrlKey) return; e.preventDefault(); const n = Date.now(); if (n - rueda < 750 || Math.abs(e.deltaY) < 6) return; rueda = n; ir(act + Math.sign(e.deltaY)); }, { passive: false });
addEventListener('keydown', (e) => { if (!ANCHO.matches || /INPUT/.test(e.target.tagName)) return; const d = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key]; if (d) { e.preventDefault(); ir(act + d); } });
const bp = $('#pausa'), pintaP = () => { bp.setAttribute('aria-pressed', pausa); bp.textContent = pausa ? 'Reanudar movimiento' : 'Pausar movimiento'; };
bp.onclick = () => { pausa = !pausa; pintaP(); vids.forEach((v) => { const r = v.getBoundingClientRect(); if (pausa) v.pause(); else if (r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0) v.play().catch(() => {}); }); }; pintaP();
}
