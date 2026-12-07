// GPT-CX-04. The normal host replays a User24 starting scene. The two observers,
// walk, prose and extractor reports are synthetic. All model answers are local.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { foldChat } from '../../src/host.js';
import { playTurn, PLAN, EXTRACT } from '../helpers/movement_chain.js';

const archive = new URL('./fixtures/user24_originals.json.gz', import.meta.url);
const prefix = JSON.parse(gunzipSync(readFileSync(archive))).chat.slice(1, 62);
const bathhouse = 'loc.glassmere.bathhouse_by_the_old_laundry_weir';
const lanternShop = 'loc.glassmere.lantern_stone_sellers_shop';
const physiker = 'loc.glassmere.physikers_shop_on_tanners_row';
const mira = 'npc.mira_watcher';
const nell = 'npc.nell_porter';

for (const [id, name] of [[mira, 'Mira'], [nell, 'Nell']]) {
    const entity = {
        id, name, kind: 'npc', status: 'alive', at: bathhouse, descriptors: ['porter'],
        traits: '', created: { turn: 1, minute: 0 }, card: {},
    };
    prefix.at(-1).extra.avereth.events.push(
        { t: 'entity.created', d: { entity } },
        { t: 'scene.entered', d: { id, band: 'SHORT' } }
    );
}

const walkToShop = { seq: 1, type: 'go', to: lanternShop, quote: 'i walk to the lantern-stone seller' };
const walkToPhysiker = { seq: 2, type: 'go', to: physiker, quote: 'then i go to the physiker' };
const atShop = { type: 'arrive', at: lanternShop, step: 1, evidence: 'He walked to the lantern-stone seller' };
const atPhysiker = { type: 'arrive', at: physiker, step: 2, evidence: 'He went on to the physiker' };
const unaware = { type: 'aware', who: mira, level: 'unaware', evidence: 'Mira did not notice Alaric' };
const lamplighter = {
    type: 'person.new', ref: 'lamplighter', role: 'lamplighter', desc: ['lantern worker'],
    at: lanternShop, present: true, relevant: true,
};
const unawareLamplighter = { ...unaware, who: 'lamplighter', evidence: 'The lamplighter did not notice Alaric' };
const prose = 'Nell walked out. Mira did not notice Alaric. He walked to the lantern-stone seller. The lamplighter did not notice Alaric. He went on to the physiker.';

async function playVisit(deltas, commands = [walkToShop, walkToPhysiker], start = prefix) {
    const expected = Object.fromEntries(commands.map(command => [command.seq, { arrived: true }]));
    const numbered = deltas.map((delta, index) => ({ ...delta, seq: index + 1 }));
    const extraction = EXTRACT({ scene: null, expected, deltas: numbered });
    const input = commands.map(command => command.quote).join(', ') || 'i look around';
    const turn = await playTurn(start, `*${input}*`, prose, {
        plan: [PLAN(commands)], extract: [extraction, { ...extraction, purpose: 'extract_repair' }],
    });
    const record = turn.chat[turn.x].extra.avereth;
    assert.equal(record.extraction.status, 'applied');
    const saved = foldChat(JSON.parse(JSON.stringify(turn.chat)));
    assert.deepEqual(saved.errors, []);
    return { state: saved.state, record };
}

function firstSight(record, observer) {
    return record.events.filter(event => event.t === 'knowledge.gained'
        && event.d.who === observer && event.d.about === 'f.pc.appearance');
}

function sightMemories(record, observer) {
    return record.events.filter(event => event.t === 'memory.recorded'
        && event.d.memory.id.endsWith('.seen.' + observer));
}

function rejected(record, type, rule) {
    return (record.rejected || []).some(row => row.type === type && (!rule || row.rule === rule));
}

function localLamplighter(state) {
    const id = state.scene.present.find(who => state.entities[who]?.descriptors?.includes('lamplighter'));
    assert.ok(id, 'the lamplighter is present at the confirmed shop');
    return id;
}

test('CX04 a future, wrong or unmarked destination awareness cannot erase an earlier encounter', async () => {
    const variants = [
        { binding: { stop: 1 } }, { binding: {} }, { binding: { scene: physiker } },
        { binding: { stop: 0 }, refused: true }, { binding: { stop: 99 }, refused: true },
        { binding: { stop: 1, scene: physiker }, refused: true },
    ];
    for (const { binding, refused } of variants) {
        const { state, record } = await playVisit([atShop, { ...unaware, ...binding }, atPhysiker]);
        assert.equal(state.scene.at, physiker);
        const witnessed = firstSight(record, mira);
        assert.equal(witnessed.length, 1, JSON.stringify(binding));
        assert.equal(sightMemories(record, mira).length, 1);
        const arrival = record.events.findIndex(event => event.t === 'scene.moved' && event.d.at === lanternShop);
        assert.ok(record.events.indexOf(witnessed[0]) < arrival, 'Mira saw him before he left the bathhouse');
        if (refused) assert.ok(rejected(record, 'aware', 'scene_context'));
    }
});

test('CX04 awareness at a confirmed departure, explicit or unmarked, keeps that observer from seeing him', async () => {
    for (const binding of [{ stop: 0 }, {}]) {
        const { state, record } = await playVisit([{ ...unaware, ...binding }, atShop, atPhysiker]);
        assert.equal(state.scene.at, physiker);
        assert.equal(firstSight(record, mira).length, 0);
        assert.equal(sightMemories(record, mira).length, 0);
        assert.equal(firstSight(record, nell).length, 1);
    }
});

test('CX04 an actual refused arrival cannot hide a local observer', async () => {
    const wrongArrival = { ...atShop, at: 'loc.alderwatch.guild_hall' };
    const { state, record } = await playVisit([wrongArrival, { ...unaware, stop: 1 }], [walkToShop]);
    assert.equal(state.scene.at, bathhouse);
    assert.ok(rejected(record, 'arrive'));
    assert.ok(rejected(record, 'aware', 'scene_context'));
    assert.equal(firstSight(record, mira).length, 1);
});

test('CX04 an unaware newcomer bound to their actual arrival stays unaware', async () => {
    const { state, record } = await playVisit([lamplighter, unawareLamplighter, atShop], [walkToShop]);
    const observer = localLamplighter(state);
    assert.equal(state.scene.awareness[observer], 'unaware');
    assert.equal(firstSight(record, observer).length, 0);
    assert.equal(firstSight(record, mira).length, 1);
});

test('CX04 a second description of the current stop does not end a witness’s visit', async () => {
    const { state, record } = await playVisit([atShop, lamplighter, atShop, { ...unawareLamplighter, stop: 3 }], [walkToShop]);
    assert.ok(!rejected(record, 'arrive') && !rejected(record, 'aware'));
    const moves = record.events.filter(event => event.t === 'scene.moved' && event.d.at);
    assert.deepEqual(moves.map(event => event.d.at), [lanternShop]);
    const observer = localLamplighter(state);
    assert.equal(state.scene.awareness[observer], 'unaware');
    assert.equal(firstSight(record, observer).length, 0);
});

test('CX04 one observer leaves before another observer’s valid awareness in the same visit', async () => {
    const { state, record } = await playVisit([{ type: 'leave', who: nell }, { ...unaware, stop: 0 }], []);
    assert.ok(!state.scene.present.includes(nell));
    assert.equal(firstSight(record, nell).length, 1);
    assert.equal(firstSight(record, mira).length, 0);
});

test('CX04 destination stealth keeps its own check and cannot hide him from the witness left at departure', async () => {
    const sneak = { ...walkToShop, quote: 'i sneak to the lantern-stone seller', manner: { kind: 'stealth', scope: 'destination' } };
    const { state, record } = await playVisit([atShop, { ...unaware, stop: 1 }], [sneak]);
    assert.equal(state.scene.at, lanternShop);
    assert.ok(record.events.some(event => event.t === 'check.recorded' && event.d.what === 'arrival stealth'));
    assert.ok(rejected(record, 'aware', 'npc_presence'));
    assert.ok(!state.scene.present.includes(mira));
    assert.equal(firstSight(record, mira).length, 1);
});

test('CX04 even a correctly bound unaware rejected by the wary rule cannot erase a genuine first sight', async () => {
    const start = structuredClone(prefix);
    const now = foldChat(start).state.clock.minute;
    start.at(-1).extra.avereth.events.push({ t: 'entity.updated', d: { id: mira, set: { wary: { minute: now } } } });
    const { state, record } = await playVisit([{ ...unaware, stop: 0 }], [], start);
    assert.equal(state.scene.at, bathhouse);
    assert.ok(rejected(record, 'aware', 'engine_owned'));
    assert.equal(firstSight(record, mira).length, 1);
    assert.equal(sightMemories(record, mira).length, 1);
});
