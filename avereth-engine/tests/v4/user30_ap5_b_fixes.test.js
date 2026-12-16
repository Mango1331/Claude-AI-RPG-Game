// User30 .289 AP5 (simple B corrections; C30-04, C30-06/10, C30-10, C30-11, C30-17, C30-23; GPT-Gegenreview B1, B3–B7).
// testrun_10b/user-20261213-083903-288 (main):
//   B1 an engine-counted hunt with its count met stayed "active" without a READY notice when the story booked no
//      quest.ready (M251: 4/2); the desk would have accepted it (contractReady), the quest memory said "the listed proof
//      is in hand". READY is one derivation (the engine's count), shown by HUD, catalog and notice alike; no second state.
//   B3 single foes and their loot in the plural ("Boars A", "F-Rank Boars Hide", "Crude Goblins Spear", "Boar Sounder
//      Tusk"), letters running on over encounters ("Goblins K"); internal ids and species stay as they are.
//   B4 the HUD's travel sentence took the German UI label ("I head for Weiter nach charcoal-burner's hut.").
//   B5 "Just call me Alaric" (M139) was no introduction.
//   B6 a Dungeon level cleared this cycle was offered on the board as an ordinary clearance (M241/M242), its renewal
//      shown only in the Dungeon panel.
//   B7 the Guild's primer SHOP lines at every board reading (M172–M174 three times in a row).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { Chat4 } from './harness.js';
import { say } from './patch8_lib.js';
import { rec, foldChat } from '../../src/host.js';
import { toJsonLines } from '../../tools/extract_adapter.mjs';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { creatureGear } from '../../src/engine.js';
import { actionPrefix } from '../../src/action_input.js';
import { naturalText } from '../../src/action_text.js';
import { sceneHandle } from '../../src/v4/scene_handles.js';
import { pcSaysName, knows, PC_NAME_FACT } from '../../src/knowledge.js';
import { readyText, goalText, contractReady } from '../../src/v4/guild.js';
import { questsModel } from '../../src/ui/model/panes.js';
import { renderBoardCards } from '../../src/hud.js';
import * as util from '../../src/util.js';

const content = await loadProductContent();
const chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user30_288.json.gz', import.meta.url)))).chat;
const BOARS = 'quest.cull_boars_in_the_hollowbrook_orchards';
const GARRICK = 'npc.proven_squat_crossbow';

/** The campaign as recorded before message n (its events folded as they were). */
function at(n) {
    const g = new Chat4(content, { planner: true });
    g.chat = chat.slice(0, n).map((m) => structuredClone(m));
    const ask = g.llm;
    g.llm = async (req) => (req.purpose.startsWith('plan') ? g.plans.shift() ?? null : ask(req));
    return g;
}
/** Message n (a player message) again on this build, with the planner's recorded commands. */
async function player(g, n, text = chat[n].mes) {
    const plan = rec(chat[n]).events.find((e) => e.t === 'cmd.interpreted')?.d.commands || [];
    return say(g, text, ...plan.map(({ seq, ...c }) => ({ ...c, quote: c.quote && text.includes(c.quote) ? c.quote : text.replace(/^\*|\*$/g, '') })));
}
/** Message n (a HUD action of the player) again on this build. */
async function hud(g, n) {
    const input = structuredClone(chat[n].extra.avereth_action_input);
    input.base_revision = actionPrefix(g.chat);
    g.chat.push({ mes: chat[n].mes, is_user: true, extra: { avereth_action_input: input } });
    await prepareGenerationAsync(g.chat, content, { settings: { planner: true }, llm: g.llm });
    return rec(g.chat.at(-1));
}
/** Message n (a reply) again on this build, with the extractor's recorded answer (less what drop takes out). */
function replyOf(g, n, drop = () => false) {
    const raw = structuredClone(rec(chat[n]).extraction.raw);
    raw.deltas = (raw.deltas || []).filter((d) => !drop(d));
    return g.reply(chat[n].mes, toJsonLines(JSON.stringify(raw)));
}
const lines = (text, re) => String(text || '').split('\n').filter((l) => re.test(l));
const GERMAN = /\b(?:Weiter|Zum|Zur|Zurück|Eintreten|Ausgang|unerkundet|Hinab|Hinaus|Tor|nach)\b/;

// ------------------------------------------------------------------------------------------------ B1
// ADAPTED (Questarchitektur): every Guild contract is a contract v2; the recorded contract in that shape (its objectives
// as blocks, a clearance as its CLEAR objective), the rules of these tests unchanged
function asV2(s, id) {
    const q = s.quests[id];
    const objectives = q.clear ? [{ id: 'o1', block: 'CLEAR', what: `${s.places[q.clear.dungeon]?.name}, level ${q.clear.floor}`, status: 'open' }]
        : q.objectives.map((o, i) => ({ id: `o${i + 1}`, block: o.verb, ...o }));
    Object.assign(q, { terms_v: 2, objectives, tiers: { full: [objectives.map((o) => o.id)], partial: null } });
    return s;
}
test('B1 (C30-04): an engine-counted hunt with its count met is READY wherever it is shown, by the engine\'s count; one fewer is not', () => {
    const s = asV2(at(128).state(), BOARS); // M127 killed the second grown boar: 2 of 2, the story booked no quest.ready yet
    const q = s.quests[BOARS];
    assert.equal(q.status, 'active', 'the state stays active until the turn-in (no second status)');
    assert.equal(q.ready, undefined);
    assert.equal(contractReady(s, content, q, { c: true }).mode, 'v2_full'); // ADAPTED: until then engine_count
    const ready = readyText(s, content, q, { c: true });
    assert.match(ready, /^READY FOR TURN-IN: its goal is met \(the engine's check\)/); // ADAPTED: the v2 line
    assert.doesNotMatch(ready, /listed proof/);
    assert.match(goalText(s, content, q, { danger: true }), /: 2\/2 defeated ✓ .*· READY for turn-in$/); // ADAPTED: the v2 line
    const pane = questsModel(s, content).find((x) => x.id === BOARS);
    assert.equal(pane.ready, true);
    assert.equal(pane.readyText, ready);
    assert.match(pane.goal, /READY for turn-in/);
    // counter-probe: one boar short (before M127)
    const short = asV2(at(127).state(), BOARS);
    const q1 = short.quests[BOARS];
    assert.equal(contractReady(short, content, q1, { c: true }).ok, false);
    assert.doesNotMatch(goalText(short, content, q1, { danger: true }), /READY/);
    assert.doesNotMatch(String(readyText(short, content, q1, { c: true })), /^READY/);
});

test('B1: the reply after the count was met tells READY once, with or without the story\'s quest.ready; a reply short of the count tells nothing', async () => {
    const without = await replyOf(at(128), 128, (d) => d.type === 'quest.ready');
    const told = lines(without.record.panel, /QUEST READY FOR TURN-IN/);
    assert.deepEqual(told.length, 1, String(without.record.panel));
    assert.match(told[0], /Cull Boars in the Hollowbrook Orchards · the engine's count is met \(2 of 2 boars/);
    const withStory = await replyOf(at(128), 128);
    assert.equal(lines(withStory.record.panel, /QUEST READY FOR TURN-IN/).length, 1, 'never twice');
    const before = await replyOf(at(126), 126);
    assert.equal(lines(before.record.panel, /QUEST READY/).length, 0);
});

// ------------------------------------------------------------------------------------------------ B3
test('B3 (C30-06): one foe is named in the singular; letters count the foes in play, not every one of the kind ever met; ids and species unchanged', () => {
    const s = at(128).state();
    assert.equal(sceneHandle(s, content, 'mon.crebig_boar_hollowbrook', { c: true }), 'Boar A');
    assert.equal(sceneHandle(s, content, 'mon.boars.hunt.57', { c: true }), 'Boar B');
    assert.equal(s.entities['mon.boars.hunt.57'].species, 'boars', 'the internal species stays');
    // the mill ford after M157: the first band (turn 19) lies dead elsewhere; the hunt's goblins and the three that fled
    const f = at(158).state();
    const goblins = Object.values(f.entities).filter((e) => e.species === 'goblins');
    const inPlay = goblins.filter((e) => e.status !== 'dead' || f.scene.present.includes(e.id));
    const shown = inPlay.map((e) => sceneHandle(f, content, e.id, { c: true }));
    assert.equal(sceneHandle(f, content, 'mon.goblins.hunt.65', { c: true }), 'Goblin A');
    assert.equal(new Set(shown).size, inPlay.length, 'distinct among those in play');
    assert.ok(shown.every((h) => /^Goblin [A-G]$/.test(h)), shown.join(', '));
    // one of the old band, dead elsewhere, keeps a handle of its own
    assert.equal(sceneHandle(f, content, 'mon.cregoblin_band_ford_1', { c: true }), 'Goblin A');
});

test('B3: the kind a display names is one of its kind (singular head noun, a collective word dropped); counter-probes', () => {
    const one = util.oneOfKind ?? ((x) => x);
    for (const [many, single] of [['boars', 'boar'], ['goblins', 'goblin'], ['wolves', 'wolf'], ['grey wolves', 'grey wolf'], ['harpies', 'harpy'],
        ['foxes', 'fox'], ['horses', 'horse'], ['mice', 'mouse'], ['cave lizardmen', 'cave lizardman'], ['deer', 'deer'], ['crawling moss', 'crawling moss'],
        ['mantis', 'mantis'], ['cyclops', 'cyclops'], ['restless skeleton', 'restless skeleton'], ['sheep', 'sheep'], ['octopus', 'octopus'],
        ['risen bones', 'risen bones']]) // the content's kind (lore.json, Old Crown Catacombs): one creature
        assert.equal(one(many), single, many);
});

test('B3: loot of a kill is named in the singular; its stack id stays; a weapon is named so when its profile is fixed', async () => {
    for (const [n, id, name] of [[113, 'obj.loot.boar_sounder.hide.f', 'F-Rank Boar Hide'], [123, 'obj.loot.boars.tusk.f', 'F-Rank Boar Tusk']]) {
        const r = await hud(at(n), n);
        const made = r.events.filter((e) => e.t === 'object.created').map((e) => e.d.object);
        assert.equal(made.find((o) => o.id === id)?.name, name, `M${n}: ${made.map((o) => `${o.id}=${o.name}`).join(', ')}`);
    }
    // the goblin of M145 as a new profile would arm it (the recorded one keeps the weapon it was fixed with: no migration)
    const s = at(145).state();
    const e = s.entities['mon.goblins.hunt.65'];
    const gear = creatureGear(s, content, { ...e, profile: undefined }, content.anchors.get(e.profile.anchor));
    assert.match(gear.weapon.item, /^Crude Goblin \w+$/, gear.weapon.item);
    assert.equal(e.profile.gear.weapon.item, 'Crude Goblins Knife', 'the recorded profile as it was');
});

test('B3: a fight keeps the labels it gave; the letter he names is the one the board shows, even where the letters of those in play moved since', async () => {
    // replay corpus b16-rogue-sale #63 (a fight begun on the build before, continued here): the board lists
    // "Otterhound C [ENGAGED]" (the one at the crossing), D (the island's) lies dead. Counting those in play gives them
    // C and B now; his "Razor Cut through Otterhound C's throat" must still strike the one the board calls C.
    const { loadRun } = await import('../../tools/replay/replay.mjs');
    const run = loadRun('b16-rogue-sale');
    const i = 63;
    const copy = run.chat.slice(0, i + 1).map((m) => structuredClone(m));
    delete copy[i].extra.avereth;
    const s = foldChat(copy, i).state;
    assert.equal(s.encounter.combatants['mon.monotterhound_crossing'].label, 'Otterhound C');
    assert.equal(sceneHandle(s, content, 'mon.monotterhound_crossing', { c: true }), 'Otterhound C', 'the fight\'s own label');
    assert.equal(sceneHandle(s, content, 'mon.monotterhound_island', { c: true }), 'Otterhound D');
    const answers = [...run.answers[i]];
    const res = await prepareGenerationAsync(copy, content, { type: 'normal', settings: {}, llm: async () => answers.shift() });
    assert.equal(res.action, 'context', JSON.stringify(res.panels || res.notice || null));
    const ev = rec(copy[i]).events;
    assert.ok(ev.some((e) => e.t === 'entity.status' && e.d.id === 'mon.monotterhound_crossing' && e.d.status === 'dead'), 'the hound at the crossing falls');
    // counter-probes: user30 M43–M45 (the ford's goblins, labels given on .288) keep "Goblins D" while the fight runs;
    // planner-off A keeps its handles; after the fight the singular letters of those in play count (test above: at(158))
    const f = at(45).state();
    assert.equal(sceneHandle(f, content, 'mon.cregoblin_band_ford_4', { c: true }), 'Goblins D');
    assert.equal(sceneHandle(f, content, 'mon.cregoblin_band_ford_4', { c: false }), 'Goblin D');
    assert.equal(sceneHandle(at(47).state(), content, 'mon.cregoblin_band_ford_4', { c: true }).replace(/ [A-Z]$/, ''), 'Goblin');
});

// ------------------------------------------------------------------------------------------------ B4
test('B4 (C30-10): the HUD\'s travel sentence says what he does, never the German label', () => {
    const want = {
        5: "I head for Adventurers' Guild hall, Alderwatch.",
        15: "I head for the charcoal-burner's hut.",
        21: "I travel on to the charcoal-burner's hut.",
        75: 'I head for the gate of Old Crown Catacombs.',
        77: 'I enter Old Crown Catacombs.',
        85: 'I press on into the unexplored part 2 of level 1.',
        91: 'I press on into the unexplored part 4 of level 1, keeping out of sight.',
        97: 'I make my way out of Old Crown Catacombs.',
    };
    for (const [n, text] of Object.entries(want)) {
        const s = at(Number(n)).state();
        const said = naturalText(chat[n].extra.avereth_action_input.selection, s, content);
        assert.equal(said, text, `M${n}`);
        assert.doesNotMatch(said, GERMAN, `M${n}`);
    }
});

// ------------------------------------------------------------------------------------------------ B5
test('B5 (C30-11): "Just call me Alaric" is his introduction; Garrick has his name; negation, thought and a third person stay none', async () => {
    const s = at(139).state();
    assert.equal(pcSaysName(s, chat[139].mes, 'Alaric').spoken, true);
    for (const said of ['You can call me Alaric.', 'Please, call me Alaric.', 'Simply call me Alaric, friend.', 'Oh, just call me Alaric.'])
        assert.equal(pcSaysName(s, said, 'Alaric').spoken, true, said);
    for (const said of ["Don't call me Alaric.", '*just call me Alaric, I think*', 'He says just call me Alaric.', 'You cannot call me Alaric.', 'Just never call me Alaric.'])
        assert.equal(pcSaysName(s, said, 'Alaric').spoken, false, said);
    const g = at(139);
    assert.equal(knows(g.state(), GARRICK, PC_NAME_FACT), false);
    await player(g, 139);
    await replyOf(g, 140); // his introduction is booked with the reply to it (world.js selfIntro)
    assert.equal(knows(g.state(), GARRICK, PC_NAME_FACT), true);
    assert.equal(knows(g.state(), 'npc.clerk_alderwatch', PC_NAME_FACT), knows(at(139).state(), 'npc.clerk_alderwatch', PC_NAME_FACT), 'only the one he turned to');
});

// ------------------------------------------------------------------------------------------------ B6
test('B6 (C30-17): a clearance of a level cleared this cycle says so on the board, with the Dungeon\'s renewal; once; a level not cleared does not', () => {
    const s = asV2(at(174).state(), 'quest.clear_old_crown_catacombs_level_1_3');
    const q = s.quests['quest.clear_old_crown_catacombs_level_1_3'];
    assert.equal(q.status, 'listed');
    const goal = goalText(s, content, q, { board: true, danger: true });
    assert.match(goal, /level 1 already cleared this cycle \(by him\); the Dungeon (?:renews in (?:\d+d )?\d+h(?: \d+m)?|renewal pending)/);
    assert.match(goal, /only his clear after the renewal/);
    const card = renderBoardCards(s, content, { listings: [q.id], rank: 'Novice' });
    assert.equal((card.match(/cleared this cycle/g) || []).length, 1, card);
    const fresh = structuredClone(s);
    delete fresh.dungeons['loc.old_crown_catacombs'].run.floors[1].cleared;
    assert.doesNotMatch(goalText(fresh, content, fresh.quests[q.id], { board: true, danger: true }), /cleared this cycle|renew/);
});

// ------------------------------------------------------------------------------------------------ B7
test('B7 (C30-23): the primers show when the stock opens or he arrives, not again at every board reading', async () => {
    const first = at(11);
    await player(first, 11);
    const opened = rec(first.chat.at(-1)).events.findLast((e) => e.t === 'outcome.recorded').d.outcome.engine_lines || [];
    assert.equal(opened.filter((l) => /^SHOP — Guild: Primer of/.test(l)).length, 5, 'the stock opened by this reading');
    const arrived = await replyOf(at(172), 172);
    assert.equal(lines(arrived.record.panel, /SHOP — Guild: Primer of/).length, 5, 'his arrival at the hall');
    const g = at(173);
    await player(g, 173);
    const again = rec(g.chat.at(-1)).events.findLast((e) => e.t === 'outcome.recorded').d.outcome.engine_lines || [];
    assert.equal(again.filter((l) => /Primer of/.test(l)).length, 0, 'the stock open since before: not again');
    const r = await replyOf(g, 174);
    assert.equal(lines(r.record.panel, /Primer of/).length, 0, String(r.record.panel));
});
