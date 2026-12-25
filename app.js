const PHONE='';   // WhatsApp de Roberto: código de país y número, solo dígitos
const API='https://script.google.com/macros/s/AKfycbz2vJ9k0uIwNGhE0RBJH3u63VcMHFcbmLHpYjXiY4VaEgXGILNwDL-6lXS8zCf6RhM/exec';     // URL del Apps Script de la agenda (cuando esté activo)
const GOAT='';
const IG='';     // usuario de Instagram, sin @
const MAIL=['robertojtm2015','gmail.com'].join('@');    // código de GoatCounter para contar visitas, p. ej. 'rjestudio'
/* datos del responsable en el aviso de privacidad */
const LEGAL={nombre:'Roberto J. Tenías',lugar:{es:'Leipzig, Alemania',de:'Leipzig, Deutschland',en:'Leipzig, Germany'}};
const resp=l=>`${LEGAL.nombre}, RJ Studio<br>${LEGAL.lugar[l]}<br><a href="mailto:${MAIL}">${MAIL}</a>`;
const $=id=>document.getElementById(id);
const IC={photo:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',pin:'<path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',bike:'<circle cx="5.5" cy="16.5" r="3.7"/><circle cx="18.5" cy="16.5" r="3.7"/><path d="M5.5 16.5 9 8.5h6.5l3 8"/><path d="M9 8.5l3.2 8h-6.7"/><path d="M12.2 16.5l3.3-8-.8-3h2.6"/><path d="M7.4 6h3"/>',web:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',wa:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M9.2 9.3c.3 1.9 1.6 3.4 3.5 4.2l1.1-1 1.7.8-.4 1.5c-3.4-.4-6-3-6.4-6.3l1.4-.5.8 1.7z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',cal:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>',sheet:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',bell:'<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M22 8c0-2.3-.8-4.3-2-6"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/><path d="M4 2C2.8 3.7 2 5.7 2 8"/>',spark:'<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',phone:'<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',share:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',ticket:'<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',bag:'<path d="M16 10a4 4 0 0 1-8 0"/><path d="M3.103 6.034h17.794"/><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/>',chart:'<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',pen:'<path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"/><path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"/><path d="m2.3 2.3 7.286 7.286"/><circle cx="11" cy="11" r="2"/>',film:'<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',grow:'<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',app:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M10 4v4"/><path d="M2 8h20"/><path d="M6 4v4"/>',news:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>',brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>',cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>',game:'<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3M15 12h.01M17.5 14h.01"/>',arr:'<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',check:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>'};
const PRIV={es:'<h1 class="fg h2">Aviso de privacidad</h1><h2>Quién es responsable</h2><p>'+resp('es')+'</p><h2>Qué pasa cuando envías una solicitud</h2><p>Recibimos lo que escribes en el formulario: nombre, correo y, si los indicas, WhatsApp, negocio, fecha preferida, servicios y mensaje. Los usamos para responderte y preparar tu llamada o cotización.</p><p>La base legal es el artículo 6.1.b del RGPD (pasos previos a un contrato que tú pides) y, para otras consultas, el artículo 6.1.f (nuestro interés en responder). El nombre y el correo son necesarios para contestarte; lo demás es opcional.</p><h2>Quién recibe los datos</h2><p>El formulario funciona con Google Apps Script y la solicitud llega a nuestro buzón de Gmail, ambos servicios de Google (Google Ireland Limited, Irlanda). Google puede tratar datos en Estados Unidos y está adherida al Marco de Privacidad de Datos UE-EE. UU. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Privacidad de Google</a>.</p><p>No vendemos tus datos ni los usamos para publicidad.</p><h2>Alojamiento de la web</h2><p>Esta web está en GitHub Pages. GitHub registra la dirección IP de quien la visita por motivos de seguridad (artículo 6.1.f del RGPD). GitHub también está adherida al Marco de Privacidad de Datos UE-EE. UU. <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">Privacidad de GitHub</a>.</p><h2>Lo que se guarda en tu navegador</h2><p>Solo el idioma y el fondo que eliges, para recordarlos. No usamos cookies de publicidad ni de análisis. Lo que escribes en el bot de demostración no se envía a nadie.</p><h2>Cuánto tiempo guardamos los datos</h2><p>Borramos tu solicitud cuando está resuelta y ya no hace falta, salvo que la ley obligue a conservarla más tiempo, por ejemplo si llegamos a un contrato.</p><h2>Tus derechos</h2><p>Puedes pedirnos acceso a tus datos, corregirlos, borrarlos, limitar su uso o recibirlos en un formato portátil. También puedes oponerte a su uso cuando se base en nuestro interés. Escríbenos al correo de arriba. Además, puedes reclamar ante una autoridad de protección de datos.</p>',
de:'<h1 class="fg h2">Datenschutzerklärung</h1><h2>Verantwortlich</h2><p>'+resp('de')+'</p><h2>Wenn du eine Anfrage sendest</h2><p>Wir erhalten, was du ins Formular einträgst: Name, E-Mail und, falls angegeben, WhatsApp, Unternehmen, Wunschdatum, Leistungen und Nachricht. Wir verwenden die Angaben, um dir zu antworten und dein Gespräch oder Angebot vorzubereiten.</p><p>Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen auf deine Anfrage) und bei sonstigen Anfragen Art. 6 Abs. 1 lit. f DSGVO (unser Interesse, sie zu beantworten). Name und E-Mail sind für die Antwort nötig, alles andere ist freiwillig.</p><h2>Wer die Daten erhält</h2><p>Das Formular läuft über Google Apps Script, und die Anfrage kommt in unserem Gmail-Postfach an. Beides sind Dienste von Google (Google Ireland Limited, Irland). Google kann Daten in den USA verarbeiten und ist nach dem EU-US Data Privacy Framework zertifiziert. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Datenschutz bei Google</a>.</p><p>Wir verkaufen deine Daten nicht und nutzen sie nicht für Werbung.</p><h2>Hosting</h2><p>Diese Website liegt bei GitHub Pages. GitHub speichert aus Sicherheitsgründen die IP-Adresse der Besucher (Art. 6 Abs. 1 lit. f DSGVO). Auch GitHub ist nach dem EU-US Data Privacy Framework zertifiziert. <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">Datenschutz bei GitHub</a>.</p><h2>Was in deinem Browser gespeichert wird</h2><p>Nur die Sprache und der Hintergrund, die du auswählst, damit wir sie uns merken. Wir setzen keine Werbe- oder Analyse-Cookies ein. Was du in den Demo-Bot schreibst, wird an niemanden gesendet.</p><h2>Speicherdauer</h2><p>Wir löschen deine Anfrage, sobald sie erledigt ist und nicht mehr gebraucht wird, es sei denn, das Gesetz schreibt eine längere Aufbewahrung vor, zum Beispiel nach einem Vertragsabschluss.</p><h2>Deine Rechte</h2><p>Du kannst Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit verlangen. Du kannst außerdem der Verarbeitung widersprechen, soweit sie auf unserem berechtigten Interesse beruht. Schreib uns dafür an die oben genannte E-Mail-Adresse. Du hast auch das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu beschweren.</p>',
en:'<h1 class="fg h2">Privacy notice</h1><h2>Who is responsible</h2><p>'+resp('en')+'</p><h2>When you send a request</h2><p>We receive what you enter in the form: name, email and, if you add them, WhatsApp, business, preferred date, services and message. We use this to reply and prepare your call or quote.</p><p>The legal basis is Art. 6(1)(b) GDPR (steps you request before a contract) and, for other enquiries, Art. 6(1)(f) GDPR (our interest in replying). We need your name and email to answer; everything else is optional.</p><h2>Who receives the data</h2><p>The form runs on Google Apps Script and the request arrives in our Gmail inbox. Both are Google services (Google Ireland Limited, Ireland). Google may process data in the United States and is certified under the EU-US Data Privacy Framework. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google privacy</a>.</p><p>We do not sell your data or use it for advertising.</p><h2>Website hosting</h2><p>This website is hosted on GitHub Pages. GitHub logs visitors’ IP addresses for security purposes (Art. 6(1)(f) GDPR). GitHub is also certified under the EU-US Data Privacy Framework. <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">GitHub privacy</a>.</p><h2>What is stored in your browser</h2><p>Only the language and background you choose, so we can remember them. We use no advertising or analytics cookies. What you type in the demo bot is not sent to anyone.</p><h2>How long we keep the data</h2><p>We delete your request once it is resolved and no longer needed, unless the law requires us to keep it longer, for example after a contract.</p><h2>Your rights</h2><p>You can ask for access to your data, correction, deletion, restriction or a portable copy. You can also object to its use where it is based on our interest. Write to the email address above. You also have the right to complain to a data protection authority.</p>'};
const svg=(k,c='ico')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const T={es:{
hdB:'Reservar una llamada',hdS:'Reservar',
aImg:'Roberto J., fundador de RJ Studio',
stripL:'Proyectos con captura real: desliza y toca uno para ver su ficha',
aD:'Webs, software y automatización para negocios',
okRe:'Abrir el borrador otra vez',
fE:'Correo',
eE:'Escribe un correo válido para poder responderte.',
sumE:'Correo',
sumPl:'Plan',
sumSv:'Servicios',
plL:'Plan (opcional)',
pl0:'Sin plan elegido',
eSel:'Elige un plan, marca un servicio o cuéntanos qué necesitas.',
qSubj:'Solicitud de cotización · RJ Studio',
sending:'Enviando…',
okTA:'Solicitud enviada',
okQ:'RJ Studio ya tiene tu solicitud y te responderá por correo.',
koT:'No pudimos confirmar el envío',
koP:'Tus datos siguen en el formulario. Inténtalo otra vez o envíalos desde tu correo:',
koB:'Enviar desde mi correo',
pvN:'Usaremos tus datos solo para responder a tu solicitud.',
pvL:'Privacidad',
pvA:'Ver el aviso de privacidad',
bkSubj:'Solicitud de llamada · RJ Studio',
sumM:'Mensaje',
sumI:'Interés',
sumB:'Negocio',
sumW:'WhatsApp',
sumN:'Nombre',
sumZ:'Zona horaria',
sumS:'Franja que prefieres',
sumD:'Fecha que prefieres',
okNo:'Si no se abrió tu programa de correo, escribe directamente a',
okT:'Borrador preparado en tu correo',
eW:'Si indicas un WhatsApp, escríbelo con código de país (por ejemplo, +49 o +58).',
eSlot:'Elige una franja preferida.',
sendA:'La solicitud se enviará a RJ Studio para que la revise.',
sendW:'Al enviar se abrirá WhatsApp con la solicitud lista para mandar.',
sendM:'Al pulsar se abrirá un borrador en tu programa de correo. La solicitud solo llega a RJ Studio cuando pulses Enviar en ese correo.',
fMp:'Cuéntalo en pocas palabras',
fM:'¿Qué necesitas? (opcional)',
fI0:'Selecciona un área',
fWh:'Si lo indicas, incluye el código de país (por ejemplo, +49 o +58). La respuesta llegará por correo.',
fWp:'+49 151 … / +58 414 …',
fW:'WhatsApp (opcional), con código de país',
youLg:'Tus datos',
tzToday:'Hoy',
tzInfo:'{d}: Alemania va {n} h por delante de Venezuela.',
tzCcs:'Venezuela (hora de Caracas)',
tzBer:'Alemania (hora de Berlín)',
tzL:'Zona horaria de la franja',
slotH:'Indica cuándo te vendría mejor. No es un horario reservado.',
slotLg:'Franja que prefieres',
dayPick:'Elige una fecha',
dayOff:'no se puede elegir',
dayH:'Se muestran de lunes a sábado como opciones de preferencia, no como disponibilidad confirmada. Usa las flechas para ver otras semanas.',
wkNext:'Semana siguiente',
wkPrev:'Semana anterior',
dayLg:'Elige la fecha que prefieres',
bkN:'Las fechas y franjas son preferencias, no reservas: elegir un día no confirma ninguna cita. RJ Studio confirmará la fecha y la hora por correo.',
altL:'¿Prefieres escribir directamente?',
nx3:'La llamada solo queda acordada cuando recibes esa confirmación.',
nx2:'RJ Studio te responderá por correo para confirmar la fecha y la hora.',
nx1A:'Envías la solicitud desde este formulario.',
nx1W:'Envías la solicitud: se abre WhatsApp con el mensaje listo y solo tienes que mandarlo.',
nx1M:'Pulsas «Solicitar llamada» y se abre un borrador en tu programa de correo. Revísalo y pulsa Enviar.',
nxT:'Qué pasa después',
typeL:'Tipo de trabajo',
slotM:'Mañana',slotT:'Tarde',
navL:'Secciones',homeL:'RJ Studio, inicio',dayL:'Día',hourL:'Hora',msgL:'Mensaje',sendL:'Enviar',hvAltPC:'Web de suministros industriales para el sector petrolero, en computadora',hvAltM:'Web de suministros industriales para el sector petrolero, en celular',
draft:'',bookC:'Agendar llamada',bookS:'Agendar',t1:'Inicio',t2:'Proyectos',t3:'Servicios',t4:'Precios',t5:'Agenda',
kick:'Estudio digital · Leipzig',h1:'Webs, marca y automatización para negocios de <em>todo el mundo</em>.',lead:'Logos, marketing, planes de negocio, tiendas en línea, reels con IA, WhatsApp y apps a medida.',seeP:'Ver proyectos',tryB:'Probar la demo',quoteB:'Pedir presupuesto',quoteS:'Presupuesto',
facts:[['3','idiomas: español, alemán e inglés'],['Online','atención a clientes de todo el mundo'],['24/7','respuesta automática configurable (demo)']],
ecoT:'Cómo se conectan las herramientas de un negocio',ecoL:'simulación · datos de ejemplo',cA:'tareas de ejemplo',cB:'horas de ejemplo',ecoN:'Simulación con datos de ejemplo: los números y eventos son ficticios y no son resultados de clientes. Muestra cómo se conectan los módulos que construye RJ Studio: web, WhatsApp, agenda, registro y redes.',hub:'Tu negocio',hubS:'con IA',
N:{spark:['Contenido con IA','{n} reels listos'],phone:['Tu celular','{n} aprobados'],share:['Redes','{n} publicados'],web:['Web','{n} visitas hoy'],wa:['WhatsApp','{n} mensajes'],bot:['Bot de IA','{n} respuestas'],cal:['Agenda','{n} citas hoy'],bell:['Recordatorios','{n} enviados'],sheet:['Registro','{n} clientes'],ticket:['Entradas QR','{n} vendidas'],bag:['Tienda','{n} pedidos'],chart:['Informe','+{n} % este mes']},Z:['Atraer','Atender','Vender y medir'],hubB:'con inteligencia artificial',ecoH:'Toca una herramienta para saber qué hace, o el planeta para enviar todo a la vez.',ecoAll:'Todas tus herramientas reciben la información a la vez y trabajan con los mismos datos.',ecoAllS:'Así no tienes que copiar nada a mano',exm:'(ejemplo)',ecoPast:'Antes',help:{web:'Tu web recibe visitas y manda cada consulta, reserva o pedido al lugar correcto.',spark:'La IA prepara reels y publicaciones con tu marca y te los envía para revisar.',share:'Lo que apruebas se publica a su hora en Instagram, TikTok, YouTube y Facebook.',phone:'Aquí apruebas el contenido y recibes los avisos importantes.',wa:'Tus clientes te escriben como siempre y cada mensaje llega al sistema.',bot:'Responde preguntas al momento y te pasa las que necesitan una persona.',cal:'Guarda las citas que llegan por la web o por WhatsApp.',bell:'Avisa a cada cliente antes de su cita.',bag:'Recibe los pedidos de tu catálogo, listos para preparar.',ticket:'Vende entradas y envía a cada persona su código QR.',sheet:'Reúne a tus clientes y su historial en un solo lugar.',chart:'Resume cada mes los mensajes, las citas y las ventas.'},
EV:[['Consultorio (ejemplo)','wa','cal','Un paciente reservó una cita de odontología para el viernes a las 10:00'],['Consultorio (ejemplo)','cal','sheet','La cita quedó anotada en el historial del paciente'],['Consultorio (ejemplo)','sheet','bell','Recordatorio enviado por WhatsApp un día antes'],['Fábrica de reels','spark','phone','La IA terminó un reel: «3 mitos sobre la ortodoncia»'],['Fábrica de reels','phone','share','El cliente lo aprobó desde su celular y se publicó en Instagram'],['CAEX Latin Party','web','ticket','Se vendió una entrada y se envió el QR por correo'],['Academia en línea (ejemplo)','web','cal','Reservaron el módulo de resonancia desde Chile'],['Comunidad Hub','spark','share','Noticia del día publicada en 4 comunidades'],['Tienda en línea','wa','bag','Nuevo pedido desde el catálogo de WhatsApp'],['Bot de IA','wa','bot','«¿Cuánto cuesta la limpieza?» Respuesta enviada en 2 segundos'],['Informe mensual','sheet','chart','Informe listo: +38 % de mensajes este mes (ejemplo)'],['Academia en línea (ejemplo)','bot','sheet','Nuevo alumno registrado; su certificado quedó listo']],
bK:'Pruébalo tú',bT:'Escríbele al bot como si fueras un cliente',bS:'Esta es una simulación de la respuesta automática que RJ Studio puede configurar para tu negocio: responde precios, agenda citas y manda ejemplos. Toca una opción o escribe lo que quieras.',bTicks:['Puede responder en segundos, también fuera del horario laboral','Conoce los servicios y precios del negocio','Agenda citas y las registra automáticamente','Si la consulta es compleja, pasa la conversación a una persona'],online:'en línea · responde al instante',ph:'Escribe un mensaje',
bnL:'Marca y marketing',bnK:'Marca, marketing y negocio',bnT:'También creamos tu marca y preparamos tu negocio',bnS:'Desde el logo hasta los números. Mira cómo queda en un ejemplo completo: Marea y Leña, un restaurante inventado.',bn1:'Logo y branding',bn1s:'El nombre y el símbolo de tu negocio',bn2:'Paleta de colores',bn2s:'Y las letras que te distinguen',bn3:'Marketing y publicidad',bn3s:'Carteles, redes, cartas y tarjetas',bn4:'Plan de negocio',bn4s:'Estudio de mercado, presupuesto y números claros',bnN:'30 clientes al día',bnNs:'cubren los costes en este ejemplo',bnB:'Ver el ejemplo completo',bnA:'Cartel, publicaciones de Instagram y carta de un restaurante de ejemplo',
fK:'Proyectos destacados',fT:'Algunos trabajos recientes',allP:'Ver todos los proyectos',
mP:'Publicación de ',mY:'El personaje de las cuatro cuentas',mK:'Gestión de redes sociales',mT:'Administramos cuatro comunidades en Instagram',mS:'RJ Studio lleva el contenido de cuatro cuentas para latinos en Alemania. Buscamos las noticias, diseñamos las publicaciones y las dejamos programadas para cada público.',mLT:'Qué hacemos en cada cuenta',mB:'Quiero que lleven mis redes',mC:'Ver el caso completo',mA:['Noticias, trámites y planes para latinos que viven en Leipzig.','Información y vida local para la comunidad venezolana de Leipzig.','Noticias y guías para latinos en todo el país.','Contenido para venezolanos repartidos por Alemania.'],mL:[['news','Noticias y guías','Elegimos lo que le sirve a cada comunidad y lo comprobamos en su fuente.'],['film','Reels','Preparamos el guion, la voz, los subtítulos y la portada.'],['pen','Carruseles e historias','Los diseñamos con el estilo de cada cuenta.'],['photo','Fotos','Buscamos fotos reales y evitamos repetirlas entre cuentas.'],['cal','Calendario','Cada publicación queda programada con su día y su hora.'],['check','Revisión','Repasamos lo programado y corregimos antes de que salga.'],['wa','Mensajes','Respondemos lo frecuente y avisamos cuando hace falta una persona.'],['chart','Métricas','Miramos qué funcionó y qué conviene cambiar.']],aK:'Quién está detrás',aT:'Roberto J.',a1:'Compro, reparo y vendo. También creo webs, software y automatizaciones. Por eso, cuando me hablas de tu negocio, no pienso solo en el diseño. Pienso en los mensajes que tienes que contestar, en los pedidos que preparas y en el tiempo que te falta.',a2:'Cada proyecto es distinto y me gusta que sea así. Si tienes una idea, te escucho, me adapto a lo que necesitas y la ponemos en marcha.',aB:'Cuéntame tu proyecto',who:[['web','Especialidad','Webs y automatización','Creo tu web, conecto WhatsApp con tu agenda y preparo tus redes con IA. Así te queda más tiempo para tu negocio.'],['app','Software a medida','Convierto ideas en software','¿Tienes una idea y no sabes por dónde empezar? Le damos forma juntos y creo la herramienta que hace falta, desde una app sencilla hasta un sistema para tu negocio.'],['pin','Análisis comercial','Datos para tu plan de negocio','Analizo quiénes son tus posibles clientes y en qué zonas están. Con esos datos demográficos y geográficos decides mejor a quién vender y dónde.'],['bag','Actividad','Compro y vendo en internet','Doy una segunda vida a productos usados y reacondicionados. Sé lo importante que es la confianza de un cliente, porque yo también vendo.'],['bike','Bicicletas de segunda mano','Las reparo y las transformo','Las compro, las restauro y las vuelvo a poner en marcha. Con tu proyecto hago lo mismo: miro bien, encuentro el fallo y lo dejo funcionando.']],
kv:[['Marca de','CAEX Groups'],['Mercados','Todo el mundo, a distancia'],['Idiomas de atención','Español, alemán e inglés'],['Forma de trabajo','A distancia']],
pK:'Proyectos',pT:'Proyectos de RJ Studio',pS:'Trabajos para clientes, webs, automatizaciones, contenido y aplicaciones propias. Cada ficha describe el trabajo y el estado del proyecto.',
f:{all:'Todos',client:'Para clientes',own:'Propios',demo:'Demos',dev:'En desarrollo',web:'Webs',auto:'Automatización',app:'Apps y sistemas',cont:'Contenido y redes'},pCount:'Mostrando {n} de {t} proyectos',fL:'Filtrar proyectos',legT:'Cómo leer las fichas',leg:'«Trabajo para cliente»: proyecto realizado para otra persona o negocio y mostrado con su autorización. «Proyecto propio»: creado por RJ Studio o Roberto. «A cargo de RJ Studio»: RJ Studio lleva la gestión del día a día. «Demo»: simulación con datos de ejemplo. El estado indica si está en línea, en vista previa, en desarrollo, listo o entregado; «Imagen conceptual» identifica una ilustración, no una captura real.',st:{live:'En línea',prev:'Vista previa',dev:'En desarrollo',per:'Proyecto personal',del:'Entregado',done:'Completa',ready:'Lista',on:'Listo para contratar'},kind:{client:'Trabajo para cliente',own:'Proyecto propio',run:'A cargo de RJ Studio',demo:'Demo'},mockL:'Imagen conceptual, no es captura real',needL:'Necesidad',didL:'Qué hizo RJ Studio',resL:'Resultado',fnote:'24/7 es la respuesta automática por WhatsApp. A RJ Studio te responde una persona.',hvSt:'Lista',heroCap:'Suministros industriales · proyecto insignia del sector petrolero',see:'Ver la web',onPC:' en computadora',onM:' en celular',webOf:'Web de ',mockAlt:'Imagen conceptual de ',shotOf:'Captura real de ',
sK:'Servicios',sT:'Lo que RJ Studio puede hacer por tu negocio en internet',sS:'Puedes contratar un solo servicio o combinar varios. Solicita una cotización personalizada.',from:'desde',quote:'A cotizar',
rK:'Redes con IA, paso a paso',rT:'Tus publicaciones salen a la hora programada. Tú las apruebas desde el celular.',seePr:'Ver precios',vB:'Ver el video (44 s)',vT:'Video de RJ Studio',vC:'Cerrar',
prK:'Cotización',prT:'Solicita una cotización personalizada',prS:'Cada proyecto se cotiza según lo que necesita tu negocio. Elige un plan o marca los servicios que te interesan y envía tu solicitud.',caK:'Arma tu solicitud',caT:'Marca lo que necesitas',once:'Pago único',month:'Mensual',calcB:'Solicitar cotización',lT:'Lista de precios de referencia',want:'Solicitar cotización',mo:'/mes',svc:'Servicio',fromC:'Desde',
cK:'Agenda y contacto',cT:'Una conversación inicial, sin compromiso',cS:'Cuéntale a RJ Studio qué necesitas e indica la fecha y la franja que prefieres. En esa primera conversación se verá qué se podría hacer en tu negocio y cuánto costaría.',tbc:'por confirmar',tbc2:'por confirmar',tbc3:'por confirmar',mailL:'Correo',waB:'Escribir por WhatsApp',mailB:'Escribir por correo',okM:'Revísalo y pulsa Enviar; todavía no hemos recibido tu solicitud. Elegir una fecha no reserva ninguna cita: RJ Studio te responderá por correo para confirmar la fecha y la hora.',
bkT:'Solicita una llamada',bkZ:'Franja en hora de Venezuela',fN:'Nombre',fB:'Tu negocio (opcional)',fBp:'Ej.: tienda de ropa',fI:'Área de interés (opcional)',fS:'Solicitar llamada',eDay:'Elige una fecha preferida.',eName:'Escribe tu nombre.',okA:'RJ Studio ya tiene tu solicitud. Todavía no hay ninguna cita: te responderá por correo para confirmar la fecha y la hora.',okW:'Se abrió WhatsApp con la solicitud. Envía el mensaje para que llegue a RJ Studio. Todavía no es una cita reservada: la fecha y la hora se confirmarán por WhatsApp o por correo.',
foot:'RJ Studio es una marca de CAEX Groups',fxL:['Fondo: suave','Fondo: intenso','Fondo: apagado'],pause:'Pausar animaciones',play:'Reanudar animaciones',waMsg:'Hola, RJ Studio: vi su web y quiero información.',waPlan:'Hola, RJ Studio: me interesa el plan ',waCalc:'Hola, RJ Studio: quiero una cotización personalizada.',waBook:'Hola, RJ Studio: quiero solicitar una llamada.'
},de:{
hdB:'Termin buchen',hdS:'Buchen',
aImg:'Roberto J., Gründer von RJ Studio',
stripL:'Projekte mit echtem Screenshot: wischen und antippen, um die Karte zu sehen',
aD:'Websites, Software und Automatisierung für Unternehmen',
okRe:'Entwurf erneut öffnen',
fE:'E-Mail',
eE:'Bitte gib eine gültige E-Mail-Adresse ein, damit wir antworten können.',
sumE:'E-Mail',
sumPl:'Paket',
sumSv:'Leistungen',
plL:'Paket (optional)',
pl0:'Kein Paket gewählt',
eSel:'Wähle ein Paket, markiere eine Leistung oder beschreib, was du brauchst.',
qSubj:'Angebotsanfrage · RJ Studio',
sending:'Wird gesendet…',
okTA:'Anfrage gesendet',
okQ:'RJ Studio hat deine Anfrage erhalten und antwortet dir per E-Mail.',
koT:'Wir konnten den Versand nicht bestätigen',
koP:'Deine Angaben stehen noch im Formular. Versuch es noch einmal oder sende sie per E-Mail:',
koB:'Per E-Mail senden',
pvN:'Wir verwenden deine Angaben nur, um deine Anfrage zu beantworten.',
pvL:'Datenschutz',
pvA:'Datenschutzerklärung lesen',
bkSubj:'Gesprächsanfrage · RJ Studio',
sumM:'Nachricht',
sumI:'Interesse',
sumB:'Unternehmen',
sumW:'WhatsApp',
sumN:'Name',
sumZ:'Zeitzone',
sumS:'Gewünschtes Zeitfenster',
sumD:'Wunschdatum',
okNo:'Falls sich dein E-Mail-Programm nicht geöffnet hat, schreib direkt an',
okT:'Entwurf in deinem E-Mail-Programm vorbereitet',
eW:'Wenn du eine WhatsApp-Nummer angibst, dann bitte mit Ländervorwahl (zum Beispiel +49 oder +58).',
eSlot:'Wähle ein bevorzugtes Zeitfenster.',
sendA:'Die Anfrage wird zur Prüfung an RJ Studio gesendet.',
sendW:'Beim Senden öffnet sich WhatsApp mit der fertigen Anfrage.',
sendM:'Beim Klick öffnet sich ein Entwurf in deinem E-Mail-Programm. Die Anfrage kommt erst bei RJ Studio an, wenn du dort auf Senden klickst.',
fMp:'Beschreib es in wenigen Worten',
fM:'Was brauchst du? (optional)',
fI0:'Bereich auswählen',
fWh:'Wenn du eine Nummer angibst, dann mit Ländervorwahl (zum Beispiel +49 oder +58). Die Antwort kommt per E-Mail.',
fWp:'+49 151 … / +58 414 …',
fW:'WhatsApp (optional), mit Ländervorwahl',
youLg:'Deine Angaben',
tzToday:'Heute',
tzInfo:'{d}: Deutschland ist Venezuela {n} Std. voraus.',
tzCcs:'Venezuela (Zeit in Caracas)',
tzBer:'Deutschland (Berliner Zeit)',
tzL:'Zeitzone des Zeitfensters',
slotH:'Gib an, wann es dir am besten passt. Das ist keine reservierte Uhrzeit.',
slotLg:'Gewünschtes Zeitfenster',
dayPick:'Wähle ein Datum',
dayOff:'nicht wählbar',
dayH:'Angezeigt werden Montag bis Samstag als Wunschoptionen, nicht als bestätigte Verfügbarkeit. Mit den Pfeilen wechselst du die Woche.',
wkNext:'Nächste Woche',
wkPrev:'Vorherige Woche',
dayLg:'Wähle dein Wunschdatum',
bkN:'Datum und Zeitfenster sind Wünsche, keine Buchung: Die Auswahl eines Tages bestätigt keinen Termin. RJ Studio bestätigt Datum und Uhrzeit per E-Mail.',
altL:'Lieber direkt schreiben?',
nx3:'Das Gespräch ist erst vereinbart, wenn du diese Bestätigung erhalten hast.',
nx2:'RJ Studio antwortet dir per E-Mail, um Datum und Uhrzeit zu bestätigen.',
nx1A:'Du sendest die Anfrage über dieses Formular.',
nx1W:'Du sendest die Anfrage: WhatsApp öffnet sich mit der fertigen Nachricht, du musst sie nur noch abschicken.',
nx1M:'Du klickst auf „Gespräch anfragen“ und in deinem E-Mail-Programm öffnet sich ein Entwurf. Prüfe ihn und klicke auf Senden.',
nxT:'So geht es weiter',
typeL:'Art des Projekts',
slotM:'Vormittag',slotT:'Nachmittag',
navL:'Bereiche',homeL:'RJ Studio, Startseite',dayL:'Tag',hourL:'Uhrzeit',msgL:'Nachricht',sendL:'Senden',hvAltPC:'Website für Industriebedarf in der Ölbranche, am Computer',hvAltM:'Website für Industriebedarf in der Ölbranche, am Handy',
draft:'',bookC:'Gespräch buchen',bookS:'Buchen',t1:'Start',t2:'Projekte',t3:'Leistungen',t4:'Preise',t5:'Termin',
kick:'Digitalstudio · Leipzig',h1:'Websites, Marken und Automatisierung für Unternehmen <em>weltweit</em>.',lead:'Logos, Marketing, Businesspläne, Online-Shops, Reels mit KI, WhatsApp und Apps nach Maß.',seeP:'Projekte ansehen',tryB:'Demo testen',quoteB:'Angebot anfragen',quoteS:'Angebot',
facts:[['3','Sprachen: Spanisch, Deutsch und Englisch'],['Online','Betreuung für Kunden weltweit'],['24/7','automatische Antwort, konfigurierbar (Demo)']],
ecoT:'So greifen die Werkzeuge eines Unternehmens ineinander',ecoL:'Simulation · Beispieldaten',cA:'Beispiel-Aufgaben',cB:'Beispiel-Stunden',ecoN:'Simulation mit Beispieldaten: Zahlen und Ereignisse sind erfunden und keine Kundenergebnisse. Sie zeigt, wie die Module zusammenspielen, die RJ Studio baut: Website, WhatsApp, Kalender, Register und Social Media.',hub:'Dein Unternehmen',hubS:'mit KI',
N:{spark:['Inhalte mit KI','{n} Reels fertig'],phone:['Dein Handy','{n} freigegeben'],share:['Social Media','{n} veröffentlicht'],web:['Website','{n} Besuche heute'],wa:['WhatsApp','{n} Nachrichten'],bot:['KI-Bot','{n} Antworten'],cal:['Kalender','{n} Termine heute'],bell:['Erinnerungen','{n} gesendet'],sheet:['Register','{n} Kunden'],ticket:['QR-Tickets','{n} verkauft'],bag:['Shop','{n} Bestellungen'],chart:['Bericht','+{n} % diesen Monat']},Z:['Gewinnen','Betreuen','Verkaufen & messen'],hubB:'mit künstlicher Intelligenz',ecoH:'Tippe auf ein Werkzeug, um zu sehen, was es macht, oder auf den Planeten, um alles zu senden.',ecoAll:'Alle Werkzeuge erhalten die Informationen gleichzeitig und arbeiten mit denselben Daten.',ecoAllS:'So musst du nichts von Hand übertragen',exm:'(Beispiel)',ecoPast:'Zuvor',help:{web:'Deine Website leitet jede Anfrage, Buchung und Bestellung an die richtige Stelle weiter.',spark:'Die KI erstellt Reels und Beiträge in deinem Design und schickt sie dir zur Prüfung.',share:'Was du freigibst, erscheint pünktlich auf Instagram, TikTok, YouTube und Facebook.',phone:'Hier gibst du Inhalte frei und bekommst wichtige Meldungen.',wa:'Deine Kunden schreiben wie gewohnt, und jede Nachricht landet im System.',bot:'Beantwortet Fragen sofort und gibt schwierige an einen Menschen weiter.',cal:'Speichert Termine von der Website und aus WhatsApp.',bell:'Erinnert jeden Kunden vor seinem Termin.',bag:'Nimmt Bestellungen aus deinem Katalog entgegen.',ticket:'Verkauft Tickets und schickt jedem seinen QR-Code.',sheet:'Sammelt deine Kunden und ihren Verlauf an einem Ort.',chart:'Fasst jeden Monat Nachrichten, Termine und Verkäufe zusammen.'},
EV:[['Praxis (Beispiel)','wa','cal','Ein Patient hat für Freitag um 10:00 einen Zahnarzttermin gebucht'],['Praxis (Beispiel)','cal','sheet','Der Termin wurde in der Patientenakte gespeichert'],['Praxis (Beispiel)','sheet','bell','Erinnerung einen Tag vorher per WhatsApp gesendet'],['Reel-Fabrik','spark','phone','Die KI hat ein Reel fertiggestellt: „3 Mythen über Zahnspangen“'],['Reel-Fabrik','phone','share','Der Kunde hat es am Handy freigegeben; es ist jetzt auf Instagram'],['CAEX Latin Party','web','ticket','Ticket verkauft, QR-Code per E-Mail verschickt'],['Online-Akademie (Beispiel)','web','cal','MRT-Modul aus Chile gebucht'],['Comunidad Hub','spark','share','Tagesmeldung in 4 Communities veröffentlicht'],['Online-Shop','wa','bag','Neue Bestellung über den WhatsApp-Katalog'],['KI-Bot','wa','bot','„Was kostet die Reinigung?“ In 2 Sekunden beantwortet'],['Monatsbericht','sheet','chart','Bericht fertig: +38 % Nachrichten diesen Monat (Beispiel)'],['Online-Akademie (Beispiel)','bot','sheet','Neuer Teilnehmer registriert, Bescheinigung erstellt']],
bK:'Probier es aus',bT:'Schreib dem Bot, als wärst du ein Kunde',bS:'Das ist eine Simulation der automatischen Antwort, die RJ Studio für dein Unternehmen einrichten kann: Preise, Termine, Beispiele. Tippe eine Option an oder schreib, was du willst.',bTicks:['Kann in Sekunden antworten, auch außerhalb der Geschäftszeiten','Kennt die Leistungen und Preise des Unternehmens','Bucht Termine und trägt sie automatisch ein','Bei komplexen Anfragen übernimmt ein Mensch'],online:'online · antwortet sofort',ph:'Nachricht schreiben',
bnL:'Marke und Marketing',bnK:'Marke, Marketing und Geschäft',bnT:'Wir gestalten auch deine Marke und planen dein Geschäft',bnS:'Vom Logo bis zu den Zahlen. So sieht ein komplettes Beispiel aus: Marea y Leña, ein erfundenes Restaurant.',bn1:'Logo und Branding',bn1s:'Name und Zeichen deines Unternehmens',bn2:'Farbpalette',bn2s:'Und Schriften, die dich abheben',bn3:'Marketing und Werbung',bn3s:'Plakate, Social Media, Karten und Visitenkarten',bn4:'Businessplan',bn4s:'Marktstudie, Budget und klare Zahlen',bnN:'30 Gäste am Tag',bnNs:'decken in diesem Beispiel die Kosten',bnB:'Ganzes Beispiel ansehen',bnA:'Plakat, Instagram-Beiträge und Speisekarte eines Beispielrestaurants',
fK:'Ausgewählte Projekte',fT:'Einige aktuelle Arbeiten',allP:'Alle Projekte ansehen',
mP:'Beitrag von ',mY:'Die Figur der vier Accounts',mK:'Social-Media-Betreuung',mT:'Wir betreuen vier Communities auf Instagram',mS:'RJ Studio verantwortet die Inhalte von vier Accounts für Latinos in Deutschland. Wir suchen die Nachrichten, gestalten die Beiträge und planen sie passend für jede Zielgruppe.',mLT:'Was wir für jeden Account tun',mB:'Betreut auch meine Kanäle',mC:'Zum ganzen Projekt (auf Spanisch)',mA:['Nachrichten, Behördenwege und Freizeittipps für Latinos in Leipzig.','Infos und lokales Leben für die venezolanische Community in Leipzig.','Nachrichten und Ratgeber für Latinos im ganzen Land.','Inhalte für Venezolanerinnen und Venezolaner in ganz Deutschland.'],mL:[['news','Nachrichten und Ratgeber','Wir wählen aus, was der jeweiligen Community hilft, und prüfen es an der Quelle.'],['film','Reels','Wir erstellen Skript, Stimme, Untertitel und Titelbild.'],['pen','Karussells und Storys','Wir gestalten sie im Stil des jeweiligen Accounts.'],['photo','Fotos','Wir suchen echte Fotos und vermeiden Wiederholungen zwischen den Accounts.'],['cal','Redaktionsplan','Jeder Beitrag wird mit Tag und Uhrzeit eingeplant.'],['check','Kontrolle','Wir prüfen die geplanten Beiträge und korrigieren sie vor der Veröffentlichung.'],['wa','Nachrichten','Wir beantworten häufige Fragen und melden, wenn ein Mensch gebraucht wird.'],['chart','Kennzahlen','Wir sehen uns an, was funktioniert hat und was wir ändern sollten.']],aK:'Wer dahinter steht',aT:'Roberto J.',a1:'Ich kaufe, repariere und verkaufe. Außerdem entwickle ich Websites, Software und Automatisierungen. Wenn du mir von deinem Unternehmen erzählst, denke ich deshalb nicht nur an das Design. Ich denke an die Nachrichten, die du beantworten musst, an die Bestellungen, die du vorbereitest, und an die Zeit, die dir fehlt.',a2:'Jedes Projekt ist anders, und genau das gefällt mir. Wenn du eine Idee hast, höre ich dir zu, stelle mich auf dich ein und wir setzen sie um.',aB:'Erzähl mir von deinem Projekt',who:[['web','Schwerpunkt','Websites und Automatisierung','Ich baue deine Website, verbinde WhatsApp mit deinem Kalender und bereite deine Social-Media-Beiträge mit KI vor. So bleibt dir mehr Zeit für dein Geschäft.'],['app','Individuelle Software','Ich mache aus Ideen Software','Du hast eine Idee und weißt nicht, wo du anfangen sollst? Wir geben ihr zusammen Form, und ich entwickle das passende Werkzeug, von der einfachen App bis zum System für dein Unternehmen.'],['pin','Marktanalyse','Daten für deinen Geschäftsplan','Ich analysiere, wer deine möglichen Kunden sind und in welchen Gegenden sie leben. Mit diesen demografischen und geografischen Daten entscheidest du besser, wem und wo du verkaufst.'],['bag','Tätigkeit','Ich kaufe und verkaufe online','Gebrauchte und aufbereitete Produkte bekommen bei mir ein zweites Leben. Ich weiß, wie wichtig das Vertrauen der Kunden ist, denn ich verkaufe selbst.'],['bike','Gebrauchte Fahrräder','Ich repariere und baue sie um','Ich kaufe sie, restauriere sie und bringe sie wieder zum Fahren. Bei deinem Projekt mache ich es genauso: genau hinsehen, den Fehler finden und alles zum Laufen bringen.']],
kv:[['Marke von','CAEX Groups'],['Märkte','Weltweit, aus der Ferne'],['Sprachen','Spanisch, Deutsch und Englisch'],['Arbeitsweise','Aus der Ferne']],
pK:'Projekte',pT:'Projekte von RJ Studio',pS:'Kundenprojekte, Websites, Automatisierungen, Inhalte und eigene Apps. Jede Karte beschreibt die Arbeit und den aktuellen Projektstatus.',
f:{all:'Alle',client:'Für Kunden',own:'Eigene',demo:'Demos',dev:'In Entwicklung',web:'Websites',auto:'Automatisierung',app:'Apps und Systeme',cont:'Inhalte und Social Media'},pCount:'{n} von {t} Projekten',fL:'Projekte filtern',legT:'So liest du die Karten',leg:'„Kundenprojekt“: ein mit Zustimmung gezeigtes Projekt für eine andere Person oder ein Unternehmen. „Eigenes Projekt“: von RJ Studio oder Roberto erstellt. „Von RJ Studio betreut“: RJ Studio übernimmt die laufende Betreuung. „Demo“: Simulation mit Beispieldaten. Der Status zeigt, ob es online, in der Vorschau, in Entwicklung, fertig oder übergeben ist; „Konzeptbild“ kennzeichnet eine Illustration statt eines echten Screenshots.',st:{live:'Online',prev:'Vorschau',dev:'In Entwicklung',per:'Privates Projekt',del:'Geliefert',done:'Fertig',ready:'Fertig',on:'Sofort buchbar'},kind:{client:'Kundenprojekt',own:'Eigenes Projekt',run:'Von RJ Studio betreut',demo:'Demo'},mockL:'Konzeptbild, kein echter Screenshot',needL:'Ausgangslage',didL:'Was RJ Studio gemacht hat',resL:'Ergebnis',fnote:'24/7 ist die automatische WhatsApp-Antwort. Bei RJ Studio antwortet dir ein Mensch.',hvSt:'Fertig',heroCap:'Industriebedarf · Vorzeigeprojekt der Ölbranche',see:'Website ansehen',onPC:' am Computer',onM:' am Handy',webOf:'Website von ',mockAlt:'Konzeptbild von ',shotOf:'Screenshot: ',
sK:'Leistungen',sT:'Was RJ Studio online für dein Unternehmen tun kann',sS:'Du kannst eine einzelne Leistung buchen oder mehrere kombinieren. Fordere ein individuelles Angebot an.',from:'ab',quote:'Auf Anfrage',
rK:'Social Media mit KI, Schritt für Schritt',rT:'Deine Beiträge erscheinen zur geplanten Zeit. Du gibst sie am Handy frei.',seePr:'Preise ansehen',vB:'Video ansehen (44 s, auf Spanisch)',vT:'Video von RJ Studio',vC:'Schließen',
prK:'Angebot',prT:'Fordere ein individuelles Angebot an',prS:'Jedes Projekt wird nach dem Bedarf deines Unternehmens kalkuliert. Wähle ein Paket oder markiere die Leistungen, die dich interessieren, und sende deine Anfrage.',caK:'Anfrage zusammenstellen',caT:'Wähle, was du brauchst',once:'Einmalig',month:'Monatlich',calcB:'Angebot anfordern',lT:'Liste der Richtpreise',want:'Angebot anfordern',mo:'/Monat',svc:'Leistung',fromC:'Ab',
cK:'Termin und Kontakt',cT:'Ein unverbindliches Erstgespräch',cS:'Erzähl RJ Studio, was du brauchst, und gib dein Wunschdatum und Zeitfenster an. Im Erstgespräch geht es darum, was für dein Unternehmen möglich wäre und was es kosten würde.',tbc:'wird bestätigt',tbc2:'wird bestätigt',tbc3:'wird bestätigt',mailL:'E-Mail',waB:'Per WhatsApp schreiben',mailB:'Per E-Mail schreiben',okM:'Prüfe ihn und klicke auf Senden; deine Anfrage ist bei uns noch nicht eingegangen. Die Auswahl eines Datums reserviert keinen Termin: RJ Studio antwortet per E-Mail, um Datum und Uhrzeit zu bestätigen.',
bkT:'Gespräch anfragen',bkZ:'Zeitfenster in Uhrzeit Venezuela',fN:'Name',fB:'Dein Unternehmen (optional)',fBp:'z. B. Modegeschäft',fI:'Interessensbereich (optional)',fS:'Gespräch anfragen',eDay:'Wähle ein Wunschdatum.',eName:'Bitte gib deinen Namen ein.',okA:'RJ Studio hat deine Anfrage erhalten. Es gibt noch keinen Termin: Datum und Uhrzeit werden per E-Mail bestätigt.',okW:'WhatsApp wurde mit der Anfrage geöffnet. Sende die Nachricht ab, damit sie bei RJ Studio ankommt. Das ist noch kein gebuchter Termin: Datum und Uhrzeit werden per WhatsApp oder E-Mail bestätigt.',
foot:'RJ Studio ist eine Marke von CAEX Groups',fxL:['Hintergrund: sanft','Hintergrund: stark','Hintergrund: aus'],pause:'Animationen pausieren',play:'Animationen fortsetzen',waMsg:'Hallo RJ Studio, ich habe die Website von RJ Studio gesehen und möchte Informationen.',waPlan:'Hallo RJ Studio, mich interessiert das Paket ',waCalc:'Hallo RJ Studio, ich möchte ein individuelles Angebot.',waBook:'Hallo RJ Studio, ich möchte ein Gespräch anfragen.'
},en:{
hdB:'Book a call',hdS:'Book',
aImg:'Roberto J., founder of RJ Studio',
stripL:'Projects with real screenshots: swipe and tap one to see its card',
aD:'Websites, software and automation for businesses',
okRe:'Open the draft again',
fE:'Email',
eE:'Enter a valid email address so we can reply.',
sumE:'Email',
sumPl:'Plan',
sumSv:'Services',
plL:'Plan (optional)',
pl0:'No plan selected',
eSel:'Choose a plan, tick a service or tell us what you need.',
qSubj:'Quote request · RJ Studio',
sending:'Sending…',
okTA:'Request sent',
okQ:'RJ Studio has your request and will reply by email.',
koT:'We could not confirm it was sent',
koP:'Your details are still in the form. Try again or send them from your email:',
koB:'Send from my email',
pvN:'We only use your details to reply to your request.',
pvL:'Privacy',
pvA:'Read the privacy notice',
bkSubj:'Call request · RJ Studio',
sumM:'Message',
sumI:'Interest',
sumB:'Business',
sumW:'WhatsApp',
sumN:'Name',
sumZ:'Time zone',
sumS:'Preferred time window',
sumD:'Preferred date',
okNo:'If your email app did not open, write directly to',
okT:'Draft ready in your email app',
eW:'If you add a WhatsApp number, include the country code (for example, +49 or +58).',
eSlot:'Choose a preferred time window.',
sendA:'The request will be sent to RJ Studio for review.',
sendW:'When you send it, WhatsApp will open with the request ready to send.',
sendM:'Clicking opens a draft in your email app. The request only reaches RJ Studio once you press Send in that email.',
fMp:'Describe it in a few words',
fM:'What do you need? (optional)',
fI0:'Select an area',
fWh:'If you add one, include the country code (for example, +49 or +58). The reply will come by email.',
fWp:'+49 151 … / +58 414 …',
fW:'WhatsApp (optional), with country code',
youLg:'Your details',
tzToday:'Today',
tzInfo:'{d}: Germany is {n} h ahead of Venezuela.',
tzCcs:'Venezuela (Caracas time)',
tzBer:'Germany (Berlin time)',
tzL:'Time zone for the window',
slotH:'Tell us when suits you best. This is not a reserved time.',
slotLg:'Time window you prefer',
dayPick:'Choose a date',
dayOff:'cannot be selected',
dayH:'Monday to Saturday are shown as preferences, not confirmed availability. Use the arrows to see other weeks.',
wkNext:'Next week',
wkPrev:'Previous week',
dayLg:'Choose the date you prefer',
bkN:'Dates and time windows are preferences, not bookings: choosing a day does not confirm an appointment. RJ Studio will confirm the date and time by email.',
altL:'Prefer to write directly?',
nx3:'The call is only arranged once you receive that confirmation.',
nx2:'RJ Studio will reply by email to confirm the date and time.',
nx1A:'You send the request from this form.',
nx1W:'You send the request: WhatsApp opens with the message ready, and you just send it.',
nx1M:'You click “Request a call” and a draft opens in your email app. Check it and press Send.',
nxT:'What happens next',
typeL:'Type of work',
slotM:'Morning',slotT:'Afternoon',
navL:'Sections',homeL:'RJ Studio, home',dayL:'Day',hourL:'Time',msgL:'Message',sendL:'Send',hvAltPC:'Industrial supplies website for oil and gas, on desktop',hvAltM:'Industrial supplies website for oil and gas, on mobile',
draft:'',bookC:'Book call',bookS:'Book',t1:'Home',t2:'Projects',t3:'Services',t4:'Pricing',t5:'Booking',
kick:'Digital studio · Leipzig',h1:'Websites, brands and automation for businesses <em>all over the world</em>.',lead:'Logos, marketing, business plans, online shops, AI reels, WhatsApp and custom apps.',seeP:'View projects',tryB:'Try the demo',quoteB:'Request a quote',quoteS:'Quote',
facts:[['3','languages: Spanish, German and English'],['Online','support for clients worldwide'],['24/7','configurable auto-reply (demo)']],
ecoT:'How a business’s tools connect',ecoL:'simulation · sample data',cA:'sample tasks',cB:'sample hours',ecoN:'Simulation with sample data: the numbers and events are made up and are not client results. It shows how the modules RJ Studio builds connect: website, WhatsApp, booking, records and social media.',hub:'Your business',hubS:'with AI',
N:{spark:['AI content','{n} reels ready'],phone:['Your phone','{n} approved'],share:['Social media','{n} published'],web:['Website','{n} visits today'],wa:['WhatsApp','{n} messages'],bot:['AI bot','{n} replies'],cal:['Calendar','{n} bookings today'],bell:['Reminders','{n} sent'],sheet:['Records','{n} clients'],ticket:['QR tickets','{n} sold'],bag:['Shop','{n} orders'],chart:['Report','+{n} % this month']},Z:['Attract','Serve','Sell & measure'],hubB:'with artificial intelligence',ecoH:'Tap a tool to see what it does, or the planet to send everything at once.',ecoAll:'All your tools get the information at once and work with the same data.',ecoAllS:'So you never copy anything by hand',exm:'(sample)',ecoPast:'Before',help:{web:'Your website sends every enquiry, booking or order to the right place.',spark:'AI prepares reels and posts with your branding and sends them to you for review.',share:'What you approve goes out on time on Instagram, TikTok, YouTube and Facebook.',phone:'Here you approve content and get the important alerts.',wa:'Your customers write as usual and every message reaches the system.',bot:'Answers questions right away and passes on those that need a person.',cal:'Saves bookings from your website and WhatsApp.',bell:'Reminds each customer before their appointment.',bag:'Receives orders from your catalogue, ready to prepare.',ticket:'Sells tickets and sends each person their QR code.',sheet:'Keeps your customers and their history in one place.',chart:'Sums up messages, bookings and sales every month.'},
EV:[['Clinic (sample)','wa','cal','A patient booked a dental appointment for Friday at 10:00'],['Clinic (sample)','cal','sheet','The appointment was added to the patient record'],['Clinic (sample)','sheet','bell','WhatsApp reminder sent one day before'],['Reel factory','spark','phone','The AI finished a reel: “3 myths about braces”'],['Reel factory','phone','share','The client approved it on their phone and it went live on Instagram'],['CAEX Latin Party','web','ticket','Ticket sold and QR code sent by email'],['Online academy (sample)','web','cal','MRI module booked from Chile'],['Comunidad Hub','spark','share','Daily news published in 4 communities'],['Online shop','wa','bag','New order from the WhatsApp catalogue'],['AI bot','wa','bot','“How much is a cleaning?” Answered in 2 seconds'],['Monthly report','sheet','chart','Report ready: +38 % messages this month (sample)'],['Online academy (sample)','bot','sheet','New student registered and certificate issued']],
bK:'Try it yourself',bT:'Message the bot as if you were a customer',bS:'This is a simulation of the auto-reply RJ Studio can set up for your business: it answers prices, books appointments and shows examples. Tap an option or type anything.',bTicks:['Can reply in seconds, even outside business hours','Knows the business’s services and prices','Books appointments and records them automatically','Hands complex questions over to a person'],online:'online · replies instantly',ph:'Type a message',
bnL:'Brand and marketing',bnK:'Brand, marketing and business',bnT:'We also create your brand and plan your business',bnS:'From the logo to the numbers. See how it looks in a complete example: Marea y Leña, an invented restaurant.',bn1:'Logo and branding',bn1s:'The name and symbol of your business',bn2:'Colour palette',bn2s:'And the lettering that sets you apart',bn3:'Marketing and advertising',bn3s:'Posters, social media, menus and cards',bn4:'Business plan',bn4s:'Market study, budget and clear numbers',bnN:'30 guests a day',bnNs:'cover the costs in this example',bnB:'See the full example',bnA:'Poster, Instagram posts and menu of an example restaurant',
fK:'Featured projects',fT:'Some recent work',allP:'See all projects',
mP:'Post by ',mY:'The character of the four accounts',mK:'Social media management',mT:'We manage four communities on Instagram',mS:'RJ Studio runs the content of four accounts for Latinos in Germany. We find the news, design the posts and schedule them for each audience.',mLT:'What we do for each account',mB:'Manage my social media',mC:'See the full case (in Spanish)',mA:['News, paperwork tips and things to do for Latinos living in Leipzig.','Information and local life for Leipzig’s Venezuelan community.','News and guides for Latinos across the country.','Content for Venezuelans all over Germany.'],mL:[['news','News and guides','We choose what is useful to each community and check it at the source.'],['film','Reels','We prepare the script, voice, subtitles and cover.'],['pen','Carousels and stories','We design them in the style of each account.'],['photo','Photos','We look for real photos and avoid repeating them across accounts.'],['cal','Calendar','Every post is scheduled with its day and time.'],['check','Review','We go over scheduled posts and correct them before they go out.'],['wa','Messages','We answer common questions and flag when a person is needed.'],['chart','Metrics','We look at what worked and what to change.']],aK:'Who is behind it',aT:'Roberto J.',a1:'I buy, repair and sell. I also build websites, software and automations. So when you tell me about your business, I don’t just think about the design. I think about the messages you have to answer, the orders you prepare and the time you don’t have.',a2:'Every project is different, and I like it that way. If you have an idea, I listen, adapt to what you need and we get it going.',aB:'Tell me about your project',who:[['web','Focus','Websites and automation','I build your website, connect WhatsApp to your calendar and prepare your social media with AI. That leaves you more time for your business.'],['app','Custom software','I turn ideas into software','Have an idea and don’t know where to start? We shape it together and I build the tool it needs, from a simple app to a system for your business.'],['pin','Market analysis','Data for your business plan','I analyse who your potential customers are and which areas they live in. With that demographic and geographic data, you can better decide who to sell to and where.'],['bag','Activity','I buy and sell online','I give used and refurbished products a second life. I know how much a customer’s trust matters, because I sell too.'],['bike','Second-hand bicycles','I repair and rebuild them','I buy them, restore them and get them back on the road. I treat your project the same way: look closely, find the fault and get it working.']],
kv:[['A brand of','CAEX Groups'],['Markets','Worldwide, remotely'],['Languages','Spanish, German and English'],['Way of working','Remotely']],
pK:'Projects',pT:'RJ Studio projects',pS:'Client websites, automations, content and own apps. Each card describes the work and the project status.',
f:{all:'All',client:'For clients',own:'Own',demo:'Demos',dev:'In development',web:'Websites',auto:'Automation',app:'Apps and systems',cont:'Content and social media'},pCount:'Showing {n} of {t} projects',fL:'Filter projects',legT:'How to read the cards',leg:'“Client work”: a project for another person or business, shown with their permission. “Own project”: created by RJ Studio or Roberto. “Run by RJ Studio”: RJ Studio handles the day-to-day management. “Demo”: a simulation with sample data. The status indicates whether it is live, a preview, in development, ready or delivered; “Concept image” marks an illustration rather than a real screenshot.',st:{live:'Live',prev:'Preview',dev:'In development',per:'Personal project',del:'Delivered',done:'Complete',ready:'Ready',on:'Ready to order'},kind:{client:'Client work',own:'Own project',run:'Run by RJ Studio',demo:'Demo'},mockL:'Concept image, not a real screenshot',needL:'The need',didL:'What RJ Studio did',resL:'Result',fnote:'24/7 is the automatic WhatsApp reply. At RJ Studio, a person answers you.',hvSt:'Ready',heroCap:'Industrial supplies · flagship oil and gas project',see:'Visit website',onPC:' on desktop',onM:' on mobile',webOf:'Website of ',mockAlt:'Concept image of ',shotOf:'Screenshot of ',
sK:'Services',sT:'What RJ Studio can do for your business online',sS:'Hire a single service or combine several. Request a personalised quote.',from:'from',quote:'On request',
rK:'AI social media, step by step',rT:'Your posts go out at the scheduled time. You approve them from your phone.',seePr:'See pricing',vB:'Watch the video (44 s, in Spanish)',vT:'RJ Studio video',vC:'Close',
prK:'Quote',prT:'Request a personalised quote',prS:'Each project is quoted according to what your business needs. Choose a plan or tick the services you are interested in, and send your request.',caK:'Build your request',caT:'Tick what you need',once:'One-time',month:'Monthly',calcB:'Request a quote',lT:'Reference price list',want:'Request a quote',mo:'/mo',svc:'Service',fromC:'From',
cK:'Booking and contact',cT:'A no-obligation introductory conversation',cS:'Tell RJ Studio what you need and choose the date and time window you prefer. In this first conversation you will go through what could be done for your business and what it would cost.',tbc:'to be confirmed',tbc2:'to be confirmed',tbc3:'to be confirmed',mailL:'Email',waB:'Message on WhatsApp',mailB:'Send an email',okM:'Check it and press Send; we have not received your request yet. Choosing a date does not book an appointment: RJ Studio will reply by email to confirm the date and time.',
bkT:'Request a call',bkZ:'Time window, Venezuela time',fN:'Name',fB:'Your business (optional)',fBp:'e.g. clothing shop',fI:'Area of interest (optional)',fS:'Request a call',eDay:'Choose a preferred date.',eName:'Enter your name.',okA:'RJ Studio has your request. Nothing is booked yet: you will get an email to confirm the date and time.',okW:'WhatsApp opened with the request. Send the message so it reaches RJ Studio. This is not a booked appointment yet: the date and time will be confirmed by WhatsApp or email.',
foot:'RJ Studio is a CAEX Groups brand',fxL:['Background: soft','Background: strong','Background: off'],pause:'Pause animations',play:'Resume animations',waMsg:'Hello RJ Studio, I saw your website and would like more information.',waPlan:'Hello RJ Studio, I am interested in the plan ',waCalc:'Hello RJ Studio, I would like a personalised quote.',waBook:'Hello RJ Studio, I would like to request a call.'
}};
const P=[
{cat:['web','auto'],st:'ready',feat:1,cap:1,wide:1,img:'sum',tags:['Web','4 idiomas','Cotizaciones','Automatización'],es:['Suministros industriales','Proveedor de petróleo y gas · Proyecto insignia',['Web en inglés, español, portugués y francés','Catálogo por categoría y solicitudes de cotización (RFQ)','Portal de clientes, panel de gerencia y automatización en Google Sheets, con datos de ejemplo']],de:['Industriebedarf','Öl- und Gaszulieferer · Leitprojekt',['Website auf Englisch, Spanisch, Portugiesisch und Französisch','Katalog nach Kategorien und Angebotsanfragen (RFQ)','Kundenportal, Management-Dashboard und Automatisierung mit Google Sheets, mit Beispieldaten']],en:['Industrial supplies','Oil and gas supplier · Flagship project',['Website in English, Spanish, Portuguese and French','Catalogue by category and requests for quotation (RFQ)','Client portal, management dashboard and Google Sheets automation, with sample data']]},
{cat:['cont','web'],st:'live',feat:1,cap:1,img:'negocio',url:'negocio/',tags:['Demo','Marca','Estudio de mercado','Plan de negocio'],es:['Marca y plan de negocio','Proyecto completo de muestra para abrir un restaurante',['Identidad visual: logo, paleta de colores y letras','Diseño publicitario: cartel, redes, carta y tarjeta','Estudio de mercado con datos reales de Leipzig','Plan de negocio con simulador y presupuesto']],de:['Marke und Businessplan','Komplettes Beispielprojekt für eine Restauranteröffnung',['Visuelle Identität: Logo, Farbpalette und Schriften','Werbedesign: Plakat, Social Media, Speisekarte und Visitenkarte','Marktstudie mit echten Daten aus Leipzig','Businessplan mit Simulator und Budget']],en:['Brand and business plan','A complete sample project for opening a restaurant',['Visual identity: logo, colour palette and lettering','Advertising design: poster, social media, menu and business card','Market study with real data from Leipzig','Business plan with simulator and budget']]},
{cat:['web','auto'],st:'live',feat:1,cap:1,img:'may',url:'mayorista/',tags:['Demo','Pedidos','Instagram','Avisos'],es:['Mayorista | Pedidos y despachos','Demo interactiva para distribuidores mayoristas',['De una promoción en Instagram a la ficha del producto','Consulta de despacho por zona y solicitud con número de referencia','Bandeja de ventas con avisos al cliente simulados']],de:['Großhandel | Bestellungen und Lieferungen','Interaktive Demo für Großhändler',['Von einer Instagram-Aktion direkt zum Produkt','Lieferabfrage nach Gebiet und Anfrage mit Referenznummer','Verkaufseingang mit simulierten Kundenbenachrichtigungen']],en:['Wholesale | Orders and deliveries','Interactive demo for wholesale distributors',['From an Instagram promo straight to the product','Delivery check by area and request with a reference number','Sales inbox with simulated customer updates']]},
{cat:['web','auto'],st:'live',feat:1,cap:1,img:'salud',url:'salud/',tags:['Demo','Agenda','Recordatorios','WhatsApp'],es:['Automatización para salud','Demo interactiva para odontólogos, médicos y clínicas',['Web con citas en línea, cotizador y WhatsApp','Agenda de recepción que se llena con cada reserva','Recordatorios y confirmaciones por WhatsApp, simulados']],de:['Automatisierung für Praxen','Interaktive Demo für Zahnarztpraxen, Arztpraxen und Kliniken',['Website mit Online-Terminen, Preisrechner und WhatsApp','Empfangskalender, der sich mit jeder Buchung füllt','Erinnerungen und Bestätigungen per WhatsApp, simuliert']],en:['Healthcare automation','Interactive demo for dentists, doctors and clinics',['Website with online appointments, estimator and WhatsApp','Front desk schedule that fills with every booking','Simulated WhatsApp reminders and confirmations']]},
{cat:['web','auto'],st:'live',feat:1,cap:1,img:'rest',url:'restaurante/',tags:['Demo','Reservas','Pedidos','WhatsApp'],es:['Automatización para restaurantes','Demo interactiva para restaurantes y cafés',['Carta con fotos, filtros y platos agotados al momento','Reservas y pedidos que el restaurante acepta con un toque','Plano de mesas, cocina y mensajes de WhatsApp, simulados']],de:['Automatisierung für Restaurants','Interaktive Demo für Restaurants und Cafés',['Speisekarte mit Fotos, Filtern und sofort ausverkauften Gerichten','Reservierungen und Bestellungen, mit einem Tippen angenommen','Tischplan, Küche und WhatsApp-Nachrichten, simuliert']],en:['Restaurant automation','Interactive demo for restaurants and cafés',['Menu with photos, filters and instant sold-out dishes','Bookings and orders the restaurant accepts with one tap','Table plan, kitchen and WhatsApp messages, simulated']]},
{"cat":["web"],"st":"prev","feat":1,"cap":true,"url":"https://robertojtm2015-sys.github.io/rs-bienestar/maverly/","tags":["ES/DE","Cursos","Reservas"],"es":["Maverly Tenías","Clases y asesorías de radiología · Leipzig",["Web en español y alemán","Portada animada con un escáner de rayos X","Reserva de módulos y asesorías"]],"de":["Maverly Tenías","Radiologiekurse und Beratung · Leipzig",["Website auf Spanisch und Deutsch","Animierter Startbildschirm mit Röntgenscanner","Buchung von Modulen und Beratung"]],"en":["Maverly Tenías","Radiology classes and consultations · Leipzig",["Website in Spanish and German","Animated landing page with an X-ray scanner","Booking for modules and consultations"]],"src":"img/maverly.webp","srcM":"img/maverly-m.webp"},
{"cat":["web"],"st":"del","cap":true,"tags":["ES/DE","Video","Portafolio"],"es":["Humberto Mayz","Portafolio de técnico radiólogo · Leipzig",["Portafolio en dos idiomas con video de portada","Presentación de experiencia, formación y servicios","Información sobre preparación para la Kenntnisprüfung"]],"de":["Humberto Mayz","Portfolio eines Radiologietechnikers · Leipzig",["Zweisprachiges Portfolio mit Video auf der Startseite","Darstellung von Erfahrung, Ausbildung und Leistungen","Informationen zur Vorbereitung auf die Kenntnisprüfung"]],"en":["Humberto Mayz","Radiology technician portfolio · Leipzig",["Bilingual portfolio with a video on the home page","Experience, training and services sections","Information about preparation for the Kenntnisprüfung"]],"src":"img/humberto.webp","srcM":"img/humberto-m.webp"},
{cat:['web','app','auto'],st:'prev',img:'caex',tags:['Recommerce','Cotizador','DE/ES/EN'],es:['CAEX Recommerce','Web de recommerce para CAEX Groups · Leipzig',['Web con cotizador al instante y revisión por fotos','Tienda de equipos revisados con informe de prueba','Precios de ejemplo hasta que la tienda esté en operación']],de:['CAEX Recommerce','Recommerce-Website für CAEX Groups · Leipzig',['Website mit Sofort-Bewertung und Foto-Prüfung','Shop mit geprüften Geräten und Prüfprotokoll','Beispielpreise, bis der Shop in Betrieb ist']],en:['CAEX Recommerce','Recommerce website for CAEX Groups · Leipzig',['Website with instant valuation and photo review','Shop of tested devices with inspection reports','Sample prices until the shop is operating']]},
{cat:['web'],st:'prev',feat:1,cap:1,img:'pf',url:'portafolio/',tags:['Portafolio','3D','ES/DE/EN'],es:['Portafolio','Modelo de portafolio profesional para clientes',['Rueda 3D de proyectos que gira sola y se puede arrastrar','Fondo animado con lo que hace el negocio','Contacto que prepara la cotización por correo, en tres idiomas']],de:['Portfolio','Vorlage für ein professionelles Kundenportfolio',['3D-Projektrad, das sich selbst dreht und ziehen lässt','Animierter Hintergrund mit den Leistungen des Unternehmens','Kontakt, der die Angebotsanfrage per E-Mail vorbereitet, in drei Sprachen']],en:['Portfolio','Professional portfolio template for clients',['3D project wheel that spins on its own and can be dragged','Animated background showing what the business does','Contact form that prepares the quote request by email, in three languages']]},
{cat:['auto','cont'],st:'live',feat:1,cap:1,img:'redes',url:'redes/',tags:['Automatización','IA','Redes'],es:['Redes con avatar propio','Comunidad Hub: cuatro comunidades de Instagram, de la idea a la publicación',['Personaje propio en tres estilos: cartel, papel por capas y papel con foto real','Reels, carruseles e historias con una paleta por cuenta','Presentación interactiva: viste al avatar y hazlo hablar']],de:['Social Media mit eigenem Avatar','Comunidad Hub: vier Instagram-Communities, von der Idee bis zum Beitrag',['Eigene Figur in drei Stilen: Plakat, Papierschichten und Papier mit echtem Foto','Reels, Karussells und Storys mit eigener Farbwelt pro Account','Interaktive Präsentation (auf Spanisch): Avatar anziehen und sprechen lassen']],en:['Social media with your own avatar','Comunidad Hub: four Instagram communities, from idea to post',['Own character in three styles: poster, layered paper and paper with a real photo','Reels, carousels and stories with a palette per account','Interactive presentation (in Spanish): dress the avatar and make it talk']]},
{cat:['cont','auto'],st:'on',img:'reel',url:'redes/#reels',tags:['Reels','Noticias','IA','YouTube','TikTok','Instagram'],es:['Fábrica de reels','Noticias y temas de actualidad en video, para YouTube, TikTok e Instagram',['Noticias y guías explicadas en menos de un minuto','Guion, voz, subtítulos, música y portada','Un personaje y un estilo propios para tu canal','Disponible en español, alemán e inglés']],de:['Reel-Fabrik','Nachrichten und aktuelle Themen als Video für YouTube, TikTok und Instagram',['Nachrichten und Ratgeber, in weniger als einer Minute erklärt','Skript, Stimme, Untertitel, Musik und Titelbild','Eigene Figur und eigener Stil für deinen Kanal','Verfügbar auf Spanisch, Deutsch und Englisch']],en:['Reel factory','News and current topics on video, for YouTube, TikTok and Instagram',['News and guides explained in under a minute','Script, voice, subtitles, music and cover','Your channel gets its own character and style','Available in Spanish, German and English']]},
{cat:['app','web'],st:'dev',img:'coco',tags:['Entradas QR','Tienda','3 idiomas'],es:['CAEX Latin Party','Web y sistema propio de entradas · Leipzig',['Venta de entradas sin ticketera externa','Estética caribeña, web en tres idiomas','Tienda de ropa de la fiesta']],de:['CAEX Latin Party','Website und eigenes Ticketsystem · Leipzig',['Ticketverkauf ohne externen Anbieter','Karibisches Design, drei Sprachen','Merch-Shop zur Party']],en:['CAEX Latin Party','Website and own ticketing system · Leipzig',['Ticket sales without an external provider','Caribbean look, three languages','Party merch shop']]},
{cat:['app'],st:'dev',img:'job',tags:['App','Automatización'],es:['JobPilot','App para buscar empleo de forma inteligente',['Varios perfiles, cada uno con su cuenta','Postulaciones organizadas y con seguimiento','Búsqueda de ofertas en toda una ciudad']],de:['JobPilot','App für intelligente Jobsuche',['Mehrere Profile mit eigenem Konto','Bewerbungen organisiert und verfolgt','Jobsuche in einer ganzen Stadt']],en:['JobPilot','App for smart job searching',['Several profiles, each with its own account','Applications organised and tracked','Job search across a whole city']]},
{cat:['app'],st:'done',img:'ingeniero',tags:['App','Aprendizaje'],es:['Ingeniero','App para aprender ingeniería informática desde cero',['Animaciones paso a paso, retos, conexiones y escritura','29 lecciones y 210 ejercicios: programación, IA y automatización','Repaso que vuelve justo antes de que se te olvide']],de:['Ingeniero','App, um Informatik von Grund auf zu lernen',['Animationen Schritt für Schritt, Rätsel, Verbindungen und Schreiben','29 Lektionen und 210 Übungen: Programmieren, KI und Automatisierung','Wiederholung, kurz bevor du etwas vergisst']],en:['Ingeniero','App for learning software engineering from scratch',['Step-by-step animations, puzzles, connections and writing','29 lessons and 210 exercises: coding, AI and automation','Review that comes back just before you forget']]},
{cat:['cont'],st:'per',img:'game',tags:['Juego','8 bits'],es:['Er Patio \u2019e la Casa','Videojuego de 8 bits ambientado en Carúpano',['Un buzo y un submarino en el fondo del mar','Misiones inspiradas en Venezuela','Gráficos de 8 bits']],de:['Er Patio \u2019e la Casa','8-Bit-Videospiel, das in Carúpano spielt',['Taucher und U-Boot am Meeresgrund','Von Venezuela inspirierte Missionen','8-Bit-Grafik']],en:['Er Patio \u2019e la Casa','8-bit video game set in Carúpano',['A diver and a submarine on the seabed','Missions inspired by Venezuela','8-bit graphics']]},
{cat:['web'],st:'live',img:'rjs',cap:1,tags:['Web','3 idiomas','Accesibilidad'],es:['Sitio de RJ Studio','Este portafolio, en tres idiomas',['Web propia en español, alemán e inglés','Diseño adaptado al celular, con fuentes alojadas en el propio sitio','Agenda por solicitud con confirmación manual']],de:['Website von RJ Studio','Dieses Portfolio, in drei Sprachen',['Eigene Website auf Spanisch, Deutsch und Englisch','Für das Handy optimiert, mit selbst gehosteten Schriften','Terminanfrage mit manueller Bestätigung']],en:['RJ Studio website','This portfolio, in three languages',['Own website in Spanish, German and English','Mobile-friendly design with self-hosted fonts','Request-based booking with manual confirmation']]}
];
/* iconos de las áreas de salud, restaurantes y eventos */
Object.assign(IC,{dish:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',health:'<path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/><path d="M12 9.5v6"/><path d="M9 12.5h6"/>',party:'<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>'});
/* servicios: [icono, categoría, descripción, [[nombre, detalle, desde USD, mensual?]], [enlace, texto]?] */
const CATS={es:[
['web','Webs','Rápidas, pensadas para el celular e internet lento, en uno o dos idiomas.',[['Página simple','Una sola página con WhatsApp y mapa',1],['Web profesional','Varias secciones, diseño a medida',1],['Tienda o catálogo en línea','Productos, pedidos y pagos',1],['Portafolio profesional','Para médicos, docentes y creativos',1],['Segundo idioma','Tu web también en alemán o inglés',1]]],
['pen','Marca y personajes','Una identidad visual reconocible para tu negocio.',[['Identidad visual (branding)','Logo, paleta de colores y tipografía',1],['Diseño publicitario','Flyers, tarjetas, carteles y anuncios con tu marca',1],['Plantillas para redes','Publicaciones e historias con tu estilo',1],['Personaje para tu marca','Un personaje propio para tus publicaciones y videos',1]]],
['film','Redes y contenido con IA','Publicaciones regulares sin que tengas que pensar qué publicar.',[['Creación de cuentas','Perfil, biografía e imagen, todo listo para publicar',1],['Reels con IA','8 a 12 al mes con tu marca: noticias, consejos o productos para YouTube, TikTok e Instagram',1,1],['Diseño de publicaciones','12 publicaciones al mes',1,1],['Gestión completa','Contenido, publicación y respuestas',1,1],['Estadísticas de tus redes','Qué publicaciones funcionan mejor y qué conviene cambiar',1,1]]],
['bot','Automatización','Tareas repetitivas que se hacen de forma automática.',[['WhatsApp y bot','Respuestas automáticas y catálogo',1],['Agenda en línea y registro','Las citas se registran automáticamente',1],['Recordatorios automáticos','Aviso antes de cada cita',1],['Informe mensual','Visitas, mensajes y ventas',1,1]]],
['app','Apps y sistemas','Herramientas hechas a la medida de tu negocio.',[['App a la medida','Para celular o web, a partir de tu idea',1],['Software para tu negocio','Un sistema propio para organizar tu trabajo diario',1]]],
['grow','Marketing y crecimiento','Campañas, visibilidad en Google y soporte para que tu negocio siga avanzando.',[['Campaña de marketing','Idea, mensajes, piezas y calendario para una promoción o un lanzamiento',1],['Perfil de Google y reseñas','Para aparecer en Google Maps y en búsquedas locales',1],['Anuncios en Instagram y Facebook','Gestión de campañas; el presupuesto para anuncios se paga aparte',1,1],['Mantenimiento','Cambios, soporte y copias de seguridad',1,1],['Capacitación','Clases para usar tus herramientas, por hora',1]]],
['brief','Planes y estudios','Para empezar o crecer con la idea y los números claros. No sustituye la asesoría fiscal ni legal.',[['Plan de negocio','Qué vendes, a quién, cómo y con qué recursos, en un documento claro',1],['Estudio de mercado','Datos demográficos y geográficos: quién vive en la zona y dónde está tu público',1],['Presupuesto del negocio','Inversión inicial, gastos y precios, ordenados en una hoja',1]]],
['health','Salud','Para odontólogos, médicos y clínicas: citas en línea y una agenda ordenada.',[['Web con citas en línea','El paciente elige el tratamiento y la hora',1],['Recepción automatizada','Reservas, confirmaciones y recordatorios por WhatsApp',1]],['salud/','Ver la demo de salud']],
['dish','Restaurantes','Para restaurantes y cafés: carta con fotos, reservas y pedidos en un solo lugar.',[['Web con carta y reservas','Fotos, precios y mesas libres a la vista',1],['Pedidos en línea','Para recoger, a domicilio o en la mesa',1],['Reservas y pedidos por WhatsApp','El restaurante acepta con un toque y el cliente recibe la respuesta',1]],['restaurante/','Ver la demo de restaurante']],
['party','Eventos','Para fiestas, conciertos y talleres, desde el anuncio hasta la puerta.',[['Web del evento','Programa, lugar y venta de entradas',1],['Sistema de entradas con QR','Cada entrada se comprueba en la puerta con el celular',1],['Promoción del evento','Publicaciones, historias y videos antes de la fecha',1]]]],
de:[
['web','Websites','Schnell, mobil, auch bei langsamem Internet, ein- oder zweisprachig.',[['Einfache Seite','Eine Seite mit WhatsApp und Karte',1],['Professionelle Website','Mehrere Bereiche, individuelles Design',1],['Shop oder Katalog','Produkte, Bestellungen, Zahlungen',1],['Professionelles Portfolio','Für Ärztinnen und Ärzte, Lehrkräfte und Kreative',1],['Zweite Sprache','Deine Website auch auf Deutsch oder Englisch',1]]],
['pen','Marke und Figuren','Ein wiedererkennbares Erscheinungsbild für dein Unternehmen.',[['Visuelle Identität (Branding)','Logo, Farbpalette und Schriften',1],['Werbedesign','Flyer, Visitenkarten, Plakate und Anzeigen in deinem Stil',1],['Social-Media-Vorlagen','Beiträge und Stories in deinem Stil',1],['Eigene Markenfigur','Eine eigene Figur für deine Beiträge und Videos',1]]],
['film','Social Media mit KI','Regelmäßige Beiträge, ohne dass du dir überlegen musst, was du postest.',[['Einrichtung deiner Accounts','Profil, Bio und Bilder, startklar für den ersten Beitrag',1],['Reels mit KI','8 bis 12 pro Monat in deinem Design: Nachrichten, Tipps oder Produkte für YouTube, TikTok und Instagram',1,1],['Beitragsdesign','12 Beiträge pro Monat',1,1],['Komplettbetreuung','Inhalte, Posting und Antworten',1,1],['Social-Media-Statistiken','Welche Beiträge am besten laufen und was sich ändern sollte',1,1]]],
['bot','Automatisierung','Wiederkehrende Aufgaben laufen automatisch.',[['WhatsApp und Bot','Automatische Antworten und Katalog',1],['Online-Termine und Register','Termine werden automatisch eingetragen',1],['Automatische Erinnerungen','Hinweis vor jedem Termin',1],['Monatsbericht','Besuche, Nachrichten, Verkäufe',1,1]]],
['app','Apps und Systeme','Werkzeuge nach Maß für dein Unternehmen.',[['App nach Maß','Fürs Handy oder Web, ausgehend von deiner Idee',1],['Software für dein Unternehmen','Ein eigenes System, das deinen Arbeitsalltag ordnet',1]]],
['grow','Marketing und Wachstum','Kampagnen, Sichtbarkeit bei Google und Support, damit dein Unternehmen weiter vorankommt.',[['Marketingkampagne','Idee, Botschaften, Beiträge und Zeitplan für eine Aktion oder einen Start',1],['Google-Profil und Bewertungen','Für Google Maps und die lokale Suche',1],['Anzeigen auf Instagram und Facebook','Kampagnenbetreuung; Werbebudget separat',1,1],['Wartung','Änderungen, Support, Backups',1,1],['Schulung','Einweisung in deine Tools, pro Stunde',1]]],
['brief','Planung und Studien','Für den Start oder das Wachstum, mit klarer Idee und klaren Zahlen. Ersetzt keine Steuer- oder Rechtsberatung.',[['Businessplan','Was du verkaufst, an wen, wie und mit welchen Mitteln, in einem klaren Dokument',1],['Marktstudie','Demografische und geografische Daten: wer in der Gegend lebt und wo deine Zielgruppe ist',1],['Budget für dein Unternehmen','Startkosten, laufende Ausgaben und Preise, geordnet in einer Tabelle',1]]],
['health','Gesundheit','Für Zahnarztpraxen, Arztpraxen und Kliniken: Online-Termine und ein geordneter Kalender.',[['Website mit Online-Terminen','Patienten wählen Behandlung und Uhrzeit',1],['Automatisierter Empfang','Buchungen, Bestätigungen und Erinnerungen per WhatsApp',1]],['salud/','Zur Demo für Praxen']],
['dish','Restaurants','Für Restaurants und Cafés: Speisekarte mit Fotos, Reservierungen und Bestellungen an einem Ort.',[['Website mit Karte und Reservierung','Fotos, Preise und freie Tische auf einen Blick',1],['Online-Bestellungen','Zur Abholung, Lieferung oder am Tisch',1],['Reservierungen und Bestellungen per WhatsApp','Das Restaurant nimmt mit einem Tippen an, der Gast bekommt die Antwort',1]],['restaurante/','Zur Restaurant-Demo']],
['party','Events','Für Partys, Konzerte und Workshops, von der Ankündigung bis zum Einlass.',[['Website zum Event','Programm, Ort und Ticketverkauf',1],['Ticketsystem mit QR','Jedes Ticket wird am Einlass mit dem Handy geprüft',1],['Event-Werbung','Beiträge, Stories und Videos vor dem Termin',1]]]],
en:[
['web','Websites','Fast, mobile-first, built for slow internet, in one or two languages.',[['Simple page','One page with WhatsApp and map',1],['Professional website','Several sections, custom design',1],['Online shop or catalogue','Products, orders and payments',1],['Professional portfolio','For doctors, teachers and creatives',1],['Second language','Your website also in German or English',1]]],
['pen','Brand and characters','A recognisable visual identity for your business.',[['Visual identity (branding)','Logo, colour palette and type',1],['Advertising design','Flyers, business cards, posters and ads with your branding',1],['Social media templates','Posts and stories in your style',1],['A character for your brand','Your own character for posts and videos',1]]],
['film','AI social media and content','Regular posts without having to think about what to post.',[['Account setup','Profile, bio and images, ready for your first post',1],['AI reels','8 to 12 a month with your branding: news, tips or products for YouTube, TikTok and Instagram',1,1],['Post design','12 posts per month',1,1],['Full management','Content, posting and replies',1,1],['Social media statistics','Which posts work best and what to change',1,1]]],
['bot','Automation','Repetitive tasks that run automatically.',[['WhatsApp and bot','Automatic replies and catalogue',1],['Online booking and records','Appointments are recorded automatically',1],['Automatic reminders','A notice before each appointment',1],['Monthly report','Visits, messages and sales',1,1]]],
['app','Apps and systems','Tools tailored to your business.',[['Custom app','For phone or web, starting from your idea',1],['Software for your business','Your own system to organise daily work',1]]],
['grow','Marketing and growth','Campaigns, Google visibility and support to keep your business moving forward.',[['Marketing campaign','Idea, messages, posts and schedule for a promotion or launch',1],['Google profile and reviews','For Google Maps and local search',1],['Instagram and Facebook ads','Campaign management; ad budget is separate',1,1],['Maintenance','Changes, support and backups',1,1],['Training','Lessons on using your tools, per hour',1]]],
['brief','Planning and studies','To start or grow with a clear idea and clear numbers. Not a substitute for tax or legal advice.',[['Business plan','What you sell, to whom, how and with what resources, in one clear document',1],['Market study','Demographic and geographic data: who lives in the area and where your audience is',1],['Business budget','Start-up costs, expenses and prices, organised in one sheet',1]]],
['health','Healthcare','For dentists, doctors and clinics: online appointments and an organised schedule.',[['Website with online appointments','Patients choose the treatment and time',1],['Automated front desk','Bookings, confirmations and reminders by WhatsApp',1]],['salud/','See the healthcare demo']],
['dish','Restaurants','For restaurants and cafés: a photo menu, bookings and orders in one place.',[['Website with menu and bookings','Photos, prices and free tables at a glance',1],['Online orders','For pickup, delivery or at the table',1],['Bookings and orders by WhatsApp','The restaurant accepts with one tap and the guest gets the reply',1]],['restaurante/','See the restaurant demo']],
['party','Events','For parties, concerts and workshops, from the announcement to the door.',[['Event website','Programme, venue and ticket sales',1],['QR ticketing system','Each ticket is checked at the door with a phone',1],['Event promotion','Posts, stories and videos ahead of the date',1]]]]};
const PACKS={es:[['Arranque','Para empezar a vender en internet',1,0,['Página simple con WhatsApp y mapa','Identidad visual con logo','Perfil de Google listo']],['Crecimiento','Para tener presencia constante cada mes',1,0,['Web profesional','Agenda en línea y registro de clientes','8 a 12 reels al mes con IA','Apruebas todo desde tu celular']],['Piloto automático','Atención automatizada y seguimiento mensual',1,0,['Todo lo de Crecimiento','WhatsApp con bot de IA','Recordatorios automáticos','Informe mensual y ajustes']]],
de:[['Start','Für den Einstieg in den Online-Verkauf',1,0,['Einfache Seite mit WhatsApp und Karte','Visuelle Identität mit Logo','Google-Profil eingerichtet']],['Wachstum','Für eine regelmäßige Präsenz jeden Monat',1,0,['Professionelle Website','Online-Termine und Kundenregister','8 bis 12 KI-Reels pro Monat','Freigabe am Handy']],['Autopilot','Automatisierte Antworten und monatliche Betreuung',1,0,['Alles aus Wachstum','WhatsApp mit KI-Bot','Automatische Erinnerungen','Monatsbericht und Anpassungen']]],
en:[['Starter','To start selling online',1,0,['Simple page with WhatsApp and map','Visual identity with logo','Google profile set up']],['Growth','For a steady presence every month',1,0,['Professional website','Online booking and client records','8 to 12 AI reels per month','Approve everything from your phone']],['Autopilot','Automated replies and monthly follow-up',1,0,['Everything in Growth','WhatsApp with AI bot','Automatic reminders','Monthly report and adjustments']]]};
const FLOW={es:[['Planificación del mes','Ideas según tu negocio y tus clientes.'],['La IA crea el contenido','Reels con guion, voz, subtítulos y tu marca.'],['Apruebas en el celular','Te llega cada pieza: apruebas o pides un cambio.'],['Publicación programada','Instagram, TikTok, YouTube y Facebook, en los horarios acordados.'],['Informe y ajuste','Cada mes revisas las métricas y se ajusta el plan.']],de:[['Monatsplanung','Ideen passend zu deinem Unternehmen und deinen Kunden.'],['Die KI erstellt die Inhalte','Reels mit Skript, Stimme, Untertiteln und deinem Design.'],['Freigabe am Handy','Du bekommst jeden Beitrag und gibst ihn frei oder wünschst eine Änderung.'],['Geplante Veröffentlichung','Instagram, TikTok, YouTube und Facebook zu den vereinbarten Zeiten.'],['Bericht und Anpassung','Jeden Monat prüfst du die Kennzahlen, und der Plan wird angepasst.']],en:[['Monthly planning','Ideas based on your business and customers.'],['AI creates the content','Reels with script, voice, subtitles and your brand.'],['You approve on your phone','Every piece comes to you: approve or ask for a change.'],['Scheduled posting','Instagram, TikTok, YouTube and Facebook, at the agreed times.'],['Report and adjust','Each month you review the figures and the plan is adjusted.']]};
/* cuentas que administra RJ Studio: [clave de imágenes, color, nombre, usuario de Instagram] */
/* color, círculo y pie de cada cuenta: los del personaje (redes/personaje.js) */
const REDES=[['ll','#1F7367','Latinos en Leipzig','latinos_en_leipzig_','#F0805F'],['vl','#1F4183','Venezolanos en Leipzig','venezolanos_en_leipzig_','#F0B429'],['la','#3A5C92','Latinos en Alemania','latinos_en_alemania__','#E5BD45'],['ca','#129A8F','Chamos en Alemania','chamos_en_alemania','#FFD23F']];
const STACK=['HTML','CSS','JavaScript','Google Apps Script','GitHub Pages','WhatsApp Business','IA generativa','Claude Code','SEO','Accesibilidad'];
const TT={de:{'Estudio de mercado':'Marktstudie','Plan de negocio':'Businessplan','Pedidos':'Bestellungen','Recordatorios':'Erinnerungen','Análisis de mercado':'Marktanalyse','Noticias':'Nachrichten','Bot':'Bot','Demo':'Demo','Web':'Website','Agenda':'Termine','Registro':'Register','Animación':'Animation','Reservas':'Buchungen','Portafolio':'Portfolio','Marca':'Marke','Galería':'Galerie','Cotizador':'Preisrechner','Automatización':'Automatisierung','IA':'KI','Redes':'Social Media','Entradas QR':'QR-Tickets','Tienda':'Shop','3 idiomas':'3 Sprachen','Aprendizaje':'Lernen','Juego':'Spiel','8 bits':'8-Bit','IA generativa':'Generative KI','Accesibilidad':'Barrierefreiheit','Gestión de proyectos':'Projektmanagement'},
en:{'Estudio de mercado':'Market study','Plan de negocio':'Business plan','Pedidos':'Orders','Recordatorios':'Reminders','Análisis de mercado':'Market analysis','Noticias':'News','Web':'Website','Agenda':'Booking','Registro':'Records','Animación':'Animation','Reservas':'Bookings','Portafolio':'Portfolio','Marca':'Brand','Galería':'Gallery','Cotizador':'Quote tool','Automatización':'Automation','IA':'AI','Redes':'Social media','Entradas QR':'QR tickets','Tienda':'Shop','3 idiomas':'3 languages','Aprendizaje':'Learning','Juego':'Game','8 bits':'8-bit','IA generativa':'Generative AI','Accesibilidad':'Accessibility','Gestión de proyectos':'Project management'}};
const tt=x=>(TT[L]&&TT[L][x])||x;
/* ficha ampliada de cada proyecto (mismo orden que P): tipo, imagen conceptual, necesidad y resultado verificable */
const PX=[
{k:'client',need:{es:'Un proveedor de equipos y suministros para petróleo y gas necesitaba presentarse ante equipos de compras de varios países y recibir solicitudes de cotización completas.',de:'Ein Anbieter von Ausrüstung und Material für Öl und Gas wollte sich Einkaufsteams in mehreren Ländern präsentieren und vollständige Angebotsanfragen erhalten.',en:'An oil and gas equipment and supplies provider needed to present itself to purchasing teams in several countries and receive complete requests for quotation.'},res:{es:'Web lista, con datos de ejemplo y sin conectar todavía a las cuentas del cliente. El nombre y el enlace se publicarán cuando el cliente lo autorice.',de:'Website fertig, mit Beispieldaten und noch nicht mit den Konten des Kunden verbunden. Name und Link werden veröffentlicht, sobald der Kunde zustimmt.',en:'Website ready, with sample data and not yet connected to the client’s accounts. The name and link will be published once the client approves.'}},
{k:'demo',need:{es:'Quien quiere abrir un negocio necesita saber a quién va a vender, cuánto cuesta empezar y cómo se va a ver su marca.',de:'Wer ein Geschäft eröffnen will, muss wissen, an wen er verkauft, was der Start kostet und wie die Marke aussieht.',en:'Anyone opening a business needs to know who they will sell to, what it costs to start and how their brand will look.'},res:{es:'Demo con un restaurante ficticio. Los datos de población son reales, con su fuente; las cifras del negocio son de muestra.',de:'Demo mit einem fiktiven Restaurant. Die Bevölkerungsdaten sind echt und mit Quelle belegt, die Geschäftszahlen sind Beispiele.',en:'Demo with a fictitious restaurant. The population data is real and sourced; the business figures are samples.'}},
{k:'demo',need:{es:'Un distribuidor mayorista recibe pedidos por WhatsApp y por teléfono, y sus clientes preguntan los precios uno por uno.',de:'Ein Großhändler erhält Bestellungen per WhatsApp und Telefon, und Kunden fragen Preise einzeln ab.',en:'A wholesale distributor takes orders by WhatsApp and phone, and customers ask for prices one by one.'},res:{es:'Demo publicada con una empresa ficticia y datos de muestra; no se envía nada.',de:'Demo online mit einer fiktiven Firma und Beispieldaten; es wird nichts gesendet.',en:'Demo online with a fictitious company and sample data; nothing is sent.'}},
{k:'demo',need:{es:'Un consultorio recibe las citas por teléfono y WhatsApp, las anota a mano y avisa a cada paciente uno por uno.',de:'Eine Praxis erhält Termine per Telefon und WhatsApp, notiert sie von Hand und erinnert alle Patienten einzeln.',en:'A practice takes appointments by phone and WhatsApp, writes them down by hand and reminds each patient one by one.'},res:{es:'Demo con una clínica ficticia y datos de muestra; no se envía nada. Se adapta a tu especialidad.',de:'Demo mit einer fiktiven Praxis und Beispieldaten; es wird nichts gesendet. Anpassbar an dein Fachgebiet.',en:'Demo with a fictitious clinic and sample data; nothing is sent. It can be adapted to your specialty.'}},
{k:'demo',need:{es:'Un restaurante recibe reservas y pedidos por teléfono y WhatsApp en plena hora de servicio, y los anota en un cuaderno.',de:'Ein Restaurant erhält Reservierungen und Bestellungen per Telefon und WhatsApp mitten im Service und notiert sie von Hand.',en:'A restaurant takes bookings and orders by phone and WhatsApp in the middle of service and writes them down by hand.'},res:{es:'Demo con un restaurante ficticio y datos de muestra; no se envía nada.',de:'Demo mit einem fiktiven Restaurant und Beispieldaten; es wird nichts gesendet.',en:'Demo with a fictitious restaurant and sample data; nothing is sent.'}},
{"k":"client","need":{"es":"Presentar clases y asesorías de radiología en español y alemán, con opciones de reserva.","de":"Radiologiekurse und Beratungen auf Spanisch und Deutsch mit Buchungsmöglichkeit präsentieren.","en":"Present radiology classes and consultations in Spanish and German, with booking options."},"res":{"es":"Vista previa en línea; la página conserva avisos de borrador y contenido de muestra.","de":"Online-Vorschau; die Seite enthält weiterhin Entwurfshinweise und Beispielinhalte.","en":"Online preview; the page still includes draft notices and sample content."}},
{"k":"client","need":{"es":"Presentar la trayectoria, la formación y los servicios de un técnico radiólogo.","de":"Werdegang, Ausbildung und Leistungen eines Radiologietechnikers vorstellen.","en":"Present a radiology technician’s background, training and services."},"res":{"es":"Portafolio entregado; no tiene enlace público.","de":"Portfolio übergeben; kein öffentlicher Link.","en":"Portfolio delivered; no public link."}},
{k:'client',need:{es:'CAEX Groups necesitaba una web de recommerce en Leipzig para presentar productos de segunda mano y ofrecer una valoración clara.',de:'CAEX Groups benötigte eine Recommerce-Website in Leipzig, um gebrauchte Produkte zu präsentieren und eine klare Bewertung anzubieten.',en:'CAEX Groups needed a recommerce website in Leipzig to present second-hand products and provide clear valuations.'},res:{es:'Vista previa con productos y precios de ejemplo. Todavía no está en operación.',de:'Vorschau mit Beispielprodukten und -preisen. Noch nicht in Betrieb.',en:'Preview with sample products and prices. Not operating yet.'}},
{k:'demo',need:{es:'Profesionales y negocios que necesitan mostrar sus trabajos de forma clara y llamativa, en varios idiomas.',de:'Fachleute und Unternehmen, die ihre Arbeiten klar und auffällig in mehreren Sprachen zeigen möchten.',en:'Professionals and businesses who need to show their work clearly and strikingly, in several languages.'},res:{es:'Vista previa publicada, con proyectos de RJ Studio como contenido de ejemplo.',de:'Vorschau online, mit Projekten von RJ Studio als Beispielinhalt.',en:'Preview online, with RJ Studio projects as sample content.'}},
{k:'run',need:{es:'Mantener cuatro cuentas de comunidades latinas con publicaciones constantes y sin que se parezcan entre sí.',de:'Vier Latino-Community-Accounts regelmäßig bespielen, ohne dass sie sich gleichen.',en:'Keep four Latino community accounts posting regularly without looking alike.'},res:{es:'294 piezas publicadas entre el 14 de noviembre y el 21 de diciembre de 2026.',de:'294 veröffentlichte Beiträge zwischen dem 14. November und dem 21. Dezember 2026.',en:'294 pieces published between 14 November and 21 December 2026.'}},
{k:'own',mock:1,mockT:{es:'Montaje con piezas reales de nuestras cuentas',de:'Montage mit echten Beiträgen unserer Accounts',en:'Montage with real pieces from our accounts'},seeT:{es:'Ver reels de ejemplo',de:'Beispiel-Reels ansehen (auf Spanisch)',en:'Watch sample reels (in Spanish)'},need:{es:'Publicar noticias en video con frecuencia, sin editar cada una a mano.',de:'Regelmäßig Nachrichten als Video veröffentlichen, ohne jedes von Hand zu schneiden.',en:'Publish news videos regularly without editing each one by hand.'},res:{es:'Servicio listo. Ya lo usamos en las cuentas de Instagram que llevamos; para tu marca lo preparamos también para YouTube y TikTok.',de:'Startklar. Wir nutzen sie bereits für die Instagram-Accounts, die wir betreuen; für deine Marke auch für YouTube und TikTok.',en:'Ready to use. We already use it for the Instagram accounts we manage; for your brand we also prepare it for YouTube and TikTok.'}},
{k:'client',need:{es:'Vender entradas para una fiesta en Leipzig sin depender de una ticketera externa.',de:'Tickets für eine Party in Leipzig ohne externen Ticketanbieter verkaufen.',en:'Sell tickets for a party in Leipzig without an external ticketing service.'},res:{es:'En desarrollo.',de:'In Entwicklung.',en:'In development.'}},
{k:'own',need:{es:'Organizar en un solo lugar la búsqueda de empleo de varias personas.',de:'Die Jobsuche mehrerer Personen an einem Ort organisieren.',en:'Organise several people’s job searches in one place.'},res:{es:'En desarrollo.',de:'In Entwicklung.',en:'In development.'}},
{k:'own',need:{es:'Aprender ingeniería sin conocimientos previos, con un rato de práctica al día.',de:'Informatik ohne Vorkenntnisse lernen, mit etwas Übung am Tag.',en:'Learn engineering with no prior knowledge, with a little practice each day.'},res:{es:'Es la primera aplicación completa de RJ Studio.',de:'Die erste fertige App von RJ Studio. Inhalte auf Spanisch.',en:'RJ Studio’s first complete app. Content in Spanish.'}},
{k:'own',need:{es:'Proyecto creativo personal.',de:'Persönliches Kreativprojekt.',en:'Personal creative project.'},res:{es:'Sin publicar.',de:'Nicht veröffentlicht.',en:'Not published.'}},
{k:'own',need:{es:'Presentar los servicios de RJ Studio con información verificable.',de:'Die Leistungen von RJ Studio mit überprüfbaren Angaben vorstellen.',en:'Present RJ Studio’s services with verifiable information.'},res:{es:'Publicado.',de:'Veröffentlicht.',en:'Published.'}}
];
const BOT={es:{hi:'¡Hola! Soy el asistente de RJ Studio. ¿En qué te ayudo?',q:[['p','¿Cuánto cuesta una web?'],['c','Quiero agendar una llamada'],['r','¿Qué hacen con las redes?'],['e','Ver un ejemplo']],
a:{p:'Cada proyecto se cotiza según lo que necesita el negocio. En la sección Precios puedes solicitar una cotización personalizada.',c:'¡Claro! Esto es una simulación: elige una franja de ejemplo.',c2:'Listo ✓ Así quedaría agendada una cita en la simulación, con un recordatorio un día antes. Para pedir una llamada real, usa la sección Agenda.',r:'RJ Studio crea de 8 a 12 reels al mes con IA y con tu marca. Te llegan al celular, los apruebas y se publican a la hora programada en Instagram, TikTok, YouTube y Facebook.',e:'En la pestaña Proyectos hay ejemplos, como una web de servicios con agenda en línea.',x:'Buena pregunta. Te paso con Roberto para responderte en detalle. Mientras tanto, puedes ver los precios, las redes o agendar una llamada.',h:'¡Hola! ¿Te interesan precios, redes o agendar una llamada?'},
t:['Mañana','Tarde'],end:'Hablar con Roberto',typing:'escribiendo…'},
de:{hi:'Hallo! Ich bin der Assistent von RJ Studio. Wie kann ich helfen?',q:[['p','Was kostet eine Website?'],['c','Ich möchte ein Gespräch buchen'],['r','Was macht ihr mit Social Media?'],['e','Ein Beispiel zeigen']],
a:{p:'Jedes Projekt wird nach dem Bedarf des Unternehmens kalkuliert. Im Bereich Preise kannst du ein individuelles Angebot anfordern.',c:'Gern! Das ist eine Simulation: Wähle ein Beispiel-Zeitfenster.',c2:'Fertig ✓ So würde ein Termin in der Simulation eingetragen, mit einer Erinnerung einen Tag vorher. Für ein echtes Gespräch nutze den Bereich Termin.',r:'RJ Studio erstellt 8 bis 12 Reels pro Monat mit KI und in deinem Design. Du gibst sie am Handy frei, und sie erscheinen zur geplanten Zeit.',e:'Unter Projekte findest du Beispiele, etwa eine Dienstleistungs-Website mit Online-Terminbuchung.',x:'Gute Frage. Ich verbinde dich mit Roberto, damit er ausführlich antwortet. Inzwischen kannst du dir Preise oder Social Media ansehen oder ein Gespräch buchen.',h:'Hallo! Interessieren dich Preise, Social Media oder ein Gespräch?'},
t:['Vormittag','Nachmittag'],end:'Mit Roberto sprechen',typing:'schreibt…'},
en:{hi:'Hi! I am the RJ Studio assistant. How can I help?',q:[['p','How much is a website?'],['c','I want to book a call'],['r','What do you do with social media?'],['e','Show me an example']],
a:{p:'Each project is quoted according to what the business needs. In the Pricing section you can request a personalised quote.',c:'Sure! This is a simulation: pick a sample time window.',c2:'Done ✓ This is how an appointment would be booked in the simulation, with a reminder one day before. To request a real call, use the Booking section.',r:'RJ Studio creates 8 to 12 reels a month with AI and your branding. They arrive on your phone, you approve them, and they go out at the scheduled time on Instagram, TikTok, YouTube and Facebook.',e:'Under Projects you will find examples, such as a service business website with online booking.',x:'Good question. I will pass you to Roberto for a detailed answer. Meanwhile you can check prices, social media or book a call.',h:'Hi! Are you interested in prices, social media or booking a call?'},
t:['Morning','Afternoon'],end:'Talk to Roberto',typing:'typing…'}};

let L='es';try{const s=localStorage.getItem('rjLang');if(s==='de'||s==='es'||s==='en')L=s;else{const n=navigator.language||'';if(n.startsWith('de'))L='de';else if(n.startsWith('en'))L='en';}}catch(e){}
let F='all',DAY=null,SLOT=null;
const t=k=>T[L][k];
const LOC=()=>({es:'es',de:'de',en:'en-US'}[L]);
const wa=(m,subj)=>PHONE?'https://wa.me/'+PHONE+'?text='+encodeURIComponent(m):'mailto:'+MAIL+'?subject='+encodeURIComponent(subj||'RJ Studio')+'&body='+encodeURIComponent(m);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

function card(p,i,h){
  const [n,w,L3]=p[L],st=t('st')[p.st],x=PX[P.indexOf(p)]||{};
  const IV='?v=9',pcSrc=p.src||(p.img?`img/${p.img}.webp${IV}`:''),mobSrc=p.srcM||(p.img?`img/${p.img}-m.webp${IV}`:pcSrc);
  const vis=pcSrc?`<div class="brw"><img src="${pcSrc}" width="960" height="600" alt="${x.mock&&!x.mockT?t('mockAlt'):x.mockT?x.mockT[L]+': ':p.cap?t('shotOf'):t('webOf')}${n}${t('onPC')}" loading="lazy" decoding="async"></div><div class="mob"><img src="${mobSrc}" width="390" height="780" alt="${x.mock&&!x.mockT?t('mockAlt'):x.mockT?x.mockT[L]+': ':p.cap?t('shotOf'):t('webOf')}${n}${t('onM')}" loading="lazy" decoding="async"></div>`:`<div class="poster" style="--pc:${p.pc}">${svg(p.ic)}<b>${n}</b></div>`;
  return `<article class="card" style="animation-delay:${.05*i}s"><div class="stage${p.wide?' wide':''}">${vis}<span class="st ${p.st==='dev'?'dev':p.st==='per'?'per':''}"><i></i>${st}</span>${x.mock?`<span class="mockl">${x.mockT?x.mockT[L]:t('mockL')}</span>`:''}</div><div class="cb"><span class="kind ${x.k||''}">${t('kind')[x.k]||''}</span><h${h}>${n}</h${h}><p class="wh2">${w}</p><dl class="pinfo">${x.need?`<dt>${t('needL')}</dt><dd>${x.need[L]}</dd>`:''}<dt>${t('didL')}</dt><dd><ul>${L3.map(y=>`<li>${y}</li>`).join('')}</ul></dd>${x.res?`<dt>${t('resL')}</dt><dd>${x.res[L]}</dd>`:''}</dl><div class="tags">${p.tags.map(y=>`<span>${tt(y)}</span>`).join('')}</div>${p.url?`<a class="go" href="${p.url}" target="_blank" rel="noopener">${x.seeT?x.seeT[L]:t('see')} ${svg('arr')}</a>`:''}</div></article>`;
}
function renderProjects(){
  const kOf=p=>(PX[P.indexOf(p)]||{}).k;
  const match=(p,f)=>f==='all'||(f==='client'||f==='own'||f==='demo'?kOf(p)===f:f==='dev'?p.st==='dev':p.cat.includes(f));
  $('chips').innerHTML=Object.entries(t('f')).map(([k,v])=>{const c=P.filter(p=>match(p,k)).length;return c?`<button type="button" data-f="${k}" aria-pressed="${k===F}">${v} <span class="cn">${c}</span></button>`:'';}).join('');
  const list=P.filter(p=>match(p,F));
  $('all').innerHTML=list.map((p,i)=>card(p,i,2)).join('');
  $('pCount').textContent=t('pCount').replace('{n}',list.length).replace('{t}',P.length);
}
const allItems=()=>CATS[L].flatMap(c=>c[3].filter(x=>x[2]>0));
function render(){
  document.documentElement.lang=L;
  document.querySelectorAll('[data-i]').forEach(e=>{const v=t(e.dataset.i);if(typeof v==='string'){if(v.includes('<'))e.innerHTML=v;else e.textContent=v;}});
  document.querySelectorAll('[data-ih]').forEach(e=>e.innerHTML=t(e.dataset.ih));
  document.querySelectorAll('[data-ph]').forEach(e=>e.placeholder=t(e.dataset.ph));
  document.querySelectorAll('[data-al]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.al)));
  document.querySelectorAll('[data-alt]').forEach(e=>e.alt=t(e.dataset.alt));
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===L));
  $('still').textContent=document.body.classList.contains('still')?t('play'):t('pause');$('fxb').textContent=t('fxL')[FX];
  $('facts').innerHTML=t('facts').map(([b,s])=>`<div><b>${b}</b><span>${s}</span></div>`).join('');
  $('kv').innerHTML=t('kv').map(([b,s])=>`<div><b>${b}</b><span>${s}</span></div>`).join('');
  $('who').innerHTML=t('who').map(([ic,l,h,p])=>`<li><span class="wi">${svg(ic)}</span><div><span class="wl">${l}</span><h3>${h}</h3><p>${p}</p></div></li>`).join('');
  $('bnM').src=`img/mk-${L}.webp`;
  $('rsA').innerHTML=REDES.map(([i,c,n,u,o],k)=>`<li style="--c:${c};--o:${o}"><div class="fan"><img class="yo" src="img/redes/${i}-yo.webp" width="640" height="720" alt="${t('mY')}" loading="lazy" decoding="async">${[2,3,1].map(m=>`<img src="img/redes/${i}-${m}.webp" width="280" height="350" alt="${m===1?t('mP')+n:''}" loading="lazy" decoding="async">`).join('')}</div><div class="tx"><h3>${n}</h3><a href="https://www.instagram.com/${u}/" target="_blank" rel="noopener">@${u}</a><p>${t('mA')[k]}</p></div></li>`).join('');
  $('rsL').innerHTML=t('mL').map(([ic,b,s])=>`<li><span class="wi">${svg(ic)}</span><div><b>${b}</b><span class="d">${s}</span></div></li>`).join('');
  $('stack').innerHTML=STACK.map(x=>`<span>${tt(x)}</span>`).join('');
  $('bTicks').innerHTML=t('bTicks').map(x=>`<li>${svg('check')}<span>${x}</span></li>`).join('');
  $('feat').innerHTML=P.filter(p=>p.feat).map((p,i)=>card(p,i,3)).join('');
  renderProjects();
  renderVH();
  $('cats').innerHTML=CATS[L].map(([ic,n,d,items,go])=>`<div class="cat"><div><h2><span class="cap">${svg(ic)}</span>${n}</h2><p>${d}</p>${go?`<p><a class="catgo" href="${go[0]}">${go[1]}</a></p>`:''}</div><div class="items">${items.map(([a,b,p,m])=>`<div class="item"><b>${a}</b><span>${b}</span></div>`).join('')}</div></div>`).join('');
  $('flow5').innerHTML=FLOW[L].map(([b,s])=>`<li><b>${b}</b><span>${s}</span></li>`).join('');
  $('packs').innerHTML=PACKS[L].map(([n,d,p,m,its,b],i)=>`<div class="pack${b?' best':''}" style="animation-delay:${.06*i}s">${b?`<span class="tg">${t('best')}</span>`:''}<h2>${n}</h2><p class="pd">${d}</p><ul>${its.map(x=>`<li>${x}</li>`).join('')}</ul><button type="button" class="btn${b?'':' o'}" data-plan="${esc(n)}">${t('want')}</button></div>`).join('');
  {let i=0;$('opts').innerHTML=CATS[L].map(([ic,n,d,items],k)=>`<div class="og" role="group" aria-labelledby="og${k}"><h3 id="og${k}">${n}</h3>${items.filter(x=>x[2]>0).map(([a,b])=>`<label class="opt"><input type="checkbox" value="${i++}"><span><b>${a}</b><span>${b}</span></span></label>`).join('')}</div>`).join('');}
  {const cur=$('fI').value;$('fI').innerHTML=`<option value="">${t('fI0')}</option>`+[...PACKS[L].map(p=>p[0]),...CATS[L].map(c=>c[1])].map(x=>`<option>${x}</option>`).join('');$('fI').value=[...$('fI').options].some(o=>o.value===cur)?cur:'';}
  {const s=$('qP'),k=s.selectedIndex;s.innerHTML=`<option value="">${t('pl0')}</option>`+PACKS[L].map(p=>`<option>${p[0]}</option>`).join('');s.selectedIndex=Math.max(0,k);}
  document.querySelectorAll('.ok').forEach(x=>x.hidden=true);document.querySelectorAll('.err').forEach(x=>x.hidden=true);
  $('priv').innerHTML=PRIV[L];
  renderDays();buildEco();resetBot();
  const w=wa(t('waMsg'));$('waFab').href=w;$('waFab').hidden=!PHONE;
  $('nx').innerHTML=[API?t('nx1A'):PHONE?t('nx1W'):t('nx1M'),t('nx2'),t('nx3')].map(x=>`<li>${x}</li>`).join('');
  $('alt').innerHTML=`${t('altL')} <a href="mailto:${MAIL}">${t('mailB')}</a>`+(PHONE?` · <a href="${w}" target="_blank" rel="noopener">WhatsApp</a>`:'')+(IG?` · <a href="https://instagram.com/${IG}" target="_blank" rel="noopener">Instagram</a>`:'')+`<small>${MAIL}</small>`;
  $('sendH').textContent=API?t('sendA'):PHONE?t('sendW'):t('sendM');
}
/* ecosistema en vivo: un planeta recibe la información de una herramienta y la envía a otra */
const NODES=['web','spark','share','phone','wa','bot','cal','bell','bag','ticket','sheet','chart'];
const ZC=['#1B4D3E','#2F6285','#8A5A1F'];
const zone=k=>Math.floor(NODES.indexOf(k)/4);
const VAL={spark:3,phone:2,share:5,web:148,wa:23,bot:41,cal:6,bell:6,sheet:212,ticket:37,bag:4,chart:38};
/* tierra firme cada 4 grados de latitud (Natural Earth, dominio público), en bits por fila */
const LAND='1c00,03000,0060900,6fdc47f8,ffd68dfff8,3fc903ffff8,03f3011fffe4,01fdc04fffff40,00ffc007fffff00,003ff801ff7fff00,003ff000c66fffc00,001ff000227bffe800,0007f8000f07fffe400,0001f80007ffffff8000,0000e00007ff77ffe0000,0000610003fffe7df0000,00001c8001fff70e300000,0000060001fffe021c0000,00000038007fff810200000,0000003e003bff800200000,0000007f0001ff000040000,0000007fc001fe000243000,0000007ff000fe000100e00,0000007ff000fc000000400,0000007fc003f900001000,0000003fc003f20000fc04,0000007f0007d8000ff00,0000007c000f00003fe00,000000f0001c0000ff00,000001c000400004380,000007000000000182,00000800000000004,0000300000000000,000040000000000,00008000000000,000000000000'.split(',');
let SM=false,VW=800,VH=430,CX=400,CY=180,R=118,NW=178,NH=58,GEN=0,VIS=true;
const fmt=n=>n.toLocaleString(LOC());
const val=k=>SM?(k==='chart'?'+'+VAL[k]+' %':fmt(VAL[k])):t('N')[k][1].replace('{n}',fmt(VAL[k]));
const paused=()=>document.body.classList.contains('still')||document.hidden||!VIS;
function geo(){const w=$('eco').clientWidth;SM=w<700;
  if(SM){VW=Math.max(250,w);NW=(VW-16)/3;NH=56;R=Math.min(76,VW*.23);CX=VW/2;CY=172+R;VH=CY+R+30+NH*2+8;}
  else{VW=800;VH=502;CX=400;CY=202;R=134;NW=178;NH=58;}}
const pos=k=>{const i=NODES.indexOf(k),z=zone(k),r=i%4;
  if(SM)return [NW/2+z*(NW+8),r<2?52+r*(NH+8):CY+R+30+NH/2+(r-2)*(NH+8)];
  if(z<2){const o=r===0||r===3?16:0;return [z?VW-NW/2-1-o:NW/2+1+o,66+r*90];}
  return [NW/2+1+r*((VW-NW-2)/3),VH-NH/2-2];};
/* línea desde el borde del planeta hasta el módulo */
function route(k){const [x,y]=pos(k);let ex=x,ey=y;
  if(SM)ey+=y<CY?NH/2:-NH/2;else if(zone(k)<2)ex+=x<CX?NW/2:-NW/2;else ey-=NH/2;
  const a=Math.atan2(ey-CY,ex-CX),q=R*1.04,sx=CX+Math.cos(a)*q,sy=CY+Math.sin(a)*q;
  if(!SM&&zone(k)===2&&k!=='ticket'&&k!=='sheet'){const d=x<CX?1:-1;ex+=d*(NW/2-14);const b=Math.PI/2+d*.62;return `M${(CX+Math.cos(b)*q).toFixed(1)} ${(CY+Math.sin(b)*q).toFixed(1)}C${(CX-d*120).toFixed(1)} ${ey-22} ${(ex+d*6).toFixed(1)} ${ey-34} ${ex.toFixed(1)} ${ey.toFixed(1)}`;}
  const c=SM||zone(k)===2?[ex,(ey+sy)/2]:[(ex+sx)/2,ey];
  return `M${sx.toFixed(1)} ${sy.toFixed(1)}Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;}
let evI=0,evT,cA=0,taps=0;
const wait=(ms,fn,g=GEN)=>{let left=ms,last=null;const s=ts=>{if(g!==GEN)return;if(last!==null&&!paused())left-=Math.min(100,ts-last);last=ts;left<=0?fn():requestAnimationFrame(s);};requestAnimationFrame(s);};
const icoS=(k,x,y,s)=>`<svg class="ic" x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 24 24">${IC[k]}</svg>`;
function buildEco(){
  geo();GEN++;clearTimeout(evT);
  const N=t('N'),name=k=>SM?N[k][0].replace(/ (con|mit) (IA|KI)$/,' $2'):N[k][0];
  let s=`<svg viewBox="0 0 ${VW} ${VH.toFixed(0)}" role="group" aria-label="${t('ecoT')}">`;
  t('Z').forEach((z,i)=>{const n=SM?z.split(' ')[0]:z;const [x,y]=pos(NODES[i*4]);s+=SM?`<text class="zn" x="${x}" y="14" text-anchor="middle" style="fill:${ZC[i]}">${n}</text>`:`<text class="zn" x="${i===1?VW-NW-1:i?3:3}" y="${i===2?VH-NH-14:20}" style="fill:${ZC[i]}">${n}</text>`;});
  NODES.forEach(k=>{const d=route(k);s+=`<g class="spoke" id="s-${k}" style="--z:${ZC[zone(k)]}"><path class="ln" d="${d}"/><path class="fl" d="${d}"/></g>`;});
  if(!SM)s+='<g id="pk"></g>';
  NODES.forEach(k=>{const [x,y]=pos(k);s+=`<g class="en" id="n-${k}" data-n="${k}" role="button" tabindex="0" aria-label="${N[k][0]}. ${t('help')[k]}" style="color:${ZC[zone(k)]}" transform="translate(${(x-NW/2).toFixed(1)} ${(y-NH/2).toFixed(1)})"><rect class="bx" x=".75" y=".75" width="${NW-1.5}" height="${NH-1.5}" rx="14"/>`+
    (SM?`${icoS(k,10,8,20)}<text class="tv" x="${NW-10}" y="23" text-anchor="end" id="v-${k}">${val(k)}</text><text class="tt" x="${NW/2}" y="46" text-anchor="middle">${name(k)}</text>`
       :`<rect class="tile" x="10" y="11" width="36" height="36" rx="10"/>${icoS(k,18,19,20)}<text class="tt" x="55" y="26">${name(k)}</text><text class="tv" x="55" y="44" id="v-${k}">${val(k)}</text>`)+'</g>';});
  if(SM)s+='<g id="pk"></g>';
  s+=`</svg><canvas id="orb" aria-hidden="true"></canvas><button type="button" class="plb" id="hub"><span>${t('hub').replace(' ',L==='es'?' ':'<br>')}</span></button>`;
  $('eco').innerHTML=s;$('eco').classList.toggle('sm',SM);
  document.querySelectorAll('#eco .en .tt,#eco .en .tv').forEach(e=>{const room=e.classList.contains('tt')?(SM?NW-10:NW-62):(SM?NW-42:NW-62);if(e.getComputedTextLength()>room){e.setAttribute('textLength',room.toFixed(0));e.setAttribute('lengthAdjust','spacingAndGlyphs');}});
  $('feed').innerHTML='';evI=0;fitCard();planet(GEN);
  const E=t('EV');[E[10],E[8]].forEach(([p,,b,x])=>past(b,x,p));explain(E[0][1],E[0][2],E[0][3],E[0][0],0);
  wait(900,()=>nextEv());
}
/* explicación de lo que está pasando */
function explain(a,b,txt,proj,st){
  const N=t('N'),chip=(k,on)=>`<span class="xc${on?' on':''}" style="--z:${ZC[zone(k)]}">${svg(k)}<b>${N[k][0]}</b></span>`;
  $('xp').innerHTML=`<div class="xr" data-st="${st}">${chip(a,st===0)}<i class="xl l1"></i><span class="xg"></span><i class="xl l2"></i>${b?chip(b,st===2):''}</div><p class="xt">${txt}</p><p class="xs">${proj}</p>`;const r=$('xp').firstElementChild;if(r.scrollWidth>r.clientWidth)r.classList.add('tight');}
function about(k){const N=t('N');$('xp').innerHTML=`<div class="xr"><span class="xc on" style="--z:${ZC[zone(k)]}">${svg(k)}<b>${N[k][0]}</b></span></div><p class="xt">${t('help')[k]}</p><p class="xs">${t('N')[k][1].replace('{n}',fmt(VAL[k]))} ${t('exm')}</p>`;}
function fitCard(){const x=$('xp');x.style.minHeight='';let h=0;t('EV').forEach(([p,a,b,q])=>{explain(a,b,q,p,0);h=Math.max(h,x.offsetHeight);});NODES.forEach(k=>{about(k);h=Math.max(h,x.offsetHeight);});x.style.minHeight=h+'px';}
const stage=n=>{const r=document.querySelector('#xp .xr');if(!r||!r.dataset.st)return;r.dataset.st=n;const c=r.querySelectorAll('.xc');c[0].classList.toggle('on',n===0);c[1]&&c[1].classList.toggle('on',n===2);};
/* planeta: esfera iluminada con los continentes en puntos, que gira y late cuando pasa información */
let ORB={p:0,tx:0,ty:0,rings:[]};
const PTS=(()=>{const P=[];LAND.forEach((h,r)=>{const la=(82-4*r)*Math.PI/180,n=Math.max(6,Math.round(90*Math.cos(la)));const b=[...h].map(x=>parseInt(x,16).toString(2).padStart(4,'0')).join('');for(let i=0;i<n;i++)if(b[i]==='1'){const lo=(-180+(i+.5)*360/n)*Math.PI/180;P.push([Math.cos(la)*Math.sin(lo),Math.sin(la),Math.cos(la)*Math.cos(lo)]);}});return P;})();
function planet(g){
  const cv=$('orb'),sv=$('eco').querySelector('svg'),lb=$('hub');if(!cv||!sv)return;
  const ctx=cv.getContext('2d');let S=0,k=1,dpr=1,rot=-.75,last=0;const M=1.62;
  const draw=dt=>{const r=R*k*dpr,c=S*dpr/2,tilt=.32+ORB.ty*.25,ry=rot+ORB.tx*.35;
    const cy=Math.cos(tilt),sy=Math.sin(tilt),cr=Math.cos(ry),sr=Math.sin(ry);
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);ctx.translate(c,c);
    let q=ctx.createRadialGradient(0,0,r*.9,0,0,r*1.5);q.addColorStop(0,`rgba(70,150,115,${.34+ORB.p*.3})`);q.addColorStop(.35,'rgba(70,150,115,.12)');q.addColorStop(1,'rgba(70,150,115,0)');ctx.fillStyle=q;ctx.beginPath();ctx.arc(0,0,r*1.5,0,7);ctx.fill();
    for(const w of ORB.rings){w.t+=dt/1100;if(w.t<1){ctx.strokeStyle=w.c;ctx.globalAlpha=(1-w.t)*.55;ctx.lineWidth=2*dpr;ctx.beginPath();ctx.arc(0,0,r*(1.02+w.t*.5),0,7);ctx.stroke();ctx.globalAlpha=1;}}
    ORB.rings=ORB.rings.filter(w=>w.t<1);
    const ring=(f,A,B)=>{ctx.save();ctx.rotate(-.3);ctx.strokeStyle=f?'rgba(150,205,178,.75)':'rgba(27,77,62,.4)';ctx.lineWidth=1.3*dpr;ctx.beginPath();ctx.ellipse(0,0,r*A,r*B,0,f?0:Math.PI,f?Math.PI:Math.PI*2);ctx.stroke();
      for(let m=0;m<3;m++){const a=(ORB.a||0)+m*2.094,s=Math.sin(a);if((s>0)!==f)continue;ctx.fillStyle=ZC[m];ctx.strokeStyle='#fff';ctx.lineWidth=1.6*dpr;ctx.beginPath();ctx.arc(Math.cos(a)*r*A,s*r*B,(4.4+s)*dpr,0,7);ctx.fill();ctx.stroke();}ctx.restore();};
    ORB.a=(ORB.a||.6)+dt*.00045;
    ring(false,1.3,.46);
    q=ctx.createRadialGradient(-r*.42,-r*.48,r*.05,0,0,r*1.02);q.addColorStop(0,'#4E9C7B');q.addColorStop(.45,'#1F5C49');q.addColorStop(1,'#0C2F24');ctx.fillStyle=q;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();
    const d=r*.031;
    for(const [x,y,z] of PTS){const x1=x*cr-z*sr,z1=x*sr+z*cr,y2=y*cy-z1*sy,z2=y*sy+z1*cy;if(z2<.03)continue;
      const lit=Math.max(0,-x1*.42+y2*.5+z2*.75),e=(x1/.66)**2+(y2/.27)**2,f=e<1?.16:e<2?.16+.84*(e-1):1;
      ctx.fillStyle=`rgba(${190+lit*50|0},${232+lit*16|0},${212+lit*28|0},${((.3+lit*.62)*f).toFixed(2)})`;ctx.beginPath();ctx.arc(x1*r,-y2*r,d*(.5+z2*.55),0,7);ctx.fill();}
    q=ctx.createRadialGradient(0,0,r*.84,0,0,r);q.addColorStop(0,'rgba(170,230,200,0)');q.addColorStop(1,`rgba(170,230,200,${.3+ORB.p*.4})`);ctx.fillStyle=q;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();
    ring(true,1.3,.46);};
  ORB.place=()=>{if(!sv.clientWidth)return;k=sv.clientWidth/VW;S=R*M*2*k;dpr=Math.min(2,devicePixelRatio||1);cv.width=cv.height=Math.round(S*dpr);cv.style.width=cv.style.height=S+'px';cv.style.left=CX*k-S/2+'px';cv.style.top=CY*k-S/2+'px';
    lb.style.width=lb.style.height=R*2*k+'px';lb.style.left=CX*k+'px';lb.style.top=CY*k+'px';draw(0);};
  ORB.place();if(reduced)return;
  const loop=ts=>{if(g!==GEN)return;const dt=Math.min(50,ts-(last||ts));last=ts;if(!paused()){rot-=dt*.00011;ORB.p*=.97;draw(dt);}requestAnimationFrame(loop);};
  requestAnimationFrame(loop);
}
function pulse(c){ORB.p=1;ORB.rings.push({t:0,c},{t:-.25,c});ORB.rings.forEach(w=>{if(w.t<0)w.t=0.001;});}
/* un sobre con el icono de la herramienta recorre la línea hacia el planeta (in) o desde él (out) */
function shoot(k,dir,dur,done){
  const pk=$('pk'),sp=$('s-'+k);if(!pk||!sp)return;if(reduced){done&&done();return;}
  const P=sp.querySelector('.ln'),c=ZC[zone(k)],T=P.getTotalLength(),my=GEN;sp.classList.add('on');
  const g=document.createElementNS('http://www.w3.org/2000/svg','g');
  g.innerHTML=[1,2,3,4].map(i=>`<circle class="tr" r="${5-i*.8}" fill="${c}" opacity="${.5-i*.1}"/>`).join('')+`<g class="env" style="color:${c}"><circle r="15" fill="#fff" stroke="${c}" stroke-width="2"/>${icoS(k,-8.5,-8.5,17)}</g>`;pk.append(g);
  const tr=[...g.querySelectorAll('.tr')],env=g.querySelector('.env');let acc=0,last=null;
  const step=ts=>{if(my!==GEN)return;if(last!==null&&!paused())acc+=Math.min(60,ts-last);last=ts;const q=Math.min(1,acc/dur),e=q*q*(3-2*q),at=v=>P.getPointAtLength(T*(dir==='in'?1-v:v));
    const p=at(e);env.setAttribute('transform',`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);tr.forEach((o,i)=>{const h=at(Math.max(0,e-(i+1)*.09));o.setAttribute('cx',h.x);o.setAttribute('cy',h.y);});
    g.setAttribute('opacity',Math.min(1,q*8,(1-q)*8+.02).toFixed(2));
    if(q<1)requestAnimationFrame(step);else{g.remove();sp.classList.remove('on');done&&done();}};
  requestAnimationFrame(step);
}
const hot=(k,on)=>{const n=$('n-'+k);n&&n.classList.toggle('hot',on);};
function hit(b){VAL[b]+=b==='chart'?0:1;const v=$('v-'+b);if(v)v.textContent=val(b);hot(b,true);wait(1800,()=>hot(b,false));
  cA+=1;$('cA').textContent=cA;$('cB').textContent=fmt(Math.round(cA*1.5)/10);}
function past(b,txt,proj){const f=$('feed'),d=document.createElement('div');d.className='it';d.innerHTML=`<b style="color:${ZC[zone(b)]}">${proj}</b>${txt}`;f.prepend(d);while(f.children.length>2)f.lastChild.remove();}
/* recorrido completo de un ejemplo: sale de A, pasa por el planeta y llega a B */
function run([proj,a,b,txt],after){const my=++taps,ok=()=>my===taps;
  document.querySelectorAll('.en.hot').forEach(n=>n.classList.remove('hot'));
  explain(a,b,txt,proj,0);hot(a,true);
  shoot(a,'in',1300,()=>{hot(a,false);if(!ok())return;pulse(ZC[zone(a)]);stage(1);
    wait(450,()=>{if(!ok())return;shoot(b,'out',1300,()=>{if(!ok())return;stage(2);hit(b);wait(reduced?4500:2300,()=>{if(!ok())return;past(b,txt,proj);after&&after();});});});});}
function nextEv(){if(paused()){evT=setTimeout(nextEv,600);return;}const E=t('EV');run(E[evI++%E.length],nextEv);}
/* tocar un módulo explica qué hace; tocar el planeta envía la información a todo */
function tapNode(k){const my=++taps;document.querySelectorAll('.en.hot').forEach(n=>n.classList.remove('hot'));hot(k,true);about(k);shoot(k,'in',1100,()=>{pulse(ZC[zone(k)]);});wait(6000,()=>{if(my===taps){hot(k,false);nextEv();}});}
function burst(){const my=++taps;document.querySelectorAll('.en.hot').forEach(n=>n.classList.remove('hot'));pulse('#1B4D3E');
  $('xp').innerHTML=`<div class="xr"><span class="xg big"></span><b>${t('hub')}</b></div><p class="xt">${t('ecoAll')}</p><p class="xs">${t('ecoAllS')}</p>`;
  NODES.forEach((k,i)=>wait(i*70+10,()=>shoot(k,'out',1100,()=>{hot(k,true);wait(900,()=>hot(k,false));})));wait(6000,()=>{if(my===taps)nextEv();});}
document.addEventListener('click',e=>{const n=e.target.closest('#eco .en');if(n){tapNode(n.dataset.n);return;}if(e.target.closest('#hub'))burst();});
document.addEventListener('keydown',e=>{const n=(e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('#eco .en');if(n){e.preventDefault();tapNode(n.dataset.n);}});
document.addEventListener('pointermove',e=>{const c=$('eco');if(!c||reduced||e.pointerType==='touch')return;const r=c.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)return;ORB.tx=(e.clientX-r.left)/r.width-.5;ORB.ty=(e.clientY-r.top)/r.height-.5;},{passive:true});
if('IntersectionObserver' in window)new IntersectionObserver(es=>{VIS=es[0].isIntersecting;}).observe(document.querySelector('.eco'));
/* se recalcula solo cuando el diagrama es visible: al volver a Inicio, girar el celular o cambiar de idioma en otra sección */
let ecoW=0;
if('ResizeObserver' in window)new ResizeObserver(()=>{const w=$('eco').clientWidth;if(w===ecoW)return;ecoW=w;if(!w)return;if(w<700!==SM||(SM&&Math.abs(w-VW)>1))buildEco();else{if(ORB.place)ORB.place();fitCard();const E=t('EV');explain(E[0][1],E[0][2],E[0][3],E[0][0],0);}}).observe($('eco'));
/* bot de demostración */
function addMsg(txt,who){const m=document.createElement('div');m.className='m '+who;m.textContent=txt;$('msgs').append(m);$('msgs').scrollTop=1e5;return m;}
function botSay(txt,after){const ty=addMsg(BOT[L].typing,'t');setTimeout(()=>{ty.remove();addMsg(txt,'b');after&&after();},reduced?100:900);}
function setQR(list){$('qr').innerHTML=list.map(([k,l])=>`<button type="button" data-q="${k}">${l}</button>`).join('');$('msgs').scrollTop=1e5;}
function resetBot(){$('msgs').innerHTML='';addMsg(BOT[L].hi,'b');setQR(BOT[L].q);}
function answer(k,label){
  const B=BOT[L];if(label)addMsg(label,'u');setQR([]);
  if(k==='c'){botSay(B.a.c,()=>setQR(B.t.map(x=>['t'+x,x])));return;}
  if(k.startsWith('t')){botSay(B.a.c2,()=>setQR([['w',B.end],...B.q.filter(q=>q[0]!=='c')]));return;}
  if(k==='w'){if(PHONE)window.open(wa(t('waMsg')),'_blank','noopener');else go('contacto');setQR(B.q);return;}
  botSay(B.a[k]||B.a.x,()=>setQR([...B.q.filter(q=>q[0]!==k),['w',B.end]]));
}
$('inp').addEventListener('submit',e=>{e.preventDefault();const v=$('txt').value.trim();if(!v)return;$('txt').value='';const s=v.toLowerCase();
  const k=/prec|cost|cuánto|cuanto|preis|kost|price|much/.test(s)?'p':/cita|agend|reserv|termin|buch|book|call|appoint/.test(s)?'c':/red|reel|insta|tiktok|social/.test(s)?'r':/ejempl|beispiel|example/.test(s)?'e':/hola|buen|hallo|^hi|hello|hey/.test(s)?'h':'x';answer(k,v);});

/* agenda de llamadas: solicitud con confirmación manual (sin calendario conectado) */
const SKIP=['12-24','12-25','12-31','01-01'];const WEEKS=4;let WK=0;
const pad=n=>String(n).padStart(2,'0');
const isoOf=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const dOf=iso=>{const [y,m,d]=iso.split('-').map(Number);return new Date(y,m-1,d,12);};
function firstDay(){const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+1);return d;}
function weekStart(k){const d=firstDay();for(let i=0;i<14&&!dayOk(d);i++)d.setDate(d.getDate()+1);const wd=(d.getDay()+6)%7;d.setDate(d.getDate()-wd+7*k);return d;}
function dayOk(d){const f=firstDay();f.setHours(0,0,0,0);const lim=new Date(f);lim.setDate(lim.getDate()+7*WEEKS);if(d<f||d>=lim)return false;if(d.getDay()===0)return false;return !SKIP.includes(`${pad(d.getMonth()+1)}-${pad(d.getDate())}`);}
function tzOff(tz,date){const p=new Intl.DateTimeFormat('en-US',{timeZone:tz,timeZoneName:'longOffset'}).formatToParts(date).find(x=>x.type==='timeZoneName').value;const m=p.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/);return m?(m[1]==='-'?-1:1)*(+m[2]*60+(+m[3]||0)):0;}
function tzInfo(){const d=DAY?dOf(DAY):new Date();const diff=(tzOff('Europe/Berlin',d)-tzOff('America/Caracas',d))/60;const lbl=DAY?new Intl.DateTimeFormat(LOC(),{weekday:'long',day:'numeric',month:'long'}).format(d):t('tzToday');$('tzH').textContent=t('tzInfo').replace('{d}',lbl.charAt(0).toUpperCase()+lbl.slice(1)).replace('{n}',String(diff).replace('.',L==='en'?'.':','));}
function renderDays(){
  const s0=weekStart(WK),loc=LOC(),fw=new Intl.DateTimeFormat(loc,{weekday:'short'}),fm=new Intl.DateTimeFormat(loc,{month:'short'}),fr=new Intl.DateTimeFormat(loc,{day:'numeric',month:'long'}),fl=new Intl.DateTimeFormat(loc,{weekday:'long',day:'numeric',month:'long'});
  const days=[...Array(6)].map((_,i)=>{const d=new Date(s0);d.setDate(d.getDate()+i);return d;});
  $('wkL').textContent=fr.formatRange?fr.formatRange(days[0],days[5]):`${fr.format(days[0])} – ${fr.format(days[5])}`;
  $('days').setAttribute('role','radiogroup');$('days').setAttribute('aria-label',t('dayLg'));
  $('days').innerHTML=days.map(d=>{const iso=isoOf(d),ok=dayOk(d);return `<label class="ch${ok?'':' off'}"><input type="radio" name="day" value="${iso}"${iso===DAY?' checked':''}${ok?'':' disabled'} aria-label="${fl.format(d)}${ok?'':' – '+t('dayOff')}"><span aria-hidden="true">${fw.format(d).replace('.','')}<b>${d.getDate()}</b>${fm.format(d).replace('.','')}</span></label>`;}).join('');
  $('wkPrev').disabled=WK<=0;$('wkNext').disabled=![...Array(6)].some((_,i)=>{const d=weekStart(WK+1);d.setDate(d.getDate()+i);return dayOk(d);});
  renderSlots();tzInfo();
}
function renderSlots(){
  $('slots').setAttribute('role','radiogroup');$('slots').setAttribute('aria-label',t('slotLg'));
  $('slots').innerHTML=[['am',t('slotM')],['pm',t('slotT')]].map(([v,l])=>`<label class="ch"><input type="radio" name="slot" value="${v}"${v===SLOT?' checked':''}><span>${l}</span></label>`).join('');
}
(function(){try{const z=Intl.DateTimeFormat().resolvedOptions().timeZone||'';if(/^America\//.test(z))$('fTz').value='America/Caracas';}catch(e){}})();
$('wkPrev').addEventListener('click',()=>{if(WK>0){WK--;renderDays();}});
$('wkNext').addEventListener('click',()=>{WK++;renderDays();});
$('bookF').addEventListener('change',e=>{
  if(e.target.name==='day'){DAY=e.target.value;tzInfo();$('bErr').hidden=true;}
  if(e.target.name==='slot'){SLOT=e.target.value;$('bErr').hidden=true;}
});
const esc=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mailOk=v=>v.length<=200&&/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]{2,}$/.test(v);
/* envía una solicitud. Solo dice «enviada» si el programa de Gmail lo confirma; si no, ofrece el correo */
async function sendReq({form,ok,data,rows,intro,subj,okText}){
  const href=wa(intro+'\n\n'+rows.map(([a,b])=>`${a}: ${b}`).join('\n'),subj);
  const list=`<dl>${rows.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>`;
  const show=(h,html,bad)=>{ok.innerHTML=`<h3>${esc(h)}</h3>${html}`;ok.classList.toggle('bad',!!bad);ok.hidden=false;ok.focus();};
  if(!API){window.open(href,'_blank','noopener');show(t('okT'),`<p>${esc(t(PHONE?'okW':'okM'))}</p>${list}`+(PHONE?'':`<p><a href="${esc(href)}">${esc(t('okRe'))}</a></p><p>${esc(t('okNo'))} <a href="mailto:${MAIL}">${MAIL}</a>.</p>`));return;}
  const b=form.querySelector('[type=submit]'),l=b.querySelector('span'),k=l.dataset.i;
  if(b.disabled)return;
  b.disabled=true;l.textContent=t('sending');
  const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),25000);let done=false;
  try{const r=await fetch(API,{method:'POST',body:JSON.stringify(data),signal:ctl.signal});done=r.ok&&(await r.json()).ok===true;}catch(x){}
  clearTimeout(tm);b.disabled=false;l.textContent=t(k);
  if(done){show(t('okTA'),`<p>${esc(okText)}</p>${list}`);form.reset();return true;}
  show(t('koT'),`<p>${esc(t('koP'))}</p><p><a href="${esc(href)}">${esc(t('koB'))}</a> · <a href="mailto:${MAIL}">${MAIL}</a></p>`,true);
}
$('bookF').addEventListener('submit',async e=>{
  e.preventDefault();const err=$('bErr'),ok=$('bOk');err.hidden=true;ok.hidden=true;
  const n=$('fN').value.trim(),m=$('fE').value.trim(),w=$('fW').value.trim();
  const fail=(k,el)=>{err.textContent=t(k);err.hidden=false;if(el)el.focus();};
  if(!DAY)return fail('eDay',document.querySelector('#days input:not(:disabled)'));
  if(!SLOT)return fail('eSlot',document.querySelector('#slots input'));
  if(!n)return fail('eName',$('fN'));
  if(!mailOk(m))return fail('eE',$('fE'));
  if(w&&(!/^\+?[0-9][0-9 ()./-]{6,22}$/.test(w)||w.replace(/\D/g,'').length<7))return fail('eW',$('fW'));
  const tz=$('fTz'),tzV=tz.value,tzTxt=tz.options[tz.selectedIndex].text,fecha=new Intl.DateTimeFormat(LOC(),{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(dOf(DAY)),franja=SLOT==='am'?t('slotM'):t('slotT');
  const data={tipo:'solicitud de llamada',fecha:DAY,franja:SLOT==='am'?'mañana':'tarde',zona:tzV,nombre:n,correo:m,whatsapp:w,negocio:$('fB').value.trim(),interes:$('fI').value,mensaje:$('fM').value.trim(),idioma:L,web:$('fX').value};
  const rows=[[t('sumD'),fecha],[t('sumS'),franja],[t('sumZ'),tzTxt],[t('sumN'),n],[t('sumE'),m]].concat(w?[[t('sumW'),w]]:[],data.negocio?[[t('sumB'),data.negocio]]:[],data.interes?[[t('sumI'),data.interes]]:[],data.mensaje?[[t('sumM'),data.mensaje]]:[]);
  if(await sendReq({form:$('bookF'),ok,data,rows,intro:t('waBook'),subj:t('bkSubj'),okText:t('okA')})){DAY='';SLOT='';tz.value=tzV;renderDays();}
});
/* cotización: plan, servicios marcados y mensaje */
document.addEventListener('click',e=>{const b=e.target.closest('[data-plan]');if(!b)return;$('qP').value=b.dataset.plan;$('qErr').hidden=true;$('quoteF').scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});$('qP').focus({preventScroll:true});});
$('quoteF').addEventListener('input',()=>{$('qErr').hidden=true;});
$('quoteF').addEventListener('submit',e=>{
  e.preventDefault();const err=$('qErr'),ok=$('qOk');err.hidden=true;ok.hidden=true;
  const it=allItems(),sv=[...document.querySelectorAll('#opts input:checked')].map(i=>it[+i.value][0]).join(', '),pl=$('qP').value,ms=$('qM').value.trim(),n=$('qN').value.trim(),m=$('qE').value.trim();
  const fail=(k,el)=>{err.textContent=t(k);err.hidden=false;el.focus();};
  if(!sv&&!pl&&!ms)return fail('eSel',$('qP'));
  if(!n)return fail('eName',$('qN'));
  if(!mailOk(m))return fail('eE',$('qE'));
  const data={tipo:'solicitud de cotización',nombre:n,correo:m,plan:pl,servicios:sv,mensaje:ms,idioma:L,web:$('qX').value};
  const rows=[[t('sumN'),n],[t('sumE'),m]].concat(pl?[[t('sumPl'),pl]]:[],sv?[[t('sumSv'),sv]]:[],ms?[[t('sumM'),ms]]:[]);
  sendReq({form:$('quoteF'),ok,data,rows,intro:t('waCalc'),subj:t('qSubj'),okText:t('okQ')});
});
['fN','fE','fW'].forEach(id=>$(id).addEventListener('input',()=>{$('bErr').hidden=true;}));

const VIEWS=['inicio','proyectos','servicios','precios','contacto','privacidad'];
function go(v,push=true){
  /* enlace directo a la parte de marca y negocio: #marca */
  if(v==='marca'){go('inicio',false);requestAnimationFrame(()=>$('marca').scrollIntoView());return;}
  if(!VIEWS.includes(v))v='inicio';
  VIEWS.forEach(x=>$('v-'+x).classList.toggle('on',x===v));
  document.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-selected',b.dataset.go===v));
  if(push&&location.hash!=='#'+v)history.pushState(null,'','#'+v);
  window.scrollTo({top:0,behavior:'smooth'});
}
document.addEventListener('click',e=>{
  const q=e.target.closest('[data-q]');if(q){answer(q.dataset.q,q.textContent);return;}
  const f=e.target.closest('[data-f]');if(f){F=f.dataset.f;renderProjects();return;}
  if(e.target.closest('#toBot')){e.preventDefault();$('bot').scrollIntoView({behavior:'smooth'});return;}
  const g=e.target.closest('[data-go]');if(g){e.preventDefault();go(g.dataset.go);return;}
  const l=e.target.closest('[data-lang]');if(l){L=l.dataset.lang;try{localStorage.setItem('rjLang',L);}catch(x){}render();}
});
let FX=0;try{FX=+(localStorage.getItem('rjFx')||0)%3;}catch(e){}document.body.dataset.fx=FX;
$('fxb').addEventListener('click',()=>{FX=(FX+1)%3;document.body.dataset.fx=FX;$('fxb').textContent=t('fxL')[FX];try{localStorage.setItem('rjFx',FX);}catch(e){}});
$('still').addEventListener('click',()=>{const s=document.body.classList.toggle('still');$('still').textContent=s?t('play'):t('pause');});
document.addEventListener('visibilitychange',()=>document.body.classList.toggle('away',document.hidden));
window.addEventListener('popstate',()=>go(location.hash.slice(1),false));
render();go(location.hash.slice(1)||'inicio',false);
/* visitas: GoatCounter, sin cookies */
if(GOAT){const g=document.createElement('script');g.async=true;g.src='https://gc.zgo.at/count.js';g.dataset.goatcounter='https://'+GOAT+'.goatcounter.com/count';document.body.append(g);}

/* bandas visuales: solo capturas reales (sin imágenes conceptuales) */
function realShots(){return P.map((p,i)=>({p,i,x:PX[i]||{}})).filter(o=>!o.x.mock&&(o.p.srcM||o.p.img)).map(o=>{const m=(o.p.srcM||`img/${o.p.img}-m.webp`).match(/([^/]+?)(?:-m)?\.webp/);return {n:o.p[L][0],src:`img/t/${m[1]}.webp`,i:o.i};});}
function stripHTML(items){const one=(dup)=>items.map(o=>`<a class="vph" href="#proyectos" data-card="${o.i}"${dup?' aria-hidden="true" tabindex="-1"':''}><span data-bg="${o.src}"></span><b>${o.n}</b></a>`).join('');return `<div class="vtrack">${one(0)}${one(1)}${one(1)}</div>`;}
function lazyStrips(){
  const spans=[...document.querySelectorAll('.vph span[data-bg]')];
  const show=sp=>{if(sp.dataset.bg){sp.style.backgroundImage=`url('${sp.dataset.bg}')`;sp.removeAttribute('data-bg');}};
  if(!('IntersectionObserver' in window)){spans.forEach(show);return;}
  ['vhHero','vhP'].forEach(id=>{const el=$(id);if(!el)return;
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){show(e.target);io.unobserve(e.target);}}),{root:el,rootMargin:'0px 220px'});
    el.querySelectorAll('span[data-bg]').forEach(sp=>io.observe(sp));});
}
function renderVH(){
  const shots=realShots();
  ['vhHero','vhP'].forEach(id=>{const el=$(id);if(!el)return;el.innerHTML=stripHTML(shots);el.removeAttribute('aria-hidden');el.setAttribute('role','region');el.setAttribute('aria-label',t('stripL'));});
  lazyStrips();
  if($('vhS'))$('vhS').innerHTML=CATS[L].map(([ic,n],k)=>`<a href="#servicios" data-cat="${k}">${svg(ic)}<span>${n}</span></a>`).join('');
  const F3={es:[['pen','Elige un plan'],['check','Marca servicios'],['brief','Recibe tu cotización']],de:[['pen','Paket wählen'],['check','Leistungen markieren'],['brief','Angebot erhalten']],en:[['pen','Choose a plan'],['check','Tick services'],['brief','Get your quote']]};
  const FC={es:[['cal','Elige fecha y franja'],['share','Envía el borrador'],['check','Confirmación por correo']],de:[['cal','Datum und Zeitfenster'],['share','Entwurf senden'],['check','Bestätigung per E-Mail']],en:[['cal','Pick date and window'],['share','Send the draft'],['check','Confirmation by email']]};
  if($('vhPr'))$('vhPr').innerHTML=F3[L].map(([ic,tx])=>`<li>${svg(ic)}${tx}</li>`).join('');
  if($('vhC'))$('vhC').innerHTML=FC[L].map(([ic,tx])=>`<li>${svg(ic)}${tx}</li>`).join('');
}
document.addEventListener('click',e=>{const c=e.target.closest('[data-cat]');if(!c)return;e.preventDefault();const el=document.querySelectorAll('#cats .cat')[+c.dataset.cat];if(el)el.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});});

/* cintas: se deslizan en ambos sentidos (dedo, ratón o rueda), avanzan solas en el último sentido usado y enlazan a la ficha */
(function(){
  const strips=()=>['vhHero','vhP'].map(id=>$(id)).filter(Boolean);
  const S=new WeakMap();
  const st=el=>{let o=S.get(el);if(!o){o={hold:0,dir:1,prev:null,drag:null,moved:0,prog:false};S.set(el,o);}return o;};
  const third=el=>{const tr=el.firstElementChild;return tr?tr.scrollWidth/3:0;};
  function wrap(el){const T=third(el);if(!T)return;const o=st(el);
    if(el.scrollLeft<T*0.5){o.prog=true;el.scrollLeft+=T;o.prev=el.scrollLeft;}
    else if(el.scrollLeft>T*1.5){o.prog=true;el.scrollLeft-=T;o.prev=el.scrollLeft;}}
  strips().forEach(el=>{
    const o=st(el);
    ['pointerdown','wheel','touchstart','focusin'].forEach(ev=>el.addEventListener(ev,()=>{o.hold=Date.now()+3500;},{passive:true}));
    el.addEventListener('mouseenter',()=>{o.hold=Infinity;});el.addEventListener('mouseleave',()=>{if(!o.drag)o.hold=Date.now()+1500;});
    el.addEventListener('scroll',()=>{
      if(o.prog){o.prog=false;return;}
      const T=third(el);
      if(o.prev!==null&&Date.now()<o.hold){const d=el.scrollLeft-o.prev;if(Math.abs(d)>0.5&&Math.abs(d)<T/2)o.dir=d>0?1:-1;}
      o.prev=el.scrollLeft;wrap(el);
    },{passive:true});
    /* arrastre con el ratón en computadora */
    el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;o.drag={x:e.clientX,sl:el.scrollLeft};o.moved=0;});
    window.addEventListener('pointermove',e=>{if(!o.drag)return;const dx=e.clientX-o.drag.x;if(Math.abs(dx)>4){o.moved=1;el.classList.add('dragging');}
      if(o.moved){el.scrollLeft=o.drag.sl-dx;const T=third(el);if(el.scrollLeft<T*0.5){el.scrollLeft+=T;o.drag.sl+=T;}else if(el.scrollLeft>T*1.5){el.scrollLeft-=T;o.drag.sl-=T;}}});
    window.addEventListener('pointerup',()=>{if(!o.drag)return;o.drag=null;el.classList.remove('dragging');o.hold=Date.now()+2500;if(o.moved)setTimeout(()=>{o.moved=0;},0);});
    el.addEventListener('click',e=>{if(o.moved){e.preventDefault();e.stopPropagation();o.moved=0;}},true);
    el.addEventListener('dragstart',e=>e.preventDefault());
  });
  let last=0;
  function tick(ts){
    const dt=Math.min(50,ts-(last||ts));last=ts;
    if(!document.hidden){
      strips().forEach(el=>{
        if(!el.offsetParent)return;const o=st(el),T=third(el);if(!T)return;
        if(!o.init){o.init=1;o.prog=true;el.scrollLeft=T;o.prev=el.scrollLeft;}
        if(!reduced&&!document.body.classList.contains('still')&&o.hold<Date.now()&&!o.drag){o.prog=true;el.scrollLeft+=o.dir*dt*0.03;o.prev=el.scrollLeft;}
        wrap(el);
      });
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
document.addEventListener('click',e=>{
  const a=e.target.closest('.vph[data-card]');if(!a)return;e.preventDefault();
  const idx=+a.dataset.card;F='all';renderProjects();go('proyectos');
  setTimeout(()=>{const card=document.querySelectorAll('#all .card')[idx];if(!card)return;
    card.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});card.classList.add('hl');setTimeout(()=>card.classList.remove('hl'),2200);
    const lnk=card.querySelector('h2');if(lnk){lnk.setAttribute('tabindex','-1');lnk.focus({preventScroll:true});}},reduced?0:450);
},true);
/* video de presentación */
{const d=$('vDlg'),v=$('vRj');
$('vOpen').addEventListener('click',()=>{d.showModal();v.play().catch(()=>{});});
$('vShut').addEventListener('click',()=>d.close());
d.addEventListener('click',e=>{if(e.target===d)d.close();});
d.addEventListener('close',()=>{v.pause();v.currentTime=0;});}
