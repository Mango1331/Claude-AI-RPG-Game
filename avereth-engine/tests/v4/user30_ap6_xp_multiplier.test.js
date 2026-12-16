// User30 .289 AP6 (Nutzer-Ergänzung nach AP5): a temporary XP multiplier for the next personal usertest (×1.5, to
// reach Level 15 and the E game sooner). One test setting of the extension (xpMultiplier, default 1), fixed in the
// campaign's start record when a new campaign starts (as the path of Patch 7.2): every regular XP source of that
// campaign – Defeat XP of a fight (locked at its start) and Quest XP (a contract v2 at its publication, a contract v1
// at its turn-in) – is multiplied; Level thresholds, foes, gold, loot and every other progression stay as they are.
// The content's own reward_multiplier (content/rules.json) is the product balance and is not touched.
// Played on the recorded user30 campaign (testrun_10b/user-20261213-083903-288) with the factor put into its start
// record, as a campaign started with the setting has it.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { Chat4 } from './harness.js';
import { rec, foldChat, ensureCampaign } from '../../src/host.js';
import { prepareGenerationAsync, onEditedV4 } from '../../src/v4/runtime.js';
import { actionPrefix } from '../../src/action_input.js';
import * as progression from '../../src/progression.js';

const content = await loadProductContent();
const chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user30_288.json.gz', import.meta.url)))).chat;
const START = (c) => c[0].extra.avereth.events.find((e) => e.t === 'campaign.started');

/** The campaign as recorded before message n; factor: as if it had been started with the test setting. */
function at(n, factor = null) {
    const g = new Chat4(content, { planner: true });
    g.chat = chat.slice(0, n).map((m) => structuredClone(m));
    if (factor !== null) START(g.chat).d.xp_multiplier = factor;
    return g;
}
/** Message n (a HUD action of the player) again on this build; the recorded board answers where it posts a board. */
async function hud(g, n, settings = { planner: true }) {
    const input = structuredClone(chat[n].extra.avereth_action_input);
    input.base_revision = actionPrefix(g.chat);
    g.chat.push({ mes: chat[n].mes, is_user: true, extra: { avereth_action_input: input } });
    const boards = [...(rec(chat[n]).board?.answers || [])];
    const llm = async (req) => (req.purpose.startsWith('board') ? boards.shift() : g.llm(req));
    await prepareGenerationAsync(g.chat, content, { settings, llm });
    return rec(g.chat.at(-1));
}
const of = (r, t) => r.events.filter((e) => e.t === t);
const sheet = (g) => g.state().entities.pc.sheet;

// ------------------------------------------------------------------------------------------------ the setting
test('AP6: the setting is read as a factor in (0, 10] ("1,5" too); anything else is 1; a new campaign keeps it in its start record only when it is not 1', () => {
    const f = progression.testXpFactor;
    assert.equal(typeof f, 'function');
    for (const [v, x] of [[1.5, 1.5], ['1.5', 1.5], ['1,5', 1.5], [2, 2], [10, 10], [1, 1], [undefined, 1], [null, 1], ['', 1], ['abc', 1], [0, 1], [-1.5, 1], [NaN, 1], [Infinity, 1], [11, 1]])
        assert.equal(f(v), x, String(v));
    const started = (xpMultiplier) => {
        const c = [{ mes: chat[0].mes, is_user: false, extra: {} }];
        ensureCampaign(c, content, { seed: 7, runtime: 'v4', planner: true, ...(xpMultiplier === undefined ? {} : { xpMultiplier }) });
        return { d: START(c).d, meta: foldChat(c).state.meta };
    };
    const plain = started(undefined);
    assert.ok(!('xp_multiplier' in plain.d) && plain.meta.xp_multiplier === undefined, 'standard: the start record as before');
    for (const v of [1, '1', 0, 'abc', 25]) assert.ok(!('xp_multiplier' in started(v).d), `${v}: no factor recorded`);
    const test15 = started(1.5);
    assert.equal(test15.d.xp_multiplier, 1.5);
    assert.equal(test15.meta.xp_multiplier, 1.5);
    assert.deepEqual(Object.keys(test15.d).filter((k) => k !== 'xp_multiplier'), Object.keys(plain.d), 'nothing else of the start changes');
    assert.equal(started('1,5').d.xp_multiplier, 1.5);
});

test('AP6: the two XP formulas take the campaign\'s factor, a whole number; without one they are what they were', () => {
    const s15 = { meta: { xp_multiplier: 1.5 } }, s1 = { meta: {} };
    for (const [lvl, type, rank, strength] of [[1, 'normal', 'F', 1], [2, 'normal', 'F', 1], [5, 'elite', 'F', 1.3], [7, 'boss', 'E', 1]]) {
        const base = progression.defeatXp(lvl, type, rank, content, strength);
        assert.equal(progression.defeatXp(lvl, type, rank, content, strength, s1), base);
        const scaled = progression.defeatXp(lvl, type, rank, content, strength, s15);
        assert.ok(Number.isInteger(scaled) && Math.abs(scaled - base * 1.5) <= 0.5, `${lvl} ${type}: ${base} → ${scaled}`);
    }
    for (const [lvl, qt] of [[1, 'minor'], [3, 'standard'], [5, 'dangerous'], [9, 'major']]) {
        const base = progression.questXp(lvl, qt, content);
        assert.equal(progression.questXp(lvl, qt, content, s1), base);
        const scaled = progression.questXp(lvl, qt, content, s15);
        assert.ok(Number.isInteger(scaled) && Math.abs(scaled - base * 1.5) <= 0.5, `${lvl} ${qt}: ${base} → ${scaled}`);
    }
    assert.equal(content.rules.progression.xp_to_next_per_level, 100, 'Level thresholds untouched');
});

// ------------------------------------------------------------------------------------------------ fights
test('AP6: a fight books its Combat XP ×1.5 (M17: three wolves 90 each, 270), with the Level-up loop and its carryover; gold and loot as without', async () => {
    for (const [n, before, now] of [[17, 180, 270], [113, 240, 360]]) {
        const plain = await hud(at(n), n);
        const g = at(n, 1.5);
        const prior = structuredClone(sheet(g));
        const r = await hud(g, n);
        assert.deepEqual(of(plain, 'xp.changed').map((e) => e.d.amount), [before], `M${n}: the recorded XP without the factor`);
        assert.deepEqual(of(r, 'xp.changed').map((e) => e.d.amount), [now], `M${n}`);
        // the Level-up loop on the multiplied amount, as awardXp books it (threshold Level × 100, carryover)
        const expected = progression.awardXp(prior, now, content, of(r, 'xp.changed')[0].d.reason);
        assert.deepEqual(r.events.filter((e) => ['xp.changed', 'level.up'].includes(e.t)), expected);
        for (const e of of(r, 'level.up')) assert.equal(e.d.need, (e.d.level - 1) * 100);
        assert.equal(sheet(g).xp, expected.at(-1).t === 'level.up' ? expected.at(-1).d.xp_after : expected.at(-1).d.xp);
        // everything else of the fight as without the factor
        const rest = (x) => x.events.filter((e) => ['coin.changed', 'object.added', 'object.created', 'entity.status', 'skill.progress', 'resource.changed'].includes(e.t));
        assert.deepEqual(rest(r), rest(plain), `M${n}: gold, loot, deaths, skill progress, resources unchanged`);
    }
    const r17 = await hud(at(17, 1.5), 17);
    assert.match(of(r17, 'xp.changed')[0].d.reason, /^Combat XP \(Wolf A 90, Wolf B 90, Wolf C 90\)$/);
});

// ------------------------------------------------------------------------------------------------ quests
test('AP6: Quest XP ×1.5 – a contract v1 at its turn-in (M131: 1125 → 1688), a contract v2 at its publication (M5: 115 → 173); payouts as without', async () => {
    const plain = await hud(at(131), 131);
    const r = await hud(at(131, 1.5), 131);
    assert.deepEqual(of(plain, 'xp.changed').map((e) => e.d.amount), [1125]);
    assert.deepEqual(of(r, 'xp.changed').map((e) => e.d.amount), [1688]);
    assert.deepEqual(of(r, 'coin.changed'), of(plain, 'coin.changed'), 'the payout unchanged');
    const posted = async (factor) => of(await hud(at(5, factor), 5), 'quest.created').map((e) => e.d.quest);
    const [q1, q15] = [await posted(null), await posted(1.5)];
    assert.deepEqual(q15.map((q) => q.id), q1.map((q) => q.id), 'the same board');
    const v2 = (qs) => qs.find((q) => q.terms_v === 2 && !!q.anchors?.site).settle;
    assert.equal(v2(q1).full.xp, 115);
    assert.equal(v2(q15).full.xp, 173);
    assert.equal(v2(q15).full.pay_gold, v2(q1).full.pay_gold);
    const share = q15.find((q) => q.terms_v === 2 && !!q.anchors?.site).tiers?.partial?.share;
    if (v2(q15).partial) assert.equal(v2(q15).partial.xp, Math.floor((173 * share) / 100), 'partial from the multiplied full XP');
    assert.deepEqual(q15.map(({ settle, ...q }) => q), q1.map(({ settle, ...q }) => q), 'nothing else of the contracts changes');
});

// ------------------------------------------------------------------------------------------------ reload, revision
test('AP6: reload and revision keep the booking: a saved and reloaded chat folds the same XP; regenerate books nothing again; an edit undoes it and restoring the text restores it; a later setting changes nothing', async () => {
    const g = at(17, 1.5);
    const prior = structuredClone(sheet(g));
    const r = await hud(g, 17);
    const after = structuredClone(sheet(g));
    // reload: the saved chat (JSON) folds to the same sheet and keeps the campaign's factor
    const reloaded = foldChat(JSON.parse(JSON.stringify(g.chat))).state;
    assert.deepEqual(reloaded.entities.pc.sheet, after);
    assert.equal(reloaded.meta.xp_multiplier, 1.5);
    // regenerate: the record is reused, no second booking
    await prepareGenerationAsync(g.chat, content, { type: 'regenerate', settings: { planner: true }, llm: g.llm });
    assert.deepEqual(rec(g.chat.at(-1)).events, r.events);
    assert.equal(g.chat.flatMap((m) => m.extra?.avereth?.events || []).filter((e) => e.t === 'xp.changed' && /Wolf A/.test(e.d.reason)).length, 1);
    assert.deepEqual(sheet(g), after);
    // an edit of his message: the turn is no longer played, its XP gone; the original text brings back the same booking
    const u = g.chat.length - 1, original = g.chat[u].mes;
    g.chat[u].mes = 'I wait and watch the wolves.';
    onEditedV4(g.chat, u, content);
    assert.deepEqual(sheet(g), prior, 'the edited turn books nothing of the old one');
    g.chat[u].mes = original;
    onEditedV4(g.chat, u, content);
    assert.deepEqual(sheet(g), after, 'restored: the same XP and Level, once');
    // the setting applies to new campaigns: a campaign started with 1.5 stays at 1.5, one started without stays at 1
    const later = await hud(at(17, 1.5), 17, { planner: true, xpMultiplier: 3 });
    assert.deepEqual(of(later, 'xp.changed').map((e) => e.d.amount), [270]);
    const none = await hud(at(17), 17, { planner: true, xpMultiplier: 3 });
    assert.deepEqual(of(none, 'xp.changed').map((e) => e.d.amount), [180]);
});

// ------------------------------------------------------------------------------------------------ the host
test('AP6: the host offers the setting (default 1) and gives it to both starts of a new campaign', () => {
    const src = fs.readFileSync(new URL('../../index.js', import.meta.url), 'utf8');
    assert.match(src, /^const DEFAULTS = \{.*\bxpMultiplier: 1\b.*\};$/m);
    assert.match(src, /id="avereth_xp_multiplier"/);
    assert.match(src, /bind\('avereth_xp_multiplier', 'xpMultiplier'/);
    const starts = src.match(/ensureCampaign\(c\.chat, content, \{[^}]*\}\)|processReplyAny\(chat, Number\(messageId\), content, \{[\s\S]*?\}\);/g) || [];
    assert.equal(starts.length, 2);
    for (const s of starts) assert.match(s, /xpMultiplier: newXpMultiplier\(\)/);
});
