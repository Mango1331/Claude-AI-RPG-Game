// .281 Etappe 1 – F4a Prüfstufe 1 (Fachplan F §7.1–7.3, §10.3 F4a; Beleg 07 §3–6; ENT-269, ENT-328, ENT-340, ENT-341).
// One linear Prüfer over stored chats (tools/replay/mechanical_invariants.mjs checkChat: "check, then apply", no copy of
// the state per record): the keys that are booked once in the whole log (src/validate.js createLogScan), S8 (a played
// player message still has its booked text), validateState with the new regions S1–S7 at every player boundary, and the
// linear state equal to the product's fold. Run over the replay corpus, the modern corpus and the User22 fixture.
// Also: career.recorded no longer silent (src/v4/feats.js), the Guild's hunt site found by the place book's name form
// (src/v4/guild.js habitatPlace, found by S1), and #audit on command. "until .280" marks a case red on 502b4c76.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { loadProductContent } from '../helpers.js';
import { engineAt, loadCorpus, goldEngine } from '../../tools/replay/replay.mjs';
import { recording } from '../../tools/gold/convert.mjs';
import * as Prüfer from '../../tools/replay/mechanical_invariants.mjs';
import * as Validate from '../../src/validate.js';
import { validateRecorded, areaChat } from '../helpers/area_model.js';
import { foldChat, messageEvents, rec } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { runCommands } from '../../src/commands.js';
import { bookBoard, parseBoard } from '../../src/v4/guild.js';
import { hash32 } from '../../src/util.js';

const content = await loadProductContent();
const E = await engineAt();
// ADAPTED (Arch-P3, area model): the recordings' hunts predate areas (no migration of old saves); exactly they are excepted
const validateState = validateRecorded;
const missing = (name) => () => { throw new Error(`${name} is not in this build`); };
const checkChat = Prüfer.checkChat || missing('checkChat');
const createLogScan = Validate.createLogScan || missing('createLogScan');
const stateHints = Validate.stateHints || (() => []);
const scanChat = Validate.scanChat || missing('scanChat');

const root = path.resolve(fileURLToPath(new URL('../../', import.meta.url)));
const u22Recorded = gunzipSync(fs.readFileSync(new URL('./fixtures/user22_277.jsonl.gz', import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
function corpora() {
    const chats = loadCorpus().map((r) => [`replay:${r.source.label}`, r.chat]);
    const dir = path.join(root, 'tests/replay/modern'), gz = (n) => JSON.parse(gunzipSync(fs.readFileSync(path.join(dir, `${n}.json.gz`))));
    const pool = gz('messages');
    // Arch P1C: the modern corpus is recorded in the old coins; an engine of gold reads it value-equally adapted on load
    const adapt = goldEngine(E.content) ? recording : (chat) => chat;
    for (const arm of Object.keys(JSON.parse(fs.readFileSync(path.join(dir, 'sources.json'))))) chats.push([`modern:${arm.split('20261127-')[1]}`, adapt(gz(arm).messages.map((k) => pool[k]))]);
    chats.push(['user22', u22Recorded]);
    return chats;
}

test('F4a Stufe 1: the replay corpus, the modern corpus and User22 pass the linear Prüfer at every player boundary', () => {
    const chats = corpora();
    const t0 = performance.now();
    let records = 0, boundaries = 0;
    const hints = new Set();
    for (const [label, chat] of chats) {
        const r = checkChat(E, chat, label);
        records += r.records; boundaries += r.boundaries;
        for (const h of r.hints) hints.add(`${label}: ${h}`);
    }
    const ms = performance.now() - t0;
    assert.equal(chats.length, 44);
    assert.ok(records > 3500 && boundaries > 2000, `${records} records, ${boundaries} states checked`);
    // the only hints of these legitimate histories are S3 separations (a follower left behind, .279 K5.3)
    for (const h of hints) assert.match(h, /: party member npc\.\w+ follows but is not with Alaric at /);
    assert.ok(hints.size > 0);
    assert.ok(ms < 5000, `the whole check took ${Math.round(ms)} ms`);
});

test('F4a S1–S7: each region names its broken state; the whole state of a fight names nothing', () => {
    const s = structuredClone(foldChat(u22Recorded, 28).state); // User22 M27: the fight enc.t12 runs, Dole beside him
    const foe = Object.keys(s.encounter.combatants).find((id) => s.encounter.combatants[id].side === 'hostile');
    s.encounter.line = { lo: -3, hi: 3, x: Object.fromEntries(Object.keys(s.encounter.combatants).map((id, i) => [id, id === 'pc' ? 0 : i % 3])) };
    assert.deepEqual(validateState(s, content), [], 'a whole fight with its line');
    const broken = (change) => { const t = structuredClone(s); change(t); return validateState(t, content); };
    const place = Object.values(s.places).find((p) => p.parent && p.name);
    const object = Object.values(s.objects).find((o) => o.holder?.entity === 'pc');
    const cases = [
        ['S1', (t) => { t.places['loc.twin'] = { ...structuredClone(place), id: 'loc.twin', name: `The ${place.name}` }; }, `places ${place.id} and loc.twin are both`],
        ['S2 quantity (WP-B13)', (t) => { t.objects['obj.t9.zero'] = { id: 'obj.t9.zero', name: 'nothing', kind: 'item', qty: 0, holder: { entity: 'npc.dole' }, marks: [] }; }, 'object obj.t9.zero quantity 0'],
        ['S2 two holders', (t) => { t.objects[object.id].holder.loc = t.scene.at; }, `object ${object.id} has two holders`],
        ['inventory mirror', (t) => { t.entities.pc.sheet.inventory['obj.t9.gone'] = 1; }, 'inventory obj.t9.gone names no object'],
        ['S3 identity', (t) => { (t.party ||= { members: {}, agreements: {}, claims: {} }).members['mon.wolf_x'] = { who: 'mon.wolf_x', mode: 'follow' }; }, 'party member mon.wolf_x is no person of the world'],
        ['S4', (t) => { t.party.members['npc.dole'] = { ...t.party.members['npc.dole'], mode: 'wait', at: 'loc.ashbridge' }; }, `party member npc.dole waits at loc.ashbridge and is present at ${s.scene.at}`],
        ['claim', (t) => { t.party.claims.x = { id: 'x', who: 'npc.dole', amount: 80, paid: 90 }; }, 'party claim x: paid 90 of 80 gold'],
        ['S6 band', (t) => { t.encounter.combatants[foe].current.band = 'CLOSE'; }, `combatant ${foe} band CLOSE`],
        ['S6 line integer', (t) => { t.encounter.line.x[foe] = 9.5; }, `invalid combat line position ${foe} 9.5`],
        ['S6 line identity', (t) => { t.encounter.line.x['npc.ghost'] = 1; }, 'combat line position of missing npc.ghost'],
        ['S6 fighter off the line', (t) => { delete t.encounter.line.x[foe]; }, `combatant ${foe} has no place on the combat line`],
        ['S7 line', (t) => { t.offers.o9 = { id: 'o9', status: 'open', lines: [{ id: 'l1', what: 'rope', qty: 0, price_gold: -2 }] }; }, 'offer o9 line l1 quantity 0'],
        ['S7 bid', (t) => { t.offers.o9 = { id: 'o9', status: 'open', bid: true, terms: 'firm', price_gold: -5, lines: [] }; }, 'offer o9 price -5'],
    ];
    for (const [what, change, message] of cases) {
        const found = broken(change);
        assert.ok(found.some((p) => p.startsWith(message)), `until .280: ${what} not named (${found.join(' | ') || 'no problem'})`);
    }
    // S3 a following member who is elsewhere is a hint, never an integrity problem (a real separation exists)
    const apart = structuredClone(foldChat(u22Recorded, 54).state);
    apart.scene.present = apart.scene.present.filter((id) => id !== 'npc.dole');
    delete apart.scene.positions['npc.dole'];
    apart.party.members['npc.dole'].mode = 'follow';
    assert.deepEqual(validateState(apart, content), []);
    assert.deepEqual(stateHints(apart), [`party member npc.dole follows but is not with Alaric at ${apart.scene.at}`]);
});

test('F4a log scan: a once-only key in two active messages is a second booking; an identical record in swipe_info is an alternative', () => {
    const gift = { t: 'transaction.completed', d: { to: 'pc', from: 'npc.x', gold: 5, gift: { id: 'gift.t3.aa' } } };
    const keys = [
        [{ t: 'quest.created', d: { quest: { id: 'quest.a' } } }, 'contract quest.a created twice'],
        [{ t: 'transaction.completed', d: { from: 'guild', to: 'pc', quest: 'quest.a', gold: 50 } }, 'Guild payout for quest.a twice'],
        [{ t: 'xp.changed', d: { id: 'npc.dole', quest: 'quest.a', amount: 9, xp: 9 } }, 'quest XP for quest.a to npc.dole twice'],
        [gift, 'gift gift.t3.aa booked twice'],
        [{ t: 'encounter.ended', d: { id: 'enc.t5' } }, 'encounter enc.t5 ended twice'],
        [{ t: 'entity.updated', d: { id: 'mon.a', set: { looted: 'enc.t5' } } }, 'mon.a looted twice'],
        [{ t: 'entity.created', d: { entity: { id: 'npc.a' } } }, 'person npc.a created twice'],
        [{ t: 'career.recorded', d: { source: 'fight:enc.t5' } }, 'career source fight:enc.t5 recorded twice'],
    ];
    for (const [e, message] of keys) {
        const scan = createLogScan();
        scan.events([e], 'message 3');
        assert.deepEqual(scan.problems, []);
        scan.events([structuredClone(e)], 'message 9');
        assert.deepEqual(scan.problems, [`message 9: ${message} (first at message 3)`]);
    }
    const order = createLogScan();
    order.events([{ t: 'turn.begun', d: { turn: 4 } }, { t: 'time.advanced', d: { minutes: 10 } }], 'message 1');
    order.events([{ t: 'turn.begun', d: { turn: 4 } }, { t: 'time.advanced', d: { minutes: -5 } }, { t: 'party.claim', d: { id: 'c', paid: 90, amount: 80 } }], 'message 3');
    assert.deepEqual(order.problems, ['message 3: turn 4 after turn 4', 'message 3: time runs backwards (-5 minutes)', 'message 3: party claim c paid 90 of 80 gold']);
    // §7.3: a reply whose identical record lies in its other swipe (ST's copy of extra) is read once; the same record in
    // a second active message is a second booking; S8: a played player message holds its booked text
    const record = { text_hash: hash32('He takes the coin.'), events: [{ t: 'coin.changed', d: { id: 'pc', value: 5, delta: 5 } }, gift] };
    const reply = { is_user: false, mes: 'He takes the coin.', swipe_id: 0, swipes: ['He takes the coin.', 'He takes the coin.'], swipe_info: [{ extra: { avereth: structuredClone(record) } }, { extra: { avereth: structuredClone(record) } }], extra: { avereth: structuredClone(record) } };
    const player = { is_user: true, mes: 'I hold out my hand.', extra: { avereth: { input_hash: hash32('I hold out my hand.'), events: [{ t: 'turn.begun', d: { turn: 1 } }] } } };
    const host = { eventsOf: messageEvents, recordOf: rec };
    assert.deepEqual(scanChat([player, reply], host), []);
    assert.deepEqual(scanChat([player, reply, structuredClone(reply)], host), ['message 2: gift gift.t3.aa booked twice (first at message 1)']);
    const edited = structuredClone(player);
    edited.mes = 'I keep my hands in my pockets.';
    assert.deepEqual(scanChat([edited, reply], host), ['message 0: the player\'s text is no longer the one its record was booked for']);
});

test('F4a career.recorded: a second record of a source still counts once, no longer silently; the Prüfer refuses it', () => {
    const s = structuredClone(foldChat(u22Recorded, 30).state); // User22 M29 recorded fight:enc.t12
    const again = messageEvents(u22Recorded[29]).find((e) => e.t === 'career.recorded');
    const before = structuredClone(s.career);
    applyEvent(s, again);
    const { repeated, ...counted } = s.career;
    assert.deepEqual(counted, before, 'counted once: stats, feats and style unchanged');
    assert.deepEqual(repeated?.map((r) => r.source), [again.d.source], 'until .280: a repetition left no trace');
    assert.deepEqual(stateHints(s), [`career source ${again.d.source} recorded again at turn ${s.turn} (counted once)`]);
    assert.throws(() => Prüfer.checkEvents(E, foldChat(u22Recorded, 30).state, [again], 'r281'), /career source recorded twice/, 'until .280: the Prüfer let it pass');
});

test('F4a S1 at its producer: a later Guild notice at "the X" hunts at the established X, never a second place of its name', () => {
    const s = structuredClone(JSON.parse(fs.readFileSync(new URL('./fixtures/run13_boards.json', import.meta.url))).states[8]);
    s.guild.boards = {};
    for (const p of Object.values(s.places)) delete p.dungeon;
    const need = { branch: 'loc.glassmere', rank: 'Novice', day: 1, have: [], missing: 1, c: true, progression: true };
    const listing = (where, title) => ({ title, client: 'herders', rank: 'Novice', level: 4, qtype: 'standard', payout_gold: 120, task: 'Cull the wolves.',
        desired_end_state: 'The wolves are culled.', proof: [], objectives: [{ verb: 'DEFEAT', what: 'grey wolf', qty: 2, unit: null, where }],
        habitat: { species: 'grey wolf', anchor: 'wolf', min_level: 4, max_level: 7 } });
    const book = (l) => {
        const parsed = parseBoard(JSON.stringify({ listings: [l] }), content, need, s);
        assert.deepEqual(parsed.refused, [], JSON.stringify(parsed.refused));
        bookBoard(s, content, need, parsed.listings, (e) => applyEvent(s, e));
        return Object.values(s.quests).find((q) => q.title === l.title);
    };
    const first = book(listing('Hollow Gorge cliff nests', 'Wolves at the nests'));
    const second = book(listing('the Hollow Gorge cliff nests', 'More wolves at the nests'));
    const sites = Object.values(s.places).filter((p) => /hollow gorge cliff nests/i.test(p.name));
    assert.equal(sites.length, 1, `until .280: ${sites.map((p) => p.id).join(', ')}`);
    assert.equal(second.hunt.at, first.hunt.at);
    assert.deepEqual(validateState(s, content).filter((p) => p.startsWith('places ')), []);
});

test('F4a #audit: the integrity of the record on command only, as a display; nothing is booked', async () => {
    // ADAPTED MOCK (Arch-P3): the audit shows the engine's own validation; the User22 recording is carried over to the
    // area model first (its hunts predate areas: tests/helpers/area_model.js), the recorded file stays as it is
    const u22 = areaChat(u22Recorded, foldChat);
    const chat = structuredClone(u22);
    chat.push({ is_user: true, mes: '#audit', extra: {} });
    const r = await prepareGenerationAsync(chat, content, { settings: { planner: true }, llm: async () => { throw new Error('no model for a command'); } });
    const record = rec(chat.at(-1));
    assert.equal(record.events.length, 0, 'nothing is booked');
    const panel = record.command.panels.join('\n');
    assert.match(panel, /\[SYSTEM \/\/ AUDIT\]/);
    assert.match(panel, /Integrity \(read only\): state whole \| log every once-only booking booked once/, `until .280: ${panel.split('\n').slice(-3).join(' / ')}`);
    assert.ok(['panels', 'abort', 'context'].includes(r.action), r.action);
    // a problem is listed by name; without the host's log the state is still checked
    const s = structuredClone(foldChat(u22).state);
    s.entities.pc.sheet.inventory['obj.t9.gone'] = 1;
    const shown = runCommands(s, content, '#audit', { auditLog: () => ['message 9: contract quest.a created twice (first at message 3)'] }).panels.join('\n');
    assert.match(shown, /state 1 problem \| log 1 problem\n- inventory obj\.t9\.gone names no object\n- message 9: contract quest\.a created twice/);
    assert.match(runCommands(foldChat(u22).state, content, '#audit').panels.join('\n'), /state whole \| log not scanned here/);
    // never on an ordinary turn: the status line and every turn stay as they were (ENT-269)
    assert.doesNotMatch(runCommands(s, content, '#status').panels.join('\n'), /Integrity/);
});
