// User29 AP4 · P18: the curated NPC name pool and its NEW NAMES line (Fachplan §6 P18, §16.1; E7; GPT-FP06).
// User29 showed the narrator giving new people the same few names (Tam, Bren, Marta); a second "Tam" then collided with
// the known one (P17). The engine block now offers a few unused names per category, with a priority rule.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { newNameChoices, newNamesLine, usedNameWords, NEW_NAMES_PER_CATEGORY } from '../../src/v4/new_names.js';
import { checkPool, SIZES } from '../../tools/names/check_npc_names.mjs';
import { buildContext } from '../../src/context.js';
import { campaign } from './patch8_lib.js';
import { NARRATOR_CONTRACT_REVISION } from '../../src/util.js';

const content = await loadProductContent();
const base = (more = {}) => ({ rng: { seed: 4242, n: 17 }, turn: 9, entities: { pc: { id: 'pc', kind: 'pc', name: 'Alaric' } }, ...more });

test('P18 pool: sizes, no duplicates, no canon, lore, fiction or offensive names (check script)', () => {
    const pool = content.npcNames;
    assert.ok(pool, 'loaded through the manifest');
    assert.deepEqual(checkPool(pool), []);
    for (const [cat, [lo, hi]] of Object.entries(SIZES)) assert.ok(pool[cat].length >= lo && pool[cat].length <= hi, cat);
    const total = pool.male.length + pool.female.length + pool.family.length;
    assert.ok(total >= 800 && total <= 1300, String(total));
    for (const n of ['Tam', 'Bren', 'Marta', 'Alaric', 'Aragorn', 'Merlin']) assert.ok(![...pool.male, ...pool.female, ...pool.family].includes(n), n);
    // the check finds what it is for
    assert.ok(checkPool({ ...pool, male: [...pool.male.slice(0, 299)] }).some((p) => /male: 299 names/.test(p)));
    assert.ok(checkPool({ ...pool, female: [...pool.female, 'Ashbridge'] }).some((p) => /canon or lore/.test(p)));
    assert.ok(checkPool({ ...pool, female: [...pool.female, pool.male[0]] }).some((p) => /duplicates/.test(p)));
});

test('P18 selection: deterministic from seed, turn and category; the same turn (swipe, regenerate) sees the same names; no dice', () => {
    const s = base();
    const before = structuredClone(s);
    const a = newNameChoices(s, content), b = newNameChoices(structuredClone(s), content);
    assert.deepEqual(a, b);
    assert.deepEqual(s, before, 'pure: nothing of the state changes, rng.n untouched');
    for (const cat of ['male', 'female', 'family']) {
        assert.equal(a[cat].length, NEW_NAMES_PER_CATEGORY);
        assert.equal(new Set(a[cat]).size, a[cat].length, 'distinct names: several new people take different ones');
    }
    assert.notDeepEqual(newNameChoices({ ...s, turn: 10 }, content), a, 'another turn, other names');
    assert.notDeepEqual(newNameChoices({ ...s, rng: { seed: 7, n: 17 } }, content), a, 'another campaign, other names');
    assert.deepEqual(newNameChoices({ ...s, rng: { seed: 4242, n: 999 } }, content), a, 'the dice count is no input');
});

test('P18 unused: no name, known name, call name or part of a name of anyone in the state, normalized, the dead included', () => {
    const s = base();
    const first = newNameChoices(s, content);
    const [m0, m1, m2] = first.male;
    const [f0, f1] = first.female;
    const t = base({ entities: {
        pc: { id: 'pc', kind: 'pc', name: 'Alaric' },
        'npc.a': { id: 'npc.a', kind: 'npc', name: `${m0} Hollins`, status: 'alive' },
        'npc.b': { id: 'npc.b', kind: 'npc', name: 'someone', known_name: m1.toUpperCase(), status: 'alive' },
        'npc.c': { id: 'npc.c', kind: 'npc', name: m2.normalize('NFD').replace(/^(.)/, '$1́'), status: 'dead' },
        'npc.d': { id: 'npc.d', kind: 'npc', name: `Mary-${f0}`, status: 'alive' },
        'npc.e': { id: 'npc.e', kind: 'npc', name: f1, status: 'dead' },
    } });
    const used = usedNameWords(t);
    for (const n of [m0, m1, m2, f0, f1]) assert.ok(used.has(n.toLowerCase()), n);
    const next = newNameChoices(t, content);
    for (const n of [m0, m1, m2]) assert.ok(!next.male.includes(n), n);
    for (const n of [f0, f1]) assert.ok(!next.female.includes(n), n);
    // family names may repeat (families): a known family name is no exclusion
    const fam = first.family[0];
    const u = base({ entities: { pc: { id: 'pc', kind: 'pc', name: 'Alaric' }, 'npc.f': { id: 'npc.f', kind: 'npc', name: `Wenda ${fam}` } } });
    assert.ok(newNameChoices(u, content).family.includes(fam));
});

test('P18 prompt: one short NEW NAMES line with the priority rule in the narrator context; the card says it too', async () => {
    const line = newNamesLine(base(), content);
    assert.match(line, /^NEW NAMES — a new person who needs an ordinary name takes one of these: men [^;]+; women [^;]+; families [^.]+\. Another name only if none fits the person or the name is already established in the story; never the name of a person already known\.$/);
    assert.ok(line.length < 420, String(line.length));
    assert.ok(!/freely|any name you like/i.test(line));
    const g = await campaign(content);
    const ctx = JSON.stringify(buildContext(g.state(), content, { v4: true, input: 'I look around.' }));
    assert.ok(ctx.includes(newNamesLine(g.state(), content)));
    const contract = fs.readFileSync(new URL('../../content/narrator/Avereth_Narrator_Contract_v4.txt', import.meta.url), 'utf8');
    assert.equal(contract.split('\n')[1], NARRATOR_CONTRACT_REVISION);
    assert.equal(NARRATOR_CONTRACT_REVISION, 'Contract revision: 4.3.0-c.6.6.288');
    assert.match(contract, /A new person never takes the name of a person already known in the story; when the engine block lists NEW NAMES/);
});
