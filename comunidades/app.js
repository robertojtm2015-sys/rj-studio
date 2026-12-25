{
const $ = (s) => document.querySelector(s), R = '../redes/';
// Cada perfil se abre con su enlace: comunidades/#latinos-en-leipzig, etc. Las publicaciones son reales de cada cuenta.
const PERFILES = [
  { k: 'll', id: 'latinos-en-leipzig', de: ["Die Stadt auf Spanisch: Termine, Orte und Alltag.", "Mit dem Zug raus aus Leipzig", "Die Geschichte deiner Stadt", "Termine und Regeln, die man kennen sollte"], en: ["The city in Spanish: what’s on, places and daily life.", "Train trips from Leipzig", "The story of your city", "Dates and rules worth knowing"], n: ['Latinos', 'en Leipzig'], ig: 'latinos_en_leipzig_', d: 'La ciudad en español: agenda, lugares y vida diaria.', exp: 'alegre', pose: 'saluda',
    t: [['ll-1', 'Escapadas en tren desde Leipzig', '5 mercaditos en tren desde Leipzig'], ['ll-2', 'La historia de tu ciudad', 'Un alcalde dirigió la obra del ayuntamiento viejo de Leipzig'], ['ll-3', 'Fechas y normas que conviene saber', 'Tu primer fin de año en Leipzig: cuándo y dónde no se tiran petardos']],
    c: [['volk', 30, .55], ['igl', 225, .5], ['rat', 410, .7], ['hoch', 1030, 1]] },
  { k: 'vl', id: 'venezolanos-en-leipzig', de: ["Ausflüge, Geschichte und Angebote für Landsleute von hier.", "Tipps, die nicht jeder kennt", "Ideen, wenn Besuch aus Venezuela kommt", "Geschichten aus der Stadt, in der du lebst"], en: ["Plans, history and services for Venezuelans living here.", "Plans not everyone knows about", "Ideas for when family visits from Venezuela", "Stories from the city you live in"], n: ['Venezolanos', 'en Leipzig'], ig: 'venezolanos_en_leipzig_', d: 'Planes, historia y servicios para el paisano de aquí.', exp: 'alegre', pose: 'celebra',
    t: [['vl-1', 'Planes que no todos conocen', '5 planes de Navidad en Leipzig que muchos se pierden'], ['vl-3', 'Ideas para cuando te visitan de Venezuela', '¿Te viene visita de Venezuela? El zoo de Leipzig abre también en Navidad'], ['vl-2', 'Historias de la ciudad donde vives', 'Bach vivió 27 años en Leipzig y aquí sigue enterrado']],
    c: [['avila', 0, 1], ['palma', 90, .9], ['igl', 250, .5], ['rat', 410, .7], ['hoch', 1040, .85]] },
  { k: 'la', id: 'latinos-en-alemania', de: ["Behördengänge und Rechte, einfach erklärt.", "Feiertage und woher sie kommen", "Die Geschichte des Landes, kurz erzählt", "Orte in ganz Deutschland, die sich lohnen"], en: ["Paperwork and rights, explained simply.", "Public holidays and where they come from", "The country’s history in short", "Places to visit all over Germany"], n: ['Latinos', 'en Alemania'], ig: 'latinos_en_alemania__', d: 'Trámites y derechos, explicados sin enredos.', exp: 'alegre', pose: 'explica',
    t: [['la-3', 'Los festivos y de dónde vienen', 'El 3 de octubre, el único festivo fijado por ley federal'], ['la-2', 'La historia del país, en corto', 'El imperio alemán nació en Francia: el 18 de enero de 1871'], ['la-1', 'Lugares para visitar por toda Alemania', 'Los 5 mercaditos más bonitos de Alemania']],
    c: [['dom', 40, .55], ['tor', 300, .62], ['torre', 620, .75], ['dom', 1000, .95]] },
  { k: 'ca', id: 'chamos-en-alemania', de: ["Venezolaner jeden Alters, mit Humor.", "Ausflüge mit dem Deutschlandticket", "Einkaufen: was umgetauscht wird und was nicht", "Geschichte, über die man in der Familie spricht"], en: ["Venezuelans of all ages, with a sense of humour.", "Trips with the Deutschlandticket", "Shopping: what shops exchange and what they don’t", "History to talk about with your family"], n: ['Chamos', 'en Alemania'], ig: 'chamos_en_alemania', d: 'Venezolanos de todas las edades, con humor.', exp: 'guino', pose: 'jarra',
    t: [['ca-1', 'Escapadas con el Deutschlandticket', '5 escapadas navideñas con el Deutschlandticket'], ['ca-3', 'Compras: qué te cambian y qué no', 'Regalo que no gusta: cuándo te lo cambian y cuándo no'], ['ca-2', 'Historia para comentar en familia', 'Durante más de 28 años, un muro partió Berlín en dos']],
    c: [['avila', 0, 1], ['palma', 80, .8], ['tor', 400, .75], ['torre', 1040, .8], ['palma', 1130, .8]] }];
const TXT = {
  es: { irnot: 'Ver las noticias', noticias: 'Noticias de esta página', aviso: 'Información orientativa. Antes de actuar, comprueba la fuente que indica cada publicación.', ayuda: 'En qué te ayudamos', servicios: 'Servicios de la comunidad en Leipzig', precio: 'El precio y el plazo te los confirma la persona que hace el trabajo.', pedir: 'Pregunta por Instagram', admin: 'Esta página está bajo la administración de RJ\u00a0Studio', adminp: 'Se encarga del contenido, el diseño, la publicación y las respuestas. ¿Tienes un negocio? También crea webs, lleva redes sociales y automatiza tareas.', adminb: 'Ver los servicios de RJ\u00a0Studio', resp: 'Responsable de esta web', contacto: 'Contacto', priv: 'Privacidad', marca: 'Es una marca de', seguir: 'Seguir en Instagram', temas: 'Lo que encuentras en esta cuenta', nota: '', otras: 'Conoce las otras tres', caex: 'Las cuatro comunidades son una marca de CAEX\u00a0Groups.', post: 'Publicación', yo: 'Personaje animado que presenta', para: 'Pausar la animación', sigue: 'Reanudar la animación', tabs: 'Elige una página', idioma: 'Idioma', mas: 'Las otras comunidades' },
  de: { irnot: 'Zu den Nachrichten', noticias: 'Nachrichten dieser Seite', aviso: 'Nur zur Orientierung. Prüfe vor jedem Schritt die Quelle, die im Beitrag steht.', ayuda: 'Wobei wir dir helfen', servicios: 'Angebote der Community in Leipzig', precio: 'Preis und Termin bestätigt dir die Person, die den Auftrag übernimmt.', pedir: 'Auf Instagram anfragen', admin: 'Diese Seite wird von RJ\u00a0Studio betreut', adminp: 'RJ\u00a0Studio kümmert sich um Inhalte, Design, Veröffentlichung und Antworten. Du hast ein Unternehmen? Dann gibt es dort auch Websites, Social-Media-Betreuung und Automatisierung.', adminb: 'Leistungen von RJ\u00a0Studio', resp: 'Verantwortlich für diese Website', contacto: 'Kontakt', priv: 'Datenschutz', marca: 'Eine Marke von', seguir: 'Auf Instagram folgen', temas: 'Das findest du auf diesem Kanal', nota: 'Die Beiträge sind auf Spanisch.', otras: 'Entdecke die anderen drei', caex: 'Alle vier Communitys sind eine Marke von CAEX\u00a0Groups.', post: 'Beitrag', yo: 'Animierte Figur für', para: 'Animation anhalten', sigue: 'Animation fortsetzen', tabs: 'Seite wählen', idioma: 'Sprache', mas: 'Die anderen Communitys' },
  en: { irnot: 'See the news', noticias: 'News from this page', aviso: 'For guidance only. Check the source given in each post before you act.', ayuda: 'How we help you', servicios: 'Community services in Leipzig', precio: 'The person doing the work confirms the price and timing.', pedir: 'Ask on Instagram', admin: 'This page is managed by RJ\u00a0Studio', adminp: 'RJ\u00a0Studio takes care of content, design, publishing and replies. Do you run a business? It also builds websites, manages social media and automates tasks.', adminb: 'See RJ\u00a0Studio’s services', resp: 'Responsible for this website', contacto: 'Contact', priv: 'Privacy', marca: 'A brand of', seguir: 'Follow on Instagram', temas: 'What you’ll find on this account', nota: 'The posts are in Spanish.', otras: 'Meet the other three', caex: 'All four communities are a brand of CAEX\u00a0Groups.', post: 'Post', yo: 'Animated character for', para: 'Pause animation', sigue: 'Resume animation', tabs: 'Choose a page', idioma: 'Language', mas: 'The other communities' } };
let idioma = 'es'; // siempre empieza en español; después recuerda lo que elija cada persona
try { const g = localStorage.getItem('comunidades-idioma'); if (TXT[g]) idioma = g; } catch {}
const lema = (p) => (idioma === 'es' ? p.d : p[idioma][0]), tema = (p, i) => (idioma === 'es' ? p.t[i][1] : p[idioma][i + 1]);
const nombre = (p) => p.n.join(' ');
let actual = null;

function textos() {
  const p = actual, x = TXT[idioma];
  document.documentElement.lang = idioma;
  document.querySelectorAll('[data-t]').forEach((n) => { n.textContent = x[n.dataset.t]; });
  document.querySelectorAll('#idiomas button').forEach((b) => b.setAttribute('aria-pressed', b.lang === idioma));
  $('#tabs').setAttribute('aria-label', x.tabs); $('#idiomas').setAttribute('aria-label', x.idioma); $('.otras').setAttribute('aria-label', x.mas);
  $('#lema').textContent = lema(p);
  $('#avatar').setAttribute('aria-label', `${x.yo} ${nombre(p)}`);
  const n = ['es', 'de', 'en'].indexOf(idioma) + 2, dia = new Intl.DateTimeFormat(idioma === 'en' ? 'en-GB' : idioma, { day: 'numeric', month: 'long', timeZone: 'UTC' });
  $('#notis').innerHTML = NOTICIAS[p.k].map((q) => `<li><a href="https://www.instagram.com/p/${q[1]}/"><time datetime="${q[0]}">${dia.format(new Date(q[0]))}</time><b>${q[n]}</b></a></li>`).join('');
  $('#ayuda').innerHTML = AYUDA[p.k][idioma].map((q) => `<li>${q}</li>`).join('');
  $('#servicios').innerHTML = SERVICIOS[idioma].map((q) => `<li>${q}</li>`).join('');
  $('#lista').innerHTML = p.t.map(([f, , alt], i) => `<a href="https://www.instagram.com/${p.ig}/"><img src="${R}posts/${f}.webp" width="560" height="700" alt="${x.post}: ${alt}"><b>${tema(p, i)}</b></a>`).join('');
  $('#otras').innerHTML = PERFILES.filter((q) => q !== p).map((q) => `<a href="#${q.id}" data-p="${q.k}"><h3>${nombre(q)}</h3><p>${lema(q)}</p></a>`).join('');
}

function muestra(p) {
  if (p === actual) return;
  const antes = actual; actual = p; toca = 1;
  document.body.dataset.p = p.k;
  document.title = nombre(p);
  $('#nombre').innerHTML = `${p.n[0]} <mark>${p.n[1]}</mark>`;
  $('#seguir').href = `https://www.instagram.com/${p.ig}/`; $('#arroba').textContent = '@' + p.ig;
  $('#pedir').href = `https://www.instagram.com/${p.k === 'vl' ? p.ig : PERFILES[0].ig}/`; // los servicios los anuncian las cuentas de Leipzig
  $('#ciudad').innerHTML = p.c.map(([b, x, s]) => `<use href="#${b}" transform="translate(${x} 502) scale(${s})"/>`).join('') + '<path class="c" d="M0 500H1200V520H0Z"/>';
  textos(); $('#lista').scrollLeft = 0;
  document.querySelectorAll('#tabs a').forEach((a, i) => (PERFILES[i] === p ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  const h = $('#perfil'); h.classList.remove('entra'); void h.offsetWidth; h.classList.add('entra');
  if (antes) scrollTo({ top: 0, behavior: 'instant' });
}

// ---- personaje en vivo (el mismo de la página de redes) ----
const cv = $('#avatar'), g = cv.getContext('2d');
let pausa = matchMedia('(prefers-reduced-motion:reduce)').matches, toca = 1, ult = 0, reloj = 0, mx = 0, my = 0, visible = true;
addEventListener('pointermove', (e) => { mx = (e.clientX / innerWidth - 0.6) * 2; my = (e.clientY / innerHeight - 0.5) * 2; });
const verCv = new IntersectionObserver((l) => { visible = l[l.length - 1].isIntersecting; toca = 1; }); verCv.observe(cv);
function bucle(ms) {
  requestAnimationFrame(bucle);
  const d = ms - ult;
  if (!visible || (d < 83 && !toca) || (pausa && !toca)) return; // 12 dibujos por segundo
  ult = ms; toca = 0; if (!pausa) reloj += Math.min(d, 170) / 1000;
  g.clearRect(0, 0, 800, 1300);
  Personaje.pinta(g, { estilo: 'capas', color: actual.k, pose: actual.pose, exp: actual.exp, t: reloj, mira: [mx, my], fondo: false, quieto: pausa, Z: 1 });
}
const bp = $('#pausa'), pinta = () => { bp.setAttribute('aria-pressed', pausa); bp.setAttribute('aria-label', pausa ? TXT[idioma].sigue : TXT[idioma].para); bp.querySelector('path').setAttribute('d', pausa ? 'M8 5l12 7-12 7z' : 'M7 5h4v14H7zM14 5h4v14h-4z'); };
bp.onclick = () => { pausa = !pausa; toca = 1; pinta(); }; pinta();

$('#ir').onclick = () => { const s = $('#s-noticias'); s.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); s.focus({ preventScroll: true }); };

// ---- idiomas ----
document.querySelectorAll('#idiomas button').forEach((b) => { b.onclick = () => { idioma = b.lang; try { localStorage.setItem('comunidades-idioma', idioma); } catch {} textos(); pinta(); }; });

// ---- abre el perfil del enlace ----
document.querySelectorAll('#tabs a').forEach((a, i) => { a.dataset.p = PERFILES[i].k; });
const lee = () => muestra(PERFILES.find((p) => p.id === decodeURIComponent(location.hash.slice(1)).toLowerCase()) || PERFILES[0]);
addEventListener('hashchange', lee); lee();
requestAnimationFrame(bucle);
}
