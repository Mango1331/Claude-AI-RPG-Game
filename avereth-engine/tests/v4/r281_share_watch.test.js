// .281 Etappe 4 Teil C – one reading of the share words and the typed watch and shelter of his camp (GPT-Diffreview .280
// GPT-280-07; Fable review .279 W3 and V1; Kanon §2 "Dauerhafte Party" (shares, ENT-305/315) and §8 "Offene Stadtorte,
// Wache und geschütztes Lager" (ENT-130/131); ENT-309 typed meaning instead of growing word lists).
// GPT-280-07/W3: a share the engine cannot book is found beside odds, a chance or a time of day in the same sentence and
// behind a first match that is no share; a chance or a time leaves out only its own match. One reading (party.js shareOf)
// for every caller: the offer and its acceptance, the invitation, the ordinary equal share, half the payout. Never the
// ordinary equal share in its place.
// V1: his own watch and his tent are the planner's typed fields activity.watch and activity.shelter (cmd-1.10); the
// engine checks them (a watch only on his wait; shelter gear held by him or a companion with him) and reads no words of
// his for them. The phrasings are those of the probe recherche/AVERETH_279_FABLE_CODE_REVIEW/reise/p8_words.mjs.
// Fixtures: the User22 originals and a fresh campaign. "until .280" marks a case red on 502b4c76.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { campaign } from './patch8_lib.js';
import { foldChat } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { clone } from '../../src/util.js';
import { Dice } from '../../src/rng.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { resolveCommands } from '../../src/v4/commands.js';
import { buildCatalog } from '../../src/v4/catalog.js';
import * as party from '../../src/party.js';
import * as pulse from '../../src/v4/pulse.js';
import * as planner from '../../src/v4/planner.js';
import { parseInterpretation } from '../../src/v4/interpret.js';
import { reconcileHudPlan } from '../../src/action_input.js';

const content = await loadProductContent();
const u22 = gunzipSync(fs.readFileSync(new URL('./fixtures/user22_277.jsonl.gz', import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const DOLE = 'npc.dole';
const PARTY = { loot: null, goods: null, claim: null, due: null, priority: null, target: null, agreement: null, quest: null, combat: null, share: null, amount: null, money: null };
const { unsupportedShare, invitationShare } = party;

// ------------------------------------------------------------------------------------------------ GPT-280-07, W3
test('GPT-280-07/W3: a share the engine cannot book beside odds, a chance or a time of day, or behind a first match that is no share, is found; the chance or the time alone is none', () => {
    // both kinds of the finding: odds elsewhere in the clause, and a first match that is no share hiding the share
    for (const [words, odd] of [['The odds are good so I offer you 60% of the reward.', '60%'], ["I'm 100 percent with you and want it sixty-forty.", 'sixty-forty']])
        assert.equal(unsupportedShare(words), odd, `until .280: null (${words})`);
    // a ratio beside a real chance or time of day in the same sentence: the share, never the chance or the time
    for (const [words, odd] of [['The odds are 3:1 against us and I want it sixty-forty', 'sixty-forty'],
        ['There is a 70 percent chance we win and I take 60% of the reward', '60%'],
        ['We meet around 10:30 and split the pay sixty-forty', 'sixty-forty']])
        assert.equal(unsupportedShare(words), odd, `until .280: null or "10:30" (${words})`);
    // the chance or the time alone is no share (F14 protection), also beside an equal share
    for (const words of ['The odds are 3:1 against us.', "It's a 70 percent chance we make it", 'Meet me around 6:30 at the gate', "I'm 100 percent with you.", '10 gold and I fight with you; odds are 3:1 against us'])
        assert.equal(unsupportedShare(words), null, words);
    assert.deepEqual(invitationShare('Around 10:30 we split the pay equally and team up', null), { equal: true }, 'until .280: {odd:"10:30", mixed:true} (talk)');
    // different partial offers: the share it cannot book stays talk beside the equal share or half the pay, and the one his
    // share words name is told
    assert.deepEqual(invitationShare('Fifty-fifty on the pay, but seventy percent of the loot for me', null), { odd: 'seventy percent', mixed: true });
    assert.deepEqual(invitationShare('Half the pay and 60% of the loot for me', null), { odd: '60%' });
    assert.equal(unsupportedShare("I'm 100 percent with you: half the pay now and 60% of the loot for me"), '60%', 'until .280: "100 percent"');
    // a rejected proposal and a new 50:50: his quote of the step names the equal share (in words or in digits)
    assert.deepEqual(invitationShare('Fifty-fifty and we team up', 'Sixty-forty? No. Fifty-fifty and we team up'), { equal: true });
    assert.deepEqual(invitationShare('50:50 and we team up', '60:40? No. 50:50 and we team up'), { equal: true }, 'until .280: {odd:"60:40"} (his quote named no share)');
    // one reading for every caller: the same words are the equal share, half the payout or a share it cannot book
    assert.equal(typeof party.shareOf, 'function', 'until .280: four separate lists, no shareOf');
    assert.deepEqual(party.shareOf('split it fifty-fifty'), { odd: null, equal: true, half: true });
    assert.deepEqual(party.shareOf('half the pay'), { odd: null, equal: false, half: true });
    assert.deepEqual(party.shareOf('even shares for us'), { odd: null, equal: true, half: false });
    assert.deepEqual(party.shareOf("It's a fifty-fifty chance, but 10 gold and I fight with you"), { odd: null, equal: false, half: false }, 'a fifty-fifty chance is no share');
    assert.deepEqual(party.shareOf("There's a 50/50 chance we die, but 10 gold and I fight with you"), { odd: null, equal: false, half: false }, '50/50 in digits: the same');
    assert.deepEqual(party.shareOf("We'd likely split it evenly"), { odd: null, equal: true, half: true }, 'its own share words are nearer than "likely"');
    assert.deepEqual(party.shareOf('Come with me to the Warrens'), { odd: null, equal: false, half: false });
});

/** User22 M17 with his words and the planner's step; the partner accepts (as tests/v4/k279_gpt279.test.js). */
async function invite(words, command) {
    const copy = u22.slice(0, 18).map((m) => structuredClone(m));
    delete copy[17].extra.avereth;
    copy[17].mes = `*i step back with dole and look at him* ${words}`;
    const calls = [];
    const r = await prepareGenerationAsync(copy, content, { type: 'normal', settings: {}, llm: async ({ purpose, messages }) => {
        calls.push(purpose);
        if (purpose.startsWith('plan')) return JSON.stringify({ commands: [{ seq: 1, type: 'party', who: DOLE, ...PARTY, quote: words, ...command }] });
        const { invitation, who } = JSON.parse(messages.at(-1).content);
        return JSON.stringify({ invitation, who, decision: 'accept' });
    } });
    const s = foldChat(copy, 18).state;
    const member = s.party?.members?.[DOLE];
    return { calls, member, terms: member ? s.party.agreements[member.agreement]?.terms : null, panel: (r.panels || []).join('\n') + JSON.stringify(copy[17].extra?.avereth?.command || '') };
}

test('GPT-280-07: the share his offer or invitation names is never replaced by the ordinary equal share; his new 50:50 after a rejected 60:40 is the ordinary invitation', async () => {
    // his offer with odds in the same sentence: talk, no open agreement without the condition
    const s = structuredClone(foldChat(u22, 54).state);
    if (!s.scene.present.includes(DOLE)) s.scene.present.push(DOLE);
    const events = [];
    const quote = 'The odds are good so I offer you 60% of the reward if you join me';
    const r = party.partyDecision(s, content, { act: 'offer', who: DOLE, quote, seq: 1 }, `*${quote}*`, 'pc', (e) => events.push(e), () => false);
    assert.equal(r.code, 'unsupported_share', 'until .280: resolved, an open agreement without the share');
    assert.match(r.line, /PARTY DISCUSSION — "60%" is a share the engine cannot book/);
    assert.deepEqual(events, []);
    // his invitation whose first match is no share: talk, no partner decision, nothing booked
    const hidden = await invite("I'm 100 percent with you and want it sixty-forty, so team up with me", { act: 'invite' });
    assert.ok(!hidden.member, 'until .280: Dole joined on the ordinary equal share');
    assert.ok(!hidden.calls.includes('party_decision'));
    assert.match(hidden.panel, /PARTY DISCUSSION — \\?"sixty-forty\\?" is a share the engine cannot book/);
    // a rejected proposal and his new 50:50: his own quote is the ordinary invitation, decided by Dole himself
    const counter = await invite('60:40? No. 50:50 and we team up', { act: 'invite', quote: '50:50 and we team up' });
    assert.equal(counter.member?.mode, 'follow', 'until .280: talk about "60:40" (the rejected proposal decided)');
    assert.ok(counter.calls.includes('party_decision'));
    assert.ok(!counter.terms.half && !counter.terms.gold, 'the ordinary equal share');
    const timed = await invite('Around 10:30 we split the pay equally and team up', { act: 'invite' });
    assert.equal(timed.member?.mode, 'follow', 'until .280: talk about "10:30"');
});

// ------------------------------------------------------------------------------------------------ V1 watch and shelter
const REALM = 'realm.valedorn_crown';
const ACT = (kind, quote, fields = {}) => ({ type: 'activity', kind, what: null, minutes: 120, until: null, quote, ...fields });
const TENT = { id: 'obj.tent', name: 'canvas tent', kind: 'item', stack: false, qty: 1, unit: null, holder: { entity: 'pc' }, marks: [], for_quests: [], source: { how: 'bought' } };
async function camp({ doran = false } = {}) {
    const s = clone((await campaign(content)).state());
    s.scene.at = REALM;
    s.scene.present = ['pc'];
    s.clock.minute = Math.floor(s.clock.minute / 1440) * 1440 + 22 * 60;
    s.objects[TENT.id] = clone(TENT);
    if (doran) {
        s.entities['npc.doran'] = { id: 'npc.doran', kind: 'npc', name: 'Doran', descriptors: ['young mage'], traits: '', status: 'alive', at: REALM, created: { turn: 1, minute: 0 }, card: {} };
        s.scene.present.push('npc.doran');
        s.party ||= { members: {}, agreements: {}, claims: {} };
        s.party.members['npc.doran'] = { who: 'npc.doran', mode: 'follow', standard: true, combat: true, watch: false, priority: null, at: REALM };
    }
    return s;
}
const shelter = (s, c) => pulse.shelterOf(s, content, s.scene.at, c)?.how ?? null;
const pcWatches = (s, c) => pulse.watchersOf(s, content, c).some((w) => w.id === 'pc');

test('V1 (p8_words): his tent and his own watch are the planner\'s typed fields; the engine checks them and reads no words of his', async () => {
    const s = await camp();
    // the shelter: his words decide nothing, the field names the gear he uses
    for (const [quote, field, want] of [['I pitch my tent and sleep till dawn', 'obj.tent', 'gear'],
        ['I sleep under the stars; the tent stays in my pack', null, null],
        ['I sleep in the open, my tent still rolled up', null, null],
        ['I sleep beside the fire and keep the tent packed', null, null],
        ['Ich schlage mein Zelt auf und schlafe', 'obj.tent', 'gear']])
        assert.equal(shelter(s, ACT('sleep', quote, { shelter: field })), want, `until .280: "gear" for the stays-in-pack and rolled-up phrasings, null for the German one (${quote})`);
    // his own watch: only on his wait the planner marks as his watch
    for (const [quote, field, want] of [['I keep watch over the camp', true, true],
        ['I wait for Doran to take the watch', null, false],
        ['I wait until the town guard has passed', null, false],
        ['I wait and watch the road', null, false],
        ['I sit by the fire and stay awake, listening', true, true]])
        assert.equal(pcWatches(s, ACT('wait', quote, { watch: field })), want, `until .280: Doran's watch was his, staying awake listening none (${quote})`);
});

test('V1: the engine checks the fields: a held tent or tarp of his company, his watch only on a wait; a missing field (an older answer) is neither', async () => {
    const s = await camp({ doran: true });
    const sleep = (fields) => ACT('sleep', 'I pitch my tent and sleep till dawn', fields);
    assert.equal(shelter(s, sleep({})), null, 'no field: no shelter (an older answer)');
    assert.equal(shelter(s, sleep({ shelter: { new: 'my tent' } })), null, 'no object of his');
    s.objects['obj.sword'] = { ...clone(TENT), id: 'obj.sword', name: 'iron sword' };
    assert.equal(shelter(s, sleep({ shelter: 'obj.sword' })), null, 'no shelter gear');
    s.objects[TENT.id].holder = { place: REALM };
    assert.equal(shelter(s, sleep({ shelter: TENT.id })), null, 'a tent lying here is held by no one of his company');
    s.objects[TENT.id].holder = { entity: 'npc.doran' };
    assert.deepEqual(pulse.shelterOf(s, content, s.scene.at, sleep({ shelter: TENT.id })), { how: 'gear', what: 'canvas tent', object: TENT.id }, 'a companion with him holds it');
    s.party.members['npc.doran'].mode = 'wait';
    assert.equal(shelter(s, sleep({ shelter: TENT.id })), null, 'a companion who is not with him');
    s.party.members['npc.doran'].mode = 'follow';
    s.objects[TENT.id].qty = 0;
    assert.equal(shelter(s, sleep({ shelter: TENT.id })), null, 'none left');
    // the watch: on a sleep or a rest it is none (he would recover while watching); a companion's tactic keeps its rule
    assert.equal(pcWatches(s, ACT('wait', 'I keep watch over the camp')), false, 'no field: no watch (an older answer)');
    assert.equal(pcWatches(s, ACT('sleep', 'I sleep while I keep watch', { watch: true })), false);
    assert.equal(pcWatches(s, ACT('rest', 'I rest and keep watch', { watch: true })), false);
    s.party.members['npc.doran'].watch = true;
    assert.deepEqual(pulse.watchersOf(s, content, ACT('sleep', 'I sleep')).map((w) => w.id), ['npc.doran']);
    assert.equal(pulse.pcWatches, undefined, 'the unused pcWatches is gone');
});

test('V1: the fields are part of the command contract (cmd-1.10, plan-c0.3): planner and interpreter validate them by the vocabulary; through the handlers they decide the pause', async () => {
    const activity = content.commandVocab.commands.find((c) => c.type === 'activity');
    assert.equal(content.commandVocab.version, 'cmd-1.12-exp-arch1'); // Paket 1C: cmd-1.12-exp-arch1 (money fields in whole gold); .285 E3: cmd-1.11 adds the go's optional relation, mark, after, guide, alone; activity as in cmd-1.10
    assert.deepEqual([activity.args.watch, activity.args.shelter], [{ type: 'boolean', nullable: true }, { ref: 'object', nullable: true }]);
    assert.match(content.commandVocab.note, /cmd-1\.10 \(Build \.281, Fable review \.279 V1/);
    assert.ok(['plan-c0.3', 'plan-c0.4', 'plan-c0.5', 'plan-c0.6', 'plan-c0.7-exp-arch1', 'plan-c0.8-exp-arch4'].includes(planner.PLANNER_VERSION), 'Arch-Paket 4: plan-c0.8-exp-arch4 (unlisted); Paket 1C: plan-c0.7-exp-arch1 (gold); plan-c0.3; .282 K9 plan-c0.4 (move sprint), User24 plan-c0.5 (LOCAL REACH way out), .285 E3 plan-c0.6 (the go\'s relation contract) keep the fields');
    assert.match(planner.plannerSystem(content.commandVocab), /8b\. His camp: watch and shelter are fields of that rest, sleep or wait/);
    const s = await camp();
    const catalog = buildCatalog(s, content, { known: true, c: true });
    assert.ok(catalog.objects.some((o) => o.id === TENT.id), 'his tent is in the catalog');
    const ctx = planner.withContentSkills(planner.planContext(s, content, catalog), content, s);
    const text = 'I pitch my tent and sleep for two hours';
    const plan = (c) => planner.parsePlan(JSON.stringify({ commands: [{ seq: 1, type: 'activity', kind: 'sleep', what: null, minutes: 120, until: null, quote: text, ...c }] }), content.commandVocab, ctx, text);
    const ok = plan({ watch: null, shelter: TENT.id });
    assert.deepEqual(ok.errors, []);
    assert.equal(ok.commands[0].shelter, TENT.id);
    const older = plan({});
    assert.deepEqual([older.errors, older.commands[0].watch, older.commands[0].shelter], [[], null, null], 'an older answer: both null, no repair');
    assert.ok(plan({ watch: 'yes' }).errors.length, 'watch is true, false or null');
    assert.ok(plan({ shelter: 'obj.nowhere' }).errors.length, 'shelter is an OBJECTS id');
    const interp = parseInterpretation(JSON.stringify({ commands: [{ seq: 1, type: 'activity', kind: 'wait', what: null, minutes: 120, until: null, watch: true, quote: 'I keep watch' }] }), content.commandVocab, catalog);
    assert.deepEqual([interp.errors, interp.commands[0].watch, interp.commands[0].shelter], [[], true, null]);
    // the typed training of the mixed mode (HUD and text): the planner's full activity, the new fields included, still binds
    // (the host puts its own checked command back; a study or a training has no watch and no shelter)
    const train = { seq: 1, type: 'activity', kind: 'train', what: null, minutes: 60, until: null, learn: 'STR', learn_rank: null, teacher: null, tags: null, aspects: null, material: null, watch: null, shelter: null, quote: 'x' };
    assert.equal(reconcileHudPlan({ selection: { id: 'sel', kind: 'train', learn: 'STR', minutes: 60 }, text: 'x' }, [train], { id: 'sel', decision: 'use', seqs: [1] }).ok, true, 'without .281: "Unbekannte Felder in der Auswahlbindung"');
    // through mapPlan and the handlers: the planner's field shelters the rest from the weather; without it the weather
    // cuts the same rest short
    const turn = async (commands) => {
        const t = clone(s);
        const emit = (e) => applyEvent(t, e);
        emit({ t: 'turn.begun', d: { turn: t.turn + 1, input_hash: `r281.${t.turn}`, input: text } });
        const was = content.rules.pulse.force;
        content.rules.pulse.force = { open: true, kind: 'obstacle', cue: 'weather' };
        try { return resolveCommands(t, content, commands, emit, { c: true, msg: 1, dice: Dice.from(t) }).auth.pulse; } finally { content.rules.pulse.force = was; }
    };
    const mapped = planner.mapPlan(ok.commands, ctx, content, text, s);
    assert.equal(mapped.route, 'v4');
    const dry = await turn(mapped.commands);
    assert.deepEqual([dry.safety, dry.interrupt], ['sheltered', undefined]);
    const wet = await turn(planner.mapPlan(older.commands, ctx, content, text, s).commands);
    assert.equal(wet.safety, 'exposed');
    assert.ok(wet.interrupt, 'no field: the weather cuts the rest short');
});
