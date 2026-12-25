// Lo que cambia a menudo. Cada noticia: [fecha, código de la publicación en Instagram, título es, de, en].
// Los títulos resumen publicaciones reales de cada cuenta (revisadas el 25/12/2026). La más nueva, primero.
const NOTICIAS = {
  ll: [
    ['2026-12-21', 'DhNRvGIE86u', 'Nieve en Leipzig: quién limpia la acera y a qué hora', 'Schnee in Leipzig: wer den Gehweg räumt und wann', 'Snow in Leipzig: who clears the pavement, and when'],
    ['2026-12-18', 'DhFZCQlAB4c', 'Nochevieja en Leipzig: las reglas de los petardos', 'Silvester in Leipzig: die Regeln für Böller', 'New Year’s Eve in Leipzig: the rules on fireworks'],
    ['2026-12-17', 'DhDClqPAuXH', 'Cuándo llamar al 112, al 110 y al 116 117', 'Wann du 112, 110 oder 116 117 anrufst', 'When to call 112, 110 or 116 117'],
    ['2026-12-02', 'DgcKmCxIRia', 'El Deutschlandticket sube a 66,80 € al mes el 1 de enero de 2027', 'Das Deutschlandticket kostet ab 1. Januar 2027 66,80 € im Monat', 'The Deutschlandticket goes up to €66.80 a month on 1 January 2027'],
    ['2026-11-18', 'Df4Imm0kc1V', '¿Te mudas en Leipzig? Tienes dos semanas para registrarte', 'Umzug in Leipzig? Du hast zwei Wochen für die Anmeldung', 'Moving in Leipzig? You have two weeks to register']],
  vl: [
    ['2026-12-25', 'DhYLx4HhrVv', 'La cantata de Bach sobre una muchacha adicta al café', 'Bachs Kantate über ein kaffeesüchtiges Mädchen', 'Bach’s cantata about a girl hooked on coffee'],
    ['2026-12-23', 'DhTRooZBzpS', 'La hallaca: la historia de Venezuela dentro de una hoja', 'Die Hallaca: Venezuelas Geschichte in einem Blatt', 'The hallaca: Venezuela’s history wrapped in a leaf'],
    ['2026-12-21', 'DhOECW-piQP', 'El guácharo, el ave que se guía por el eco', 'Der Guácharo, ein Vogel, der sich per Echo orientiert', 'The guácharo, a bird that finds its way by echo'],
    ['2026-12-19', 'DhI5UaGyIHi', 'Auerbachs Keller, el sótano de Leipzig que entró en la literatura', 'Auerbachs Keller: der Leipziger Keller, der Literatur wurde', 'Auerbachs Keller, the Leipzig cellar that made it into literature'],
    ['2026-12-16', 'DhAUmDPodDY', 'Visita en Navidad: el Zoo de Leipzig abre los 365 días del año', 'Besuch zu Weihnachten: Der Zoo Leipzig hat 365 Tage im Jahr offen', 'Visitors at Christmas: Leipzig Zoo opens 365 days a year']],
  la: [
    ['2026-12-25', 'DhXoTb5gvb6', 'El árbol de Navidad más antiguo del que hay papeles no está en Alemania', 'Der älteste belegte Weihnachtsbaum steht nicht in Deutschland', 'The oldest Christmas tree on record isn’t in Germany'],
    ['2026-12-16', 'DhAcB97DhQE', 'Fin de Año: lo que dice la ley sobre los petardos', 'Silvester: was das Gesetz zu Böllern sagt', 'New Year’s Eve: what the law says about fireworks'],
    ['2026-12-15', 'Dg96GPEISdi', 'Números de emergencia para tener guardados', 'Notrufnummern, die du speichern solltest', 'Emergency numbers to keep saved'],
    ['2026-12-13', 'Dg4pEmHoNBI', 'Farmacia de guardia: qué hacer de noche o en festivo', 'Notdienst-Apotheke: was tun in der Nacht oder am Feiertag', 'Emergency pharmacies: what to do at night or on a holiday'],
    ['2026-12-01', 'DgZziIDoN8O', 'Te mudas: dos semanas para empadronarte (Anmeldung)', 'Umzug: zwei Wochen Zeit für die Anmeldung', 'Moving home: two weeks to register your address']],
  ca: [
    ['2026-12-20', 'DhKupcjoD8_', '112, 110 y 116 117: a quién llamar en cada caso', '112, 110 und 116 117: wen du wann anrufst', '112, 110 and 116 117: who to call, and when'],
    ['2026-12-18', 'DhFtESeoZJv', '¿El regalo no te gustó? Cuándo te lo cambian', 'Geschenk gefällt nicht? Wann du es umtauschen kannst', 'Didn’t like the gift? When you can exchange it'],
    ['2026-12-15', 'Dg989FjAHQ2', 'Gustavo Dudamel dirige a la Filarmónica de Berlín en abril de 2027', 'Gustavo Dudamel dirigiert im April 2027 die Berliner Philharmoniker', 'Gustavo Dudamel conducts the Berlin Philharmonic in April 2027'],
    ['2026-12-13', 'Dg4xp5rDtmh', 'Weihnachtsgeld: ¿te toca el aguinaldo?', 'Weihnachtsgeld: Bekommst du es?', 'Weihnachtsgeld: do you get a Christmas bonus?'],
    ['2026-11-18', 'Df4gpLcm-g1', 'Tu licencia de conducir en Alemania: seis meses y luego, el canje', 'Dein Führerschein in Deutschland: sechs Monate, dann umschreiben', 'Your driving licence in Germany: six months, then exchange it']],
};
// En qué ayuda cada cuenta: sale de su propia biografía y de su mensaje de bienvenida.
const AYUDA = {
  ll: { es: ['Información práctica, con fuente oficial', 'Agenda y noticias útiles de la ciudad', 'Servicios hechos por gente de la comunidad'], de: ['Praktische Infos mit offizieller Quelle', 'Termine und nützliche Nachrichten aus der Stadt', 'Angebote von Leuten aus der Community'], en: ['Practical information with an official source', 'What’s on and useful news from the city', 'Services by people from the community'] },
  vl: { es: ['Trámites, explicados por venezolanos', 'Planes gratis y formas de ahorrar', 'Historia y cultura de Venezuela y de Leipzig'], de: ['Behördengänge, erklärt von Venezolanern', 'Kostenlose Ausflüge und Spartipps', 'Geschichte und Kultur aus Venezuela und Leipzig'], en: ['Paperwork, explained by Venezuelans', 'Free plans and ways to save', 'History and culture from Venezuela and Leipzig'] },
  la: { es: ['Trámites paso a paso', 'Trabajo y vivienda', 'Vida diaria, explicada claro y con fuente'], de: ['Behördengänge Schritt für Schritt', 'Arbeit und Wohnen', 'Alltag, klar erklärt und mit Quelle'], en: ['Paperwork, step by step', 'Work and housing', 'Daily life, explained clearly and with sources'] },
  ca: { es: ['Información para vivir en Alemania', 'Noticias que nos importan a los chamos', 'Un espacio para tus aportes: escríbenos'], de: ['Infos für das Leben in Deutschland', 'Nachrichten, die uns Chamos wichtig sind', 'Platz für deine Beiträge: schreib uns'], en: ['Information for living in Germany', 'News that matters to us chamos', 'Room for your contributions: message us'] },
};
// Servicios que anuncian las cuentas de Leipzig.
const SERVICIOS = {
  es: ['Intérprete y traducción', 'Costura', 'Repostería por encargo'],
  de: ['Dolmetschen und Übersetzen', 'Näharbeiten', 'Gebäck auf Bestellung'],
  en: ['Interpreting and translation', 'Sewing', 'Baking to order'],
};
