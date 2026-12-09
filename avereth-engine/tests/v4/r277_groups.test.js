// .277 K4 (User21 R2-06): two ghouls at one digging, one on the spoil-heap (SHORT), one in the trench (MEDIUM), came as two
// separate creature.new because one creature.new had one band only: no group, the fight against the first ended with the
// second still watching, and the combat HUD offered the visible second no target button. Now one creature.new may give each
// individual its own band (bands): one group spread over the bands, each with its own place; creatures reported apart stay
// apart (no grouping by kind or population); a visible one he could attack can be chosen as the target during a fight.
// Fixture: the archived avereth records of testrun_10b/user-20261130-143042-276 with its continuation (M49-M78).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { processReplyAny, runExtraction, prepareGenerationAsync } from './adapted/runtime.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { renderHud } from '../../src/hud.js';
import { actionPrefix, validateActionSelection } from '../../src/action_input.js';

const content = await loadProductContent();
const chat = gunzipSync(fs.readFileSync(new URL('./fixtures/user21_276_full.jsonl.gz', import.meta.url))).toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l));
const B = 'mon.mongrave_ghoul_flat', C = 'mon.mongrave_ghoul_trench';
const ghoulsOf = (s, group) => Object.values(s.entities).filter((e) => e.group === group).map((e) => e.id).sort();

/** M64 extracted again with the given change of its archived answer. */
async function m64(change) {
    const answer = structuredClone(chat[64].extra.avereth.extraction.raw);
    change(answer);
    const c = structuredClone(chat.slice(0, 65));
    delete c[64].extra.avereth;
    processReplyAny(c, 64, content, {});
    await runExtraction(c, 64, content, async () => JSON.stringify(answer));
    return c;
}
/** The two ghouls as one creature.new: one group, each at its own distance (the extractor's answer under delta-1.16). */
const together = (bands) => (answer) => {
    const a = answer.deltas.find((x) => x.ref === 'mon.grave_ghoul_flat'), b = answer.deltas.find((x) => x.ref === 'mon.grave_ghoul_trench');
    Object.assign(a, { ref: 'mon.grave_ghouls', count: 2, band: 'SHORT', bands, desc: [a.desc[0], b.desc[0]] });
    answer.deltas = answer.deltas.filter((x) => x !== b && !(x.type === 'aware' && x.who === 'mon.grave_ghoul_trench'));
    Object.assign(answer.deltas.find((x) => x.type === 'aware'), { who: 'mon.grave_ghouls', scope: 'all' });
};

test('R2-06 User21 M64-M67 (.276): reported apart, the two are no group: the fight with B ends while C watches', () => {
    const s64 = foldChat(chat, 65).state;
    assert.equal(s64.entities[B].group ?? null, null);
    assert.equal(s64.entities[C].group ?? null, null);
    assert.deepEqual([s64.scene.positions[B].band, s64.scene.positions[C].band], ['SHORT', 'MEDIUM']);
    const opened = chat[65].extra.avereth.events.find((e) => e.t === 'encounter.started').d.encounter;
    assert.deepEqual(opened.order, [B, 'pc']);
    const ended = chat[67].extra.avereth.events.find((e) => e.t === 'encounter.ended').d.summary;
    assert.deepEqual(ended.defeated, [B]);
    assert.notEqual(foldChat(chat, 68).state.entities[C].status, 'dead', 'C still there, watching');
});



test('in the fight with B, the visible C can be chosen as the target (HUD), and attacking it brings it into the fight; a companion cannot', async () => {
    const s = foldChat(chat, 67).state; // M66: the fight with B, C watching from the trench at SHORT
    assert.deepEqual(Object.keys(s.encounter.combatants).sort(), ['mon.mongrave_ghoul_flat', 'pc']);
    const hud = renderHud(s, content, 'closed');
    const visible = hud.split('Visible · not in the fight yet')[1];
    assert.match(visible, /<button type="button" data-avereth-select-target="mon\.mongrave_ghoul_trench">Grave Ghoul C<\/button>/);
    const sel = { id: 'c', kind: 'attack', skill: 'mage.flame_lance', target: C };
    assert.equal(validateActionSelection(sel, s, content).ok, true);
    // a companion here stays a name without a target button
    const own = structuredClone(s);
    own.party = { ...(own.party || {}), members: { ...(own.party?.members || {}), [C]: { who: C, mode: 'follow' } } };
    assert.doesNotMatch(renderHud(own, content, 'closed').split('Visible · not in the fight yet')[1] || '', /data-avereth-select-target="mon\.mongrave_ghoul_trench"/);
    // the attack sent: C enters the fight and is struck; B stays in it
    const c = structuredClone(chat.slice(0, 67));
    const input = { ...chat[67].extra.avereth_action_input, mode: 'hud_roleplay', text: 'Flame Lance → Grave Ghoul C', selection: sel, base_revision: actionPrefix(c) };
    c.push({ is_user: true, is_system: false, mes: input.text, extra: { avereth_action_input: input } });
    const r = await prepareGenerationAsync(c, content, { type: 'normal', llm: async () => { throw new Error('no model: a typed action'); } });
    assert.equal(r.action, 'context', r.notice);
    const o = rec(c[67]).events.findLast((e) => e.t === 'outcome.recorded').d.outcome;
    assert.deepEqual(o.records.find((x) => x.actor === 'pc').strikes.map((k) => k.target), [C]);
    const after = foldChat(c).state;
    if (after.encounter) assert.ok(after.encounter.combatants[C] && after.encounter.combatants[B]);
    else assert.ok(o.records.some((x) => x.actor === C) || after.entities[C].status === 'dead');
});
