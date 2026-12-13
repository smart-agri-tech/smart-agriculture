import type { Lang } from '@/lib/compliance';

/**
 * Texts of the home page (/). English is the source; CA and ES follow it key for key (src/i18n/landing.test.ts).
 * Numbers come from the SATECH investor deck (SA.TECH financial plan and assumptions v3); regulation
 * numbers and product names are never translated.
 */
const en = {
  brand: 'SATECH',
  nav: { problem: 'Problem', how: 'How it works', impact: 'Impact', pilot: 'Pilot', team: 'Team', contact: 'Contact' },
  checkBtn: 'Check my farm',
  login: 'Log in',
  hero: {
    eyebrow: 'SATECH · Smart Agriculture',
    h1: 'Farm records from a voice note.',
    sub: 'We help agricultural cooperatives collect farm records through voice notes and photos.',
    cta1: 'Check my farm',
    cta2: 'Try the pilot',
  },
  problem: {
    eyebrow: '01 · Why now',
    h2: 'Your tax return: once a year, pre-filled. A farm logbook: 28 times per crop, blank.',
    stats: [
      { n: '28 h', t: 'of paperwork a year on a farm with three fruit crops: 84 records × ~20 min, farmer plus agronomist.' },
      { n: '€300–3,000', t: 'fine for a defective record (Ley 43/2002, minor infractions).' },
    ],
    deadlineN: (days: number) => (days > 0 ? `${days} days` : 'In force'),
    deadlineT: 'until 1 January 2027, when every pesticide treatment must be recorded electronically (RD 1039/2025).',
    note: '3 minutes to type a record. ~20 minutes to actually log it. 28 records per crop: MAPA cost model "Frutales, Segrià, Lleida"; three crops is an example. 20 min per record: SATECH estimate.',
  },
  how: {
    eyebrow: '02 · How it works',
    h2: 'Speak. Check. Sign. Export.',
    steps: [
      { h: 'Speak', p: 'The farmer sends a voice note in Catalan or Spanish, or a photo, on Telegram.' },
      { h: 'Check', p: 'We draft the record and flag gaps and dose limits. The farmer confirms on a card.' },
      { h: 'Sign', p: 'The cooperative agronomist reviews and approves, or sends it back with a reason.' },
      { h: 'Export', p: 'A logbook-ready report, filed by the cooperative.' },
    ],
    langs: 'Catalan · Spanish · English · Russian',
    note: 'Working prototype (TRL 3–4). Export is built during the pilots; direct integrations from Year 2.',
  },
  impact: {
    eyebrow: '03 · Impact',
    h2: 'Time back, and a voice for every farmer',
    stats: [
      { n: '28 → 6 h', h: 'Paperwork per farm a year', t: 'Farmer ~13 h → ~1 h. Agronomist ~15 h → ~5 h.' },
      { n: '41%', h: 'Digital inclusion', t: 'of Spanish farm managers are 65+ (INE, Censo Agrario 2020). Voice in Catalan or Spanish instead of portals.' },
      { n: '100%', h: 'Traceable treatments', t: 'Our target: every treatment checked against limits before it is signed.' },
    ],
    coop: 'For a 25-farm cooperative: 250 agronomist hours back, about €5,600 a year, for €3,000 in licences.',
    note: 'Targets, not measured impact. Hours assume a farm with three fruit crops; agronomist cost of €22.5/h assumed.',
  },
  rules: {
    eyebrow: '04 · What farms must report',
    h2: 'What farms must report, and when',
    cols: ['Starts', 'Document', 'What', 'Who', 'Deadline'],
    rows: [
      ['In force', 'DUN', 'Crops per plot, aid', 'Aid claimants', '15 May (changes 31 May)'],
      ['Jan 2026', 'Fertiliser log · RD 1051/2022', 'Each application', 'Commercial farms', '≤ 1 month'],
      ['Jan / Sep 2026', 'Plan de abonado · RD 934/2025', 'Nutrient plan', 'Not dry plots < 10 ha', 'Before sowing'],
      ['Jan 2027', 'Pesticide e-record · RD 1039/2025', 'Each treatment', 'All professional users', '≤ 1 month'],
      ['Next CAP', 'CUE logbook · RD 1054/2022', 'Full logbook', 'Thresholds not official', 'Not set'],
    ],
    note: 'RD 1051/2022 (mod. RD 934/2025), RD 1039/2025, RD 34/2025; Gencat DUN 2026. CUE is voluntary until the next CAP.',
  },
  check: {
    eyebrow: '05 · Free check',
    h2: 'Does your farm comply?',
    p: 'Answer a few questions about your farm and get the documents and dates that apply to you, with a calendar file you can save.',
    btn: 'Take the 3-minute check',
  },
  pilot: {
    eyebrow: '06 · Pilot and pricing',
    h2: 'Try the pilot',
    p: 'We are starting with cooperatives whose agronomists keep the logbook. Next: two cooperative pilots, target February 2027, up to 50 farms.',
    plans: [
      { n: '€750', h: 'Paid pilot', t: '3 months, up to 30 farms. The pilot fee is credited to the licence.' },
      { n: '€120', h: 'Per farm / year', t: 'Licence through the cooperative.' },
      { n: '€150', h: 'Individual farmer', t: 'Direct subscription.' },
    ],
    cta: 'Join the pilot',
    cta2: 'Or write to us',
    note: 'Planned pricing, excluding VAT; to be agreed per cooperative.',
  },
  team: {
    eyebrow: '07 · Team',
    h2: 'Our team',
    people: [
      { name: 'Katerina A', role: 'Product & strategy', t: '40+ market studies in 12 regions; product strategy and go-to-market.' },
      { name: 'Maria Y', role: 'Operations & sustainability', t: '15+ years in operations and supply chain, 10+ at Schneider Electric.' },
      { name: 'Peter V', role: 'AI systems & architecture', t: '15+ years in IT infrastructure and DevOps; ex-Gentoo Linux developer.' },
      { name: 'Tur C', role: 'Business & partnerships', t: 'Six years in full-stack and DevOps; speaks Spanish and Catalan.' },
    ],
  },
  contact: {
    eyebrow: '08 · Contact',
    h2: 'Talk to us',
    p: 'Questions about the pilot, pricing or a cooperative partnership? We answer in Catalan, Spanish or English.',
    email: 'ea@smart-agriculture.tech',
    funding: "Subvencionat pel Departament d'Empresa (Programa Primer) i amb el cofinançament del Fons Social Europeu Plus",
    programme: 'Impuls AgriTech 2026 beneficiary',
  },
  form: {
    firstName: 'First name', lastName: 'Last name', email: 'Email', message: 'Message',
    firstNamePh: 'Jane', lastNamePh: 'Smith', emailPh: 'jane@example.com', messagePh: 'Write your message here',
    send: 'Send message', sending: 'Sending...', sent: 'Message sent!', sentP: "We'll get back to you soon.", failed: 'Something went wrong',
  },
};

export type LandingTexts = typeof en;

const ca: LandingTexts = {
  brand: 'SATECH',
  nav: { problem: 'Problema', how: 'Com funciona', impact: 'Impacte', pilot: 'Pilot', team: 'Equip', contact: 'Contacte' },
  checkBtn: 'Comprova',
  login: 'Inicia sessió',
  hero: {
    eyebrow: 'SATECH · Smart Agriculture',
    h1: 'El quadern de camp a partir d\'una nota de veu.',
    sub: 'Ajudem les cooperatives agràries a recollir els registres de l\'explotació amb notes de veu i fotos.',
    cta1: 'Comprova la meva explotació',
    cta2: 'Prova el pilot',
  },
  problem: {
    eyebrow: '01 · Per què ara',
    h2: 'La declaració de la renda: un cop l\'any, ja emplenada. El quadern de l\'explotació: 28 cops per cultiu, en blanc.',
    stats: [
      { n: '28 h', t: 'de paperassa a l\'any en una explotació amb tres cultius fruiters: 84 registres × ~20 min, pagès i tècnic.' },
      { n: '300–3.000 €', t: 'de multa per un registre defectuós (Ley 43/2002, infraccions lleus).' },
    ],
    deadlineN: (days: number) => (days > 0 ? `${days} dies` : 'En vigor'),
    deadlineT: 'fins a l\'1 de gener de 2027, quan cada tractament fitosanitari s\'haurà de registrar electrònicament (RD 1039/2025).',
    note: '3 minuts per escriure un registre. ~20 minuts per registrar-lo de debò. 28 registres per cultiu: model de costos del MAPA «Frutales, Segrià, Lleida»; tres cultius és un exemple. 20 min per registre: estimació de SATECH.',
  },
  how: {
    eyebrow: '02 · Com funciona',
    h2: 'Parla. Revisa. Signa. Exporta.',
    steps: [
      { h: 'Parla', p: 'El pagès envia una nota de veu en català o castellà, o una foto, per Telegram.' },
      { h: 'Revisa', p: 'Preparem el registre i avisem de dades que falten i de límits de dosi. El pagès el confirma en una fitxa.' },
      { h: 'Signa', p: 'El tècnic de la cooperativa el revisa i l\'aprova, o el retorna amb un motiu.' },
      { h: 'Exporta', p: 'Un informe a punt per al quadern, presentat per la cooperativa.' },
    ],
    langs: 'Català · Castellà · Anglès · Rus',
    note: 'Prototip funcional (TRL 3–4). L\'exportació es desenvolupa durant els pilots; integracions directes a partir de l\'any 2.',
  },
  impact: {
    eyebrow: '03 · Impacte',
    h2: 'Temps recuperat i una veu per a cada pagès',
    stats: [
      { n: '28 → 6 h', h: 'Paperassa per explotació i any', t: 'Pagès ~13 h → ~1 h. Tècnic ~15 h → ~5 h.' },
      { n: '41%', h: 'Inclusió digital', t: 'dels caps d\'explotació espanyols tenen 65 anys o més (INE, Censo Agrario 2020). Veu en català o castellà en lloc de portals.' },
      { n: '100%', h: 'Tractaments traçables', t: 'El nostre objectiu: cada tractament comprovat respecte als límits abans de signar-lo.' },
    ],
    coop: 'Per a una cooperativa de 25 explotacions: 250 hores de tècnic recuperades, uns 5.600 € l\'any, per 3.000 € en llicències.',
    note: 'Objectius, no impacte mesurat. Les hores suposen una explotació amb tres cultius fruiters; es suposa un cost del tècnic de 22,5 €/h.',
  },
  rules: {
    eyebrow: '04 · Què ha de declarar una explotació',
    h2: 'Què ha de declarar una explotació, i quan',
    cols: ['Comença', 'Document', 'Què', 'Qui', 'Termini'],
    rows: [
      ['En vigor', 'DUN', 'Cultius per parcel·la, ajuts', 'Sol·licitants d\'ajuts', '15 de maig (canvis 31 de maig)'],
      ['Gen 2026', 'Registre d\'abonament · RD 1051/2022', 'Cada aplicació', 'Explotacions comercials', '≤ 1 mes'],
      ['Gen / Set 2026', 'Plan de abonado · RD 934/2025', 'Pla de fertilització', 'No secà < 10 ha', 'Abans de sembrar'],
      ['Gen 2027', 'Registre electrònic de fitosanitaris · RD 1039/2025', 'Cada tractament', 'Tots els usuaris professionals', '≤ 1 mes'],
      ['Pròxima PAC', 'Quadern CUE · RD 1054/2022', 'Quadern complet', 'Llindars no oficials', 'Sense fixar'],
    ],
    note: 'RD 1051/2022 (mod. RD 934/2025), RD 1039/2025, RD 34/2025; Gencat DUN 2026. El CUE és voluntari fins a la pròxima PAC.',
  },
  check: {
    eyebrow: '05 · Comprovació gratuïta',
    h2: 'La teva explotació compleix?',
    p: 'Respon unes quantes preguntes sobre la teva explotació i obtén els documents i les dates que t\'afecten, amb un fitxer de calendari que pots desar.',
    btn: 'Fes la comprovació de 3 minuts',
  },
  pilot: {
    eyebrow: '06 · Pilot i preus',
    h2: 'Prova el pilot',
    p: 'Comencem amb cooperatives els tècnics de les quals porten el quadern. Següent pas: dos pilots amb cooperatives, objectiu febrer de 2027, fins a 50 explotacions.',
    plans: [
      { n: '750 €', h: 'Pilot de pagament', t: '3 mesos, fins a 30 explotacions. La quota del pilot es descompta de la llicència.' },
      { n: '120 €', h: 'Per explotació i any', t: 'Llicència a través de la cooperativa.' },
      { n: '150 €', h: 'Pagès individual', t: 'Subscripció directa.' },
    ],
    cta: 'Uneix-te al pilot',
    cta2: 'O escriu-nos',
    note: 'Preus previstos, sense IVA; a acordar amb cada cooperativa.',
  },
  team: {
    eyebrow: '07 · Equip',
    h2: 'El nostre equip',
    people: [
      { name: 'Katerina A', role: 'Producte i estratègia', t: 'Més de 40 estudis de mercat en 12 regions; estratègia de producte i sortida al mercat.' },
      { name: 'Maria Y', role: 'Operacions i sostenibilitat', t: 'Més de 15 anys en operacions i cadena de subministrament, més de 10 a Schneider Electric.' },
      { name: 'Peter V', role: 'Sistemes d\'IA i arquitectura', t: 'Més de 15 anys en infraestructura TI i DevOps; ex-desenvolupador de Gentoo Linux.' },
      { name: 'Tur C', role: 'Negoci i col·laboracions', t: 'Sis anys en full-stack i DevOps; parla castellà i català.' },
    ],
  },
  contact: {
    eyebrow: '08 · Contacte',
    h2: 'Parla amb nosaltres',
    p: 'Preguntes sobre el pilot, els preus o una col·laboració amb la teva cooperativa? Responem en català, castellà o anglès.',
    email: 'ea@smart-agriculture.tech',
    funding: en.contact.funding,
    programme: 'Beneficiària d\'Impuls AgriTech 2026',
  },
  form: {
    firstName: 'Nom', lastName: 'Cognoms', email: 'Correu electrònic', message: 'Missatge',
    firstNamePh: 'Joan', lastNamePh: 'Garcia', emailPh: 'joan@exemple.com', messagePh: 'Escriu aquí el teu missatge',
    send: 'Envia el missatge', sending: 'Enviant...', sent: 'Missatge enviat!', sentP: 'Et respondrem aviat.', failed: 'Alguna cosa ha anat malament',
  },
};

const es: LandingTexts = {
  brand: 'SATECH',
  nav: { problem: 'Problema', how: 'Cómo funciona', impact: 'Impacto', pilot: 'Piloto', team: 'Equipo', contact: 'Contacto' },
  checkBtn: 'Comprueba',
  login: 'Iniciar sesión',
  hero: {
    eyebrow: 'SATECH · Smart Agriculture',
    h1: 'El cuaderno de campo a partir de una nota de voz.',
    sub: 'Ayudamos a las cooperativas agrarias a recoger los registros de la explotación con notas de voz y fotos.',
    cta1: 'Comprueba mi explotación',
    cta2: 'Prueba el piloto',
  },
  problem: {
    eyebrow: '01 · Por qué ahora',
    h2: 'Tu declaración de la renta: una vez al año, ya rellenada. El cuaderno de la explotación: 28 veces por cultivo, en blanco.',
    stats: [
      { n: '28 h', t: 'de papeleo al año en una explotación con tres cultivos frutales: 84 registros × ~20 min, agricultor y técnico.' },
      { n: '300–3.000 €', t: 'de multa por un registro defectuoso (Ley 43/2002, infracciones leves).' },
    ],
    deadlineN: (days: number) => (days > 0 ? `${days} días` : 'En vigor'),
    deadlineT: 'hasta el 1 de enero de 2027, cuando cada tratamiento fitosanitario deberá registrarse electrónicamente (RD 1039/2025).',
    note: '3 minutos para escribir un registro. ~20 minutos para registrarlo de verdad. 28 registros por cultivo: modelo de costes del MAPA «Frutales, Segrià, Lleida»; tres cultivos es un ejemplo. 20 min por registro: estimación de SATECH.',
  },
  how: {
    eyebrow: '02 · Cómo funciona',
    h2: 'Habla. Revisa. Firma. Exporta.',
    steps: [
      { h: 'Habla', p: 'El agricultor envía una nota de voz en catalán o castellano, o una foto, por Telegram.' },
      { h: 'Revisa', p: 'Preparamos el registro y avisamos de datos que faltan y de límites de dosis. El agricultor lo confirma en una ficha.' },
      { h: 'Firma', p: 'El técnico de la cooperativa lo revisa y lo aprueba, o lo devuelve con un motivo.' },
      { h: 'Exporta', p: 'Un informe listo para el cuaderno, presentado por la cooperativa.' },
    ],
    langs: 'Catalán · Castellano · Inglés · Ruso',
    note: 'Prototipo funcional (TRL 3–4). La exportación se desarrolla durante los pilotos; integraciones directas a partir del año 2.',
  },
  impact: {
    eyebrow: '03 · Impacto',
    h2: 'Tiempo recuperado y una voz para cada agricultor',
    stats: [
      { n: '28 → 6 h', h: 'Papeleo por explotación y año', t: 'Agricultor ~13 h → ~1 h. Técnico ~15 h → ~5 h.' },
      { n: '41%', h: 'Inclusión digital', t: 'de los jefes de explotación españoles tienen 65 años o más (INE, Censo Agrario 2020). Voz en catalán o castellano en lugar de portales.' },
      { n: '100%', h: 'Tratamientos trazables', t: 'Nuestro objetivo: cada tratamiento comprobado frente a los límites antes de firmarlo.' },
    ],
    coop: 'Para una cooperativa de 25 explotaciones: 250 horas de técnico recuperadas, unos 5.600 € al año, por 3.000 € en licencias.',
    note: 'Objetivos, no impacto medido. Las horas suponen una explotación con tres cultivos frutales; se supone un coste del técnico de 22,5 €/h.',
  },
  rules: {
    eyebrow: '04 · Qué debe declarar una explotación',
    h2: 'Qué debe declarar una explotación, y cuándo',
    cols: ['Empieza', 'Documento', 'Qué', 'Quién', 'Plazo'],
    rows: [
      ['En vigor', 'DUN', 'Cultivos por parcela, ayudas', 'Solicitantes de ayudas', '15 de mayo (cambios 31 de mayo)'],
      ['Ene 2026', 'Registro de abonado · RD 1051/2022', 'Cada aplicación', 'Explotaciones comerciales', '≤ 1 mes'],
      ['Ene / Sep 2026', 'Plan de abonado · RD 934/2025', 'Plan de fertilización', 'No secano < 10 ha', 'Antes de sembrar'],
      ['Ene 2027', 'Registro electrónico de fitosanitarios · RD 1039/2025', 'Cada tratamiento', 'Todos los usuarios profesionales', '≤ 1 mes'],
      ['Próxima PAC', 'Cuaderno CUE · RD 1054/2022', 'Cuaderno completo', 'Umbrales no oficiales', 'Sin fijar'],
    ],
    note: 'RD 1051/2022 (mod. RD 934/2025), RD 1039/2025, RD 34/2025; Gencat DUN 2026. El CUE es voluntario hasta la próxima PAC.',
  },
  check: {
    eyebrow: '05 · Comprobación gratuita',
    h2: '¿Cumple tu explotación?',
    p: 'Responde unas preguntas sobre tu explotación y obtén los documentos y las fechas que te afectan, con un archivo de calendario que puedes guardar.',
    btn: 'Haz la comprobación de 3 minutos',
  },
  pilot: {
    eyebrow: '06 · Piloto y precios',
    h2: 'Prueba el piloto',
    p: 'Empezamos con cooperativas cuyos técnicos llevan el cuaderno. Siguiente paso: dos pilotos con cooperativas, objetivo febrero de 2027, hasta 50 explotaciones.',
    plans: [
      { n: '750 €', h: 'Piloto de pago', t: '3 meses, hasta 30 explotaciones. La cuota del piloto se descuenta de la licencia.' },
      { n: '120 €', h: 'Por explotación y año', t: 'Licencia a través de la cooperativa.' },
      { n: '150 €', h: 'Agricultor individual', t: 'Suscripción directa.' },
    ],
    cta: 'Únete al piloto',
    cta2: 'O escríbenos',
    note: 'Precios previstos, sin IVA; a acordar con cada cooperativa.',
  },
  team: {
    eyebrow: '07 · Equipo',
    h2: 'Nuestro equipo',
    people: [
      { name: 'Katerina A', role: 'Producto y estrategia', t: 'Más de 40 estudios de mercado en 12 regiones; estrategia de producto y salida al mercado.' },
      { name: 'Maria Y', role: 'Operaciones y sostenibilidad', t: 'Más de 15 años en operaciones y cadena de suministro, más de 10 en Schneider Electric.' },
      { name: 'Peter V', role: 'Sistemas de IA y arquitectura', t: 'Más de 15 años en infraestructura TI y DevOps; exdesarrollador de Gentoo Linux.' },
      { name: 'Tur C', role: 'Negocio y alianzas', t: 'Seis años en full-stack y DevOps; habla castellano y catalán.' },
    ],
  },
  contact: {
    eyebrow: '08 · Contacto',
    h2: 'Habla con nosotros',
    p: '¿Preguntas sobre el piloto, los precios o una colaboración con tu cooperativa? Respondemos en catalán, castellano o inglés.',
    email: 'ea@smart-agriculture.tech',
    funding: en.contact.funding,
    programme: 'Beneficiaria de Impuls AgriTech 2026',
  },
  form: {
    firstName: 'Nombre', lastName: 'Apellidos', email: 'Correo electrónico', message: 'Mensaje',
    firstNamePh: 'Juan', lastNamePh: 'García', emailPh: 'juan@ejemplo.com', messagePh: 'Escribe aquí tu mensaje',
    send: 'Enviar mensaje', sending: 'Enviando...', sent: '¡Mensaje enviado!', sentP: 'Te responderemos pronto.', failed: 'Algo ha salido mal',
  },
};

export const LANDING: Record<Lang, LandingTexts> = { en, ca, es };
