// User29 AP7 · P33: no second reward as a ground object (Fachplan §6 P33, GPT-FP08, §16.3).
// #135 ended the fight with the chief: the special reward put two fine F-Rank Stamina Tonics in Alaric's pack. The reply
// #136 laid "two small stoppered vials" beside the dead chief and the extractor made them a ground object. Evidence limit:
// the original line has no same_as; offline it proves only the diagnosis and that Alaric gets no second credit. Whether
// the new context lines keep the narrator and the extractor from telling it again is a model effect, not shown here.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { foldChat, rec } from '../../src/host.js';
import { applyWorld } from '../../src/v4/world.js';
import { resolveCommands } from '../../src/v4/commands.js';
import { validateState } from '../../src/validate.js';
import { extractionRequest } from '../../src/v4/runtime.js';
import { buildContext } from '../../src/context.js';
import { engineGrants } from '../../src/v4/loot.js';
import { runCommands } from '../../src/commands.js';

const content = await loadProductContent();
const fixture = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user29_287.json.gz', import.meta.url))));
const chat = fixture.chat;
const ORIGINAL = chat[136].extra.avereth.extraction.raw;
const TONICS = ['obj.reward.enct54.monmossback_warrens_c1_l1_e3.1', 'obj.reward.enct54.monmossback_warrens_c1_l1_e3.2'];
const SPEAR = 'obj.loot.enc_t54.mon_mossback_warrens_c1_l1_e3.1';

function before136() {
    const s = foldChat(chat, 136).state;
    return s;
}
const vialLine = (more = {}) => ({ ...ORIGINAL.deltas.find((d) => d.type === 'object.new'), ...more });
function apply(s, deltas) {
    const w = applyWorld(s, content, { expected: {}, deltas }, { msg: 136, prose: chat[136].mes });
    return { ...w, s: w.state, created: w.events.filter((e) => e.t === 'object.created').map((e) => e.d.object), rejected: w.events.filter((e) => e.t === 'delta.rejected').map((e) => e.d) };
}
function take(s, object, seq = 1) {
    const t = structuredClone(s);
    t.turn += 1;
    const events = [];
    const r = resolveCommands(t, content, [{ seq, type: 'take', object }], (e) => { events.push(e); applyEvent(t, e); }, { c: true, msg: 138, text: '*i take the vials*' });
    return { r, events, s: t, lines: (r.actions || []).join('\n') };
}

test('P33 precondition: #135 granted two tonics and the spear, read from the state as this turn\'s grants', () => {
    const s = before136();
    const g = engineGrants(s);
    assert.deepEqual(g.map((x) => x.id).sort(), [...TONICS, SPEAR].sort());
    assert.ok(g.every((x) => x.holder.entity === 'pc'));
});

test('P33 red/green: the extractor context of #136 lists the engine\'s grants with ids; the narrator keeps them out of the scene', () => {
    const slice = structuredClone(chat.slice(0, 137));
    const r = rec(slice[136]);
    r.extraction = { ...r.extraction, status: 'pending' };
    const req = extractionRequest(slice, 136, content);
    assert.ok(req, 'an extraction request for #136');
    assert.match(req.actions, /ENGINE GRANTED THIS TURN .*2× fine F-Rank Stamina Tonic \(obj\.reward\.enct54\.monmossback_warrens_c1_l1_e3\.1, obj\.reward\.enct54\.monmossback_warrens_c1_l1_e3\.2\)/);
    assert.match(req.actions, /F-Rank Crude Goblin Chief Spear \(obj\.loot\./);
    assert.match(req.actions, /give its id as same_as/);
    // the narrator of #136 (the context of #135's outcome)
    const st = before136();
    const ctx = JSON.stringify(buildContext(st, content, { v4: true, outcome: st.last.outcome }));
    assert.ok(/SPECIAL REWARD \(engine-booked, already in his pack\)[^"]*never left lying in the scene as a further find/.test(ctx), 'narrator: the reward is no find in the scene');
    // the vocabulary carries the field
    const obj = content.deltaVocab.deltas.find((d) => d.type === 'object');
    assert.ok(obj.fields.same_as && /ENGINE GRANTED THIS TURN/.test(obj.summary));
});

test('P33 #136 original line (no same_as): not deleted, no credit to Alaric, diagnosed; a later take and a story move book nothing', () => {
    const w = apply(before136(), [vialLine()]);
    assert.equal(w.created.length, 1);
    const v = w.created[0];
    assert.deepEqual(v.holder, { loc: 'loc.mossback_warrens.l1_s4' });
    assert.deepEqual(v.source.possible_duplicate_of, TONICS);
    assert.equal(Object.values(w.s.objects).filter((o) => o.holder?.entity === 'pc' && /stamina tonic/i.test(o.name)).length, 2, 'still two tonics with him');
    assert.deepEqual(validateState(w.s, content), []);
    // a later take of the vials is not booked
    const t = take(w.s, v.id);
    assert.equal(t.r.resolutions[0].status, 'refused');
    assert.match(t.lines, /NOT TAKEN — small stoppered vials: .*2× fine F-Rank Stamina Tonic .*already in his pack/);
    assert.equal(t.s.objects[v.id].holder.loc, 'loc.mossback_warrens.l1_s4');
    // nor does the story's move of them to him
    const m = apply(w.s, [{ type: 'object.move', object: v.id, to: 'pc', seq: 1 }]);
    assert.equal(m.rejected[0]?.rule, 'possible_engine_duplicate');
    assert.equal(m.s.objects[v.id].holder.loc, 'loc.mossback_warrens.l1_s4');
    // #audit names it
    const audit = runCommands(w.s, content, '#audit').panels.join('\n');
    assert.match(audit, /Possible engine duplicate: small stoppered vials ×2 \(.*\) may retell the engine's grant obj\.reward\./);
});

test('P33 same_as naming the granted tonics: refused as engine_booked, no object, its move goes with it', () => {
    const w = apply(before136(), [vialLine({ same_as: TONICS[0] }), { type: 'object.move', object: { new: 'small stoppered vials' }, to: 'pc', seq: 3 }]);
    assert.equal(w.created.length, 0);
    assert.equal(w.rejected[0].rule, 'engine_booked');
    assert.match(w.rejected[0].reason, /2× fine F-Rank Stamina Tonic/);
    assert.equal(w.rejected[1].rule, 'engine_booked');
});

test('P33 same_as that does not fit (the spear for two vials, an unknown id): no evidence, the open identity stays', () => {
    for (const ref of [SPEAR, 'obj.reward.nothing.1']) {
        const w = apply(before136(), [vialLine({ same_as: ref })]);
        assert.equal(w.created.length, 1, ref);
        assert.deepEqual(w.created[0].source.possible_duplicate_of, TONICS);
    }
    // a same_as with more units than were granted is no retelling either
    const more = apply(before136(), [vialLine({ same_as: TONICS[0], qty: 3 })]);
    assert.equal(more.created.length, 1);
    assert.equal(more.created[0].source.possible_duplicate_of, undefined, 'three vials are another number: a real find');
});

test('P33 GPT-FP08 counter-probe: a real further find of the same number and class stays in the world (never deleted)', () => {
    const w = apply(before136(), [vialLine({ name: 'two clay flasks of tonic', ref: 'obj.flasks' })]);
    assert.equal(w.created.length, 1, 'established');
    assert.equal(w.created[0].holder.loc, 'loc.mossback_warrens.l1_s4');
});

test('P33 another number or kind is an ordinary find, taken as usual', () => {
    const w = apply(before136(), [vialLine({ qty: 3 }), vialLine({ name: 'a goblin bone charm', qty: 2, kind: 'trophy', ref: 'obj.charm' })]);
    assert.equal(w.created.length, 2);
    assert.ok(w.created.every((o) => !o.source.possible_duplicate_of));
    const t = take(w.s, w.created[0].id);
    assert.notEqual(t.r.resolutions[0].status, 'refused');
});

test('P33 the same name in another number: more than granted is created, as many or fewer stays the grant (firewall granted())', () => {
    const three = apply(before136(), [vialLine({ name: 'fine F-Rank Stamina Tonic', qty: 3, ref: 'obj.t3' })]);
    assert.equal(three.created.length, 1);
    const two = apply(before136(), [vialLine({ name: 'Stamina Tonics', qty: 2, ref: 'obj.t2' })]);
    assert.equal(two.created.length, 0);
    assert.equal(two.rejected[0].rule, 'engine_booked');
    const one = apply(before136(), [vialLine({ name: 'Stamina Tonic', qty: 1, ref: 'obj.t1' })]);
    assert.equal(one.created.length, 0);
});

test('P33 protection: without a fight end this turn nothing is compared (purchases and finds as before)', () => {
    const s = before136();
    s.last.outcome = { ...s.last.outcome, ended: null };
    assert.deepEqual(engineGrants(s), []);
    const w = apply(s, [vialLine()]);
    assert.equal(w.created.length, 1);
    assert.equal(w.created[0].source.possible_duplicate_of, undefined);
});
