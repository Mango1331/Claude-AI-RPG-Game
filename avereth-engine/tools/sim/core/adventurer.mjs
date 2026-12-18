// The object every module hands on: one adventurer = the engine state in its journal, the content it plays by, its
// profile, its seeded streams and a timeline. Combat, travel, economy and progression change it only through the journal.
import { createCharacter, describe } from './character.mjs';
import { Journal } from './journal.mjs';
import { streams } from './rng.mjs';
import { resolveProfile } from './profiles.mjs';
import { rankOf } from '../../../src/derived.js';

export function createAdventurer(c, spec, { seed, profile = null, variant = null } = {}) {
  const { state, setup } = createCharacter(c, spec, seed);
  return wrap(c, new Journal(state), { seed, spec, setup, variant, profile: profile && typeof profile === 'object' ? profile : resolveProfile(profile ?? spec.profile, spec.profile_overrides || {}) });
}

/**
 * A shadow of the adventurer for a preview (GPT-Gegenreview ASL-05): a copy of his state in a journal of its own, his
 * counters copied, the streams fresh from his seed. Whatever runs on it (spawn, a core fight, a lookahead) leaves his
 * state, journal, counters and streams as they were.
 */
export function shadowAdventurer(adv) {
  const s = wrap(adv.c, new Journal(structuredClone(adv.s)), { seed: adv.seed, spec: adv.spec, setup: adv.setup, variant: adv.variant, profile: adv.profile });
  Object.assign(s.counters, adv.counters);
  s.shadow = true;
  return s;
}

function wrap(c, journal, { seed, spec, setup, variant, profile }) {
  const a = {
    c, seed, spec, setup, variant, profile,
    journal, streams: streams(seed), timeline: [], counters: {},
    get s() { return journal.s; },
    get pc() { return journal.s.entities.pc.sheet; },
    get minute() { return journal.s.clock.minute; },
    get rank() { return rankOf(journal.s.entities.pc.sheet.level, c); },
    /** Count a lab-side occurrence (decisions, refusals, fallbacks …) without booking anything. */
    count(k, n = 1) { a.counters[k] = (a.counters[k] || 0) + n; },
    mark(kind, data = {}) { a.timeline.push({ minute: journal.s.clock.minute, level: journal.s.entities.pc.sheet.level, gold: journal.s.entities.pc.sheet.gold, kind, ...data }); },
    describe: () => describe(journal.s, c),
  };
  return a;
}
