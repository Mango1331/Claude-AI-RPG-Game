// Kampfregie .303 (Fachplan 12, KI-1/KI-2): the product takeover of the adaptive combat architecture and the GPT
// corrections to the plan.
//   - the commentary has a time limit of its own (COMMENT_TIMEOUT_MS): without an answer in time the receipt stands alone,
//     the round is booked, a late answer is dropped; the request is not aborted (the provider lease would hold the next turn)
//   - the same HUD fight books the same in all three player modes (narrated, adaptive, mechanical): only its telling differs
//   - what an untold fight end granted stays the engine's grant for the next told reply also when it was spent, sold or
//     handed on meanwhile (grantSnapshot: its name and units as booked)
//   - the state and the records keep every booking of every untold round; combat_since is only the compact hand-over to
//     the narrator, within its token cap
//   - the player's modes and the default's revision (src/settings.js): a value outside the modes and a choice saved under
//     another revision take the default, so a fallback to 'narrated' reaches saved settings too
// No model is called but the scripted ones (no provider).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec, lastToldIndex, messageEvents } from '../../src/host.js';
import { prepareGenerationAsync, commentRound, processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { actionPrefix, availableActions } from '../../src/action_input.js';
import { naturalText } from '../../src/action_text.js';
import { untoldRounds, untoldGrants, combatSinceBlock, COMMENT_TIMEOUT_MS, SINCE_CAP, PLAYER_MODES as DIRECTOR_MODES } from '../../src/v4/combat_director.js';
import { migrateSettings, PLAYER_MODES, COMBAT_DEFAULT } from '../../src/settings.js';
import { estimateTokens } from '../../src/util.js';

const content = await loadProductContent();
const scenarios = JSON.parse(gunzipSync(readFileSync(new URL('../ui/fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const noModel = async () => null;
const SETTINGS = (mode) => ({ planner: true, combatNarration: mode, combatStage: true });
const PARTY = () => structuredClone(scenarios.s09_party.chat.slice(0, 31));
const TOOTH = 'obj.loot.gnasher_lizard.tooth.f';
const SCALE = 'obj.loot.gnasher_lizard.scale.f';
const SAID = 'Arcane light rolled through the reeds. One gnasher thrashed and went still, then another, until a single lizard remained, hissing at the water\'s edge while Sera and Dann closed in beside Alaric.';

/** One HUD attack on the first hostile target, with the composer's generated sentence, as the player sends it. */
function hudRound(chat, skill = 'mage.arcane_wave') {
    const s = foldChat(chat).state;
    const target = availableActions(s, content).targets.find((t) => t.hostile).id;
    const selection = { id: `h${chat.length}`, kind: 'attack', skill, target, approach: true };
    const mes = naturalText(selection, s, content);
    chat.push({ is_user: true, mes, extra: { avereth_action_input: { v: 1, id: `i${chat.length}`, revision: 1, selection, mode: 'hud_roleplay', base_revision: actionPrefix(chat), text: mes, label: 'Angriff', generated: true } } });
    return chat.length - 1;
}
/** What the host does with a panel answer: the input becomes a System line, the panel a System message. */
const settle = (chat, result, prose = null) => {
    chat[result.index].is_system = true;
    chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: (prose ? `*${prose}*\n\n` : '') + result.panels.join('\n\n'), extra: { type: 'comment', avereth_panel: true } });
};
/** A told turn's reply with the narrator's prose and the extractor's scripted lines (null: the extractor is not asked). */
async function reply(chat, prose, lines) {
    chat.push({ is_user: false, mes: prose, extra: {} });
    const id = chat.length - 1;
    assert.equal(processReplyAny(chat, id, content, {}).extract, true);
    let request = '';
    await runExtraction(chat, id, content, async ({ messages, purpose }) => {
        if (!purpose.startsWith('extract')) return null;
        request = messages.map((m) => m.content).join('\n');
        return lines;
    });
    return { id, request };
}
/**
 * The s09 party fight (four gnasher lizards) played to its end with the same HUD rounds in `mode`. A told round gets a
 * reply that answers its step and reports nothing else; a commented round gets the scripted commentary.
 * @returns the voices of the rounds (C told, B commentary, A receipt alone)
 */
async function fight(chat, mode) {
    const voices = [];
    for (let n = 0; n < 8 && (n === 0 || foldChat(chat).state.encounter); n++) {
        const u = hudRound(chat);
        const r = await prepareGenerationAsync(chat, content, { settings: SETTINGS(mode), llm: noModel });
        if (r.action === 'panels') {
            const said = r.comment ? await commentRound(chat, u, content, async () => ({ content: SAID })) : null;
            voices.push(r.comment ? 'B' : 'A');
            settle(chat, r, said?.text || null);
        } else {
            assert.equal(r.action, 'context');
            voices.push('C');
            await reply(chat, 'The lizards thrash in the reeds.', '{"type":"answer","step":"1"}');
        }
    }
    assert.equal(foldChat(chat).state.encounter, null, 'the fight is over');
    return voices;
}
/** What the engine booked, without how it was told: Alaric, his companions, the foes, things, contracts, clock, memories. */
function bookings(chat) {
    const s = foldChat(chat).state;
    const sheet = (id) => { const x = s.entities[id]?.sheet || {}; return { hp: x.hp, mp: x.mp, sta: x.sta, xp: x.xp, level: x.level, gold: x.gold, free_points: x.free_points, skills: x.skills, inventory: x.inventory }; };
    const people = ['pc', ...Object.keys(s.party?.members || {})];
    const foes = Object.values(s.entities).filter((e) => e.species === 'gnasher lizard').map((e) => [e.id, e.status, e.looted ?? null, e.sheet?.hp ?? null]);
    const objects = Object.values(s.objects).map((o) => [o.id, o.name, o.qty ?? 1, JSON.stringify(o.holder), (o.marks || []).map((m) => m.text)]);
    const quests = Object.values(s.quests).map((q) => JSON.stringify(q));
    const memories = (s.memories || []).filter((m) => m.kind === 'combat').map((m) => JSON.stringify(m.who));
    return { clock: s.clock.minute, people: Object.fromEntries(people.map((id) => [id, sheet(id)])), foes, objects, quests, memories, party: JSON.stringify(s.party) };
}

// ------------------------------------------------------------------------------------------------ the commentary's time
test('Kampfregie .303: the commentary waits COMMENT_TIMEOUT_MS at most; then the receipt stands alone, the round booked, a late answer dropped', async () => {
    assert.equal(COMMENT_TIMEOUT_MS, 15000, 'Fachplan 12 §7.5: no commented round over 15 s');
    const chat = PARTY();
    const u = hudRound(chat);
    const r = await prepareGenerationAsync(chat, content, { settings: SETTINGS('commentary'), llm: noModel });
    assert.equal(r.comment, true);
    const booked = JSON.stringify(rec(chat[u]).events);
    let answer = null;
    const asked = [];
    const hanging = (req) => { asked.push(req); return new Promise((resolve) => { answer = () => resolve({ content: SAID }); }); };
    const t0 = Date.now();
    const kept = await commentRound(chat, u, content, hanging, { timeoutMs: 40 });
    assert.ok(Date.now() - t0 < 5000, 'the receipt does not wait for the provider');
    assert.deepEqual(kept, { error: 'timeout', ms: 40, call: { purpose: 'comment', ms: 40, error: true, error_kind: 'timeout' } });
    assert.deepEqual(rec(chat[u]).combat_local.comment, kept);
    assert.equal(asked.length, 1);
    assert.equal(asked[0].signal, undefined, 'the request is not aborted: it runs out on its own');
    answer();
    await new Promise((done) => setTimeout(done, 20));
    assert.deepEqual(rec(chat[u]).combat_local.comment, kept, 'the late answer is dropped');
    assert.equal(JSON.stringify(rec(chat[u]).events), booked, 'the round is booked as it was');
    // an answer in time is kept as before
    const quick = await commentRound(chat, u, content, async () => ({ content: SAID }), { timeoutMs: 1000 });
    assert.equal(quick.text, SAID);
});

// ------------------------------------------------------------------------------------------------ one booking, three tellings
test('Kampfregie .303: the same HUD fight books the same in narrated, adaptive and mechanical; only its telling differs', async () => {
    const runs = {};
    for (const mode of ['narrated', 'adaptive', 'mechanical']) {
        const chat = PARTY();
        const voices = await fight(chat, mode);
        runs[mode] = { voices, booked: bookings(chat), chat };
    }
    assert.ok(runs.narrated.voices.every((v) => v === 'C'));
    assert.ok(runs.mechanical.voices.every((v) => v === 'A'));
    assert.ok(new Set(runs.adaptive.voices).size > 1, `adaptive mixes its voices: ${runs.adaptive.voices.join('')}`);
    assert.equal(runs.narrated.voices.length, runs.mechanical.voices.length, 'the same rounds');
    assert.deepEqual(runs.adaptive.booked, runs.narrated.booked);
    assert.deepEqual(runs.mechanical.booked, runs.narrated.booked);
    // the fight was real: foes dead, loot and XP booked, its time once
    const b = runs.narrated.booked;
    assert.ok(b.objects.some(([id]) => id === TOOTH) && b.people.pc.xp > 0);
    for (const { chat } of Object.values(runs)) {
        const fightTime = chat.flatMap((m) => (rec(m)?.events || []).filter((e) => e.t === 'time.advanced' && e.d.why === 'combat'));
        assert.deepEqual(fightTime.map((e) => e.d.minutes), [1]);
    }
});

// ------------------------------------------------------------------------------------------------ loot spent or sold before the telling
/** The party fight ended untold; this input spends or hands on its loot (`meanwhile`), then the reply tells the loot again. */
async function toldAfter(meanwhile) {
    const chat = PARTY();
    await fight(chat, 'mechanical');
    chat.push({ is_user: true, mes: 'I look over the carcasses and check on everyone.', extra: {} });
    const planner = async ({ purpose }) => (/^plan/.test(purpose) ? JSON.stringify({ commands: [] }) : null);
    assert.equal((await prepareGenerationAsync(chat, content, { settings: SETTINGS('mechanical'), llm: planner })).action, 'context');
    // booked with this input, before its reply, as a meal, a sale or a hand-over books them
    rec(chat.at(-1)).events.push(...meanwhile);
    const { id, request } = await reply(chat, 'Nine teeth and eleven scales lay among the reeds where the lizards fell; Sera and Dann were unhurt.', [
        `{"type":"object","name":"F-Rank Gnasher Lizard Tooth","kind":"resource","qty":9,"same_as":"${TOOTH}"}`,
        '{"type":"object","name":"F-Rank Gnasher Lizard Scale","qty":11}'].join('\n'));
    const objects = Object.values(foldChat(chat).state.objects).filter((o) => /Gnasher Lizard (?:Tooth|Scale)/.test(o.name));
    return { chat, id, request, objects, rejected: (rec(chat[id]).rejected || []).filter((x) => (x.reason ?? x.code ?? x.rule) === 'engine_booked') };
}

test('Kampfregie .303: loot of an untold fight end that was used up, partly handed on or sold before the telling is still the engine\'s grant: no second stack', async () => {
    const used = { t: 'object.consumed', d: { id: TOOTH, by: 'used' } };
    const part = { t: 'object.moved', d: { id: SCALE, split: 'obj.split.scales_for_sera', qty: 6, to: { entity: 'npc.sera' } } };
    const a = await toldAfter([used, part]);
    assert.match(a.request, /9× F-Rank Gnasher Lizard Tooth \(obj\.loot\.gnasher_lizard\.tooth\.f\) — used up or handed on since/);
    assert.match(a.request, /11× F-Rank Gnasher Lizard Scale \(obj\.loot\.gnasher_lizard\.scale\.f\)(?! —)/, 'the units as granted, not the five left');
    assert.deepEqual(a.objects.map((o) => [o.id, o.qty, o.holder?.entity || (o.holder?.consumed ? 'consumed' : null)]).sort(),
        [[SCALE, 5, 'pc'], [TOOTH, 9, 'consumed'], ['obj.split.scales_for_sera', 6, 'npc.sera']], 'no new tooth, no new scale');
    assert.equal(a.rejected.length, 2, JSON.stringify(rec(a.chat[a.id]).rejected));
    // all of it sold to the man at her side: gone from Alaric, still no new find
    const sold = { t: 'object.moved', d: { id: SCALE, to: { entity: 'npc.npcwiry_adventurer' }, paid_each: 1 } };
    const b = await toldAfter([sold]);
    assert.match(b.request, /11× F-Rank Gnasher Lizard Scale \(obj\.loot\.gnasher_lizard\.scale\.f\) — used up or handed on since/);
    assert.deepEqual(b.objects.map((o) => [o.id, o.qty, o.holder?.entity]).sort(), [[SCALE, 11, 'npc.npcwiry_adventurer'], [TOOTH, 9, 'pc']]);
    assert.equal(b.rejected.length, 2);
});

// ------------------------------------------------------------------------------------------------ storage and hand-over
test('Kampfregie .303: the state and records keep every booking of every untold round; combat_since is the compact hand-over within its cap', async () => {
    const chat = PARTY();
    const before = foldChat(chat).state;
    const voices = await fight(chat, 'mechanical');
    chat.push({ is_user: true, mes: 'I look over the carcasses.', extra: {} });
    const u = chat.length - 1;
    const rounds = untoldRounds(chat, lastToldIndex(chat, u), u, rec, messageEvents);
    assert.equal(rounds.length, voices.length, 'every local round, none dropped');
    // every step and every HP lost is in the records, and the state holds each booking
    const s = foldChat(chat).state;
    const lost = new Map();
    for (const x of rounds) for (const r of x.outcome.records || []) for (const k of r.strikes || []) if (k.target !== 'pc' && !(k.hit && !k.hit.success)) lost.set(k.target, (lost.get(k.target) || 0) + (k.hp_before - k.hp_after));
    for (const [id, hp] of lost) assert.ok(hp > 0 && s.entities[id], id);
    const ended = rounds.at(-1).outcome.ended;
    assert.ok(ended.xp_awarded > 0);
    assert.notDeepEqual([s.entities.pc.sheet.level, s.entities.pc.sheet.xp], [before.entities.pc.sheet.level, before.entities.pc.sheet.xp], 'his XP booked');
    assert.deepEqual(untoldGrants(rounds).map((g) => [g.id, g.qty]), [[SCALE, 11], [TOOTH, 9]]);
    assert.equal(s.clock.minute - before.clock.minute, 1);
    // the hand-over: eight such fights ended untold fold into one block within the cap; nothing is cut from the state
    const many = Array.from({ length: 8 }, () => rounds).flat();
    const block = combatSinceBlock(many);
    assert.ok(estimateTokens(block) <= SINCE_CAP, `${estimateTokens(block)} tokens`);
    assert.match(block, /earlier fights?, each ended untold/);
    // the next told turn: its context carries the block, its extractor every grant, and it books none of it again
    const planner = async ({ purpose }) => (/^plan/.test(purpose) ? JSON.stringify({ commands: [] }) : null);
    const r = await prepareGenerationAsync(chat, content, { settings: SETTINGS('mechanical'), llm: planner });
    assert.match(r.context.text, /COMBAT SINCE THE LAST REPLY/);
    const told = await reply(chat, 'The reeds were quiet again.', '{"type":"nothing"}');
    assert.match(told.request, /ENGINE GRANTED THIS TURN OR IN A FIGHT END SINCE THE LAST REPLY/);
    const after = foldChat(chat).state;
    assert.equal(after.entities.pc.sheet.xp, s.entities.pc.sheet.xp);
    assert.deepEqual(Object.keys(after.objects).sort(), Object.keys(s.objects).sort());
});

// ------------------------------------------------------------------------------------------------ settings (T11)
test('Kampfregie .303 (T11): three player modes; a value outside them and a choice saved under another revision take the default', () => {
    assert.deepEqual(PLAYER_MODES, ['adaptive', 'narrated', 'mechanical']);
    assert.equal(DIRECTOR_MODES, PLAYER_MODES);
    const D = { enabled: true, settingsRev: 2, combatNarration: COMBAT_DEFAULT.mode };
    const rev = COMBAT_DEFAULT.rev;
    // a fresh install
    assert.deepEqual(migrateSettings(undefined, D), { ...D, combatNarration: COMBAT_DEFAULT.mode, combatNarrationRev: rev });
    // a player's choice under this revision stays, and stays so
    for (const mode of PLAYER_MODES) {
        const chosen = migrateSettings({ settingsRev: 2, combatNarration: mode, combatNarrationRev: rev }, D);
        assert.equal(chosen.combatNarration, mode);
        assert.deepEqual(migrateSettings(chosen, D), chosen, 'idempotent');
    }
    // an experiment build's value, a missing one: the default
    for (const odd of ['hybrid', 'hybrid_strict', 'commentary', 'x', undefined]) assert.equal(migrateSettings({ settingsRev: 2, combatNarration: odd, combatNarrationRev: rev }, D).combatNarration, COMBAT_DEFAULT.mode, String(odd));
    // saved before this revision (no revision, an older one): the default, once; a fallback reaches running installs too
    for (const old of [undefined, rev - 1]) {
        const m = migrateSettings({ settingsRev: 2, combatNarration: PLAYER_MODES.find((x) => x !== COMBAT_DEFAULT.mode), combatNarrationRev: old }, D);
        assert.deepEqual([m.combatNarration, m.combatNarrationRev], [COMBAT_DEFAULT.mode, rev]);
    }
    // the host takes its default from COMBAT_DEFAULT and offers exactly the player's modes
    const host = readFileSync(new URL('../../index.js', import.meta.url), 'utf8');
    assert.match(host, /combatNarration: COMBAT_DEFAULT\.mode/);
    const options = [...host.match(/<select id="avereth_combatnarration">([\s\S]*?)<\/select>/)[1].matchAll(/<option value="([a-z_]+)"/g)].map((m) => m[1]);
    assert.deepEqual(options, PLAYER_MODES);
});
