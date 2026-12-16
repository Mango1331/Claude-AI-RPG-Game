// Runtime V4, golden path (plan §11.1): the live run of 27.09.2026 07:10 (V12, eight story turns: Guild hall,
// registration, board, two contracts, reedbeds, gathering, turn-in, inn) played through the product's host path with
// the narrator's recorded prose (tests/eval/deltas.jsonl, run V12) and the gold of P0/S3 (tests/testrun_v12/gold_v4.json):
// the interpreter answers the gold commands, the extractor the gold answers of variant A, the Board generator the gold
// listings. It checks what S3 checked on its throwaway prototype, now on the product: resolutions, PLAYER ACTIONS, the
// state after each message and reply, the twelve expectations E1–E12, the extra checks X1–X6 and the end state, the
// invariants after every step, and that the narrator is never asked for a fact report.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadContent, ROOT, cumulativeXp } from '../helpers.js';
import { Chat4 } from './harness.js';
import { validateState } from '../../src/validate.js';
import { pathNames } from '../../src/v4/domain.js';
import { checkProof } from '../../src/v4/guild.js';
import { questXp } from '../../src/progression.js';
import { parseExtraction } from './adapted/extract.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { V4_OUTPUT_LINE } from '../../src/context.js';
import { formatClock } from '../../src/util.js';

const content = await loadContent();
const gold = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/testrun_v12/gold_v4.json'), 'utf8'));
const v12 = fs.readFileSync(path.join(ROOT, 'tests/eval/deltas.jsonl'), 'utf8').trim().split('\n').map((l) => JSON.parse(l)).filter((t) => t.run === 'V12');
const PROSE = new Map(gold.turns.map((t, i) => [t.id, v12[i].reply]));
const T = (id) => gold.turns.find((t) => t.id === id);

/**
 * The gold answer in the product's vocabulary. The gold was written in the P0 draft (delta-0.1); delta-0.2 added
 * fields that are nullable or have a neutral value (person.new/creature.new band, creature.new count/anchor, buy/pay
 * taken_anyway): they are filled from the established species/body-plan where needed, nothing else changes.
 */
export function toProduct(answer, expectedKeys = {}) {
    const a = structuredClone(answer);
    const vocab = content.deltaVocab;
    for (const d of a.deltas || []) {
        const spec = vocab.deltas.find((x) => x.type === d.type);
        for (const [k, f] of Object.entries(spec?.fields || {})) {
            if (d[k] !== undefined) continue;
            if (f.nullable) d[k] = null;
            else if (k === 'count') d[k] = 1;
            else if (k === 'anchor' && d.type === 'creature.new') {
                d[k] = [...content.anchors.values()].find((a) => a.aliases.some((x) => x.toLowerCase() === String(d.species || '').toLowerCase()))?.id || 'rat';
            }
        }
    }
    for (const [k, t] of Object.entries(expectedKeys)) if ((t === 'buy' || t === 'pay') && a.expected?.[k] && a.expected[k].taken_anyway === undefined) a.expected[k].taken_anyway = false;
    return a;
}
// Build .142 (finance contract delta-1.13): the inn's prices of t8 as a fresh answer reports them – each line with the
// reply's own words for its price; the gold file stays as recorded (it predates the contract; Paket 1C: its money
// value-equally in gold, tools/gold/convert.mjs)
const FINANCE_T8 = [['Room\'s 4 gold', '4 gold'], ["Room's 4 gold, hot bath two more", 'two more'], ['another gold for the wash', 'another gold'], ["stew's two", "stew's two"]];
function answerOf(turn, which = 'recovery') {
    const a = toProduct(turn[which], turn.expected_keys);
    if (turn.id === 't8') for (const d of a.deltas.filter((x) => x.type === 'offer')) d.lines = d.lines.map((l, i) => ({ ...l, said: FINANCE_T8[i][0], phase: 'firm', condition: null,
        pricing: { basis: 'total', quote: FINANCE_T8[i][1] } }));
    return a;
}

function excerpt(s) {
    return {
        clock: formatClock(s.clock.minute).split(' (')[0],
        gold: s.entities.pc.sheet.gold,
        // The historical gold's XP is earned XP, now possibly spent across a level threshold.
        xp: cumulativeXp(s.entities.pc.sheet, content),
        member: s.guild.membership?.rank ?? null,
        scene_at: s.scene.at,
        scene_path: pathNames(s, s.scene.at),
        present: s.scene.present.filter((x) => x !== 'pc'),
        quests: Object.fromEntries(Object.values(s.quests).filter((q) => !['listed', 'taken_by_other'].includes(q.status)).map((q) => [q.id, q.status])),
        listings: Object.fromEntries(Object.values(s.quests).filter((q) => q.kind === 'guild_contract' && (q.status === 'listed' || q.status === 'taken_by_other' || (q.history || []).some((h) => h.status === 'listed'))).map((q) => [q.id, q.status])),
        objects: Object.fromEntries(Object.values(s.objects).map((o) => [o.id, o.holder?.entity ?? o.holder?.loc ?? (o.holder?.consumed ? 'consumed' : null)])),
        offers: Object.fromEntries(Object.values(s.offers).map((o) => [o.id, o.status])),
        offers_open_lines: Object.values(s.offers).filter((o) => o.status === 'open' && !o.canon).flatMap((o) => o.lines.map((l) => l.price_gold)),
        decisions: s.decisions.map((d) => d.kind),
        novice_contracts_done: Object.values(s.quests).filter((q) => q.kind === 'guild_contract' && q.rank === 'Novice' && q.status === 'completed').length,
    };
}

/** Gold values that name people or objects by the prototype's ids are compared by what they mean. */
function subsetDiff(want, got, g, pathName = '') {
    const out = [];
    for (const [k, v] of Object.entries(want || {})) {
        if (k === 'present') {
            // the prototype named people by role, the product by the ref it was introduced with (V3 rules): count them
            if ((got.present || []).length !== v.length) out.push(`present: expected ${v.length}, got ${JSON.stringify(got.present)}`);
            continue;
        }
        const gv = got?.[k];
        // Gold V12 records the historical 15 XP; keep its original file immutable,
        // while testing current configured Quest-XP balance for the identical minor L1 job.
        const expected = k === 'xp' && v === 15 ? questXp(1, 'minor', content) : v;
        if (v && typeof v === 'object' && !Array.isArray(v)) {
            const mapped = Object.fromEntries(Object.entries(v).map(([id, x]) => [g.ids.get(id) || id, x]));
            out.push(...subsetDiff(mapped, gv, g, `${pathName}${k}.`));
        } else if (JSON.stringify(expected) !== JSON.stringify(gv)) out.push(`${pathName}${k}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(gv)}`);
    }
    return out;
}

async function newGame(opts = {}) {
    const g = new Chat4(content, { listings: gold.board_generator.listings, ...opts });
    const w = content.classes.get('warrior');
    const skills = w.skill_pool.slice(0, 2).map((id) => content.skills.get(id).name).join(' and ');
    await g.player('Warrior');
    await g.player(skills);
    return g;
}

/** Play the gold turns; returns per turn: the prepare result, the state after the message and after the reply. */
async function play(g, { stopAt = null, override = {} } = {}) {
    const out = [];
    for (const t of gold.turns) {
        const o = override[t.id] || {};
        const prep = await g.player(o.player ?? t.player, o.commands ?? t.commands);
        const afterPlayer = g.state();
        const problemsP = validateState(afterPlayer, content);
        const rep = prep.action === 'context' ? await g.reply(PROSE.get(t.id), o.answer ?? answerOf(t)) : null;
        const afterReply = g.state();
        const problemsR = validateState(afterReply, content);
        out.push({ id: t.id, prep, afterPlayer, afterReply, rep, outcome: afterPlayer.last.outcome, problems: [...problemsP, ...problemsR] });
        if (stopAt === t.id) break;
    }
    return out;
}

const main = await newGame();
const run = await play(main);
const R = (id) => run.find((x) => x.id === id);

// the refusals on the golden path: the 3.1.7 narrator's "Novices may take only Novice contracts without a desk-clerk
// waiver" (gold t2, seq 1) invents a contract rule the engine does not have; since the live run of 28.09.2026 the
// Guild's ranks and rules are the engine's canon and such a fact is refused (guild_canon). Since 4.0.9 (live run
// 30.09.2026) a listing the board has just shown cannot be taken away in the same reading reply: the recorded reply
// of t3 has the Weasel Sign "already taken" (seq 3), which is refused (board_first_display)
// Build .142: the inn's wash ("another copper", no amount of its own) and stew ("stew's two", no coin in its sentence) are
// prices the reply's words do not carry (finance consolidation §3.1/§3.2): not recorded, the narrator is told (seq 5)
// Arch-P3/4 (§13.7.1): t8 seq 5 → 6: a refusal names the line of the JSON Lines answer the gold converts to (the old arrive
// into the new Marsh Bell under the new lane is two place lines, so the inn's offer is line 6); the same offer, same rule
// (ADAPTED MOCK, tools/extract_adapter.mjs)
const EXPECTED_REFUSALS = { t2: [{ seq: 1, type: 'fact', rule: 'guild_canon' }], t3: [{ seq: 3, type: 'listing.gone', rule: 'board_first_display' }], t8: [{ seq: 6, type: 'offer', rule: 'offer' }] };

/**
 * The gold of a turn under the rules the engine has now; the gold file itself stays as recorded. Intended changes since
 * it was written: the Board generator runs when Alaric first reads the board (4.0.7), not when he enters the hall, so
 * t1 has no listing yet; board lines are title-first ("**Miller's Run Escort** — client: … · reward: 80 cp · …", 4.0.8);
 * the Weasel Sign shown at t3 stays listed (first display, see above).
 */
function current(t) {
    const c = structuredClone(t);
    if (c.id === 't1' && c.after_reply) delete c.after_reply.listings;
    if (c.id === 't3' && c.after_reply?.listings) c.after_reply.listings['quest.weasel_fenwick'] = 'listed';
    // Build .142: the room (four copper) and the bath ("two more", in the sentence of the copper) stand; see EXPECTED_REFUSALS
    // Build .144 (S2): the room binds (four copper); the bath's "two more" takes its coin from the sentence and is no
    // total of its own any more; one PRICE CONTRACT correction names bath, wash and stew
    // Nutzertest D3 (ENT-430): "stew's two" in the innkeeper's own words is its price (one coin, gold): a third open line
    if (c.id === 't8' && c.after_reply) Object.assign(c.after_reply, { offers_open_lines: [4,2,2], corrections: 3 });
    return c;
}
/** A board line of the gold ("Title · 80 gold") as the title-first line of the board now. */
const boardLine = (text, want) => {
    const m = /^(.+) · (\d+ gold)$/.exec(want);
    return m ? text.split('\n').some((l) => l.includes(`**${m[1]}**`) && l.includes(`reward: ${m[2]}`)) : text.includes(want);
};

test('X1, X2: the registration is pending with the canon fee, then paid (by accepting the offer, or by paying the clerk)', async () => {
    assert.equal(R('t2').outcome.resolutions[0].status, 'pending');
    assert.equal(excerpt(R('t2').afterReply).offers['offer.registration'], 'open');
    const e = excerpt(R('t3').afterPlayer);
    assert.equal(e.gold, 30);
    assert.equal(e.member, 'Novice');
    assert.equal(e.objects['obj.guild_plate'], 'pc');
    const g = await newGame();
    const r2 = await play(g, { stopAt: 't3', override: { t3: { commands: gold.variants.pay_for_registration } } });
    assert.equal(excerpt(r2.at(-1).afterPlayer).member, 'Novice');
    assert.equal(excerpt(r2.at(-1).afterPlayer).gold, 30);
});
