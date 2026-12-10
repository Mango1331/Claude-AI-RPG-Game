// Corrections after the natural NPC batch on .191 (main: testrun_10b/npc-20261115-103140Z/GEGENREVIEW_OPUS.md and
// GEGENBEWERTUNG_GPT_ZU_OPUS.md), each on its original record of the batch (tests/replay/corpus191) and with the
// positive and negative cases around it:
//   P1 Warrior T70: the Dungeon card offers no foe the engine then refuses; a thread keeps no creature just refused
//   P2 Rogue T7–T20: a Guild hunt site named as a place of the Guild's town lies in that town, not out in the realm
//   P3 Rogue T13: a known person met at the place a GO step with words for its target actually reached
//   P4 Warrior T47: the narrator's TRAVEL line names an invitation or a guide as no cause that moves him
import test from 'node:test';
import assert from 'node:assert/strict';
import { reply191, player191, run191, before191, rejectedOf, eventsOf, E } from './batch191_lib.js';
import { slotForNew, contextLines } from '../../src/v4/living.js';
import { areaChat } from '../helpers/area_model.js';
import { toJsonLines } from '../../tools/extract_adapter.mjs';
import { recordedBoardSlot } from '../../tools/replay/contract_board_slot.mjs';

// ADAPTED MOCK (Arch-P3/4): batch191_lib.js (shared with other test files, not changed here) hands the engine the recorded
// extractor answers as the old envelope {scene, expected, deltas}, which the JSON Lines contract (§13.7.1) no longer reads
// (the extraction then fails as a whole). These copies of its reply191/chain191 hand the same recorded answers over as
// the lines tools/extract_adapter.mjs converts them to; a change(json) still works on the old answer before the conversion.
// The recorded originals are not changed.
function scriptedLines(answers, change = null) {
    const queue = [...(answers || [])];
    return async ({ purpose, messages }) => {
        const next = queue.shift();
        if (!next) throw Object.assign(new Error(`no recorded answer for ${purpose}`), { code: 'LLM_PROVIDER', status: 500, retryable: false });
        if (next.error) throw Object.assign(new Error('replayed provider error'), { code: 'LLM_PROVIDER', status: next.error.status, retryable: false });
        let text = next.content;
        if (change) { try { text = JSON.stringify(change(JSON.parse(text), purpose) ?? JSON.parse(text)); } catch { /* not JSON: as recorded */ } }
        text = recordedBoardSlot(text, purpose, messages);
        return /^extract/.test(purpose) ? toJsonLines(text) : text;
    };
}
async function reply191L(label, i, change = null, { chat } = {}) {
    const copy = (chat || run191(label).chat).slice(0, i + 1);
    const own = structuredClone(copy[i]);
    delete own.extra.avereth;
    copy[i] = own;
    const p = E.runtime.processReplyAny(copy, i, E.content, {});
    if (p.extract) await E.runtime.runExtraction(copy, i, E.content, scriptedLines(run191(label).answers[i], change));
    return { record: E.host.rec(own), own, chat: copy, state: () => E.host.foldChat(copy, i + 1).state };
}
async function chain191L(label, from, to, rewrite = (t) => t, { base } = {}) {
    const run = run191(label);
    const chat = (base || run.chat).slice(0, from).map((m) => structuredClone(m));
    for (let i = from; i <= to; i++) {
        const m = structuredClone(run.chat[i]);
        const r = m.extra?.avereth;
        delete m.extra.avereth;
        chat.push(m);
        if (!r) continue;
        const llm = scriptedLines((run.answers[i] || []).map((a) => ({ ...a, content: a.content == null ? a.content : rewrite(a.content) })));
        if (m.is_user) {
            if (!r.input_hash) { m.extra.avereth = r; continue; }
            await E.runtime.prepareGenerationAsync(chat, E.content, { type: 'normal', settings: {}, llm });
        } else if (!r.extraction && r.events?.some((e) => e.t === 'campaign.started')) m.extra.avereth = r;
        else {
            const p = E.runtime.processReplyAny(chat, i, E.content, {});
            if (p.extract) await E.runtime.runExtraction(chat, i, E.content, llm);
        }
    }
    return chat;
}

// (a namespace import: the red run on the unchanged .191 code fails per test, not at loading)
const card = (res) => (res.context.text.match(/LEVEL 1 \(the engine's[^\n]*/) || [''])[0];
const goblins = { species: 'goblin warrior', anchor: 'goblin', count: 2 };
const lookouts = [{ species: 'goblin lookout', anchor: 'goblin' }];
const withThread = (text, extra = {}) => (a) => ({ ...a, deltas: a.deltas.map((d) => (d.type === 'thread' ? { ...d, text, ...extra } : d)) });

// ------------------------------------------------------------------------------------------------ P1



test('P1 W T70 card: in the fight the Dungeon card offers no free slot of the level; entering a new part it offers only the engine\'s encounter', async () => {
    const fight = card((await player191('w191', 139)).res);
    assert.doesNotMatch(fight, /creative appearance|even before an earlier encounter/);
    assert.match(fight, /no newcomer joins the fight/);
    assert.match(fight, /the level's other encounters wait in their own parts of it/);
    const going = card((await player191('w191', 125)).res);
    assert.match(going, /The engine's encounter of this reply \(its DUNGEON AHEAD line\) may take a creative appearance/);
    assert.doesNotMatch(going, /even before an earlier encounter/);
    // a PULSE wanderer reserved this turn: the card names its PULSE line, never a DUNGEON AHEAD it does not have
    const s = before191('w191', 126);
    s.dungeons['loc.mossback_warrens'].ahead = { ...s.dungeons['loc.mossback_warrens'].ahead, wander: true };
    const wander = contextLines(s, E.content).find((l) => l.startsWith('LEVEL 1'));
    assert.match(wander, /\(its PULSE line\) may take a creative appearance/);
    assert.doesNotMatch(wander, /DUNGEON AHEAD/);
});

test('P1 B5: a creative appearance fills only the encounter of the section he is in, never one that waits in a later part', () => {
    const s = before191('w191', 140);
    const d = { ref: 'mon.creative', species: 'goblin spearman', anchor: 'goblin', count: 2, present: true, more: false, threat: null };
    assert.equal(slotForNew(s, E.content, d, 'loc.mossback_warrens.l1_s1'), null, 'the warband waits in part 2');
    const t = structuredClone(s);
    t.places['loc.mossback_warrens.l1_s2'] = { ...t.places['loc.mossback_warrens.l1_s1'], id: 'loc.mossback_warrens.l1_s2', section: 2 };
    assert.equal(slotForNew(t, E.content, d, 'loc.mossback_warrens.l1_s2')?.slot?.id, 'warband', 'in its own part it may appear');
});

// ------------------------------------------------------------------------------------------------ P2
const OLD_CULVERT = 'realm.duskreach.millrace_row_culvert_ashbridge';
const CULVERT = 'loc.ashbridge.millrace_row_culvert';
// These address tests exercise the accepted historical serpent contract. .208 can publish
// the initial four before this archived second answer is needed; select it explicitly here.
const serpentBoard = run191('r191').answers[13].filter(a => a.purpose === 'board').at(-1).content;
const siteAs = (where) => (a, purpose) => {
    if (!/board/.test(purpose) || !Array.isArray(a.listings)) return a;
    a = JSON.parse(serpentBoard);
    const l = a.listings[0];
    const o = l.objectives.find((x) => x.verb === 'DEFEAT');
    const old = o.where;
    o.where = where;
    l.task = String(l.task).split(old).join(where);
    l.desired_end_state = String(l.desired_end_state).split(old).join(where);
    return a;
};
const created = (record, name) => eventsOf(record, 'place.created').map((e) => e.d.place).find((p) => p.name === name);
// ADAPTED (Arch-P3, area model): the runs were recorded before the area model (no Umland around Ashbridge); the board is
// played on their state carried over to it (tests/helpers/area_model.js), so a site of the town hunts in its Umland
const AREA = { r191: areaChat(run191('r191').chat, (c) => E.host.foldChat(c, c.length), 13), w191: areaChat(run191('w191').chat, (c) => E.host.foldChat(c, c.length), 11) };
const UMLAND = 'loc.ashbridge.umland';

test('P2 R T7 original board: "Millrace Row culvert, Ashbridge" is a place of Ashbridge with its population and hunt; the other hunt sites stay in the realm', async () => {
    const p = await player191('r191', 13, (a,purpose)=>purpose==='board'?JSON.parse(serpentBoard):a, { chat: AREA.r191 });
    const culvert = created(p.record, 'Millrace Row culvert, Ashbridge');
    assert.equal(culvert.id, CULVERT);
    assert.equal(culvert.parent, 'loc.ashbridge');
    // ADAPTED (Arch-P3, area model): the population hangs on the area the site lies in (Ashbridge's Umland), the hunt
    // names that area, its species and window; the site stays the hunt's destination
    assert.equal(culvert.population, undefined);
    const umland = eventsOf(p.record, 'place.updated').filter((e) => e.d.id === UMLAND).map((e) => e.d.set.populations).at(-1);
    assert.deepEqual(umland, [{ anchor: 'serpent', species: 'ditch serpent', levels: [1, 1] }]);
    const quest = eventsOf(p.record, 'quest.created').map((e) => e.d.quest).find((q) => q.id === 'quest.slay_the_ditch_serpent');
    assert.deepEqual(quest.hunt, { at: CULVERT, area: UMLAND, species: 'ditch serpent', anchor: 'serpent', age: 'adult', levels: [1, 1] });
    // ADAPTED (Mechanikrunde N4 B, ENT-420): a hunting ground the notice gives no parent lies in the countryside of the
    // town whose board posts it (until K14 straight under the land)
    for (const name of ['reed-bank paths of the Reed Flats', 'Windmill Gully', 'Thornwood Edge charcoal camps']) assert.equal(created(p.record, name).parent, UMLAND, name);
    // W T6 original board: sites "south of Ashbridge" are out of the town
    // ADAPTED (Arch-P3, area model): a named landscape of its own in Ashbridge's Umland, no longer straight under the land
    const w = await player191('w191', 11, null, { chat: AREA.w191 });
    for (const name of ['the old quarry track east of Ashbridge', 'the millpond hamlet fields south of Ashbridge']) assert.equal(created(w.record, name).parent, UMLAND, name);
});

test('P2 negative: a direction, a road or another town keeps a hunt site in the realm; only the address form of the Guild\'s town is in town', async () => {
    // ADAPTED (Arch-P3, area model): a direction or a road of the Guild's town is a landscape of its own in the town's
    // Umland (out of the town all the same); another town's site stays in the land
    for (const [where, parent] of [['the old quarry track east of Ashbridge', UMLAND], ['the north road culvert, Ashbridge', UMLAND],
        ['Tanner cellar, Glassmere', 'realm.duskreach'], ['the Millrace Row culvert, the Ashbridge', 'loc.ashbridge']]) {
        const p = await player191('r191', 13, siteAs(where), { chat: AREA.r191 });
        assert.equal(created(p.record, where)?.parent, parent, where);
    }
});

test('P2 an existing save keeps its hunt site where it was: a site of that name already in the realm is reused, nothing is moved or duplicated', async () => {
    const r = await reply191('r191', 14); // the original records: the culvert under the realm from T7 on
    const s = r.state();
    assert.equal(s.places[OLD_CULVERT]?.parent, 'realm.duskreach');
    assert.equal(s.places[CULVERT], undefined);
    assert.equal(s.quests['quest.slay_the_ditch_serpent'].hunt.at, OLD_CULVERT);
});

test('P2 R T7–T22 chained on the corrected board: the walks in Ashbridge are local (no realm journey, no 45/50 minutes, no road halt), the hunt is credited and paid', async () => {
    // ADAPTED (Arch-P3, area model): the chain starts on the recording carried over to the area model (AREA)
    // ADAPTED MOCK (Arch-P3/4): the recorded extractor answers as JSON Lines (chain191L)
    const chat = await chain191L('r191', 13, 43, (t) => (t===run191('r191').answers[13].find(a=>a.purpose==='board').content?serpentBoard:t).split(OLD_CULVERT).join(CULVERT), { base: AREA.r191 });
    const out = (i) => chat[i].extra.avereth;
    const outcomeOf = (i) => out(i).events.find((e) => e.t === 'outcome.recorded')?.d.outcome;
    const gos = (i) => (outcomeOf(i)?.auth?.gos || []).map((g) => g.mode);
    for (const i of [17, 27, 35]) assert.deepEqual(gos(i), ['local'], `#${i}`);
    // Arch-P3/4 (§13.4.2): T18 "head back to the hall and turn in" is coupled travel: old → the walk to the hall and the
    // turn-in waited for the reply (T20 #39 walked the last steps, a local GO); new → the arrival at the hall and the turn-in
    // are booked at command time (#35), so the later GO of #39 to the hall is "already here". P kept: the posted 40 gold
    // once, the later turn-in at the desk (#41) pays nothing again
    assert.deepEqual(outcomeOf(39).resolutions.map((r) => [r.type, r.status, r.reason]), [['go', 'refused', 'already here']]);
    assert.deepEqual(outcomeOf(35).resolutions.map((r) => [r.type, r.status]), [['go', 'authorized'], ['quest.turn_in', 'resolved']]);
    const paid = chat.flatMap((m) => (m.extra?.avereth?.events || []).filter((e) => e.t === 'coin.changed' && /Slay the Ditch Serpent/.test(e.d.why || '')));
    assert.deepEqual(paid.map((e) => [e.d.id, e.d.delta]), [['pc', 40]], 'paid once, 40 gold');
    assert.deepEqual(outcomeOf(41).resolutions.map((r) => [r.type, r.status, r.reason]), [['quest.turn_in', 'refused', 'already_completed']]);
    const travel = (i) => out(i).events.filter((e) => e.t === 'time.advanced' && e.d.why === 'travel').reduce((n, e) => n + e.d.minutes, 0);
    assert.equal(travel(28), 15, 'T14 house → culvert: no 45-minute journey');
    assert.ok(travel(35) + travel(36) <= 15, `T18 culvert → hall: ${travel(35) + travel(36)} min, not 50`);
    assert.ok(travel(40) <= 15, `T20 lane → hall: ${travel(40)} min, not 50`);
    assert.ok(!out(36).events.some((e) => e.t === 'scene.moved' && /On the way to/.test(e.d.place || '')), 'T18: no halt on the realm road');
    assert.equal(out(36).events.find((e) => e.t === 'pulse.rolled')?.d?.exposure ?? out(35).events.find((e) => e.t === 'pulse.rolled')?.d.exposure, 'scene');
    const s = E.host.foldChat(chat, chat.length).state;
    assert.equal(s.quests['quest.slay_the_ditch_serpent'].status, 'completed');
    assert.equal(s.places[CULVERT].parent, 'loc.ashbridge');
    assert.equal(s.places[OLD_CULVERT], undefined);
});

// ------------------------------------------------------------------------------------------------ P3
const metAs = (who, evidence) => (a) => ({ ...a, expected: { ...a.expected, 1: { ...a.expected[1], met: [{ who, evidence }] } } });
const SHOWN = 'The widow stood on her swept stoop and looked at the Guild plate longer than at his face.';

test('P3 R T13 original: the met of a GO with words for its target is judged at the house it reached, no longer refused as "no arrival"', async () => {
    // ADAPTED MOCK (Arch-P3/4): the recorded answer as JSON Lines (reply191L); its arrive at the known house (after a GO to
    // a name not known yet) is the place line of that house with alaric_here – the adapter maps an arrive at a known id to
    // nothing (the default arrival of a GO to that id), which this GO is not. Assertions unchanged (Arch-P3/4: engine, see ledger)
    const r = await reply191L('r191', 26, (a) => ({ ...a, deltas: a.deltas.map((d) => (d.type === 'arrive' ? { type: 'place.reported', place: d.at, known: 'here', alaric_here: true } : d)) }));
    assert.equal(r.state().scene.at, 'loc.ashbridge.widow_hesses_house');
    const met = (r.record.rejected || []).filter((x) => x.type === 'expected');
    assert.deepEqual(met, [], '.199 accepts the original local doorstep greeting');
    assert.ok(r.state().scene.present.includes('npc.widow_hesse'));
    assert.ok(!met.some((x) => x.rule === 'met_without_arrival'));
});

test('P3 positive: with a quote that shows her there, the widow the step names is met at her house (present, met event)', async () => {
    const { run191 } = await import('./batch191_lib.js');
    const chat = run191('r191').chat.map((m, i) => (i === 26 ? { ...structuredClone(m), mes: m.mes.replace(/The widow came down one step of her stoop to meet him, and looked at the Guild plate longer than at his face\./, SHOWN) } : m));
    assert.ok(chat[26].mes.includes(SHOWN));
    const r = await reply191('r191', 26, metAs('npc.widow_hesse', SHOWN), { chat });
    assert.ok(!(r.record.rejected || []).some((x) => x.type === 'expected'), JSON.stringify(r.record.rejected));
    assert.ok(r.state().scene.present.includes('npc.widow_hesse'));
});

test('P3 negative: legacy met follows a confirmed arrival and checks the reported identity against state', async () => {
    // ADAPTED MOCK (Arch-P3/4): every reply below reads its recorded answer (changed as before) as JSON Lines (reply191L)
    const other = await reply191L('r191', 26, metAs('npc.npcoldest_washing_wife', 'The widow came down one step of her stoop to meet him'));
    assert.ok(!(other.record.rejected || []).some(r => r.rule === 'met_not_known_here'));
    assert.ok(other.state().scene.present.includes('npc.npcoldest_washing_wife'));
    // Arch-P3/4 (§13.4.1, §13.4.3): old → an arrive the report does not back (it says the house) is no arrival and refuses the
    // met; new → there are no arrive lines and no arrival evidence: the stray arrive at Glassmere is no line, nothing takes
    // him to another town without a step of his; he stays in Ashbridge with the widow there
    const told = 'The widow came down one step of her stoop to meet him';
    const stray = await reply191L('r191', 26, (a) => ({ ...metAs('npc.widow_hesse', told)(a), deltas: a.deltas.map((d) => (d.type === 'arrive' ? { ...d, at: 'loc.glassmere' } : d)) }));
    // Mechanikrunde N7 A (ENT-423): 'loc.ashbridge.tanners_close' → with no line that puts him anywhere his own way to the
    // widow's door arrives by default: the engine makes that place in Ashbridge (local) – still never Glassmere
    assert.match(stray.state().scene.at, /^loc\.ashbridge\.widow_hesse/);
    assert.ok(stray.state().scene.present.includes('npc.widow_hesse'));
    // Arch-P3/4 (§13.4.3): old → the arrival reported in another town moved him to Glassmere; new → a change of settlement
    // without a step of his is never booked (the answer's at and arrive are no lines): he stays in Ashbridge; the step's
    // words name her and she is where he is, no met_not_known_here
    const far = await reply191L('r191', 26, (a) => ({ ...metAs('npc.widow_hesse', told)(a), expected: { 1: { ...a.expected[1], at: 'loc.glassmere', met: [{ who: 'npc.widow_hesse', evidence: told }] } },
        deltas: a.deltas.map((d) => (d.type === 'arrive' ? { ...d, at: 'loc.glassmere' } : d)) }));
    assert.match(far.state().scene.at, /^loc\.ashbridge\.widow_hesse/, 'Mechanikrunde N7 A: his own way arrives by default, in Ashbridge');
    assert.ok(!(far.record.rejected || []).some(r => r.rule === 'met_not_known_here'));
    assert.ok(far.state().scene.present.includes('npc.widow_hesse'));
    // W T12 original: Hedwin came along (arrive.with); no met to refuse (unchanged: Arch-P3/4 engine item, see ledger)
    const along = await reply191L('w191', 24);
    assert.ok(!along.record.rejected.some((x) => x.type === 'expected'), JSON.stringify(along.record.rejected));
    assert.ok(along.state().scene.present.includes('npc.npcmillpond_farmer'));
    // W T8 original: a GO to a known place keeps the player turn's offered people (a wrong id stays not known here)
    // Arch-P3/4 (§13.7.3): old → the wrong id of the met is refused as npc_presence; new → no presence refusal of a V line:
    // it snaps ('presence'), the recorded state keeps the person where they are; nothing of the answer is refused
    const known = await reply191L('w191', 16);
    assert.deepEqual((known.record.rejected || []).filter((x) => x.type === 'expected'), []);
    const snaps = known.record.events.findLast((e) => e.t === 'extract.applied')?.d?.snaps || [];
    assert.deepEqual(snaps.filter((x) => x.type === 'expected').map((x) => x.rule), ['presence']);
});

// ------------------------------------------------------------------------------------------------ P4
test('P4 W T47: no booked GO distinguishes chosen continuation from a proposal or refusal', async () => {
    const p = await player191('w191', 93); // "Stew would be welcome, Hedwin …": the planner books no go (7d)
    const line = (p.res.context.text.match(/TRAVEL THIS TURN —[^\n]*/) || [''])[0];
    assert.match(line, /no booked route from the pen gate by the pond/);
    assert.match(line, /this turn has no continuation assessment/);
    assert.match(line, /Keep his established place unless actually displaced by an external cause/);
    // a chosen step keeps its line as before
    const go = await player191('w191', 79); // T40: GO to the long house
    assert.match(go.res.context.text, /TRAVEL THIS TURN — GOES — to the long house by the mill/);
});

// ------------------------------------------------------------------------------------------------ P5 (.285: decision replaced)
// .191 kept the reply's global scene (the hamlet) as the place of everything told after the arrival in the long house and
// refused it. Fachplan Reise/Ort/Szene §5.1 (V2, B3): once an arrival of the reply is booked, the global scene has no
// place authority; what has no place of its own is at the place he has reached, judged by its own rules (the ambient
// newcomer stays refused as such)
test('P5 W T12 original (.285 V2): after the arrival in the long house its told facts and thread stand there; no scene refusal from the global parent scene', async () => {
    // ADAPTED (Arch-P3, area model): the hamlet pens hold a population of the old model (a site with population, an area
    // until Paket 3); carried over to the area model (a named landscape under the land) the long house hangs in it
    // ADAPTED MOCK (Arch-P3/4): the recorded answer as JSON Lines (reply191L); its arrive into the new long house is the place
    // line with alaric_here. Assertions unchanged
    const r = await reply191L('w191', 24, null, { chat: areaChat(run191('w191').chat, (c) => E.host.foldChat(c, c.length), 24) });
    const s = r.state();
    assert.equal(s.scene.at, 'loc.the_long_house_by_the_mill');
    assert.deepEqual(r.record.rejected.filter((x) => x.rule === 'scene_context').map((x) => x.type), []);
    assert.ok(Object.values(s.threads).some((x) => x.at === 'loc.the_long_house_by_the_mill' && /raids follow a pattern/.test(x.text)));
    assert.deepEqual(r.record.end.missed, [], 'nothing to reconcile: he is where the reply put him');
});
