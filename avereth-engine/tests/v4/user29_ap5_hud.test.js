// User29 AP5 (Fachplan §6 P23–P30): what the player is shown – the HUD's words and the panel's lines – says what the engine
// did and checks. Only the display changes (P27: the HUD message too, its machine context kept apart); no mechanics.
// Scene: User29 #112 (Alaric's solo fight with the goblin spearmen, a warrior with Cleave).
import test from 'node:test';
import { withoutRule } from './handel_ohne_regel.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { playerTurn } from '../../src/engine.js';
import { turnPanel } from '../../src/display.js';

const content = await loadProductContent();
const chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user29_287.json.gz', import.meta.url)))).chat;
const SP2 = 'mon.mossback_warrens_c1_l1_e2_2';
const at112 = foldChat(chat, 112).state;
const apply = (s, events) => { const t = structuredClone(s); for (const e of events) applyEvent(t, e); return t; };
function turn(s, intent, text = 'I act.') {
    const r = playerTurn(s, content, text, { intent, c: true });
    return { r, s: apply(s, r.events), out: r.events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome };
}
const panelText = (s) => turnPanel(s, content);
/** the panel of a turn whose outcome is this one (its records as booked, or changed for the case) */
const panelOf = (s, outcome) => { const t = structuredClone(s); t.last = { ...(t.last || {}), outcome }; return panelText(t); };

// ------------------------------------------------------------------------------------------------ P24
test('P24 the area attack\'s line names its band and the foe it was aimed by, and how many it struck; a single attack as before', () => {
    const cleave = turn(at112, { kind: 'attack', skill: 'warrior.cleave', target: SP2 }, 'I cleave at the spearman.');
    const rec = cleave.out.records.find((r) => r.actor === 'pc' && r.kind === 'attack');
    assert.equal(rec.area_band, 'ENGAGED');
    const text = panelText(cleave.s);
    assert.match(text, /Cleave → Band ENGAGED \(Anker: Goblin Spearman B\) · 1 getroffen/);
    // two struck: the count, the anchor still the aimed foe (never the first struck as if it were the aim)
    const two = structuredClone(cleave.out);
    const r2 = two.records.find((r) => r.actor === 'pc' && r.kind === 'attack');
    r2.strikes = [{ ...r2.strikes[0], target: 'mon.mossback_warrens_c1_l1_e2_1' }, ...r2.strikes];
    assert.match(panelOf(cleave.s, two), /Cleave → Band ENGAGED \(Anker: Goblin Spearman B\) · 2 getroffen/);
    // a record without its aim (older): the band and the count only, no anchor made up
    const old = structuredClone(cleave.out);
    delete old.records.find((r) => r.actor === 'pc' && r.kind === 'attack').target;
    const oldText = panelOf(cleave.s, old);
    assert.match(oldText, /Cleave → Band ENGAGED · 1 getroffen/);
    assert.doesNotMatch(oldText, /Anker/);
    // a single attack: the target as before
    const single = turn(at112, { kind: 'attack', skill: 'warrior.basic_attack', target: SP2 }, 'I strike the spearman.');
    assert.match(panelText(single.s), /Basic Attack → Goblin Spearman B/);
    assert.doesNotMatch(panelText(single.s), /getroffen/);
});

// ------------------------------------------------------------------------------------------------ P25
test('P25 the options line names partial cover only where it works (not ENGAGED; a sidestep as such), its number from the rules', () => {
    const at = (band, current = {}, c = content) => {
        const s = structuredClone(at112);
        Object.assign(s.encounter.combatants[SP2].current, { band, ...current });
        s.encounter.current = 'pc';
        s.last = { ...(s.last || {}), outcome: { kind: 'combat', records: [], note: 'his turn', next: 'Alaric' } };
        return turnPanel(s, c).split('\n').find((l) => /'s attacks vs /.test(l)) || '';
    };
    assert.ok(!at112.encounter.line && at112.encounter.combatants[SP2], 'a solo fight: the foe\'s own band');
    assert.match(at('ENGAGED', { cover: 'partial' }), /'s attacks vs Goblin Spearman B: /, 'the line is shown');
    assert.doesNotMatch(at('ENGAGED', { cover: 'partial' }), /cover|sidestep/, 'ENGAGED: no partial cover');
    assert.match(at('SHORT', { cover: 'partial' }), /Goblin Spearman B \(partial cover: -25%\):/);
    assert.match(at('SHORT', { cover: 'none', effects: [{ kind: 'sidestep' }] }), /\(sidestep: -25%\):/);
    assert.doesNotMatch(at('ENGAGED', { cover: 'none', effects: [{ kind: 'sidestep' }] }), /sidestep/);
    assert.doesNotMatch(at('SHORT', { cover: 'none' }), /cover|sidestep/);
    const rules = structuredClone(content.rules); rules.cover.partial_damage_reduction_pct = 30;
    assert.match(at('SHORT', { cover: 'partial' }, { ...content, rules }), /\(partial cover: -30%\):/, 'the number is the rules\'');
});

// ------------------------------------------------------------------------------------------------ P26
import { REJECTION_VISIBILITY, rejectionLevel, shownRejections } from '../../src/v4/rejection_visibility.js';
import { DVS_RULES } from '../../src/v4/reply_hints.js';
import { worldPanel } from '../../src/display.js';
import { turnChanges } from '../../src/ui/model/turn_changes.js';

/** the rules of the world reading's refusals, as the code names them (world.js and its firewall) */
function rulesInCode() {
    const rules = new Set(DVS_RULES);
    for (const f of ['../../src/v4/world.js', '../../src/v4/firewall.js']) {
        const t = fs.readFileSync(new URL(f, import.meta.url), 'utf8');
        for (const m of t.matchAll(/\b(?:reject|no)\([^,()]+,\s*'([a-z_]+)'/g)) rules.add(m[1]);
        for (const m of t.matchAll(/\breject\(\{[^}]*\},\s*'([a-z_]+)'/g)) rules.add(m[1]);
        for (const m of t.matchAll(/\brefuse\('([a-z_]+)'/g)) rules.add(m[1]);
        for (const m of t.matchAll(/\brule:\s*'([a-z_]+)'/g)) rules.add(m[1]);
    }
    return rules;
}

test('P26 the table names every rule of the code; an unknown rule is a detail; audit only where the booking happened', () => {
    const rules = rulesInCode();
    assert.ok(rules.size > 90, `the code's rules (${rules.size})`);
    const missing = [...rules].filter((r) => !REJECTION_VISIBILITY[r]);
    assert.deepEqual(missing, [], 'each rule has its level');
    assert.ok(Object.values(REJECTION_VISIBILITY).every((l) => ['player', 'detail', 'audit'].includes(l)));
    assert.equal(rejectionLevel({ rule: 'some_new_rule' }), 'detail', 'unknown: at least the details');
    // the engine's bookkeeping, player matters
    assert.equal(rejectionLevel({ rule: 'engine_booked' }), 'audit');
    assert.equal(rejectionLevel({ rule: 'offer' }), 'player');
    assert.equal(rejectionLevel({ rule: 'pc_inventory' }), 'player');
    assert.equal(rejectionLevel({ rule: 'attack_commitment' }), 'player');
    // engine_recovery: audit only once the engine booked the recovery (his rest's, or a paid treatment); else visible
    const s = structuredClone(at112);
    const rested = { ...s, last: { ...s.last, outcome: { ...s.last.outcome, auth: { recovered: true } } } };
    assert.equal(rejectionLevel({ rule: 'engine_recovery', item: { who: 'pc' } }, { state: rested }), 'audit');
    const treated = { ...s, services: [{ service: 'healing', patient: 'pc', turn: s.turn }] };
    assert.equal(rejectionLevel({ rule: 'engine_recovery', item: { who: 'pc' } }, { state: s, after: treated }), 'audit');
    assert.equal(rejectionLevel({ rule: 'engine_recovery', item: { who: 'pc' } }, { state: { ...s, last: { ...s.last, outcome: { ...s.last.outcome, auth: {} } } } }), 'detail', 'no recovery booked (User29 #151 before P11): visible');
    // a thread's changed flag only where its update stood (display.js flagOnly), else a detail
    assert.equal(rejectionLevel({ rule: 'thread_change' }), 'detail');
    assert.equal(rejectionLevel({ rule: 'thread_change' }, { threadFlagOnly: () => true }), 'audit');
    assert.deepEqual(shownRejections([{ rule: 'engine_booked' }, { rule: 'offer' }, { rule: 'x_new' }]).map((r) => r.rule), ['offer', 'x_new']);
});

test('P26 the panel counts only what the player is to know; #audit keeps all; User29\'s refusals', () => {
    const s = structuredClone(at112);
    const reply = (rejected) => ({ state: s, events: rejected.map((r) => ({ t: 'delta.rejected', d: { item: { seq: r.seq, type: r.type }, rule: r.rule, reason: r.why } })), rejected });
    const line = (r) => worldPanel(s, content, reply(r)).split('\n').find((l) => /ENGINE REFUSED/.test(l)) || null;
    assert.equal(line([{ seq: 1, type: 'object.new', rule: 'engine_booked', why: 'x' }, { seq: 2, type: 'attitude', rule: 'attitude_social', why: 'y' }]), null, 'bookkeeping alone: no line');
    assert.match(line([{ seq: 1, type: 'object.new', rule: 'engine_booked', why: 'x' }, { seq: 2, type: 'bid', rule: 'offer', why: 'z' }]), /ENGINE REFUSED 1 reported change \(offer\)/);
    // the turn card: the bookkeeping not in its details, the rest as before
    const answer = { events: reply([{ seq: 1, type: 'object.new', rule: 'engine_booked', why: 'x' }, { seq: 2, type: 'fact', rule: 'world_rule', why: 'w' }]).events };
    const card = turnChanges(s, s, null, answer, content);
    assert.ok(card.details.includes('fact abgelehnt (world_rule)'));
    assert.ok(!card.details.some((d) => /engine_booked/.test(d)));
    // User29: every refusal of the run is in its record (#audit, export); the panel names fewer of them
    const all = chat.flatMap((m) => m.extra?.avereth?.events || []).filter((e) => e.t === 'delta.rejected');
    const shown = shownRejections(all.map((e) => ({ rule: e.d.rule, item: e.d.item })));
    assert.ok(all.length >= 30, `User29 refusals ${all.length}`);
    assert.ok(shown.length < all.length && shown.length > 0, `${shown.length} of ${all.length} shown`);
});

// ------------------------------------------------------------------------------------------------ P27
import { naturalText } from '../../src/action_text.js';
import { hudSelectionLine, rec } from '../../src/host.js';
import { actionPrefix } from '../../src/action_input.js';
import { tradeDraft } from '../../src/trade_input.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';

const at97 = foldChat(chat, 97).state;
const L = 'mon.mossback_warrens_c1_l1_e1_1';
test('P27 the templates: his sentence for each kind names only what he chose, as intent; no template keeps the label', () => {
    const n = (sel, s = at112) => naturalText({ id: 'x', ...sel }, s, content);
    assert.equal(n({ kind: 'attack', skill: 'warrior.basic_attack', target: SP2 }), 'I go for Goblin Spearman B.');
    assert.equal(n({ kind: 'attack', skill: 'warrior.cleave', target: SP2 }), 'I try Cleave on Goblin Spearman B.');
    assert.equal(n({ kind: 'attack', skill: 'warrior.cleave', target: SP2, aim: 'band', band: 'ENGAGED' }), 'I try Cleave on the ENGAGED band where Goblin Spearman B stands.');
    assert.equal(n({ kind: 'attack', skill: 'warrior.basic_attack', target: L, approach: true }, at97), 'I close in on Goblin Lookout A and go for them.');
    assert.equal(n({ kind: 'move', dir: 'away', target: SP2 }), 'I fall back from Goblin Spearman B.');
    assert.equal(n({ kind: 'sprint', dir: 'closer', target: SP2 }), 'I sprint at Goblin Spearman B.');
    assert.equal(n({ kind: 'flee' }), 'I try to get away.');
    assert.equal(n({ kind: 'phase', steps: [{ kind: 'move', dir: 'closer', target: SP2 }, { kind: 'attack', skill: 'warrior.cleave', target: SP2 }] }), 'I move closer to Goblin Spearman B, then try Cleave on Goblin Spearman B.');
    assert.equal(n({ kind: 'board.read', rank: null }), 'I read the notices on the board.');
    const asked = { ...at112, quests: { ...at112.quests, 'quest.q': { id: 'quest.q', title: 'Is the boundary stone still standing?' }, 'quest.r': { id: 'quest.r', title: 'Cull the pasture wolves' } } };
    assert.equal(n({ kind: 'quest.accept', quest: 'quest.q' }, asked), 'I take on the contract: Is the boundary stone still standing?', 'a title that ends its sentence takes no second stop');
    assert.equal(n({ kind: 'quest.accept', quest: 'quest.r' }, asked), 'I take on the contract: Cull the pasture wolves.');
    assert.equal(n({ kind: 'development.decline', offer: 'x' }), null, 'no template: the label stays the message');
    for (const t of [n({ kind: 'attack', skill: 'warrior.cleave', target: SP2 }), n({ kind: 'flee' })]) assert.doesNotMatch(t, /\b(?:hits?|struck|kills?|defeats?|bought|sold)\b/i, 'intent, never done');
});

test('GPT-U29-02: his step\'s own aim (move_target) is told apart from the attack\'s anchor; null is no one in particular; a selection without it as before; a phase names each step', () => {
    const n = (sel) => naturalText({ id: 'x', ...sel }, at97, content);
    const A = L, B = 'mon.mossback_warrens_c1_l1_e1_2';
    const cleave = { kind: 'attack', skill: 'warrior.cleave', target: B, approach: true };
    assert.equal(n({ ...cleave, move_target: A }), 'I close in on Goblin Lookout A and try Cleave on Goblin Lookout B.', 'another aim: the step goes to A, the attack is on B');
    assert.equal(n({ ...cleave, move_target: null }), 'I close in and try Cleave on Goblin Lookout B.', 'no aim: no one named for the step');
    assert.equal(n({ ...cleave, move_target: B }), 'I close in on Goblin Lookout B and try Cleave on them.', 'the same foe: as before');
    assert.equal(n(cleave), 'I close in on Goblin Lookout B and try Cleave on them.', 'a selection without the field (legacy): the target as before');
    assert.equal(n({ ...cleave, aim: 'band', band: 'MEDIUM', move_target: A }), 'I close in on Goblin Lookout A and try Cleave on the MEDIUM band where Goblin Lookout B stands.', 'band anchor named on its own');
    assert.equal(n({ ...cleave, aim: 'band', band: 'MEDIUM', move_target: null }), 'I close in and try Cleave on the MEDIUM band where Goblin Lookout B stands.');
    assert.equal(n({ ...cleave, aim: 'band', band: 'MEDIUM' }), 'I close in on Goblin Lookout B and try Cleave on the MEDIUM band where they stand.', 'legacy band: as before');
    assert.equal(n({ kind: 'phase', steps: [{ kind: 'move', dir: 'closer', target: null }, { kind: 'attack', skill: 'warrior.cleave', target: B, aim: 'band', band: 'MEDIUM' }] }),
        'I move closer, then try Cleave on the MEDIUM band where Goblin Lookout B stands.', 'the HUD phase (step without aim) names each step');
    for (const sel of [{ ...cleave, move_target: A }, { ...cleave, move_target: null }]) assert.doesNotMatch(n(sel), /\b(?:hits?|struck|kills?|defeats?)\b/i, 'intent, no hit promised');
});

test('P27 the HUD bid: his natural sentence; the machine context word for word in the HUD line, never as his words; nothing sold without acceptance', async () => {
    const F = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user28_287_trade.json.gz', import.meta.url))));
    const HARSK = 'npc.exchange_buyer';
    // Handel Stufe 1.5: die Gebotsmechanik dieses Laufs auf Beute ohne Engine-Wert (tests/v4/handel_ohne_regel.js)
    const base = withoutRule(structuredClone(F.chat));
    const s0 = foldChat(base).state;
    const draft = tradeDraft(s0, content, { kind: 'trade.ask', party: HARSK, rows: F.t68.input.selection.rows });
    assert.ok(draft.ok, draft.reason);
    assert.match(draft.label, /The goods stay mine until I accept\./);
    const said = naturalText({ id: 'c', ...draft.selection }, s0, content);
    assert.match(said, /^I ask Harsk what they'd give for my /);
    assert.doesNotMatch(said, /goods stay mine|until I accept/);
    const input = { v: 1, id: 'p27-ask', revision: 1, base_revision: actionPrefix(base), mode: 'hud_roleplay', selection: { id: 'p27-choice', ...draft.selection }, text: said, label: draft.label, generated: true };
    assert.equal(hudSelectionLine(input), ` HUD SELECTION (the engine's record of his choice, not his words): "${draft.label}"`);
    // his own text, or the label as message (older chats): no line, as before
    assert.equal(hudSelectionLine({ ...input, generated: undefined, text: 'I haggle with Harsk.' }), '');
    assert.equal(hudSelectionLine({ ...input, text: draft.label }), '');
    const run = async (prose) => {
        const chat = structuredClone(base);
        chat.push({ is_user: true, mes: said, extra: { avereth_action_input: structuredClone(input) } });
        await prepareGenerationAsync(chat, content, { llm: async () => { throw Error('unexpected model request'); } });
        const u = chat.length - 1;
        chat.push({ mes: prose, is_user: false, is_system: false, extra: {} });
        const id = chat.length - 1;
        processReplyAny(chat, id, content, {});
        const asked = [];
        await runExtraction(chat, id, content, async ({ messages, purpose }) => { asked.push({ purpose, messages }); return F.t68.extractor; });
        return { chat, u, r: rec(chat[id]), asked, after: foldChat(chat).state };
    };
    const t = await run(F.t68.reply);
    const prompt = t.asked.find((x) => x.purpose.startsWith('extract')).messages.at(-1).content;
    const [playerPart, actionsPart] = prompt.split('PLAYER ACTIONS (each status');
    assert.ok(playerPart.includes(`PLAYER MESSAGE (what the player wrote Alaric saying and doing):\n${said}`) && !/goods stay mine/.test(playerPart), 'his words are the sentence');
    assert.match(actionsPart, /HUD SELECTION \(the engine's record of his choice, not his words\): ".*The goods stay mine until I accept\."/);
    assert.ok(t.r.events.some((e) => e.t === 'offer.created' && e.d.offer.bid), 'the bid is recorded as before');
    assert.equal(t.after.entities.pc.sheet.gold, s0.entities.pc.sheet.gold, 'nothing paid');
    // the reply tells him paid on the spot: nothing sold without his acceptance (U28-15, the engine's guard)
    const paid = await run(`${F.t68.reply}\n\nHarsk counts out the coins and pushes them across the counter, then sweeps the pelts and fangs onto his side.`);
    assert.equal(paid.after.entities.pc.sheet.gold, s0.entities.pc.sheet.gold, 'no coin without acceptance');
    for (const { id } of F.t68.input.selection.rows) assert.equal(paid.after.objects[id]?.holder?.entity, 'pc', id);
});

// ------------------------------------------------------------------------------------------------ P28
test('P28 the place reads as its known lineage: Umland, town, Guild hall, Dungeon part, wilderness without Umland; no state written', async () => {
    const { placeTrail } = await import('../../src/v4/domain.js');
    const { worldRows } = await import('../../src/hud.js');
    const { statusModel } = await import('../../src/ui/model/status.js');
    const row = (s) => worldRows(s, content).find(([label]) => label === 'Location')[1];
    // Umland (User29 #20): the realm leads, the countryside, the wild place; status bar alike
    const um = foldChat(chat, 20).state, umBefore = JSON.stringify(um);
    assert.equal(um.scene.location, 'realm.duskreach', 'the realm stays scene.location (unchanged)');
    assert.deepEqual(placeTrail(um, um.scene.at), ['Duskreach', 'Ashbridge countryside', 'Quarry Wood, along the old quarry track east of Ashbridge']);
    assert.equal(row(um), 'Duskreach · Ashbridge countryside · Quarry Wood, along the old quarry track east of Ashbridge');
    assert.equal(statusModel(um, content).place, 'Duskreach · Ashbridge countryside · Quarry Wood, along the old quarry track east of Ashbridge');
    assert.equal(JSON.stringify(um), umBefore, 'display only');
    // town and Guild hall (#60): the town, the hall; the realm only in the full row; the spot that repeats the chain drops
    const hall = foldChat(chat, 60).state;
    assert.deepEqual(placeTrail(hall, hall.scene.at), ['Ashbridge', "Adventurers' Guild hall"]);
    assert.equal(row(hall), "Duskreach · Ashbridge · Adventurers' Guild hall");
    assert.equal(statusModel(hall, content).place, "Ashbridge · Adventurers' Guild hall");
    assert.equal(statusModel(hall, content).town, null, 'the town is in the chain, not a second label');
    // a street of the town (#3)
    const verge = foldChat(chat, 3).state;
    assert.deepEqual(placeTrail(verge, verge.scene.at), ['Ashbridge', 'public roadside verge outside Ashbridge']);
    // a Dungeon's part (#112): its root and the part
    assert.equal(row(at112), 'Duskreach · Mossback Warrens · part 2 of level 1');
    // wilderness without Umland, a repeated name, an unknown id
    const wild = structuredClone(verge);
    wild.places['realm.duskreach.moor'] = { id: 'realm.duskreach.moor', name: 'Grey Moor', kind: 'wilderness', parent: 'realm.duskreach', realm: 'realm.duskreach', tags: ['open'] };
    wild.places['realm.duskreach.moor.cairn'] = { id: 'realm.duskreach.moor.cairn', name: 'grey moor', kind: 'site', parent: 'realm.duskreach.moor', tags: [] };
    assert.deepEqual(placeTrail(wild, 'realm.duskreach.moor'), ['Duskreach', 'Grey Moor']);
    assert.deepEqual(placeTrail(wild, 'realm.duskreach.moor.cairn'), ['Duskreach', 'grey moor'], 'a repeated name once');
    assert.deepEqual(placeTrail(wild, 'nowhere'), []);
});

// ------------------------------------------------------------------------------------------------ P29
test('P29 older hints fold into "Ältere Hinweise": a settled matter, an old report; a contract or goal keeps it active; #go still reaches it', async () => {
    const { travelOptions, travelById, travelCommands, olderHint, HINT_ARCHIVE_DAYS } = await import('../../src/v4/travel_options.js');
    const { contracts } = await import('../../src/v4/domain.js');
    const last = foldChat(chat, chat.length - 1).state; // Ashbridge, the physicker (day 2)
    const HESK = 'loc.ashbridge.umland.quarry_wood_along_the_old_quarry_track_east_of_ashbridge.hesks_old_camp';
    const REED = 'realm.duskreach.the_reed_banks_by_the_mill_ford_below_ashbridges_mill';
    const group = (s, id) => travelOptions(s, content).options.find((o) => o.to === id)?.group;
    assert.equal(HINT_ARCHIVE_DAYS, 7);
    // fresh reports: active
    assert.equal(group(last, HESK), 'far');
    assert.equal(olderHint(last, HESK), false);
    // a settled matter: every thread of the place resolved
    const settled = structuredClone(last);
    settled.threads['thread.p29'] = { id: 'thread.p29', text: 'Hesk asked him to look at the old camp', kind: 'request', status: 'resolved', since: { turn: 17, minute: 617 }, updated: { turn: 60, minute: 2100 }, at: HESK, recall_at: HESK };
    assert.equal(group(settled, HESK), 'archive');
    const before = JSON.stringify(settled);
    const t = travelOptions(settled, content);
    assert.equal(JSON.stringify(settled), before, 'display only: nothing written');
    assert.deepEqual(t.groups.at(-1).key, 'archive');
    assert.equal(t.groups.at(-1).label, 'Ältere Hinweise');
    // travel from the archive stays possible: #go and its command as for any choice
    const pick = travelById(settled, content, HESK);
    assert.equal(pick?.group, 'archive');
    assert.equal(travelCommands(pick)[0].type, 'go');
    assert.equal(travelCommands(pick)[0].to, HESK);
    // an old report: more than seven game days without a new report or update
    const old = structuredClone(last);
    old.clock.minute = 617 + (HINT_ARCHIVE_DAYS * 1440) + 1;
    assert.equal(group(old, HESK), 'archive');
    const young = structuredClone(last);
    young.clock.minute = 617 + (HINT_ARCHIVE_DAYS * 1440) - 1;
    assert.equal(group(young, HESK), 'far', 'not older than seven days');
    // an active contract or a goal keeps it active, even old and with its thread resolved
    const goal = structuredClone(settled);
    goal.clock.minute = old.clock.minute;
    goal.intents = { ...(goal.intents || {}), 'intent.p29': { id: 'intent.p29', goal: 'see the old camp', place: HESK, status: 'active' } };
    assert.notEqual(group(goal, HESK), 'archive');
    const reed = contracts(old).find((q) => q.hunt?.at === REED || q.hunt?.area === REED);
    assert.ok(reed, 'the serpent contract of the reed banks (expired in User29)');
    assert.equal(group(last, REED), 'archive', 'User29 as played: the expired contract\'s place is an older hint');
    {
        const active = structuredClone(old);
        active.quests[reed.id].status = 'active';
        assert.equal(olderHint(active, REED), false, 'an active contract names it');
        active.quests[reed.id].status = 'completed';
        assert.equal(olderHint(active, REED), true, 'its contract closed and old');
    }
    // nothing is deleted: the place and its reports stay
    assert.equal(old.places[HESK].known, 'reported');
});

// ------------------------------------------------------------------------------------------------ P30
test('P30 the rest panel speaks to the player (time, clock, what came back); the narrator\'s lines in the record are unchanged', async () => {
    const { nativeAction } = await import('../../src/v4/native_actions.js');
    const at53 = foldChat(chat, 53).state; // User29 #54: "#rest 120" ended as a panel
    const t = nativeAction(at53, content, '#rest 120', 54);
    const panel = t.command.panels[0];
    assert.match(panel, /^\[SYSTEM \/\/ REST\]\nRast 120 Minuten · jetzt Tag 1, 13:17 · erholt: HP 28→53\/125, STA 85→100\/100$/);
    assert.doesNotMatch(panel, /Narrate|tell what|resolved by the engine|TIME —|RECOVERY —/);
    // the record (and so the narrator's context of any later turn) keeps the engine's lines word for word
    const recorded = t.events.findLast((e) => e.t === 'outcome.recorded').d.outcome;
    assert.match(recorded.actions[0], /^1\. RESTS for 120 minutes — resolved by the engine: 120 minutes pass; it is now Day 1, 13:17 \(midday\)\. Recovery booked: HP 28→53\/125, STA 85→100\/100; tell what came back as it came back, never that it did not\. Narrate it as done/);
    assert.deepEqual(recorded.engine_lines, ['TIME — rest for 120 minutes: 120 min (now Day 1, 13:17 (midday))', 'RECOVERY — HP 28→53/125, STA 85→100/100']);
    assert.equal(recorded.display, undefined, 'the player line is no part of the record');
    // the archived panel of #54 named the same booking: same time and recovery as the engine booked then
    assert.match(String(chat[54].mes), /HP 28→53\/125, STA 85→100\/100/);
    // until dawn (#84) and a full character
    const at83 = foldChat(chat, 83).state;
    assert.match(nativeAction(at83, content, '#rest until dawn', 84).command.panels[0], /^\[SYSTEM \/\/ REST\]\nRast bis Tagesanbruch \(708 Minuten\) · jetzt Tag 2, 06:00 · erholt: HP 79→130\/130$/);
    const full = structuredClone(at53);
    const { deriveCharacter } = await import('../../src/derived.js');
    const dv = deriveCharacter(full.entities.pc.sheet, content);
    Object.assign(full.entities.pc.sheet, { hp: dv.maxHp, mp: dv.maxMp, sta: dv.maxSta });
    assert.match(nativeAction(full, content, '#rest 30', 54).command.panels[0], /Rast 30 Minuten · jetzt Tag 1, 11:47 · erholt: nichts zu erholen \(HP, MP und STA voll\)/);
});
