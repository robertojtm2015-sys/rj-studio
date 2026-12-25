{
const $ = (s) => document.querySelector(s), R = '../redes/';
// Cada perfil se abre con su enlace: comunidades/#latinos-en-leipzig, etc. Las publicaciones son reales de cada cuenta.
const PERFILES = [
  { k: 'll', id: 'latinos-en-leipzig', n: ['Latinos', 'en Leipzig'], ig: 'latinos_en_leipzig_', d: 'La ciudad en español: agenda, lugares y vida diaria.', exp: 'alegre', gesto: 'saluda',
    t: [['ll-1', 'Escapadas en tren desde Leipzig', '5 mercaditos en tren desde Leipzig'], ['ll-2', 'La historia de tu ciudad', 'Un alcalde dirigió la obra del ayuntamiento viejo de Leipzig'], ['ll-3', 'Fechas y normas que conviene saber', 'Tu primer fin de año en Leipzig: cuándo y dónde no se tiran petardos']],
    c: [['volk', 30, .55], ['igl', 225, .5], ['rat', 410, .7], ['hoch', 1030, 1]] },
  { k: 'vl', id: 'venezolanos-en-leipzig', n: ['Venezolanos', 'en Leipzig'], ig: 'venezolanos_en_leipzig_', d: 'Planes, historia y servicios para el paisano de aquí.', exp: 'alegre', gesto: 'celebra',
    t: [['vl-1', 'Planes que no todos conocen', '5 planes de Navidad en Leipzig que muchos se pierden'], ['vl-3', 'Ideas para cuando te visitan de Venezuela', '¿Te viene visita de Venezuela? El zoo de Leipzig abre también en Navidad'], ['vl-2', 'Historias de la ciudad donde vives', 'Bach vivió 27 años en Leipzig y aquí sigue enterrado']],
    c: [['avila', 0, 1], ['palma', 90, .9], ['igl', 250, .5], ['rat', 410, .7], ['hoch', 1040, .85]] },
  { k: 'la', id: 'latinos-en-alemania', n: ['Latinos', 'en Alemania'], ig: 'latinos_en_alemania__', d: 'Trámites y derechos, explicados sin enredos.', exp: 'alegre', gesto: 'bien',
    t: [['la-3', 'Los festivos y de dónde vienen', 'El 3 de octubre, el único festivo fijado por ley federal'], ['la-2', 'La historia del país, en corto', 'El imperio alemán nació en Francia: el 18 de enero de 1871'], ['la-1', 'Lugares para visitar por toda Alemania', 'Los 5 mercaditos más bonitos de Alemania']],
    c: [['dom', 40, .55], ['tor', 290, .75], ['torre', 620, .75], ['dom', 1000, .95]] },
  { k: 'ca', id: 'chamos-en-alemania', n: ['Chamos', 'en Alemania'], ig: 'chamos_en_alemania', d: 'Venezolanos de todas las edades, con humor.', exp: 'guino', gesto: 'encoge',
    t: [['ca-1', 'Escapadas con el Deutschlandticket', '5 escapadas navideñas con el Deutschlandticket'], ['ca-3', 'Compras: qué te cambian y qué no', 'Regalo que no gusta: cuándo te lo cambian y cuándo no'], ['ca-2', 'Historia para comentar en familia', 'Durante más de 28 años, un muro partió Berlín en dos']],
    c: [['avila', 0, 1], ['palma', 80, .8], ['tor', 400, .75], ['torre', 1040, .8], ['palma', 1130, .8]] }];
const nombre = (p) => p.n.join(' ');
let actual = null;

function muestra(p) {
  if (p === actual) return;
  const antes = actual; actual = p; toca = 1;
  document.body.dataset.p = p.k;
  document.title = nombre(p);
  $('#nombre').innerHTML = `${p.n[0]} <mark>${p.n[1]}</mark>`;
  $('#lema').textContent = p.d;
  $('#seguir').href = `https://www.instagram.com/${p.ig}/`; $('#arroba').textContent = '@' + p.ig;
  $('#avatar').setAttribute('aria-label', `Avatar animado que presenta ${nombre(p)}`);
  $('#ciudad').innerHTML = p.c.map(([b, x, s]) => `<use href="#${b}" transform="translate(${x} 502) scale(${s})"/>`).join('') + '<path class="c" d="M0 500H1200V520H0Z"/>';
  $('#lista').innerHTML = p.t.map(([f, t, alt]) => `<a href="https://www.instagram.com/${p.ig}/"><img src="${R}posts/${f}.webp" width="560" height="700" alt="Publicación: ${alt}"><b>${t}</b></a>`).join('');
  $('#lista').scrollLeft = 0;
  $('#otras').innerHTML = PERFILES.filter((q) => q !== p).map((q) => `<a href="#${q.id}" data-p="${q.k}"><h3>${nombre(q)}</h3><p>${q.d}</p></a>`).join('');
  document.querySelectorAll('#tabs a').forEach((a, i) => (PERFILES[i] === p ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  $('meta[name=theme-color]').content = getComputedStyle(document.body).getPropertyValue('--f').trim();
  const h = $('#perfil'); h.classList.remove('entra'); void h.offsetWidth; h.classList.add('entra');
  if (antes) scrollTo({ top: 0, behavior: 'instant' });
}

// ---- avatar en vivo (el mismo de la página de redes) ----
const cv = $('#avatar'), g = cv.getContext('2d');
let pausa = matchMedia('(prefers-reduced-motion:reduce)').matches, toca = 1, ult = 0, coste = 0, lentos = 0, nivel = innerWidth < 900 ? 1 : 0, reloj = 2, mx = 0, my = 0, sx = 0, sy = 0, visible = true;
if (nivel) Avatar.calidad(0.7);
addEventListener('pointermove', (e) => { mx = (e.clientX / innerWidth - 0.6) * 2; my = (e.clientY / innerHeight - 0.5) * 2; });
const verCv = new IntersectionObserver((l) => { visible = l[l.length - 1].isIntersecting; toca = 1; }); verCv.observe(cv);
function bucle(ms) {
  requestAnimationFrame(bucle);
  const d = ms - ult;
  if (!visible || d < Math.max(31, coste * (coste > 60 ? 8 : 3)) || (pausa && !toca)) return;
  ult = ms; toca = 0; if (!pausa) reloj += Math.min(d, 80) / 1000;
  sx += (mx - sx) * 0.14; sy += (my - sy) * 0.14;
  const a = performance.now();
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1000, 1240); g.translate(500, 400);
  Avatar.dibuja(g, reloj, 0, { luz: nivel < 3 ? 1 : 0, brillo: 99, entero: true, exp: actual.exp, gesto: actual.gesto, pag: actual.k, mira: [sx, sy] });
  coste = performance.now() - a;
  if (coste > 24 && nivel < 3 && ++lentos > 8) { lentos = 0; nivel++; Avatar.calidad(0.7, nivel > 1); }
}
const bp = $('#pausa'), pinta = () => { bp.setAttribute('aria-pressed', pausa); bp.setAttribute('aria-label', pausa ? 'Reanudar la animación' : 'Pausar la animación'); bp.querySelector('path').setAttribute('d', pausa ? 'M8 5l12 7-12 7z' : 'M7 5h4v14H7zM14 5h4v14h-4z'); };
bp.onclick = () => { pausa = !pausa; pinta(); }; pinta();

// ---- abre el perfil del enlace ----
document.querySelectorAll('#tabs a').forEach((a, i) => { a.dataset.p = PERFILES[i].k; });
const lee = () => muestra(PERFILES.find((p) => p.id === decodeURIComponent(location.hash.slice(1)).toLowerCase()) || PERFILES[0]);
addEventListener('hashchange', lee); lee();
requestAnimationFrame(bucle);
}
