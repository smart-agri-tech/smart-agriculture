import type { Lang } from '@/lib/compliance';

/** Texts of the Field Log product page (/field-log). */
const en = {
  navHow: 'How it works', navSafe: 'Safety', login: 'Agronomist login',
  eyebrow: 'Smart Agriculture · Field Log',
  h1: 'Farmers talk, the field log fills itself.',
  sub: 'A voice note on Telegram becomes a confirmed field record, in the language the farmer speaks.',
  cta1: 'Try the bot on Telegram', cta2: 'See how it works',
  card: {
    tagline: 'VOICE NOTE · ES', tag: 'Live', dur: '0:04', quote: 'Catorce kilos de cobre en los almendros, toda la parcela.',
    fields: [['Parcel', 'P5 · Almond'], ['Product', 'Copper 50% WP'], ['Quantity', '14 kg']], done: 'Field record confirmed',
  },
  probH: 'Nobody types in the field', probIntro: 'Hands are busy, phones stay in pockets, and the paperwork piles up.',
  problems: [
    { h: 'Hands busy', p: 'Gloves on, engine running. Logs get written weeks later, from memory.' },
    { h: '4 languages', p: 'Catalan, Spanish, Russian and English on one crew. One official record.' },
    { h: 'Deadline', p: 'From 1 January 2027 the phytosanitary register must be kept electronically.', src: 'Source: FEGA note of 6 Nov 2025' },
  ],
  howH: 'Say it. Check it. Done.',
  steps: [
    { h: 'Say it', p: 'Send a voice note on Telegram, in English, Russian, Catalan or Spanish.' },
    { h: 'Check it', p: 'Get a card and a voice reply in your language. One tap to confirm.' },
    { h: 'Done', p: 'An official record in Catalan and English, linked to your parcel. Excel on request.' },
  ],
  expH: 'The expert teaches the machine',
  exp: "The record said 40. The agronomist fixes it once, with a reason: 'she said catorce'. That fix becomes an example. Next time, the model gets it right.",
  expSmall: 'Every row is confirmed by the farmer, then scored 0–1. Below 0.80 goes to the agronomist.',
  safeH: 'Safe by design',
  safe: [
    { h: 'The farmer confirms first', p: 'Nothing is saved until the person who spoke taps confirm on the card.' },
    { h: 'The expert checks the rest', p: 'Every record gets a score. Anything below 0.80 waits for the agronomist.' },
    { h: 'Every change is traced', p: 'Corrections are stored with the reason and kept in the record history.' },
    { h: 'Open technology', p: 'Open source under Apache 2.0, with an open-weight model you can run yourself.' },
  ],
  techH: 'Built on open technology',
  tech: [
    { name: 'Gemma 4', role: 'Open-weight model that turns speech into a structured record' },
    { name: 'ElevenLabs', role: 'Scribe for speech-to-text, TTS for voice replies' },
    { name: 'Telegram', role: 'Where farmers send voice notes' },
    { name: 'PostgreSQL', role: 'Where records and corrections are kept' },
  ],
  endH: 'Want it on your farm?', endP: 'Tell us about your crew and your crops, and we will set it up with you.', contact: 'Contact us',
};

export type FieldLogMessages = typeof en;

const ca: FieldLogMessages = {
  navHow: 'Com funciona', navSafe: 'Seguretat', login: 'Accés agrònom',
  eyebrow: 'Smart Agriculture · Quadern de camp',
  h1: "El pagès parla i el quadern de camp s'omple sol.",
  sub: 'Una nota de veu a Telegram es converteix en un registre de camp confirmat, en la llengua que parla el pagès.',
  cta1: 'Prova el bot a Telegram', cta2: 'Mira com funciona',
  card: {
    tagline: 'NOTA DE VEU · ES', tag: 'Disponible', dur: '0:04', quote: 'Catorce kilos de cobre en los almendros, toda la parcela.',
    fields: [['Parcel·la', 'P5 · Ametller'], ['Producte', 'Coure 50% WP'], ['Quantitat', '14 kg']], done: 'Registre de camp confirmat',
  },
  probH: 'Al camp ningú escriu', probIntro: "Les mans estan ocupades, el mòbil és a la butxaca i la paperassa s'acumula.",
  problems: [
    { h: 'Mans ocupades', p: "Amb guants i el motor en marxa. Els registres s'escriuen setmanes després, de memòria." },
    { h: '4 idiomes', p: 'Català, castellà, rus i anglès en una mateixa colla. Un sol registre oficial.' },
    { h: 'Termini', p: "A partir de l'1 de gener de 2027 el registre fitosanitari s'ha de portar en format electrònic.", src: 'Font: nota del FEGA del 6 de nov. de 2025' },
  ],
  howH: 'Digues-ho. Revisa-ho. Fet.',
  steps: [
    { h: 'Digues-ho', p: 'Envia una nota de veu per Telegram, en anglès, rus, català o castellà.' },
    { h: 'Revisa-ho', p: 'Reps una fitxa i una resposta de veu en el teu idioma. Un toc per confirmar.' },
    { h: 'Fet', p: 'Un registre oficial en català i anglès, vinculat a la teva parcel·la. Excel si el demanes.' },
  ],
  expH: "L'expert ensenya la màquina",
  exp: "El registre deia 40. L'agrònom ho corregeix un cop, amb un motiu: «ha dit catorce». Aquesta correcció es converteix en un exemple. La propera vegada, el model ho encerta.",
  expSmall: "Cada fila la confirma el pagès i després rep una puntuació de 0 a 1. Per sota de 0,80 passa a l'agrònom.",
  safeH: 'Segur des del disseny',
  safe: [
    { h: 'Primer confirma el pagès', p: 'No es desa res fins que qui ha parlat confirma la fitxa.' },
    { h: "L'expert revisa la resta", p: "Cada registre té una puntuació. Per sota de 0,80 espera l'agrònom." },
    { h: 'Cada canvi queda registrat', p: "Les correccions es desen amb el motiu i queden a l'historial del registre." },
    { h: 'Tecnologia oberta', p: 'Codi obert amb llicència Apache 2.0 i un model de pesos oberts que pots executar tu mateix.' },
  ],
  techH: 'Fet amb tecnologia oberta',
  tech: [
    { name: 'Gemma 4', role: 'Model de pesos oberts que converteix la veu en un registre estructurat' },
    { name: 'ElevenLabs', role: 'Scribe per transcriure, TTS per a les respostes de veu' },
    { name: 'Telegram', role: 'On els pagesos envien les notes de veu' },
    { name: 'PostgreSQL', role: 'On es desen els registres i les correccions' },
  ],
  endH: 'El vols a la teva explotació?', endP: "Explica'ns com és la teva colla i els teus cultius, i el posarem en marxa amb tu.", contact: 'Contacta amb nosaltres',
};

const es: FieldLogMessages = {
  navHow: 'Cómo funciona', navSafe: 'Seguridad', login: 'Acceso agrónomo',
  eyebrow: 'Smart Agriculture · Cuaderno de campo',
  h1: 'El agricultor habla y el cuaderno de campo se rellena solo.',
  sub: 'Una nota de voz en Telegram se convierte en un registro de campo confirmado, en el idioma que habla el agricultor.',
  cta1: 'Prueba el bot en Telegram', cta2: 'Mira cómo funciona',
  card: {
    tagline: 'NOTA DE VOZ · ES', tag: 'Disponible', dur: '0:04', quote: 'Catorce kilos de cobre en los almendros, toda la parcela.',
    fields: [['Parcela', 'P5 · Almendro'], ['Producto', 'Cobre 50% WP'], ['Cantidad', '14 kg']], done: 'Registro de campo confirmado',
  },
  probH: 'En el campo nadie escribe', probIntro: 'Las manos están ocupadas, el móvil en el bolsillo y el papeleo se acumula.',
  problems: [
    { h: 'Manos ocupadas', p: 'Con guantes y el motor en marcha. Los registros se escriben semanas después, de memoria.' },
    { h: '4 idiomas', p: 'Catalán, castellano, ruso e inglés en una misma cuadrilla. Un solo registro oficial.' },
    { h: 'Plazo', p: 'Desde el 1 de enero de 2027 el registro fitosanitario debe llevarse en formato electrónico.', src: 'Fuente: nota del FEGA del 6 nov 2025' },
  ],
  howH: 'Dilo. Revísalo. Hecho.',
  steps: [
    { h: 'Dilo', p: 'Envía una nota de voz por Telegram, en inglés, ruso, catalán o castellano.' },
    { h: 'Revísalo', p: 'Recibes una ficha y una respuesta de voz en tu idioma. Un toque para confirmar.' },
    { h: 'Hecho', p: 'Un registro oficial en catalán e inglés, vinculado a tu parcela. Excel si lo pides.' },
  ],
  expH: 'El experto enseña a la máquina',
  exp: 'El registro decía 40. El agrónomo lo corrige una vez, con un motivo: «ha dicho catorce». Esa corrección se convierte en un ejemplo. La próxima vez, el modelo acierta.',
  expSmall: 'Cada fila la confirma el agricultor y luego recibe una puntuación de 0 a 1. Por debajo de 0,80 pasa al agrónomo.',
  safeH: 'Seguro desde el diseño',
  safe: [
    { h: 'Primero confirma el agricultor', p: 'No se guarda nada hasta que quien ha hablado confirma la ficha.' },
    { h: 'El experto revisa el resto', p: 'Cada registro tiene una puntuación. Por debajo de 0,80 espera al agrónomo.' },
    { h: 'Cada cambio queda registrado', p: 'Las correcciones se guardan con el motivo y quedan en el historial del registro.' },
    { h: 'Tecnología abierta', p: 'Código abierto con licencia Apache 2.0 y un modelo de pesos abiertos que puedes ejecutar tú mismo.' },
  ],
  techH: 'Hecho con tecnología abierta',
  tech: [
    { name: 'Gemma 4', role: 'Modelo de pesos abiertos que convierte la voz en un registro estructurado' },
    { name: 'ElevenLabs', role: 'Scribe para transcribir, TTS para las respuestas de voz' },
    { name: 'Telegram', role: 'Donde los agricultores envían las notas de voz' },
    { name: 'PostgreSQL', role: 'Donde se guardan los registros y las correcciones' },
  ],
  endH: '¿Lo quieres en tu explotación?', endP: 'Cuéntanos cómo es tu cuadrilla y tus cultivos, y lo pondremos en marcha contigo.', contact: 'Contacta con nosotros',
};

export const FIELD_LOG: Record<Lang, FieldLogMessages> = { en, ca, es };
