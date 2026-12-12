// User28 U28-03 (testrun_10b/user-20261212-025145-287, T20 and T60): the extractor reported the quartz ooze of the
// Glimmerdeep (T20) and the two young wolves at the hollow (T60) without a band on their creature line. They entered the
// scene without a distance (scene.entered band null), and a creature without a band is no tactical target
// (src/v4/scene_handles.js tacticalHere): no attack, area or step could name it. Here: a new creature the reply shows
// here stands at MEDIUM when the reply tells no distance; a told distance (a position line) wins; one not here or one
// only heard (unseen) gets no distance and is no target. The extractor answers are the archived model answers.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { tacticalHere } from '../../src/v4/scene_handles.js';

const content = await loadProductContent();
const F = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user28_287_trade.json.gz', import.meta.url))));
const OOZE = 'mon.glimmerdeep_grotto_c1_l1_e2';
const YOUNG = ['mon.crewolf_young_two_1', 'mon.crewolf_young_two_2'];
const BIG = 'mon.monbig_wolf'; // the deep-voiced wolf of T60, as the engine named it then

// the archived extractor answers of T20 (M44) and T60 (M134), unchanged
const T20 = [
    '{"type":"answer","step":"1","with":null,"met":null}',
    '{"type":"place","ref":"loc.glimmerdeep_grotto.l1_s2","name":"part 2 of level 1","kind":"interior","parent":"loc.glimmerdeep_grotto","known":"here","alaric_here":true}',
    '{"type":"creature","ref":"glimmerdeep_grotto_c1_l1_e2","species":"quartz ooze","anchor":"slime","count":1,"desc":"a cart-wheel-sized puddle of pale shards, quartz fragments in a translucent body, grinding slowly","here":true,"threat":true}',
    '{"type":"aware","who":"glimmerdeep_grotto_c1_l1_e2","level":"suspicious"}',
];
const T60 = [
    '{"type":"place","ref":"loc.wolf_hollow","name":"the wolf hollow by the spring-fed pool","kind":"site","known":"here","alaric_here":true,"desc":"a hollow on the eastern slope bottom with a spring-fed pool, ringed with sedge and beeches; a regular resting place of the wolf pack, strewn with prints and gnawed bones"}',
    '{"type":"creature","ref":"cre.wolf_young_two","species":"wolf","count":2,"desc":"young wolves, lanky and rough-coated, ribs showing; dozing and gnawing a bone by the pool","young":true,"here":true,"anchor":"wolf"}',
    '{"type":"creature","id":"mon.big_wolf","species":"wolf","desc":"the deep-voiced wolf, gone silent somewhere up toward the darker timber beyond the hollow","here":false,"unseen":true,"anchor":"wolf"}',
    '{"type":"position","who":"cre.wolf_young_two","band":"LONG","cover":"none"}',
    '{"type":"aware","who":"cre.wolf_young_two","level":"unaware"}',
    '{"type":"fact","s":"loc.wolf_hollow","p":"is","o":"a regular resting place of the south woods wolf pack, with a spring-fed pool and gnawed deer bones"}',
];

function state(chat, end) {
    const { state: s, errors } = foldChat(chat, end);
    assert.deepEqual(errors, []);
    return s;
}
/** The archived narrator reply of message n on the archived chat before it, read with the given extractor answer. */
async function replay(n, lines) {
    const chat = structuredClone(F.chat.slice(0, n));
    chat.push({ mes: F.chat[n].mes, is_user: false, is_system: false, extra: {} });
    processReplyAny(chat, n, content, {});
    await runExtraction(chat, n, content, async () => lines.join('\n'));
    return { chat, r: rec(chat[n]), s: state(chat) };
}
const entered = (r, id) => r.events.find((e) => e.t === 'scene.entered' && e.d.id === id);
const band = (s, id) => s.scene.positions?.[id]?.band ?? null;
const foes = (s) => tacticalHere(s, { friendly: false });

test('U28 T20 (live answer): the quartz ooze the reply shows here without a distance stands at MEDIUM and is a target', async () => {
    const { r, s } = await replay(44, T20);
    assert.equal(entered(r, OOZE)?.d.band, 'MEDIUM');
    assert.ok(s.scene.present.includes(OOZE));
    assert.equal(band(s, OOZE), 'MEDIUM');
    assert.deepEqual(foes(s), [OOZE]);
});

test('U28 T20: his attack on the ooze starts the fight with it at MEDIUM (combat entry; the fight rules unchanged)', async () => {
    const { chat } = await replay(44, T20);
    chat.push({ is_user: true, is_system: false, mes: 'I strike the quartz ooze.', extra: {} });
    const command = { seq: 1, type: 'use_skill', skill: null, target: OOZE, quote: 'I strike the quartz ooze' };
    await prepareGenerationAsync(chat, content, { llm: async ({ purpose }) => (purpose.startsWith('plan') ? JSON.stringify({ commands: [command] }) : null) });
    const s = state(chat);
    assert.ok(s.encounter, 'the fight began');
    assert.ok(s.encounter.combatants[OOZE], 'the ooze is a combatant');
    assert.equal(s.encounter.combatants[OOZE].band ?? band(s, OOZE), 'MEDIUM');
    assert.ok(!rec(chat.at(-1)).events.some((e) => e.t === 'delta.rejected' || /not a valid target/.test(JSON.stringify(e.d))));
});

test('U28 T60 (live answer): a told distance wins – the young wolves stand at LONG, as the position line says', async () => {
    const { r, s } = await replay(134, T60);
    for (const id of YOUNG) {
        assert.ok(entered(r, id), id);
        assert.equal(band(s, id), 'LONG', id);
    }
    assert.deepEqual(foes(s).filter((id) => YOUNG.includes(id)).sort(), YOUNG);
});

test('U28 T60 (live answer): the big wolf, not here and only heard, enters no scene and is no target', async () => {
    const { r, s } = await replay(134, T60);
    const big = s.entities[BIG];
    assert.equal(big?.kind, 'creature', 'the big wolf is known');
    assert.ok(!entered(r, big.id));
    assert.ok(!s.scene.present.includes(big.id));
    assert.equal(band(s, big.id), null);
    assert.ok(!foes(s).includes(big.id) && !tacticalHere(s).includes(big.id));
});

test('U28 guard: a creature told here but only heard (unseen) gets no distance and is no target', async () => {
    const heard = T60.map((l) => l.includes('"mon.big_wolf"') ? l.replace('"here":false', '"here":true') : l);
    const { s } = await replay(134, heard);
    const big = s.entities[BIG];
    assert.equal(big?.kind, 'creature', 'the big wolf is known');
    assert.equal(band(s, big.id), null);
    assert.ok(!foes(s).includes(big.id) && !tacticalHere(s).includes(big.id));
    for (const id of YOUNG) assert.equal(band(s, id), 'LONG', id);
});

test('U28 guard: the ooze told at LONG by its own position line stands at LONG, not MEDIUM', async () => {
    const { s } = await replay(44, [...T20, '{"type":"position","who":"glimmerdeep_grotto_c1_l1_e2","band":"LONG","cover":"none"}']);
    assert.equal(band(s, OOZE), 'LONG');
    assert.deepEqual(foes(s), [OOZE]);
});
