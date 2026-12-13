import { describe, expect, test } from 'bun:test';
import { LANDING } from './landing';

/** Every leaf of the texts, with its path: strings, arrays and the deadline function. */
function leaves(value: unknown, path = ''): [string, unknown][] {
  if (typeof value === 'function') return [[path, 'fn']];
  if (Array.isArray(value)) return value.flatMap((v, i) => leaves(v, `${path}[${i}]`));
  if (value && typeof value === 'object') return Object.entries(value).flatMap(([k, v]) => leaves(v, path ? `${path}.${k}` : k));
  return [[path, value]];
}

describe('landing texts', () => {
  test('Catalan and Spanish have exactly the keys of English', () => {
    const keys = (l: 'en' | 'ca' | 'es') => leaves(LANDING[l]).map(([p]) => p);
    expect(keys('ca')).toEqual(keys('en'));
    expect(keys('es')).toEqual(keys('en'));
  });

  test('no empty text and no old brand name in any language', () => {
    for (const lang of ['en', 'ca', 'es'] as const) {
      for (const [path, v] of leaves(LANDING[lang])) {
        expect(typeof v === 'string' && v.trim().length > 0, `${lang}.${path}`).toBe(true);
        expect(String(v), `${lang}.${path}`).not.toMatch(/work.?n.?roll/i);
      }
    }
  });

  test('the deck numbers appear in every language', () => {
    for (const lang of ['en', 'ca', 'es'] as const) {
      const all = JSON.stringify(LANDING[lang]);
      for (const n of ['28 h', '750', '120', '150', '28 → 6 h', '1039/2025']) expect(all, `${lang} ${n}`).toContain(n);
    }
  });

  test('the funding line stays in Catalan and the team names are the same everywhere', () => {
    expect(LANDING.es.contact.funding).toBe(LANDING.en.contact.funding);
    expect(LANDING.ca.team.people.map(p => p.name)).toEqual(LANDING.en.team.people.map(p => p.name));
    expect(LANDING.es.team.people.map(p => p.name)).toEqual(LANDING.en.team.people.map(p => p.name));
  });
});
