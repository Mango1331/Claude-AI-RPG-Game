import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { parseBoard } from '../../src/v4/guild.js';
import { playerTurnV4 } from '../../src/v4/turn.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { applyEvent } from '../../src/state.js';
import { validateState } from '../../src/validate.js';
import { acceptanceWhy } from '../../src/v4/trade.js';
import { Chat4 } from './harness.js';
import { rec } from '../../src/host.js';
import { processReplyAny, runExtraction } from './adapted/runtime.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import * as recovery from '../../src/v4/narrator_recovery.js';
// Package C (.132): original answers predate the population contract; the documented conversion (tools/replay/contract_c.mjs)
import { contractValue } from '../../tools/replay/contract_c.mjs';
import { withAreas } from '../helpers/area_model.js';
const c = await loadProductContent();
const fixture = JSON.parse(fs.readFileSync(new URL('./fixtures/batch10_followup.json', import.meta.url)));
// ADAPTED MOCK (Arch-P3): the recorded states hold the old hunting model (a population on the hunting site itself, hunts
// by place); carried over to the area model as the board would have booked them (tests/helpers/area_model.js)
const boardState = withAreas(structuredClone(fixture.board.state));
const lineageOf = (st, id) => { const o = []; for (let x = id; x; x = st.places[x]?.parent) o.push(x); return o; };
const habitats = fixture.habitats.map((f) => ({ ...f, state: withAreas(structuredClone(f.state)) }));

for (const answer of fixture.board.answers) {
    test(`original board C${answer.call}: a forbidden-floor warning is not a second target`, () => {
        const p = parseBoard(answer.text, c, fixture.board.need, boardState);
        // .120 rejects the independent dog notice: that counted population already has an active hunt.
        // The original Dungeon warning must still be accepted as a warning, not a second E-floor target.
        assert.equal(p.listings.length, 4, JSON.stringify(p.refused));
        assert.equal(p.refused.length, 1);
        assert.match(p.refused[0].why, /duplicate counted hunt targets: active hunt/);
        assert.ok(p.listings.some(l => l.title.includes('Mossback')));
    });
    test(`original board C${answer.call}: a real E objective stays forbidden`, () => {
        const value = JSON.parse(answer.text.replace(/^```(?:json)?\s*|\s*```$/g, '').trim());
        value.listings.find(l => l.title.includes('Mossback')).objectives[0].where = 'Mossback Warrens, level 2';
        assert.ok(parseBoard(JSON.stringify(value), c, fixture.board.need, boardState).refused.some(x => /Rank E/.test(x.why)));
    });
}
for (const [i, f] of habitats.entries()) {
    test(`original habitat ${i}: authorized local scope keeps levels, identity and replay`, () => {
        const habitat = f.state.quests[f.quest].hunt.at;
        const before = structuredClone(f.state);
        const turn = playerTurnV4(before, c, f.input, { c: true, commands: [{ ...f.command, within: habitat }] });
        const r = applyWorld(turn.state, c, contractValue(f.answer, turn.state, c), { prose: f.prose, msg: 500 });
        const creatures = r.events.filter(e => e.t === 'entity.updated' && e.d.set?.profile);
        assert.ok(creatures.length >= 3);
        // Package C (.132): membership is recorded when the creature is created, not with its profile
        // ADAPTED (Arch-P3, area model): its habitat, the hunting area the den lies in (the habitat place is that area)
        assert.ok(creatures.every(e => r.state.entities[e.d.id].habitat === habitat));
        assert.ok(creatures.every(e => e.d.set.profile.level >= 4 && e.d.set.profile.level <= 7));
        const replay = structuredClone(before);
        for (const e of [...turn.events, ...r.events]) applyEvent(replay, JSON.parse(JSON.stringify(e)));
        assert.deepEqual(replay, r.state);
        assert.deepEqual(validateState(r.state, c), []);
    });
    test(`original habitat ${i}: a find from the hunting area stays in it, though the old answer hangs the den in the realm (K1-03)`, () => {
        const turn = playerTurnV4(f.state, c, f.input, { c: true, commands: [f.command] });
        const r = applyWorld(turn.state, c, contractValue(f.answer, turn.state, c), { prose: f.prose, msg: 500 });
        // ADAPTED (Arch-P3, area model): every creature has a habitat now; the den out in the land is none of the hunt's area.
        // Korrekturrunde 1 (K1-03, CLAUDE-ARCH-R11, GPT-P5-01; §13.4.3): "unrelated departure" → his go {new} from the hunting
        // area is a find there (the narrator is told "here in" the area); the old answer's realm parent alone no longer takes him
        // out of it (no move, no way time of its own): the den lies in the area where he searched (a snap, diagnosed), and
        // the creatures the story shows there are of that area – P: the contract's habitat condition (§13.4.5) is met by the
        // place the engine authorized, not by the extractor's parent. Who leaves the area does so by a way of his own.
        const area = f.state.quests[f.quest].hunt.area;
        assert.ok(area);
        assert.ok(lineageOf(r.state, r.state.scene.at).includes(area), 'the den lies in the hunting area');
        assert.ok(r.events.filter(e => e.t === 'entity.updated' && e.d.set?.profile).every(e => r.state.entities[e.d.id].habitat === area));
        assert.ok((r.snaps || []).some((x) => /where he searched/.test(x.why)), 'the snap is diagnosed');
    });
}
test('original purchase: cot plus box bed is not consent for box bed plus stew', () => {
    const f = fixture.purchase;
    const offer = f.state.offers[f.command.offer];
    assert.match(acceptanceWhy(f.command, offer, 'innkeeper'), /select|goods|position|order/i);
    const turn = playerTurnV4(f.state, c, f.input, { c: true, commands: [f.command] });
    assert.equal(turn.events.some(e => e.t === 'coin.changed' || e.t === 'service.granted'), false);
});
test('original purchase: correct explicit selection and unqualified deal remain valid', () => {
    const f = fixture.purchase, offer = f.state.offers[f.command.offer];
    assert.equal(acceptanceWhy({ ...f.command, lines: ['l2', 'l4'] }, offer, 'innkeeper'), null);
    assert.equal(acceptanceWhy({ ...f.command, quote: 'Deal.', agreed_gold: null }, offer, 'innkeeper'), null);
});
test('ST200 server error status text gets exactly the existing narrator retry', async () => {
    let calls = 0;
    await recovery.narratorProviderResponse(async () => {
        calls++;
        return new Response(JSON.stringify(calls === 1 ? { error: { message: 'Internal Server Error' } } : { choices: [] }), { status: 200 });
    }, { isCurrent: () => true, mark() {}, async save() {} });
    assert.equal(calls, 2);
});
test('provider classifier preserves status and rejects auth/quota/unknown failures', () => {
    assert.equal(typeof recovery.providerResponseError, 'function');
    const e = recovery.providerResponseError(200, { error: { message: 'Internal Server Error' } });
    assert.equal(e.status, 200);
    assert.equal(e.retryable, true);
    for (const body of [{ error: { message: 'unknown failure' } }, { error: { code: 'invalid_api_key', message: 'Internal Server Error' } }, { quota_error: true, error: { message: 'Internal Server Error' } }])
        assert.equal(recovery.providerResponseError(200, body).retryable, false);
});
// Arch-Paket 4 (§13.7.4): adapted expectation – an answer whose only line is dropped has no usable line: the one
// emergency retry (here a transient ST200 error) and then the turn's standard results, never a third attempt
test('schema error then ST200 transient error: one emergency retry, then the standard results', async () => {
    const g = new Chat4(c);
    await g.player('Mage');
    await g.player('Flame Lance and Arcane Ward');
    await g.player('I walk to the Guild hall.', [{seq:1,type:'go',to:{new:'Guild hall'},quote:'I walk to the Guild hall.'}]);
    const id = g.chat.push({ mes: 'The innkeeper nods.', is_user: false, extra: {} }) - 1;
    processReplyAny(g.chat, id, c);
    let calls = 0;
    await runExtraction(g.chat, id, c, async () => {
        calls++;
        if (calls === 1) return '{"scene":"here","expected":{},"deltas":[{"seq":1,"type":"made.up"}]}';
        if (calls === 2) throw Object.assign(Error('HTTP 200: Internal Server Error'), { code: 'LLM_PROVIDER', status: 200, retryable: true });
        return '{"scene":"here","expected":{"1":{"arrived":false}},"deltas":[]}';
    });
    assert.equal(calls, 2);
    assert.equal(rec(g.chat[id]).extraction.status, 'failed');
    assert.equal(rec(g.chat[id]).extraction.incomplete, true);
    assert.equal(rec(g.chat[id]).events.filter(e => e.t === 'extract.failed').length, 1);
    assert.equal(rec(g.chat[id]).events.filter(e => e.t === 'extract.applied').length, 0);
});

test('a contradictory E-level title cannot hide behind a floor-1 objective', () => {
    const value = JSON.parse(fixture.board.answers[0].text.replace(/^```(?:json)?\s*|\s*```$/g, '').trim());
    value.listings.find(l => l.title.includes('Mossback')).title = 'Clear Mossback Warrens Level 2';
    assert.ok(parseBoard(JSON.stringify(value), c, fixture.board.need, fixture.board.state).refused.some(x => /Rank E/.test(x.why)));
});
// Arch-P3/4 (§13.4.1, §13.4.3): the scoped GO was refused → the scope is simply not taken: from Ashbridge the find of a new
// place is a find in Ashbridge (resolved nearby, nothing moved), and a GO to a known place outside is an ordinary GO
// (authorized, default arrival by the reply); neither books a move at command time nor names the hunting land
// Mechanikrunde N7 A (ENT-423): the find in Ashbridge reads as an ordinary way ("here in Ashbridge: where the story shows him get there" until then)
test('local habitat scope cannot be supplied from another place or for a known outside destination', () => {
    const f = fixture.habitats[0], habitat = f.state.quests[f.quest].hunt.at;
    const outside = structuredClone(f.state);
    outside.scene.at = 'loc.ashbridge.guild_hall';
    for (const [s, to, status, line] of [[outside, f.command.to, 'resolved', /, a place not known yet: he arrives there unless the story shows something stop him/], [f.state, 'loc.ashbridge.guild_hall', 'authorized', /^1\. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless/]]) {
        const r = playerTurnV4(s, c, f.input, { c: true, commands: [{ ...f.command, to, within: habitat }] });
        assert.equal(r.outcome.resolutions[0].status, status);
        assert.match(r.outcome.actions[0], line);
        assert.doesNotMatch(r.outcome.actions[0], /quarry track/, 'the hunting land is no scope of it');
        assert.equal(r.events.some(e => e.t === 'scene.moved'), false);
    }
});
test('scope does not fabricate an unconfirmed arrival or relocate a known creature', () => {
    // Arch-P3/4 (§13.4.5, ADAPTED MOCK): fixture.habitats[0] → habitats[0], the recording carried over to the area model
    // (withAreas, as the original habitat tests above): on the raw state the quarry track is a plain site, no area, so the
    // engine gives the wolves no habitat
    const f = habitats[0], habitat = f.state.quests[f.quest].hunt.at;
    const turn = playerTurnV4(f.state, c, f.input, { c: true, commands: [{ ...f.command, within: habitat }] });
    const answer = structuredClone(f.answer);
    answer.expected['1'].arrived = false;
    answer.deltas = answer.deltas.filter(d => d.type !== 'arrive');
    const r = applyWorld(turn.state, c, contractValue(answer, turn.state, c), { prose: f.prose, msg: 500 });
    assert.equal(r.state.scene.at, turn.state.scene.at);
    // Arch-P3/4 (§13.4.5, §13.7.3): the wolves of the unreached den were refused (no creature) → creature lines are taken where
    // he is (no scene refusal); the engine gives them the area he is in as habitat
    const made = r.events.filter(e => e.t === 'entity.created' && e.d.entity.kind === 'creature').map(e => e.d.entity.id);
    assert.equal(made.length, 4);
    assert.ok(made.every(id => r.state.scene.present.includes(id) && r.state.entities[id].habitat === habitat), JSON.stringify(made.map(id => r.state.entities[id].habitat)));
});
test('selected products that are explicitly excluded are refused; excluding another product is allowed', () => {
    const f = fixture.purchase, offer = f.state.offers[f.command.offer];
    assert.match(acceptanceWhy({ ...f.command, quote: 'I take the box bed, not the cot.', lines: ['l3'], agreed_gold: null }, offer, 'innkeeper'), /excluded/);
    assert.equal(acceptanceWhy({ ...f.command, quote: 'I take the box bed, not the cot.', lines: ['l4'], agreed_gold: null }, offer, 'innkeeper'), null);
});
// Build .144 (S2): separately priced selections book their stored prices; item prices in his words are not read again
// (the stored total is what he accepts; an explicit other total is agreed_gold and stops it)
test('separately priced selections book their stored prices; an explicit other total stops them', () => {
    const f = fixture.purchase, offer = f.state.offers[f.command.offer];
    assert.equal(acceptanceWhy({ ...f.command, quote: 'I take the box bed for 4 gold and stew for 2 gold.', lines: ['l2', 'l4'] }, offer, 'innkeeper'), null);
    assert.equal(acceptanceWhy({ ...f.command, quote: 'I take the box bed for 2 gold and stew for 4 gold.', lines: ['l2', 'l4'] }, offer, 'innkeeper'), null);
    assert.ok(acceptanceWhy({ ...f.command, quote: 'I take the box bed and stew for 5 gold.', lines: ['l2', 'l4'], agreed_gold: 5 }, offer, 'innkeeper'));
});
for (const status of [401, 403, 404]) test(`HTTP ${status} is not made transient by a misleading message`, () => {
    assert.equal(recovery.providerResponseError(status, { error: { message: 'Internal Server Error' } }).retryable, false);
});

test('correct original order books one bed and stew once, and survives event replay', () => {
    const f = fixture.purchase;
    const turn = playerTurnV4(f.state, c, f.input, { c: true, commands: [{ ...f.command, lines: ['l2', 'l4'] }] });
    assert.equal(turn.events.filter(e => e.t === 'coin.changed').reduce((n, e) => n + e.d.delta, 0), -6);
    assert.equal(turn.events.filter(e => e.t === 'service.granted' && e.d.service === 'lodging').length, 1);
    assert.ok(turn.events.some(e => e.t === 'object.created' && /stew/.test(e.d.object.name)));
    const replay = structuredClone(f.state);
    for (const e of JSON.parse(JSON.stringify(turn.events))) applyEvent(replay, e);
    assert.deepEqual(replay, turn.state);
    const repeated = playerTurnV4(turn.state, c, f.input, { c: true, commands: [{ ...f.command, lines: ['l2', 'l4'] }] });
    assert.equal(repeated.events.some(e => e.t === 'coin.changed'), false);
});

async function pendingReply() {
    const g = new Chat4(c);
    await g.player('Mage');
    await g.player('Flame Lance and Arcane Ward');
    await g.player('I walk to the Guild hall.', [{seq:1,type:'go',to:{new:'Guild hall'},quote:'I walk to the Guild hall.'}]);
    const id = g.chat.push({ mes: 'The innkeeper nods.', is_user: false, extra: {} }) - 1;
    processReplyAny(g.chat, id, c);
    return { g, id };
}
// Arch-Paket 4 (§13.7.4): adapted expectation – the call limit is the primary call plus the ONE emergency retry; failing
// both, the record is failed + incomplete with the standard results and no world_not_applied continuation (nothing blocks)
test('transient exhaustion keeps the call limit (one emergency retry) and a resumable turn', async () => {
    const { g, id } = await pendingReply();
    const booked = structuredClone(rec(g.chat[id - 1]).events);
    let calls = 0;
    await runExtraction(g.chat, id, c, async () => {
        calls++;
        if (calls === 1) return 'invalid JSON';
        throw recovery.providerResponseError(200, { error: { message: 'Internal Server Error' } });
    });
    assert.equal(calls, 2);
    assert.equal(rec(g.chat[id]).extraction.status, 'failed');
    assert.equal(rec(g.chat[id]).extraction.incomplete, true);
    assert.equal(rec(g.chat[id]).continuation, undefined);
    assert.deepEqual(rec(g.chat[id - 1]).events, booked);
});
for (const error of [{ code: 'invalid_api_key', message: 'Internal Server Error' }, { code: 'insufficient_quota', message: 'quota exhausted' }])
    test(`permanent ${error.code} neither retries nor disguises itself as a model continuation`, async () => {
        const { g, id } = await pendingReply();
        let calls = 0;
        await runExtraction(g.chat, id, c, async () => {
            calls++;
            throw recovery.providerResponseError(200, { error });
        });
        assert.equal(calls, 1);
        assert.equal(rec(g.chat[id]).extraction.error_kind, 'provider');
        assert.equal(rec(g.chat[id]).continuation, undefined);
    });
