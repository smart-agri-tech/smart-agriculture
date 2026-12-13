import type { Lang } from '@/lib/compliance';

/**
 * Texts of the home page (/). English is complete; CA and ES reuse it until the translation step.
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
};

export type LandingTexts = typeof en;

export const LANDING: Record<Lang, LandingTexts> = { en, ca: en, es: en };
