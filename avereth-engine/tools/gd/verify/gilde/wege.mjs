// From avereth-engine: node tools/gd/verify/gilde/wege.mjs <path to main checkout>
// Uses U37 M0–202 locally as a historical starting condition. No personal chat content is written.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { join } from 'node:path';
import { registered, whole } from '../../../../tests/v4/chain_lib.js';
import { playHud } from '../../../../tests/v4/walk_route.js';
import { foldChat, rec } from '../../../../src/host.js';
import { applyEvent } from '../../../../src/state.js';
import { tradeDraft, counterOffers } from '../../../../src/trade_input.js';
import { validateActionSelection } from '../../../../src/action_input.js';
import { activeConflict, abandonContract, promotion } from '../../../../src/v4/guild.js';
import { fieldChoices } from '../../../../src/v4/field_action.js';

const settings = { combatStage: true, combatNarration: 'adaptive', travelNarration: 'visited' };
assert.ok(process.argv[2], 'Pass the main worktree as an argument');
const run = 'testrun_10b/user-20261218-221805-315/continuation-01/chat.original.jsonl.gz';
const u37 = gunzipSync(readFileSync(join(process.argv[2], run))).toString().trim()
    .split('\n').slice(1, 204).map(l => JSON.parse(l));

async function probe(family, fromHistory = false) {
    const { g } = await registered({ board: null, seed: 7 });
    const c = g.content;
    assert.equal(c.rules.pulse.force, null);
    if (fromHistory) g.chat = structuredClone(u37);
    let s = g.state();
    const hall = s.scene.at, rank = s.guild.membership.rank, sheet = () => s.entities.pc.sheet;
    const steps = [];
    async function turn(sel, overrides) {
        const { record, state, result } = await playHud(g.chat, c, settings, sel, overrides);
        s = state;
        const pulse = record.events.find(e => e.t === 'pulse.rolled')?.d;
        steps.push({ kind: sel.kind, minutes: s.clock.minute, gold: sheet().gold,
            response: result.action, pulse: pulse ? pulse.open : null });
        if (sel.to) assert.equal(s.scene.at, sel.to);
        return record.events;
    }
    const walk = to => turn({ kind: 'go', move: 'go', to });
    const notices = () => Object.values(s.quests).filter(q => q.status === 'listed' && q.rank === rank && q.shown);

    if (family === 'all') {
        const gold = sheet().gold;
        const board = notices();
        for (const q of board) {
            await turn({ kind: 'quest.accept', quest: q.id });
            assert.equal(s.quests[q.id].status, 'active');
        }
        whole(g, 'acceptances');
        const hunt = board.find(q => q.hunt);
        assert.ok(activeConflict(s, { ...hunt, id: 'quest.duplicate' }));
        // As in P8, isolate the direct cost of abandonment at the desk.
        const clone = structuredClone(s);
        for (const q of board) abandonContract(clone, clone.quests[q.id], e => applyEvent(clone, e), { desk: true });
        assert.ok(board.every(q => clone.quests[q.id].status === 'abandoned'));
        return { accepted: board.length, abandoned: board.length, goldBefore: gold,
            goldAfter: clone.entities.pc.sheet.gold, duplicateHuntBlocked: true,
            facts: Object.values(clone.facts).filter(f => f.s === 'pc' && f.p === 'accepted_contract').length };
    }
    const find = () => notices().find(q => q.family === family);
    const start = s.clock.minute;
    for (let d = 0; !find() && d < 10; d++) {
        const r = await g.player('#rest until morning');
        if (r.action === 'context') await g.reply('He rests.');
        else assert.equal(r.action, 'panels');
        steps.push({ kind: 'rest', minutes: g.state().clock.minute });
        await turn({ kind: 'board.read', rank });
    }
    const q = find();
    assert.ok(q);
    const before = { gold: sheet().gold, minute: s.clock.minute, level: sheet().level };
    const acceptedAt = steps.length;
    await turn({ kind: 'quest.accept', quest: q.id });
    assert.equal(s.quests[q.id].status, 'active');
    let qty = 0;
    if (family === 'supply') {
        const town = s.places[s.guild.membership.branch].name;
        const store = Object.values(s.places).find(p => p.tags?.includes('trade:general') && p.name.includes(town));
        await walk(store.id);
        const party = s.scene.present.find(x => x !== 'pc' && counterOffers(s, c, x).length);
        const offer = counterOffers(s, c, party).find(o => o.lines.some(l => l.what === 'Travel Rations'));
        const line = offer.lines.find(l => l.what === 'Travel Rations');
        qty = q.objectives[0].qty;
        const draft = tradeDraft(s, c, { kind: 'trade.accept', party, offer: offer.id, rows: [{ id: line.id, units: qty }] });
        assert.ok(draft.routine, draft.reason);
        const purchased = await turn(draft.selection, { text: draft.label, label: draft.label, tradeRoutine: true });
        assert.equal(purchased.filter(e => e.t === 'transaction.completed').length, 1);
        assert.equal(sheet().gold, before.gold - qty);
    } else {
        const field = q.objectives[0];
        await walk(field.from || field.site);
        for (let i = 0; i < 10; i++) {
            const option = fieldChoices(s).find(x => x.o.work === field.work);
            if (!option) break;
            const r = await g.player(option.command);
            assert.equal(r.action, 'panels');
            s = g.state();
            steps.push({ kind: option.act, minutes: s.clock.minute, rollCount: s.rng.n, result: r.panels[0] });
        }
        assert.ok(!fieldChoices(s).some(x => x.o.work === field.work));
    }
    await walk(hall);
    const close = { kind: 'quest.turn_in', quest: q.id };
    const events = await turn(close);
    assert.equal(s.quests[q.id].result, 'full');
    assert.equal(events.filter(e => e.t === 'transaction.completed' && e.d.quest === q.id).length, 1);
    const xp = events.filter(e => e.t === 'xp.changed' && e.d.quest === q.id).reduce((a, e) => a + e.d.amount, 0);
    assert.equal(xp, q.settle.full.xp);
    assert.equal(sheet().gold, before.gold + q.payout_gold - qty);
    if (qty) assert.equal(events.filter(e => e.t === 'object.consumed' && e.d.by === 'guild')
        .reduce((a, e) => a + e.d.qty, 0), qty);
    assert.equal(validateActionSelection({ id: 'repeat', ...close }, s, c).ok, false);
    whole(g, 'reload ' + family);
    return { family, rank, seed: s.rng.seed, xpFactor: s.meta?.xp_multiplier ?? 1, start,
        before, steps, inputsSinceAcceptance: steps.length - acceptedAt, minutes: s.clock.minute - before.minute,
        qty, gross: q.payout_gold, net: sheet().gold - before.gold, xp, level: sheet().level,
        reload: true, secondTurnInRejected: true };
}

const { g } = await registered({ board: null, seed: 7 });
const advancement = [178, 200, 201].map(i => {
    const { state, errors } = foldChat(u37, i + 1);
    assert.deepEqual(errors, []);
    return { i, level: state.entities.pc.sheet.level, ...promotion(state, g.content) };
});
assert.ok(rec(u37[201]).events.some(e => e.t === 'guild.promoted'));
console.log(JSON.stringify({ advancement, all: await probe('all'),
    runs: [await probe('supply'), await probe('capture'), await probe('interrupt'), await probe('supply', true)],
}, null, 2));
