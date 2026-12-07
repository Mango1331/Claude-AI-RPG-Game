// GPT-K-01 (K1). Perception settles from the observer's actual visit with Alaric under the regular extractor
// contract (no visit number on observations). The host replays a User24 starting scene; the two observers, the
// walk, the prose and the extractor reports are synthetic. All model answers are local.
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
        { t: 'scene.entered', d: { id, band: 'SHORT' } },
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

const firstSight = (record, observer) => record.events.filter(event => event.t === 'knowledge.gained'
    && event.d.who === observer && event.d.about === 'f.pc.appearance');
const sightMemories = (record, observer) => record.events.filter(event => event.t === 'memory.recorded'
    && event.d.memory.id.endsWith('.seen.' + observer));
const rejected = (record, type, rule) => (record.rejected || []).some(row => row.type === type && (!rule || row.rule === rule));
const moves = record => record.events.filter(event => event.t === 'scene.moved' && event.d.at).map(event => event.d.at);

function localLamplighter(state) {
    const id = state.scene.present.find(who => state.entities[who]?.descriptors?.includes('lamplighter'));
    assert.ok(id, 'the lamplighter is present at the confirmed shop');
    return id;
}

test('K1 perception: an unaware report after he left cannot erase the sighting at the place he left', async () => {
    for (const deltas of [[atShop, unaware, atPhysiker], [atShop, atPhysiker, unaware], [atShop, { ...unaware, scene: lanternShop }]]) {
        const { state, record } = await playVisit(deltas, deltas.includes(atPhysiker) ? [walkToShop, walkToPhysiker] : [walkToShop]);
        assert.equal(firstSight(record, mira).length, 1, JSON.stringify(deltas.map(d => d.type)));
        assert.equal(sightMemories(record, mira).length, 1);
        const arrival = record.events.findIndex(event => event.t === 'scene.moved' && event.d.at === lanternShop);
        assert.ok(record.events.indexOf(firstSight(record, mira)[0]) < arrival, 'Mira saw him before he left the bathhouse');
        // a report about someone left behind never brings that person along to the later place
        assert.ok(!state.scene.present.includes(mira), 'Mira stays at the bathhouse');
        assert.equal(state.entities[mira].at, bathhouse);
    }
});

test('K1 perception: an unaware report at the place he is still at keeps that observer from seeing him', async () => {
    const { state, record } = await playVisit([unaware, atShop, atPhysiker]);
    assert.equal(state.scene.at, physiker);
    assert.equal(firstSight(record, mira).length, 0);
    assert.equal(sightMemories(record, mira).length, 0);
    assert.equal(firstSight(record, nell).length, 1);
});

test('K1 perception: an unaware report the engine refuses (wary observer) does not hold a genuine first sight', async () => {
    const start = structuredClone(prefix);
    const now = foldChat(start).state.clock.minute;
    start.at(-1).extra.avereth.events.push({ t: 'entity.updated', d: { id: mira, set: { wary: { minute: now } } } });
    const { state, record } = await playVisit([unaware], [], start);
    assert.equal(state.scene.at, bathhouse);
    assert.ok(rejected(record, 'aware', 'engine_owned'));
    assert.equal(firstSight(record, mira).length, 1);
    assert.equal(sightMemories(record, mira).length, 1);
});

test('K1 perception: an observer leaving does not end another observer’s visit', async () => {
    const { state, record } = await playVisit([{ type: 'leave', who: nell }, unaware], []);
    assert.ok(!state.scene.present.includes(nell));
    assert.equal(firstSight(record, nell).length, 1);
    assert.equal(firstSight(record, mira).length, 0);
    assert.equal(state.scene.awareness[mira], 'unaware');
});

test('K1 perception: an observer who leaves unnoticing, in either report order, is held by the same stay', async () => {
    for (const deltas of [[unaware, { type: 'leave', who: mira }], [{ type: 'leave', who: mira }, unaware]]) {
        const { state, record } = await playVisit(deltas, []);
        assert.ok(!state.scene.present.includes(mira), JSON.stringify(deltas.map(d => d.type)));
        assert.equal(firstSight(record, mira).length, 0, JSON.stringify(deltas.map(d => d.type)));
        assert.equal(firstSight(record, nell).length, 1);
    }
});

test('K1 perception: an unaware newcomer at his actual destination stays unaware; the one left behind saw him', async () => {
    const { state, record } = await playVisit([atShop, lamplighter, unawareLamplighter], [walkToShop]);
    const observer = localLamplighter(state);
    assert.equal(state.scene.awareness[observer], 'unaware');
    assert.equal(firstSight(record, observer).length, 0);
    assert.equal(firstSight(record, mira).length, 1);
});

test('K1 perception: a second description of the current stop does not end a witness’s visit', async () => {
    const { state, record } = await playVisit([atShop, lamplighter, atShop, unawareLamplighter], [walkToShop]);
    assert.ok(!rejected(record, 'arrive') && !rejected(record, 'aware'));
    assert.deepEqual(moves(record), [lanternShop]);
    const observer = localLamplighter(state);
    assert.equal(state.scene.awareness[observer], 'unaware');
    assert.equal(firstSight(record, observer).length, 0);
});

test('K1 perception: destination stealth keeps its own check; the witness left at departure saw him', async () => {
    const sneak = { ...walkToShop, quote: 'i sneak to the lantern-stone seller', manner: { kind: 'stealth', scope: 'destination' } };
    const { state, record } = await playVisit([atShop, unaware], [sneak]);
    assert.equal(state.scene.at, lanternShop);
    assert.ok(record.events.some(event => event.t === 'check.recorded' && event.d.what === 'arrival stealth'));
    assert.ok(!state.scene.present.includes(mira));
    assert.equal(firstSight(record, mira).length, 1);
});

test('K1 presence: whom he left behind is not brought along by a position report; a reported entry still brings them', async () => {
    const position = { type: 'position', who: mira, band: 'SHORT', evidence: 'Mira stood by the counter' };
    const kept = await playVisit([atShop, position], [walkToShop]);
    assert.ok(rejected(kept.record, 'position', 'npc_presence'));
    assert.ok(!kept.state.scene.present.includes(mira));
    assert.equal(kept.state.entities[mira].at, bathhouse);
    const entered = await playVisit([atShop, { type: 'enter', who: mira, evidence: 'Mira came in after him' }], [walkToShop]);
    assert.ok(entered.state.scene.present.includes(mira), 'a reported entry is her own return');
});

test('K1 presence: a known person recorded at his destination is still met there through an observation', async () => {
    const start = structuredClone(prefix);
    const tess = 'npc.tess_lampwright';
    start.at(-1).extra.avereth.events.push({ t: 'entity.created', d: { entity: {
        id: tess, name: 'Tess', kind: 'npc', status: 'alive', at: lanternShop, descriptors: ['lampwright'],
        traits: '', created: { turn: 1, minute: 0 }, card: {},
    } } });
    const { state, record } = await playVisit([atShop, { ...unaware, who: tess, evidence: 'Tess did not notice Alaric' }], [walkToShop], start);
    assert.ok(state.scene.present.includes(tess));
    assert.equal(state.scene.awareness[tess], 'unaware');
    assert.equal(firstSight(record, tess).length, 0);
    assert.equal(firstSight(record, mira).length, 1);
});

test('K1 presence protection: back where he left someone in this reply, an observation meets them there again', async () => {
    const walkBack = { seq: 2, type: 'go', to: bathhouse, quote: 'then i go back to the bathhouse' };
    const atBath = { type: 'arrive', at: bathhouse, step: 2, evidence: 'He went back to the bathhouse' };
    const position = { type: 'position', who: mira, band: 'SHORT', evidence: 'Mira stood by the counter' };
    const { state, record } = await playVisit([atShop, atBath, position], [walkToShop, walkBack]);
    assert.deepEqual(moves(record), [lanternShop, bathhouse]);
    assert.ok(!rejected(record, 'position', 'npc_presence'), JSON.stringify(record.rejected));
    assert.ok(state.scene.present.includes(mira), 'she never left the bathhouse');
    // one who walked off is not waiting there on his return: only a reported entry brings her
    const walked = await playVisit([{ type: 'leave', who: nell, evidence: 'Nell walked out' }, atShop, atBath, { ...position, who: nell, evidence: 'Nell stood by the counter' }], [walkToShop, walkBack]);
    assert.ok(rejected(walked.record, 'position', 'npc_presence'));
    assert.ok(!walked.state.scene.present.includes(nell));
});
