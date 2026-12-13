import type { Lang } from '@/lib/compliance';

/** Texts of the home page (/). Step 1: English only; CA and ES reuse it until the translation step. */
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
  sections: {
    problem: 'Why now',
    how: 'Speak. Check. Sign. Export.',
    impact: 'Time back for farmers and agronomists',
    rules: 'What farms must report, and when',
    check: 'Does your farm comply?',
    pilot: 'Try the pilot',
    team: 'Our team',
    contact: 'Contact',
  },
};

export type LandingTexts = typeof en;

export const LANDING: Record<Lang, LandingTexts> = { en, ca: en, es: en };
