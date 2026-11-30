// .277 K1.3 (User21 R2-03): sneaking with his own party rolls against the others only; his companions' awareness of him
// stays as it is; with only them here no roll is made; his concealment is from the others, never from his own party.
// Fixture: the archived avereth records of testrun_10b/user-20261130-143042-276 (M36: arrival at the Glimmer Queen).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent, scriptedDice } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { stealthEvents } from '../../src/checks.js';
import { reportToEvents } from '../../src/delta.js';
import { selfIntro, turnContext } from '../../src/engine.js';
import { companionsHere, seenBy, memoryText, knows, PC_NAME_FACT } from '../../src/knowledge.js';

const content = await loadProductContent();
const chat = gunzipSync(fs.readFileSync(new URL('./fixtures/user21_276.jsonl.gz', import.meta.url))).toString().split('\n').slice(1).map((l) => JSON.parse(l));
const PARTY = ['npc.doran', 'npc.brenna', 'npc.sera', 'npc.tam'], QUEEN = 'mon.glimmerdeep_grotto_c1_l1_e3';
// the state at the moment of the arrival check in M36 (its events up to the Stealth booking)
const base = (() => {
    const s = structuredClone(foldChat(chat, 36).state);
    for (const e of chat[36].extra.avereth.events) { if (e.t === 'scene.concealed') break; applyEvent(s, e); }
    return s;
})();
const roll = (s, d100) => { const dice = scriptedDice({ d100 }); const r = stealthEvents(s, content, dice); return { ...r, dice }; };
const levels = (r) => Object.fromEntries(r.events.filter((e) => e.t === 'scene.awareness').map((e) => [e.d.id, e.d.level]));

test('R2-03 User21 M36: the check is against the Glimmer Queen, never against Sera; the companions are untouched', () => {
    assert.deepEqual(companionsHere(base).sort(), [...PARTY].sort());
    const fail = roll(structuredClone(base), [81]);
    assert.equal(fail.check.label, 'Stealth (AGI 5) vs Detection of Glimmer Queen (PER 5)');
    assert.equal(fail.check.chance, 50);
    assert.deepEqual(levels(fail), { [QUEEN]: 'aware' }, 'the same d100 81 fails against the Queen as well');
    const win = roll(structuredClone(base), [40]);
    assert.equal(win.check.success, true);
    assert.deepEqual(levels(win), { [QUEEN]: 'unaware' });
    assert.ok(win.events.find((e) => e.t === 'scene.concealed').d.ids.includes('pc'));
});

test('only his own party here: no roll, automatic; alone: the ordinary check is unchanged', () => {
    const own = structuredClone(base);
    own.scene.present = own.scene.present.filter((id) => id !== QUEEN);
    const r = roll(own, [99]);
    assert.equal(r.check.automatic, true);
    assert.equal(r.dice.n, 0, 'no die is used');
    assert.match(r.check.note, /only his own party/);
    assert.deepEqual(levels(r), {});
    const alone = structuredClone(base);
    for (const m of Object.values(alone.party.members)) m.mode = 'left';
    const solo = roll(alone, [81]);
    assert.match(solo.check.label, /Detection of Sera \(PER 10\)/, 'Sera is no companion of his any more: an ordinary observer');
    const waiting = structuredClone(base);
    waiting.party.members['npc.sera'].mode = 'wait';
    assert.match(roll(waiting, [81]).check.label, /Glimmer Queen/, 'a member waiting here is still his own party');
});

test('hidden from the others, never from his party: card, memories, first sight and his name', () => {
    const s = structuredClone(base);
    applyEvent(s, { t: 'scene.concealed', d: { ids: ['pc'] } });
    assert.deepEqual(seenBy(s, ['pc', 'npc.sera', QUEEN]), ['pc', 'npc.sera']);
    const text = turnContext(s, content, { input: 'I whisper to Sera.', budget: 1600 }).text;
    const card = (text.split('Sera [npc.sera] —')[1] || '').split('\n•')[0];
    assert.ok(card.includes('toward Alaric'), 'Sera has a card');
    assert.doesNotMatch(card, /UNSEEN/);
    // a memory the story records while he is hidden: his companion saw him, the Queen did not
    const r = reportToEvents({ memory: [{ text: 'Alaric crept along the wall beside Sera.', who: ['npc.sera'], public: true }] }, s, content, { msg: 36, prose: '' });
    const m = r.events.find((e) => e.t === 'memory.recorded').d.memory;
    assert.ok(m.seen.includes('npc.sera') && !m.seen.includes(QUEEN));
    assert.equal(memoryText(s, m, 'npc.sera'), 'the stranger crept along the wall beside Sera.');
    // he gives his name in a whisper: his own party hears it
    s.last.input = 'My name is Alaric, all of you.';
    const ev = []; selfIntro(s, (e) => { applyEvent(s, e); ev.push(e); }, 'Alaric Red');
    for (const id of PARTY) assert.ok(knows(s, id, PC_NAME_FACT), id);
});
