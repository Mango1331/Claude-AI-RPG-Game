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
import { untoldRounds, untoldGrants, combatSinceBlock, combatBeats, COMMENT_TIMEOUT_MS, SINCE_CAP, PLAYER_MODES as DIRECTOR_MODES } from '../../src/v4/combat_director.js';
import { migrateSettings, PLAYER_MODES, COMBAT_DEFAULT } from '../../src/settings.js';
import { estimateTokens } from '../../src/util.js';

const content = await loadProductContent();
const scenarios = JSON.parse(gunzipSync(readFileSync(new URL('../ui/fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const noModel = async () => null;
const SETTINGS = (mode) => ({ planner: true, combatNarration: mode, combatStage: true });
const PARTY = () => structuredClone(scenarios.s09_party.chat.slice(0, 31));
/**
 * s09 with its contract counting (synthetic, as kampfregie2.test.js): the fixture's contract is of an older build (hunt.at
 * instead of hunt.area, the lizards without a habitat), so the engine counts none of its kills; here it counts them.
 */
function countingParty() {
    const chat = PARTY();
    const q = rec(chat[13]).events.find((e) => e.t === 'quest.created').d.quest;
    q.hunt = { area: q.hunt.at, species: 'gnasher lizard', anchor: 'aquatic', age: 'adult' };
    for (const m of chat) for (const e of rec(m)?.events || []) if (e.t === 'entity.created' && e.d.entity?.species === 'gnasher lizard') e.d.entity.habitat = q.hunt.area;
    return chat;
}
const QUEST = 'quest.cull_the_millpond_gnashers';
const SLIP = 'obj.slip.cull_the_millpond_gnashers';
const HALL = 'loc.alderwatch.guild_hall';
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
 * @param mode a mode, or the mode of round n (n => mode: the player switches it mid-fight)
 * @returns the voices of the rounds (C told, B commentary, A receipt alone)
 */
async function fight(chat, mode, skill = 'mage.arcane_wave') {
    const voices = [];
    for (let n = 0; n < 8 && (n === 0 || foldChat(chat).state.encounter); n++) {
        const u = hudRound(chat, skill);
        const r = await prepareGenerationAsync(chat, content, { settings: SETTINGS(typeof mode === 'function' ? mode(n) : mode), llm: noModel });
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

// ------------------------------------------------------------------------------------------------ KI-2: T2 guild hunt to its payout
/** A typed turn with a scripted planner (`commands`) and its reply with the extractor's `lines`. */
async function typed(chat, mes, commands, prose, lines = '{"type":"nothing"}', mode = 'mechanical') {
    chat.push({ is_user: true, mes, extra: {} });
    const u = chat.length - 1;
    const planner = async ({ purpose }) => (/^plan/.test(purpose) ? JSON.stringify({ commands }) : null);
    const r = await prepareGenerationAsync(chat, content, { settings: SETTINGS(mode), llm: planner });
    assert.equal(r.action, 'context', JSON.stringify(r).slice(0, 300));
    const told = await reply(chat, prose, lines);
    return { u, ...told, context: r.context.text };
}
const coins = (chat) => chat.flatMap((m) => (rec(m)?.events || []).filter((e) => e.t === 'coin.changed')).map((e) => [e.d.id, e.d.delta]);

test('Kampfregie .303 (T2): a Guild hunt ended untold is sealed, turned in at the desk and paid once, in adaptive and mechanical as in narrated', async () => {
    const runs = {};
    for (const mode of ['narrated', 'adaptive', 'mechanical']) {
        const chat = countingParty();
        const paidBefore = coins(chat).length;
        await fight(chat, mode);
        const sealed = foldChat(chat).state;
        assert.deepEqual(sealed.objects[SLIP].marks.map((m) => m.text), ['READY — the Guild seal shows the contract fulfilled'], mode);
        assert.equal(sealed.quests[QUEST].status, 'active', `${mode}: sealed, not yet turned in`);
        const back = await typed(chat, 'We walk back to the Guild hall and I turn in the contract.', [
            { seq: 1, type: 'go', to: HALL, quote: 'We walk back to the Guild hall' },
            { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'I turn in the contract' }], 'The clerk broke the seal, checked the ledger and counted out the coin.', '{"type":"nothing"}', mode);
        const s = foldChat(chat).state;
        assert.equal(s.scene.at, HALL, mode);
        assert.equal(s.quests[QUEST].status, 'completed', mode);
        const paid = coins(chat).slice(paidBefore);
        // the desk pays him, and the companions their equal shares from it (the party's agreement)
        assert.ok(paid.some(([id, d]) => id === 'pc' && d > 0), `${mode}: ${JSON.stringify(paid)}`);
        // a later told turn pays nothing again
        await typed(chat, 'I thank the clerk.', [], 'The clerk nodded and went back to the ledger.');
        assert.deepEqual(coins(chat).slice(paidBefore), paid, `${mode}: paid once`);
        runs[mode] = { paid, gold: foldChat(chat).state.entities.pc.sheet.gold, back };
    }
    assert.deepEqual(runs.adaptive.paid, runs.narrated.paid);
    assert.deepEqual(runs.mechanical.paid, runs.narrated.paid);
    assert.equal(runs.adaptive.gold, runs.narrated.gold);
    assert.equal(runs.mechanical.gold, runs.narrated.gold);
});

// ------------------------------------------------------------------------------------------------ KI-2: T5 save and reload
test('Kampfregie .303 (T5): saved and loaded between untold rounds, the next told turn gets the same block, grants and fight time', async () => {
    // every round local with a commentary (its end too), so that the told turn has every round to hand on
    const chat = PARTY();
    await fight(chat, 'commentary');
    assert.ok(chat.some((m) => rec(m)?.combat_local?.comment?.text));
    const loaded = JSON.parse(JSON.stringify(chat));
    assert.deepEqual(foldChat(loaded).state, foldChat(chat).state, 'the fold of the saved chat is the same');
    const said = 'I look over the carcasses, then search the bank for their nest.';
    const a = await typed(chat, said, [], 'The reeds were quiet again.', '{"type":"time","minutes":12}', 'adaptive');
    const b = await typed(loaded, said, [], 'The reeds were quiet again.', '{"type":"time","minutes":12}', 'adaptive');
    assert.match(a.context, /COMBAT SINCE THE LAST REPLY/);
    assert.equal(b.context, a.context, 'combat_since and the whole context');
    assert.match(a.request, /ENGINE GRANTED THIS TURN OR IN A FIGHT END SINCE THE LAST REPLY/);
    assert.match(a.request, /FIGHT TIME: the fight that ended since the last reply/);
    assert.equal(b.request, a.request, 'untoldOf and untoldFightMin');
    assert.deepEqual(bookings(loaded), bookings(chat));
});

// ------------------------------------------------------------------------------------------------ KI-2: T7 the mode switched mid-fight
test('Kampfregie .303 (T7): the mode switched mid-fight (adaptive, narrated, mechanical) hands every untold round on and books nothing twice', async () => {
    const order = ['adaptive', 'narrated', 'mechanical'];
    const chat = PARTY();
    const voices = await fight(chat, (n) => order[Math.min(n, 2)]);
    assert.equal(voices[1], 'C', 'the narrated round is told');
    const control = PARTY();
    await fight(control, 'narrated');
    assert.deepEqual(bookings(chat), bookings(control), 'the same bookings as a fight told round by round');
    // the next told turn: every round after the last told one, none before it
    chat.push({ is_user: true, mes: 'I look over the carcasses.', extra: {} });
    const u = chat.length - 1;
    const rounds = untoldRounds(chat, lastToldIndex(chat, u), u, rec, messageEvents);
    assert.equal(rounds.length, voices.length - 1 - voices.lastIndexOf('C'), `voices ${voices.join('')}`);
    assert.ok(rounds.every((x) => x.index > lastToldIndex(chat, u)));
    chat.pop();
    const told = await typed(chat, 'I look over the carcasses.', [], 'The reeds were quiet again.');
    if (rounds.length) assert.match(told.context, /COMBAT SINCE THE LAST REPLY/);
    assert.deepEqual(bookings(chat).objects, bookings(control).objects, 'the told turn books no loot again');
});

// ------------------------------------------------------------------------------------------------ KI-2: T10 a known face
test('Kampfregie .303 (T10): a told round of adaptive carries the card of a known person in the fight, as the narrated round does', async () => {
    const cardOf = (text) => {
        const lines = text.split('\n');
        const at = lines.findIndex((l) => l.startsWith('• Ossen — person'));
        assert.ok(at >= 0, 'the card is in the context');
        const card = [lines[at]];
        for (const l of lines.slice(at + 1)) { if (!/^ {2}\S/.test(l)) break; card.push(l); }
        return card;
    };
    const contexts = {};
    for (const mode of ['adaptive', 'narrated']) {
        const chat = structuredClone(scenarios.s07_kampf.chat.slice(0, 75));
        const seen = [];
        for (let n = 0; n < 2; n++) {
            const u = hudRound(chat, 'mage.flame_lance');
            if (n === 1) chat[u].extra.avereth_action_input.narrate = true;
            const r = await prepareGenerationAsync(chat, content, { settings: SETTINGS(mode), llm: noModel });
            seen.push(r);
            if (r.action === 'panels') settle(chat, r);
            else await reply(chat, 'Fire and bone.', '{"type":"answer","step":"1"}');
            assert.ok(rec(chat[u]));
        }
        contexts[mode] = seen;
    }
    assert.deepEqual(contexts.adaptive.map((r) => r.action), ['panels', 'context'], 'a quiet round local, requested narration on the next round');
    const card = cardOf(contexts.adaptive[1].context.text);
    assert.ok(card.some((l) => /^ {2}shared with Alaric: in his party since/.test(l)), card.join('\n'));
    assert.ok(card.some((l) => /^ {2}also remembers: .*\[Day 1, 12:35\] Fight at Old Crown Catacombs/.test(l)), card.join('\n'));
    // (the line "knows:" follows the words of the turn, its input and the last told reply (context.js focusWords), and so
    // the two last replies here: the fixture's own before the local round, the test's "Fire and bone." in narrated)
    const same = (lines) => lines.filter((l) => !l.startsWith('  knows: '));
    assert.deepEqual(same(card), same(cardOf(contexts.narrated[1].context.text)), 'the same card as the narrated round');
});

// ------------------------------------------------------------------------------------------------ KI-2: Z-K10 the opening's baseline
test('Kampfregie .303 (Z-K10): a fight\'s first round counts from the HP his sheet had before it: who enters hurt crosses no threshold he was below', () => {
    const fighter = (id, side, hp, max) => ({ id, side, label: id, model: id === 'pc' ? 'character' : 'creature', fixed: { max_hp: max, type: 'normal' }, current: { hp } });
    const after = { encounter: { combatants: { pc: fighter('pc', 'pc', 18, 100), w: fighter('w', 'hostile', 20, 30) } }, entities: {}, scene: { present: [] }, memories: [] };
    const outcome = { kind: 'combat', records: [{ round: 1, actor: 'w', kind: 'attack' }] };
    const peril = (before) => combatBeats(before, after, outcome).some((b) => b.beat === 'peril');
    assert.equal(peril({ encounter: null, entities: { pc: { sheet: { hp: 100 } } } }), true, 'from full strength into peril: a beat');
    assert.equal(peril({ encounter: null, entities: { pc: { sheet: { hp: 22 } } } }), false, 'he entered the fight in peril already');
    assert.equal(peril({ encounter: null, entities: {} }), true, 'no sheet: full strength, as before');
});

test('Gear · an equipped Arcane cost reduction books the same fight in all three modes',async()=>{
    const {gearOfferProfile,wornPiece}=await import('../../src/v4/items.js');
    const {mintGear}=await import('../../src/gear.js');
    const p=mintGear(content,{},gearOfferProfile(content,{base:'staff',quality:'fine',rank:'F'}),
        {kind:'test',key:'test.staff',unique:{id:'test',origin:'Test',effect:'scholar_v1'}});
    const results=[];
    for (const mode of ['mechanical','adaptive','narrated']) {
        const chat=PARTY();
        rec(chat.at(-1)).events.push({t:'item.equipped',d:{id:'pc',slot:'weapon',item:wornPiece(p,{id:'test.staff',name:'Tideglass'})}});
        const sh=foldChat(chat).state.entities.pc.sheet;
        assert.equal(sh.equipment.weapon.profile.effects[0].id,'scholar_v1');
        await fight(chat,mode);
        results.push(bookings(chat));
    }
    assert.deepEqual(results[0],results[1]);
    assert.deepEqual(results[1],results[2]);
    assert.ok(results[0].foes.some(x=>x[1]==='dead'));
});
