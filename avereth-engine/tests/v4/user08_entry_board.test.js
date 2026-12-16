// Original User08 .205, M11 board and M19/M21 entry. The fixture keeps the message/event prefix,
// the two physical board answers, the original plans and M22's extraction (main: user-20261122-161817-205).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { speciesAnchor, speciesMatches } from '../../src/content.js';
// (removed with the Board generator: parseBoard)
import { foldChat } from '../../src/host.js';
import { boardFor, prepareGenerationAsync, processReplyAny, runExtraction } from './adapted/runtime.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { playerTurnV4 } from '../../src/v4/turn.js';

const content = await loadProductContent();
const f = JSON.parse(gunzipSync(readFileSync(new URL('./fixtures/user08_205_entry_board.json.gz', import.meta.url))));
const root = 'loc.old_crown_catacombs';
const first = root + '.l1_s1';
function folded(chat) {
    const result = foldChat(chat);
    assert.deepEqual(result.errors, []);
    return result.state;
}
async function play(index, boards = []) {
    const chat = structuredClone(f.chat.slice(0, index + 1));
    delete chat[index].extra.avereth;
    const calls = [];
    await prepareGenerationAsync(chat, content, { llm: async ({purpose}) => {
        calls.push(purpose);
        if (purpose === 'plan') return f.plans[index];
        assert.equal(purpose, 'board');
        assert.ok(boards.length, 'unexpected extra board request');
        return boards.shift();
    }});
    return {chat, calls};
}

for (const index of [19, 21]) test('User08 original entry at M' + index + ' needs reply-bound arrival', async () => {
    const {chat, calls} = await play(index);
    assert.deepEqual(calls, ['plan']);
    const before = folded(chat);
    assert.equal(before.last.outcome.resolutions[0].status, 'authorized');
    assert.equal(before.scene.at, root);
    assert.equal(before.places[first], undefined);
    assert.equal(before.last.outcome.auth.gos[0].within, undefined);
    chat.push({is_user:false, mes:f.chat[22].mes, extra:{}});
    assert.ok(processReplyAny(chat, index + 1, content, {}).extract);
    await runExtraction(chat, index + 1, content, async () => JSON.stringify(f.entryReport));
    assert.equal(chat.at(-1).extra.avereth.extraction.status, 'applied');
    const state = folded(chat);
    assert.equal(state.scene.at, first);
    assert.deepEqual(state.scene.present, folded(f.chat).scene.present);
});

function step(state, changes = {}) {
    const cmd = {...JSON.parse(f.plans[19]).commands[0], ...changes};
    return playerTurnV4(state, content, cmd.quote, {c:true, commands:[cmd], msg:19});
}
test('an unconfirmed entry cannot book the room or the two foes', async () => {
    const {chat} = await play(19);
    chat.push({is_user:false, mes:'Alaric pauses at the threshold.', extra:{}});
    assert.ok(processReplyAny(chat, 20, content, {}).extract);
    const report = {scene:'here', expected:{1:{arrived:false, at:null, with:null, met:null}}, deltas:[]};
    await runExtraction(chat, 20, content, async () => JSON.stringify(report));
    const state = folded(chat);
    assert.equal(chat[20].extra.avereth.extraction.status, 'applied');
    assert.equal(state.scene.at, root);
    assert.equal(state.places[first], undefined);
    assert.deepEqual(state.scene.present, folded(f.chat.slice(0,19)).scene.present);
});
test('entry rejects remote scopes, a different destination, and ordinary exploration at the gate', () => {
    const gate = folded(f.chat.slice(0, 19));
    // Arch-P3/4 (§13.8 habitatPlace / within as habitat scope removed): refused 'invalid local habitat scope' → a within of
    // another town is no scope: his "i enter the dungeon" at the gate is the entry it says; a way to another town is an
    // ordinary way there
    const remote = step(gate, {within:'loc.alderwatch'});
    assert.deepEqual([remote.outcome.resolutions[0].status, remote.outcome.auth.gos.map((g) => g.section?.id)], ['authorized', [first]]);
    const elsewhere = step(gate, {to:'loc.alderwatch'});
    assert.deepEqual([elsewhere.outcome.resolutions[0].status, elsewhere.outcome.auth.gos.map((g) => [g.to, g.mode])], ['authorized', [['loc.alderwatch', 'travel']]]);
    for (const changes of [
        {quote:'I go on to the herb garden', to:{new:'the herb garden'}},
        {quote:'I enter the watch house', to:{new:'the watch house'}},
    ]) {
        const r = step(gate, changes);
        assert.equal(r.outcome.resolutions[0].status, 'refused');
        assert.equal(r.outcome.auth.gos.length, 0);
    }
    const away = folded(f.chat.slice(0, 17));
    assert.notEqual(away.scene.at, root);
    // Arch-P3/4 (§13.4.3): gos 0 → away from the gate the entry words are an open find where he is: no Dungeon section,
    // nothing entered
    const far = step(away);
    assert.deepEqual([far.outcome.auth.gos.length, far.outcome.auth.gos[0].section ?? null], [1, null]);
    const twoSteps = [{seq:1, type:'go', to:'loc.alderwatch', quote:'I return to Alderwatch'},
        {...JSON.parse(f.plans[19]).commands[0], seq:2}];
    const route = playerTurnV4(gate, content, 'I return to Alderwatch and then I enter the dungeon', {c:true, commands:twoSteps});
    assert.equal(route.outcome.auth.gos.length, 1);
    assert.equal(route.outcome.auth.gos[0].to, 'loc.alderwatch');
    assert.equal(route.outcome.resolutions[1].reason, 'invalid local habitat scope');
});
test('entry still requires a free place and consent to a nonwaived fee', () => {
    for (const obstacle of ['fee', 'capacity']) {
        const s = folded(f.chat.slice(0, 19));
        if (obstacle === 'fee') {
            s.dungeons[root].gate.contract_free = false;
            s.dungeons[root].gate.fee_gold = 25;
        } else s.dungeons[root].capacity = 0;
        const r = step(s);
        assert.equal(r.outcome.resolutions[0].reason, obstacle === 'fee' ? 'fee' : 'gate');
        assert.equal(r.outcome.auth.gos.length, 0);
        assert.equal(r.state.entities.pc.sheet.gold, s.entities.pc.sheet.gold);
        assert.equal(r.state.scene.at, root);
    }
});

test('re-entry uses the established first room and its actual passage', () => {
    const s = folded(f.chat.slice(0,19));
    const visited = folded(f.chat);
    s.places[first] = visited.places[first];
    s.links = visited.links;
    const open = step(s, {to:first});
    assert.equal(open.outcome.auth.gos[0].to, first);
    assert.equal(open.state.scene.at, root);
    const link = Object.values(s.links).find(l => l.a === root && l.b === first);
    s.features['feature.door'] = {id:'feature.door', name:'locked door', kind:'obstacle', status:'active', at:root};
    link.feature = 'feature.door';
    const blocked = step(s, {to:first});
    assert.equal(blocked.outcome.resolutions[0].reason, 'blocked');
    assert.equal(blocked.outcome.auth.gos.length, 0);
});

const boardEvents = chat => chat[11].extra.avereth.events.filter(e =>
    ['place.created','quest.created','board.refreshed'].includes(e.t));

test('an unlisted species can retain its supplied anchor without providing catalog evidence for a repair', () => {
    assert.equal(speciesAnchor(content, 'moon burrower', 'aquatic').id, 'aquatic');
    assert.deepEqual(speciesMatches(content, 'moon burrower'), []);
});
